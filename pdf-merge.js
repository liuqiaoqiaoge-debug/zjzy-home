/* Pure Local Multi-Image to Standard A4 PDF Builder (Zero External Dependencies, 100% Offline) */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }

  function showToast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.hidden = true; }, 2600);
  }

  function formatBytes(bytes) {
    if (!bytes || bytes < 1024) return (bytes || 0) + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function dataUrlToUint8(dataUrl) {
    var b64 = dataUrl.split(',')[1];
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function strBytes(str) {
    var out = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) out[i] = str.charCodeAt(i) & 0xFF;
    return out;
  }

  function concatUint8(chunks) {
    var total = 0;
    for (var i = 0; i < chunks.length; i++) total += chunks[i].length;
    var res = new Uint8Array(total);
    var offset = 0;
    for (var j = 0; j < chunks.length; j++) {
      res.set(chunks[j], offset);
      offset += chunks[j].length;
    }
    return res;
  }

  /* Build a valid PDF 1.4 binary from an array of { jpegBytes, imgW, imgH, pageW, pageH, drawX, drawY, drawW, drawH } */
  function buildPdfBlob(pages) {
    var chunks = [];
    var offsets = [0]; // obj 0 unused
    var cursor = 0;

    function push(u8) {
      chunks.push(u8);
      cursor += u8.length;
    }
    function pushStr(s) { push(strBytes(s)); }

    pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

    // Object numbering:
    // 1: Catalog
    // 2: Pages
    // Per page i (0..n-1):
    //   imgObj = 3 + i*3
    //   contentObj = 4 + i*3
    //   pageObj = 5 + i*3
    var pageObjIds = [];
    for (var i = 0; i < pages.length; i++) pageObjIds.push(5 + i * 3);

    // Obj 1: Catalog
    offsets.push(cursor);
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    // Obj 2: Pages
    offsets.push(cursor);
    pushStr('2 0 obj\n<< /Type /Pages /Kids [' + pageObjIds.map(function (id) { return id + ' 0 R'; }).join(' ') + '] /Count ' + pages.length + ' >>\nendobj\n');

    for (var p = 0; p < pages.length; p++) {
      var pg = pages[p];
      var imgId = 3 + p * 3;
      var cntId = 4 + p * 3;
      var pgId = 5 + p * 3;

      // Image XObject
      offsets.push(cursor);
      pushStr(
        imgId + ' 0 obj\n' +
        '<< /Type /XObject /Subtype /Image /Width ' + pg.imgW + ' /Height ' + pg.imgH +
        ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + pg.jpegBytes.length + ' >>\nstream\n'
      );
      push(pg.jpegBytes);
      pushStr('\nendstream\nendobj\n');

      // Content Stream
      var streamTxt = 'q ' + pg.drawW.toFixed(2) + ' 0 0 ' + pg.drawH.toFixed(2) + ' ' + pg.drawX.toFixed(2) + ' ' + pg.drawY.toFixed(2) + ' cm /Im0 Do Q\n';
      var streamBytes = strBytes(streamTxt);
      offsets.push(cursor);
      pushStr(cntId + ' 0 obj\n<< /Length ' + streamBytes.length + ' >>\nstream\n');
      push(streamBytes);
      pushStr('endstream\nendobj\n');

      // Page Object
      offsets.push(cursor);
      pushStr(
        pgId + ' 0 obj\n' +
        '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pg.pageW.toFixed(2) + ' ' + pg.pageH.toFixed(2) + ']' +
        ' /Resources << /XObject << /Im0 ' + imgId + ' 0 R >> >> /Contents ' + cntId + ' 0 R >>\nendobj\n'
      );
    }

    var xrefPos = cursor;
    pushStr('xref\n0 ' + offsets.length + '\n');
    pushStr('0000000000 65535 f \n');
    for (var o = 1; o < offsets.length; o++) {
      var pad = String(offsets[o]).padStart(10, '0');
      pushStr(pad + ' 00000 n \n');
    }
    pushStr('trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF\n');

    return new Blob([concatUint8(chunks)], { type: 'application/pdf' });
  }

  function initPdfMerge() {
    var dropzone = $('pdfDropzone');
    if (!dropzone) return;
    var fileInput = $('pdfFileInput');
    var listEl = $('pdfFileList');
    var emptyEl = $('pdfEmptyNote');
    var layoutEl = $('pdfLayout');
    var marginEl = $('pdfMargin');
    var qualityEl = $('pdfQuality');
    var qualityVal = $('pdfQualityVal');
    var fileNameEl = $('pdfFileName');
    var clearBtn = $('pdfClearBtn');
    var exportBtn = $('pdfExportBtn');
    var statusEl = $('pdfStatus');

    var items = []; // { id, name, size, url, img, rotation }
    var seq = 1;

    function renderList() {
      listEl.innerHTML = '';
      if (emptyEl) emptyEl.hidden = items.length > 0;
      if (clearBtn) clearBtn.hidden = items.length === 0;
      if (exportBtn) exportBtn.disabled = items.length === 0;
      if (statusEl) {
        statusEl.textContent = items.length === 0
          ? '支持 JPG / PNG / WebP，拖入或 Ctrl+V 粘贴后可自由调换顺序与旋转，纯本地合成 PDF。'
          : ('已添加 ' + items.length + ' 张图片，点击下方按钮即可离线合拼为 1 份多页 PDF。');
      }

      items.forEach(function (item, idx) {
        var li = document.createElement('li');
        li.className = 'pdf-item-row';

        var thumb = document.createElement('img');
        thumb.className = 'img-thumb';
        thumb.src = item.url;
        thumb.alt = item.name;
        thumb.style.transform = 'rotate(' + item.rotation + 'deg)';
        li.appendChild(thumb);

        var meta = document.createElement('div');
        meta.className = 'img-meta';
        var title = document.createElement('strong');
        title.className = 'img-name';
        title.textContent = (idx + 1) + '. ' + item.name;
        var sub = document.createElement('span');
        sub.className = 'helper-text tnum';
        sub.textContent = item.img.naturalWidth + '×' + item.img.naturalHeight + ' · ' + formatBytes(item.size) + (item.rotation ? (' · 已旋转 ' + item.rotation + '°') : '');
        meta.appendChild(title);
        meta.appendChild(sub);
        li.appendChild(meta);

        var acts = document.createElement('div');
        acts.className = 'pdf-item-actions';

        function makeBtn(label, fn, disabled) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn-subtle';
          b.textContent = label;
          b.disabled = !!disabled;
          b.addEventListener('click', fn);
          return b;
        }

        acts.appendChild(makeBtn('上移', function () {
          if (idx <= 0) return;
          var tmp = items[idx - 1]; items[idx - 1] = items[idx]; items[idx] = tmp;
          renderList();
        }, idx === 0));

        acts.appendChild(makeBtn('下移', function () {
          if (idx >= items.length - 1) return;
          var tmp = items[idx + 1]; items[idx + 1] = items[idx]; items[idx] = tmp;
          renderList();
        }, idx === items.length - 1));

        acts.appendChild(makeBtn('旋转90°', function () {
          item.rotation = (item.rotation + 90) % 360;
          renderList();
        }));

        acts.appendChild(makeBtn('删除', function () {
          URL.revokeObjectURL(item.url);
          items.splice(idx, 1);
          renderList();
        }));

        li.appendChild(acts);
        listEl.appendChild(li);
      });
    }

    function addFiles(fileList) {
      var files = Array.from(fileList || []).filter(function (f) { return /^image\//.test(f.type); });
      if (!files.length) {
        showToast('请选择 JPG / PNG / WebP 图片文件');
        return;
      }
      var remaining = 50 - items.length;
      if (remaining <= 0) {
        showToast('单次最多合拼 50 张图片');
        return;
      }
      files.slice(0, remaining).forEach(function (file) {
        var url = URL.createObjectURL(file);
        var img = new Image();
        img.onload = function () {
          items.push({ id: seq++, name: file.name, size: file.size, url: url, img: img, rotation: 0 });
          renderList();
        };
        img.onerror = function () {
          URL.revokeObjectURL(url);
        };
        img.src = url;
      });
    }

    fileInput.addEventListener('change', function (e) {
      addFiles(e.target.files);
      e.target.value = '';
    });

    ['dragenter', 'dragover'].forEach(function (ev) {
      dropzone.addEventListener(ev, function (e) { e.preventDefault(); dropzone.classList.add('is-dragover'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      dropzone.addEventListener(ev, function (e) { e.preventDefault(); dropzone.classList.remove('is-dragover'); });
    });
    dropzone.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files);
    });

    document.addEventListener('paste', function (e) {
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      var clip = e.clipboardData && e.clipboardData.items;
      if (!clip) return;
      var pasted = [];
      for (var i = 0; i < clip.length; i++) {
        if (clip[i].type && clip[i].type.indexOf('image/') === 0) {
          var f = clip[i].getAsFile();
          if (f) pasted.push(f);
        }
      }
      if (pasted.length) { e.preventDefault(); addFiles(pasted); }
    });

    if (qualityEl) {
      qualityEl.addEventListener('input', function () {
        if (qualityVal) qualityVal.textContent = qualityEl.value + '%';
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        items.forEach(function (it) { URL.revokeObjectURL(it.url); });
        items = [];
        renderList();
      });
    }

    exportBtn.addEventListener('click', function () {
      if (!items.length) return;
      var layout = layoutEl.value || 'a4-portrait';
      var marginPt = Number(marginEl.value) || 24;
      var quality = Math.min(0.95, Math.max(0.4, (Number(qualityEl.value) || 85) / 100));
      var maxDim = 2000;

      var pdfPages = items.map(function (it) {
        var rot = it.rotation % 360;
        var swap = rot === 90 || rot === 270;
        var srcW = it.img.naturalWidth || it.img.width;
        var srcH = it.img.naturalHeight || it.img.height;
        var targetW = swap ? srcH : srcW;
        var targetH = swap ? srcW : srcH;

        var scale = Math.min(1, maxDim / Math.max(targetW, targetH));
        var cw = Math.max(1, Math.round(targetW * scale));
        var ch = Math.max(1, Math.round(targetH * scale));

        var canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, cw, ch);
        ctx.save();
        ctx.translate(cw / 2, ch / 2);
        ctx.rotate((rot * Math.PI) / 180);
        var dw = swap ? ch : cw;
        var dh = swap ? cw : ch;
        ctx.drawImage(it.img, -dw / 2, -dh / 2, dw, dh);
        ctx.restore();

        var jpegBytes = dataUrlToUint8(canvas.toDataURL('image/jpeg', quality));

        var pageW, pageH, drawX, drawY, drawW, drawH;
        if (layout === 'fit') {
          pageW = cw * 0.75;
          pageH = ch * 0.75;
          drawX = 0; drawY = 0; drawW = pageW; drawH = pageH;
        } else {
          pageW = layout === 'a4-landscape' ? 841.89 : 595.28;
          pageH = layout === 'a4-landscape' ? 595.28 : 841.89;
          var availW = Math.max(40, pageW - marginPt * 2);
          var availH = Math.max(40, pageH - marginPt * 2);
          var fit = Math.min(availW / cw, availH / ch);
          drawW = cw * fit;
          drawH = ch * fit;
          drawX = (pageW - drawW) / 2;
          drawY = (pageH - drawH) / 2;
        }
        return { jpegBytes: jpegBytes, imgW: cw, imgH: ch, pageW: pageW, pageH: pageH, drawX: drawX, drawY: drawY, drawW: drawW, drawH: drawH };
      });

      var blob = buildPdfBlob(pdfPages);
      var outName = ((fileNameEl && fileNameEl.value.trim()) || 'zjzy-merged-document').replace(/\.pdf$/i, '') + '.pdf';
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = outName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      showToast('已生成 ' + pdfPages.length + ' 页 PDF（' + formatBytes(blob.size) + '）');
    });

    renderList();
  }

  initPdfMerge();
})();
