/* Shared client-side Image Compressor & Share Helpers for main.d3m021i1p92bhz.amplifyapp.com */
(function (global) {
  'use strict';

  function formatBytes(bytes) {
    if (!bytes || bytes < 1024) return (bytes || 0) + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function compressImageFile(file, opts) {
    return new Promise(function (resolve, reject) {
      var quality = Math.min(0.98, Math.max(0.2, Number(opts.quality) || 0.8));
      var format = opts.format || 'image/webp';
      var maxWidth = Number(opts.maxWidth) || 0;

      var objectUrl = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;
          if (maxWidth > 0 && w > maxWidth) {
            h = Math.round((h * maxWidth) / w);
            w = maxWidth;
          }
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          if (format === 'image/jpeg') {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, w, h);
          }
          ctx.drawImage(img, 0, 0, w, h);
          URL.revokeObjectURL(objectUrl);

          canvas.toBlob(function (blob) {
            if (!blob) {
              reject(new Error('浏览器无法导出该图片格式'));
              return;
            }
            var ext = format === 'image/png' ? 'png' : (format === 'image/jpeg' ? 'jpg' : 'webp');
            var baseName = file.name.replace(/\.[^.]+$/, '');
            resolve({
              name: baseName + '-compressed.' + ext,
              origName: file.name,
              origSize: file.size,
              newSize: blob.size,
              width: w,
              height: h,
              blob: blob,
              url: URL.createObjectURL(blob)
            });
          }, format, format === 'image/png' ? undefined : quality);
        } catch (err) {
          URL.revokeObjectURL(objectUrl);
          reject(err);
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('无法读取图片文件：' + file.name));
      };
      img.src = objectUrl;
    });
  }

  function mountImageCompressor(rootEl, notify) {
    if (!rootEl) return;
    var dropzone = rootEl.querySelector('[data-img-drop]');
    var fileInput = rootEl.querySelector('[data-img-input]');
    var formatEl = rootEl.querySelector('[data-img-format]');
    var qualityEl = rootEl.querySelector('[data-img-quality]');
    var qualityVal = rootEl.querySelector('[data-img-quality-val]');
    var maxWEl = rootEl.querySelector('[data-img-maxw]');
    var listEl = rootEl.querySelector('[data-img-list]');
    var summaryEl = rootEl.querySelector('[data-img-summary]');
    var clearBtn = rootEl.querySelector('[data-img-clear]');
    var downloadAllBtn = rootEl.querySelector('[data-img-download-all]');

    var sourceFiles = [];
    var results = [];

    function revokeResults() {
      results.forEach(function (r) { if (r.url) URL.revokeObjectURL(r.url); });
      results = [];
    }

    function renderList() {
      listEl.innerHTML = '';
      if (results.length === 0) {
        summaryEl.textContent = '支持批量拖入或 Ctrl+V 粘贴 JPG / PNG / WebP，纯本地浏览器压缩，图片绝不上传服务器。';
        if (clearBtn) clearBtn.hidden = true;
        if (downloadAllBtn) downloadAllBtn.hidden = true;
        return;
      }
      if (clearBtn) clearBtn.hidden = false;
      if (downloadAllBtn) downloadAllBtn.hidden = results.length < 2;
      var totalOrig = 0;
      var totalNew = 0;
      results.forEach(function (r, idx) {
        totalOrig += r.origSize;
        totalNew += r.newSize;
        var saved = r.origSize > 0 ? Math.round((1 - r.newSize / r.origSize) * 100) : 0;
        var savedLabel = saved >= 0 ? ('节省 ' + saved + '%') : ('增大 ' + Math.abs(saved) + '%');

        var item = document.createElement('li');
        item.className = 'img-result-item';
        item.innerHTML =
          '<img class="img-thumb" src="' + r.url + '" alt="' + escapeHtml(r.origName) + '">' +
          '<div class="img-meta">' +
            '<strong class="img-name">' + escapeHtml(r.name) + '</strong>' +
            '<span class="helper-text tnum">' + r.width + '×' + r.height + ' · ' + formatBytes(r.origSize) + ' → ' + formatBytes(r.newSize) + '（' + savedLabel + '）</span>' +
          '</div>' +
          '<a class="btn-primary" href="' + r.url + '" download="' + escapeHtml(r.name) + '">下载</a>';
        listEl.appendChild(item);
      });
      var totalSaved = totalOrig > 0 ? Math.round((1 - totalNew / totalOrig) * 100) : 0;
      summaryEl.textContent = '已处理 ' + results.length + ' 张图片：' + formatBytes(totalOrig) + ' → ' + formatBytes(totalNew) + '（总体节省 ' + totalSaved + '%）';
    }

    function processAll() {
      if (sourceFiles.length === 0) return;
      var opts = {
        format: formatEl.value,
        quality: Number(qualityEl.value) / 100,
        maxWidth: Number(maxWEl.value) || 0
      };
      summaryEl.textContent = '正在本地压缩 ' + sourceFiles.length + ' 张图片……';
      Promise.all(sourceFiles.map(function (f) { return compressImageFile(f, opts); }))
        .then(function (out) {
          revokeResults();
          results = out;
          renderList();
          if (notify) notify('已完成 ' + out.length + ' 张图片本地压缩');
        })
        .catch(function (err) {
          summaryEl.textContent = err.message || '图片处理失败';
        });
    }

    function addFiles(fileList) {
      var imgs = Array.from(fileList || []).filter(function (f) { return /^image\//.test(f.type); });
      if (imgs.length === 0) {
        if (notify) notify('请选择 JPG、PNG 或 WebP 图片文件');
        return;
      }
      sourceFiles = sourceFiles.concat(imgs).slice(0, 20);
      processAll();
    }

    fileInput.addEventListener('change', function (e) {
      addFiles(e.target.files);
      e.target.value = '';
    });

    ['dragenter', 'dragover'].forEach(function (ev) {
      dropzone.addEventListener(ev, function (e) {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      dropzone.addEventListener(ev, function (e) {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
      });
    });
    dropzone.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files);
    });

    qualityEl.addEventListener('input', function () {
      qualityVal.textContent = qualityEl.value + '%';
    });
    qualityEl.addEventListener('change', processAll);
    formatEl.addEventListener('change', processAll);
    maxWEl.addEventListener('change', processAll);

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        sourceFiles = [];
        revokeResults();
        renderList();
      });
    }

    if (downloadAllBtn) {
      downloadAllBtn.addEventListener('click', function () {
        results.forEach(function (r, idx) {
          setTimeout(function () {
            var a = document.createElement('a');
            a.href = r.url;
            a.download = r.name;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
          }, idx * 140);
        });
        if (notify) notify('已触发全部 ' + results.length + ' 张压缩图片下载');
      });
    }

    // Support Ctrl+V / Cmd+V clipboard screenshot paste when compressor panel is visible
    document.addEventListener('paste', function (e) {
      if (rootEl.hidden || rootEl.offsetParent === null) return;
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      var items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      var pasted = [];
      for (var i = 0; i < items.length; i++) {
        if (items[i].type && items[i].type.indexOf('image/') === 0) {
          var f = items[i].getAsFile();
          if (f) pasted.push(f);
        }
      }
      if (pasted.length > 0) {
        e.preventDefault();
        addFiles(pasted);
      }
    });
  }

  global.ZizaiExtra = {
    mountImageCompressor: mountImageCompressor,
    formatBytes: formatBytes
  };
})(window);
