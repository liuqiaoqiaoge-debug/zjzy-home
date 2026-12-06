/* Pure Local ID Photo Cropper & Background Replacer (Edge BFS Flood-Fill + Feathering, Zero Upload) */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }

  function showToast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.hidden = true; }, 2400);
  }

  var SIZES = {
    '1inch': { w: 295, h: 413, label: '一寸标准照（25×35mm · 295×413px）' },
    'small2': { w: 413, h: 531, label: '小二寸 / 护照签证（33×48mm · 413×531px）' },
    '2inch': { w: 413, h: 579, label: '大二寸标准照（35×49mm · 413×579px）' },
    'exam': { w: 358, h: 441, label: '考公 / 社保标准照（358×441px）' }
  };

  function hexToRgb(hex) {
    var c = String(hex || '#FFFFFF').replace('#', '');
    return [parseInt(c.slice(0, 2), 16) || 255, parseInt(c.slice(2, 4), 16) || 255, parseInt(c.slice(4, 6), 16) || 255];
  }

  function initIdPhoto() {
    var canvas = $('idCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d', { willReadFrequently: true });
    var fileInput = $('idFileInput');
    var dropzone = $('idDropzone');
    var sizeEl = $('idSize');
    var bgEl = $('idBgColor');
    var tolEl = $('idTolerance');
    var tolVal = $('idToleranceVal');
    var zoomEl = $('idZoom');
    var zoomVal = $('idZoomVal');
    var shiftYEl = $('idShiftY');
    var shiftYVal = $('idShiftYVal');
    var formatEl = $('idFormat');
    var statusEl = $('idStatus');
    var downloadBtn = $('idDownloadBtn');
    var resetPosBtn = $('idResetPosBtn');

    var loadedImg = null;
    var loadedName = 'id-photo';

    function drawPlaceholder(w, h) {
      canvas.width = w;
      canvas.height = h;
      ctx.fillStyle = '#E8EFFB';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#B7C8E8';
      ctx.lineWidth = 3;
      ctx.strokeRect(12, 12, w - 24, h - 24);
      // Silhouette guide
      ctx.fillStyle = '#C4D4F0';
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.36, w * 0.21, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(w / 2, h * 0.92, w * 0.42, h * 0.32, 0, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#2B3F6B';
      ctx.font = '600 18px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('上传正面纯色背景人像照', w / 2, h * 0.58);
      ctx.font = '400 13px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.fillText('100% 本地处理 · 人脸不上传', w / 2, h * 0.65);
      ctx.textAlign = 'left';
    }

    function replaceBackgroundBfs(imgData, targetRgb, tolerance) {
      var w = imgData.width;
      var h = imgData.height;
      var d = imgData.data;

      // Sample average background color from top corners & upper side edges
      var samples = [
        [2, 2], [w - 3, 2], [Math.floor(w * 0.2), 2], [Math.floor(w * 0.8), 2],
        [2, Math.floor(h * 0.2)], [w - 3, Math.floor(h * 0.2)]
      ];
      var sr = 0, sg = 0, sb = 0;
      samples.forEach(function (pt) {
        var idx = (pt[1] * w + pt[0]) * 4;
        sr += d[idx]; sg += d[idx + 1]; sb += d[idx + 2];
      });
      sr /= samples.length; sg /= samples.length; sb /= samples.length;

      var tolSq = tolerance * tolerance * 3;
      var softSq = Math.pow(tolerance + 22, 2) * 3;
      var visited = new Uint8Array(w * h);
      var queue = new Int32Array(w * h);
      var head = 0, tail = 0;

      function colorDistSq(p) {
        var idx = p * 4;
        var dr = d[idx] - sr, dg = d[idx + 1] - sg, db = d[idx + 2] - sb;
        return dr * dr + dg * dg + db * db;
      }

      // Seed from top/left/right border pixels (avoid seeding bottom shirt area)
      for (var x = 0; x < w; x++) {
        var topP = x;
        if (colorDistSq(topP) <= tolSq) { visited[topP] = 1; queue[tail++] = topP; }
      }
      var sideLimit = Math.floor(h * 0.72);
      for (var y = 1; y < sideLimit; y++) {
        var lp = y * w;
        var rp = y * w + (w - 1);
        if (!visited[lp] && colorDistSq(lp) <= tolSq) { visited[lp] = 1; queue[tail++] = lp; }
        if (!visited[rp] && colorDistSq(rp) <= tolSq) { visited[rp] = 1; queue[tail++] = rp; }
      }

      while (head < tail) {
        var cur = queue[head++];
        var cx = cur % w;
        var cy = (cur - cx) / w;
        var neighbors = [];
        if (cx > 0) neighbors.push(cur - 1);
        if (cx < w - 1) neighbors.push(cur + 1);
        if (cy > 0) neighbors.push(cur - w);
        if (cy < h - 1) neighbors.push(cur + w);

        for (var k = 0; k < neighbors.length; k++) {
          var np = neighbors[k];
          if (visited[np]) continue;
          var dist = colorDistSq(np);
          if (dist <= tolSq) {
            visited[np] = 1;
            queue[tail++] = np;
          } else if (dist <= softSq) {
            visited[np] = 2; // Soft feather edge pixel
          }
        }
      }

      var tr = targetRgb[0], tg = targetRgb[1], tb = targetRgb[2];
      for (var p = 0; p < w * h; p++) {
        var v = visited[p];
        if (!v) continue;
        var idx = p * 4;
        if (v === 1) {
          d[idx] = tr; d[idx + 1] = tg; d[idx + 2] = tb; d[idx + 3] = 255;
        } else {
          // Smooth anti-aliased edge blend
          var dist = Math.sqrt(colorDistSq(p) / 3);
          var alpha = Math.max(0, Math.min(1, (dist - tolerance) / 22));
          d[idx] = Math.round(d[idx] * alpha + tr * (1 - alpha));
          d[idx + 1] = Math.round(d[idx + 1] * alpha + tg * (1 - alpha));
          d[idx + 2] = Math.round(d[idx + 2] * alpha + tb * (1 - alpha));
        }
      }
      return imgData;
    }

    function render() {
      var spec = SIZES[sizeEl.value] || SIZES['1inch'];
      var w = spec.w, h = spec.h;
      var tol = Number(tolEl.value) || 36;
      var zoom = (Number(zoomEl.value) || 100) / 100;
      var shiftY = Number(shiftYEl.value) || 0;

      if (tolVal) tolVal.textContent = String(tol);
      if (zoomVal) zoomVal.textContent = Math.round(zoom * 100) + '%';
      if (shiftYVal) shiftYVal.textContent = (shiftY > 0 ? '+' : '') + shiftY + '%';

      if (!loadedImg) {
        drawPlaceholder(w, h);
        return;
      }

      canvas.width = w;
      canvas.height = h;
      var bgChoice = bgEl.value;
      ctx.fillStyle = bgChoice === 'original' ? '#FFFFFF' : bgChoice;
      ctx.fillRect(0, 0, w, h);

      var iw = loadedImg.naturalWidth || loadedImg.width;
      var ih = loadedImg.naturalHeight || loadedImg.height;
      var coverScale = Math.max(w / iw, h / ih) * zoom;
      var dw = iw * coverScale;
      var dh = ih * coverScale;
      var dx = (w - dw) / 2;
      var dy = (h - dh) / 2 + (shiftY / 100) * h;

      ctx.drawImage(loadedImg, dx, dy, dw, dh);

      if (bgChoice !== 'original') {
        var imgData = ctx.getImageData(0, 0, w, h);
        replaceBackgroundBfs(imgData, hexToRgb(bgChoice), tol);
        ctx.putImageData(imgData, 0, 0);
      }

      if (statusEl) {
        statusEl.textContent = spec.label + ' · 纯本地实时渲染完成（如需加防盗水印，导出后可直接前往防盗水印工具）';
      }
    }

    function loadFile(file) {
      if (!file || !/^image\//.test(file.type)) {
        showToast('请选择有效的 JPG / PNG / WebP 人像照片');
        return;
      }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        loadedImg = img;
        loadedName = file.name.replace(/\.[^.]+$/, '');
        render();
        showToast('证件照已载入，可自由切换尺寸与底色');
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        showToast('图片读取失败');
      };
      img.src = url;
    }

    fileInput.addEventListener('change', function (e) {
      if (e.target.files && e.target.files[0]) loadFile(e.target.files[0]);
      e.target.value = '';
    });

    ['dragenter', 'dragover'].forEach(function (ev) {
      dropzone.addEventListener(ev, function (e) { e.preventDefault(); dropzone.classList.add('is-dragover'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      dropzone.addEventListener(ev, function (e) { e.preventDefault(); dropzone.classList.remove('is-dragover'); });
    });
    dropzone.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files[0]) loadFile(e.dataTransfer.files[0]);
    });

    document.addEventListener('paste', function (e) {
      var items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (var i = 0; i < items.length; i++) {
        if (items[i].type && items[i].type.indexOf('image/') === 0) {
          var f = items[i].getAsFile();
          if (f) { e.preventDefault(); loadFile(f); return; }
        }
      }
    });

    document.querySelectorAll('[data-bg-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        bgEl.value = btn.getAttribute('data-bg-preset');
        render();
      });
    });

    [sizeEl, bgEl, tolEl, zoomEl, shiftYEl].forEach(function (el) {
      el.addEventListener('input', render);
      el.addEventListener('change', render);
    });

    if (resetPosBtn) {
      resetPosBtn.addEventListener('click', function () {
        zoomEl.value = 100;
        shiftYEl.value = 0;
        tolEl.value = 36;
        render();
      });
    }

    downloadBtn.addEventListener('click', function () {
      render();
      var mime = formatEl.value || 'image/jpeg';
      var ext = mime === 'image/png' ? 'png' : 'jpg';
      var a = document.createElement('a');
      a.href = canvas.toDataURL(mime, 0.94);
      a.download = loadedName + '-' + sizeEl.value + '.' + ext;
      a.click();
      showToast('已导出标准证件照 ' + ext.toUpperCase());
    });

    render();
  }

  initIdPhoto();
})();
