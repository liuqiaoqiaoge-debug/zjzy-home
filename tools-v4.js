/* Viral & High-Search Client-Side Tools Engine (v4) for main.d3m021i1p92bhz.amplifyapp.com
   1. Privacy ID/Photo Watermark (Canvas)
   2. Text-to-Share-Card PNG Generator (Xiaohongshu 3:4 / Square 1:1 / Wide 16:9)
   3. Compound Interest & Mortgage Calculator
   4. Local Line-by-Line Text Diff Comparator
   5. Color Palette & WCAG Contrast Checker
*/
(function (global) {
  'use strict';

  function $(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.hidden = true; }, 2400);
  }

  /* =========================================================
     1. Privacy ID & Photo Watermark Tool
     ========================================================= */
  function initWatermarkTool() {
    var canvas = $('wmCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var fileInput = $('wmFileInput');
    var dropzone = $('wmDropzone');
    var textEl = $('wmText');
    var colorEl = $('wmColor');
    var opacityEl = $('wmOpacity');
    var sizeEl = $('wmSize');
    var angleEl = $('wmAngle');
    var gapEl = $('wmGap');
    var formatEl = $('wmFormat');
    var statusEl = $('wmStatus');
    var downloadBtn = $('wmDownloadBtn');

    var loadedImg = null;
    var loadedName = 'watermarked-image';
    var nowDt = new Date();
    var todayIso = nowDt.getFullYear() + '-' + String(nowDt.getMonth() + 1).padStart(2, '0') + '-' + String(nowDt.getDate()).padStart(2, '0');
    if (textEl && textEl.value === '仅供办理 XX 业务使用，他用无效') {
      textEl.value = '仅供办理 XX 业务使用，' + todayIso + '，他用无效';
    }

    function drawPlaceholder() {
      canvas.width = 900;
      canvas.height = 560;
      ctx.fillStyle = '#F6F5F0';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#DCDCD3';
      ctx.lineWidth = 3;
      ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);
      ctx.fillStyle = '#525B55';
      ctx.font = '600 26px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('示例画布：上传证件照或图片后自动替换', canvas.width / 2, canvas.height / 2 - 10);
      ctx.font = '400 18px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.fillText('100% 在当前浏览器离线处理，图片绝不上传任何服务器', canvas.width / 2, canvas.height / 2 + 28);
      ctx.textAlign = 'left';
    }

    function renderWatermark() {
      if (loadedImg) {
        canvas.width = loadedImg.naturalWidth || loadedImg.width;
        canvas.height = loadedImg.naturalHeight || loadedImg.height;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(loadedImg, 0, 0, canvas.width, canvas.height);
      } else {
        drawPlaceholder();
      }

      var text = (textEl.value || '').trim() || '仅供办理业务使用，他用无效';
      var opacity = (Number(opacityEl.value) || 28) / 100;
      var baseScale = Math.max(0.6, canvas.width / 900);
      var fontSize = Math.round((Number(sizeEl.value) || 24) * baseScale);
      var angleDeg = Number(angleEl.value);
      if (isNaN(angleDeg)) angleDeg = -28;
      var gap = Math.round((Number(gapEl.value) || 160) * baseScale);

      $('wmOpacityVal').textContent = Math.round(opacity * 100) + '%';
      $('wmSizeVal').textContent = sizeEl.value + 'px';
      $('wmAngleVal').textContent = angleDeg + '°';
      $('wmGapVal').textContent = gapEl.value + 'px';

      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = colorEl.value || '#171C18';
      ctx.font = '600 ' + fontSize + 'px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.textBaseline = 'middle';

      var diag = Math.hypot(canvas.width, canvas.height);
      var textWidth = Math.max(fontSize * 4, ctx.measureText(text).width);
      var stepX = textWidth + gap;
      var stepY = fontSize * 2.2 + gap * 0.65;

      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((angleDeg * Math.PI) / 180);

      for (var y = -diag; y <= diag; y += stepY) {
        var rowShift = (Math.round(y / stepY) % 2 === 0) ? 0 : stepX * 0.5;
        for (var x = -diag; x <= diag; x += stepX) {
          ctx.fillText(text, x + rowShift, y);
        }
      }
      ctx.restore();
    }

    function loadFile(file) {
      if (!file || !/^image\//.test(file.type)) {
        showToast('请选择有效的 JPG / PNG / WebP 图片');
        return;
      }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        loadedImg = img;
        loadedName = file.name.replace(/\.[^.]+$/, '');
        statusEl.textContent = '已载入「' + file.name + '」（' + img.naturalWidth + '×' + img.naturalHeight + '），可随时调整水印参数并导出。';
        renderWatermark();
        showToast('图片已本地载入');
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

    document.querySelectorAll('[data-wm-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var preset = btn.dataset.wmPreset || '';
        if (preset.indexOf('，他用无效') !== -1 && preset.indexOf(todayIso) === -1) {
          preset = preset.replace('，他用无效', '，' + todayIso + '，他用无效');
        }
        textEl.value = preset;
        renderWatermark();
      });
    });

    document.addEventListener('paste', function (e) {
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      var items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (var i = 0; i < items.length; i++) {
        if (items[i].type && items[i].type.indexOf('image/') === 0) {
          var f = items[i].getAsFile();
          if (f) {
            e.preventDefault();
            loadFile(f);
            return;
          }
        }
      }
    });

    [textEl, colorEl, opacityEl, sizeEl, angleEl, gapEl].forEach(function (el) {
      el.addEventListener('input', renderWatermark);
    });

    downloadBtn.addEventListener('click', function () {
      renderWatermark();
      var mime = formatEl.value || 'image/jpeg';
      var ext = mime === 'image/png' ? 'png' : 'jpg';
      var a = document.createElement('a');
      a.href = canvas.toDataURL(mime, 0.92);
      a.download = loadedName + '-watermark.' + ext;
      a.click();
      showToast('已导出带水印图片');
    });

    renderWatermark();
  }

  /* =========================================================
     2. Text-to-Share-Card PNG Generator (Xiaohongshu / Moments)
     ========================================================= */
  function initTextCardTool() {
    var canvas = $('cardCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var titleEl = $('cardTitleInput');
    var bodyEl = $('cardBodyInput');
    var authorEl = $('cardAuthorInput');
    var ratioEl = $('cardRatio');
    var themeEl = $('cardTheme');
    var fontSizeEl = $('cardFontSize');
    var fontSizeValEl = $('cardFontSizeVal');
    var badgeCheck = $('cardShowBrand');
    var copyImgBtn = $('cardCopyImgBtn');
    var downloadBtn = $('cardDownloadBtn');

    var THEMES = {
      paper: { bg: '#F6F5F0', card: '#FFFFFF', border: '#DCDCD3', title: '#171C18', body: '#2E3630', muted: '#606B64', accent: '#1E5641' },
      moss: { bg: '#153A2C', card: '#1B4938', border: '#2A634E', title: '#F6F5F0', body: '#DCE8E2', muted: '#9FC0B2', accent: '#7CE0B6' },
      ink: { bg: '#111513', card: '#1A201D', border: '#2D3731', title: '#F3F5F2', body: '#CFD6D1', muted: '#8E9992', accent: '#44A87E' },
      amber: { bg: '#FBF3E4', card: '#FFFDF8', border: '#E8D6B7', title: '#2B1F12', body: '#493725', muted: '#8A7055', accent: '#B45309' }
    };

    var RATIOS = {
      '3:4': [1080, 1440],
      '1:1': [1080, 1080],
      '16:9': [1280, 720]
    };

    function wrapLines(text, maxWidth, font) {
      ctx.font = font;
      var paragraphs = String(text || '').replace(/\r\n/g, '\n').split('\n');
      var lines = [];
      paragraphs.forEach(function (para) {
        if (!para.trim()) {
          lines.push('');
          return;
        }
        var current = '';
        for (var i = 0; i < para.length; i++) {
          var ch = para[i];
          var test = current + ch;
          if (ctx.measureText(test).width > maxWidth && current.length > 0) {
            lines.push(current);
            current = ch;
          } else {
            current = test;
          }
        }
        if (current) lines.push(current);
      });
      return lines;
    }

    function drawRoundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function renderCard() {
      var dims = RATIOS[ratioEl.value] || RATIOS['3:4'];
      var W = dims[0];
      var H = dims[1];
      var t = THEMES[themeEl.value] || THEMES.paper;

      canvas.width = W;
      canvas.height = H;

      ctx.fillStyle = t.bg;
      ctx.fillRect(0, 0, W, H);

      var pad = Math.round(W * 0.075);
      var cardX = pad;
      var cardY = pad;
      var cardW = W - pad * 2;
      var cardH = H - pad * 2;

      drawRoundRect(cardX, cardY, cardW, cardH, 32);
      ctx.fillStyle = t.card;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = t.border;
      ctx.stroke();

      var innerPad = Math.round(cardW * 0.085);
      var contentX = cardX + innerPad;
      var contentW = cardW - innerPad * 2;
      var curY = cardY + innerPad;

      // Accent top bar
      ctx.fillStyle = t.accent;
      ctx.fillRect(contentX, curY, 64, 7);
      curY += 46;

      var titleText = (titleEl.value || '').trim();
      if (titleText) {
        var titleSize = ratioEl.value === '16:9' ? 46 : 54;
        var titleFont = '700 ' + titleSize + 'px "PingFang SC","Microsoft YaHei",sans-serif';
        var titleLines = wrapLines(titleText, contentW, titleFont).slice(0, 3);
        ctx.fillStyle = t.title;
        ctx.font = titleFont;
        ctx.textBaseline = 'top';
        titleLines.forEach(function (line) {
          ctx.fillText(line, contentX, curY);
          curY += Math.round(titleSize * 1.32);
        });
        curY += 20;
      }

      var bodyText = (bodyEl.value || '').trim();
      var baseBodySize = fontSizeEl ? (Number(fontSizeEl.value) || 35) : 35;
      if (fontSizeValEl) fontSizeValEl.textContent = baseBodySize + 'px';
      var bodySize = ratioEl.value === '16:9' ? Math.max(22, baseBodySize - 4) : baseBodySize;
      var bodyFont = '400 ' + bodySize + 'px "PingFang SC","Microsoft YaHei",sans-serif';
      var lineH = Math.round(bodySize * 1.65);
      var footerReserve = 100;
      var maxBodyY = cardY + cardH - innerPad - footerReserve;

      ctx.fillStyle = t.body;
      ctx.font = bodyFont;
      ctx.textBaseline = 'top';
      var bodyLines = wrapLines(bodyText, contentW, bodyFont);
      for (var i = 0; i < bodyLines.length; i++) {
        if (curY + lineH > maxBodyY) break;
        if (bodyLines[i] === '') {
          curY += Math.round(lineH * 0.55);
        } else {
          ctx.fillText(bodyLines[i], contentX, curY);
          curY += lineH;
        }
      }

      // Footer divider & signature
      var footY = cardY + cardH - innerPad - 36;
      ctx.strokeStyle = t.border;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(contentX, footY - 26);
      ctx.lineTo(contentX + contentW, footY - 26);
      ctx.stroke();

      ctx.font = '500 24px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.fillStyle = t.muted;
      ctx.textAlign = 'left';
      ctx.fillText((authorEl.value || '').trim() || '摘录与笔记', contentX, footY);

      if (badgeCheck.checked) {
        ctx.textAlign = 'right';
        ctx.fillStyle = t.accent;
        ctx.fillText('自在小站 · main.d3m021i1p92bhz.amplifyapp.com', contentX + contentW, footY);
      }
      ctx.textAlign = 'left';
    }

    [titleEl, bodyEl, authorEl, ratioEl, themeEl, fontSizeEl, badgeCheck].filter(Boolean).forEach(function (el) {
      el.addEventListener('input', renderCard);
      el.addEventListener('change', renderCard);
    });

    if (copyImgBtn) {
      copyImgBtn.addEventListener('click', function () {
        renderCard();
        if (!navigator.clipboard || !window.ClipboardItem) {
          showToast('当前浏览器不支持直接复制图片，请点「下载高清 PNG」');
          return;
        }
        canvas.toBlob(function (blob) {
          if (!blob) return;
          navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
            .then(function () { showToast('已复制高清卡片图片，可直接 Ctrl+V 粘贴到微信/小红书'); })
            .catch(function () { showToast('复制图片被浏览器拦截，请改点「下载高清 PNG」'); });
        }, 'image/png');
      });
    }

    downloadBtn.addEventListener('click', function () {
      renderCard();
      var a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'zjzy-card-' + ratioEl.value.replace(':', 'x') + '.png';
      a.click();
      showToast('已下载高清卡片 PNG');
    });

    renderCard();
  }

  /* =========================================================
     3. Compound Interest & Mortgage Calculator
     ========================================================= */
  function initCalculatorTool() {
    var compForm = $('compoundCalc');
    if (!compForm) return;

    function fmtMoney(n) {
      return '¥' + Math.round(n).toLocaleString('zh-CN');
    }

    function calcCompound() {
      var init = Math.max(0, Number($('cpInit').value) || 0);
      var monthly = Math.max(0, Number($('cpMonthly').value) || 0);
      var rate = Math.max(0, Number($('cpRate').value) || 0) / 100;
      var years = Math.min(60, Math.max(1, Number($('cpYears').value) || 10));

      var r = rate / 12;
      var balance = init;
      var principal = init;
      var rows = [];

      for (var y = 1; y <= years; y++) {
        for (var m = 0; m < 12; m++) {
          balance = balance * (1 + r) + monthly;
          principal += monthly;
        }
        if (y === 1 || y === 3 || y === 5 || y % 5 === 0 || y === years) {
          rows.push({ year: y, principal: principal, profit: balance - principal, total: balance });
        }
      }

      var profit = balance - principal;
      $('cpTotalOut').textContent = fmtMoney(balance);
      $('cpPrincipalOut').textContent = fmtMoney(principal);
      $('cpProfitOut').textContent = fmtMoney(profit);

      var tbody = $('cpTableBody');
      tbody.innerHTML = rows.map(function (row) {
        return '<tr><td class="tnum">第 ' + row.year + ' 年</td><td class="tnum">' + fmtMoney(row.principal) + '</td><td class="tnum">' + fmtMoney(row.profit) + '</td><td class="tnum"><strong>' + fmtMoney(row.total) + '</strong></td></tr>';
      }).join('');
    }

    ['cpInit', 'cpMonthly', 'cpRate', 'cpYears'].forEach(function (id) {
      $(id).addEventListener('input', calcCompound);
    });
    calcCompound();

    function calcSingleLoan(principal, months, annualRate) {
      if (principal <= 0) return { monthlyEq: 0, interestEq: 0, firstMonthEp: 0, monthlyDrop: 0, interestEp: 0 };
      var r = annualRate / 12;
      var monthlyEq, interestEq;
      if (r === 0) {
        monthlyEq = principal / months;
        interestEq = 0;
      } else {
        var pow = Math.pow(1 + r, months);
        monthlyEq = (principal * r * pow) / (pow - 1);
        interestEq = monthlyEq * months - principal;
      }
      var monthlyPrin = principal / months;
      var firstMonthEp = monthlyPrin + principal * r;
      var monthlyDrop = monthlyPrin * r;
      var interestEp = (months + 1) * principal * r / 2;
      return { monthlyEq: monthlyEq, interestEq: interestEq, firstMonthEp: firstMonthEp, monthlyDrop: monthlyDrop, interestEp: interestEp };
    }

    function calcMortgage() {
      var rawLoan = String($('mgAmount').value || '').trim();
      var loanWan = rawLoan === '' ? 0 : Math.max(0, Number(rawLoan) || 0);
      var rawFund = $('mgFundAmount') ? String($('mgFundAmount').value || '').trim() : '0';
      var fundWan = rawFund === '' ? 0 : Math.max(0, Number(rawFund) || 0);
      var years = Math.min(40, Math.max(1, Number($('mgYears').value) || 30));
      var rawRate = String($('mgRate').value || '').trim();
      var annualRate = (rawRate === '' ? 3.1 : Math.max(0, Number(rawRate))) / 100;
      var rawFundRate = $('mgFundRate') ? String($('mgFundRate').value || '').trim() : '2.6';
      var fundRate = (rawFundRate === '' ? 2.6 : Math.max(0, Number(rawFundRate))) / 100;
      var months = years * 12;

      var comm = calcSingleLoan(loanWan * 10000, months, annualRate);
      var fund = calcSingleLoan(fundWan * 10000, months, fundRate);

      var monthlyEq = comm.monthlyEq + fund.monthlyEq;
      var interestEq = comm.interestEq + fund.interestEq;
      var firstMonthEp = comm.firstMonthEp + fund.firstMonthEp;
      var monthlyDrop = comm.monthlyDrop + fund.monthlyDrop;
      var interestEp = comm.interestEp + fund.interestEp;

      $('mgEqMonth').textContent = fmtMoney(monthlyEq);
      $('mgEqInterest').textContent = fmtMoney(interestEq);
      $('mgEpFirst').textContent = fmtMoney(firstMonthEp);
      $('mgEpDrop').textContent = '每月递减约 ' + fmtMoney(monthlyDrop);
      $('mgEpInterest').textContent = fmtMoney(interestEp);
      $('mgSaveDiff').textContent = fmtMoney(Math.max(0, interestEq - interestEp));

      // Prepayment PK (Shorten Term vs Lower Monthly Payment)
      if ($('ppRemainWan')) {
        var remPrin = Math.max(1, Number($('ppRemainWan').value) || 80) * 10000;
        var remMonths = Math.min(40, Math.max(1, Number($('ppRemainYears').value) || 20)) * 12;
        var prepay = Math.min(remPrin, Math.max(0, Number($('ppPrepayWan').value) || 0) * 10000);
        var r = annualRate / 12;
        var orig = calcSingleLoan(remPrin, remMonths, annualRate);
        var newPrin = Math.max(0, remPrin - prepay);

        // Option B: Keep term, lower monthly payment
        var lower = calcSingleLoan(newPrin, remMonths, annualRate);
        var saveLower = Math.max(0, orig.interestEq - lower.interestEq);

        // Option A: Keep monthly payment, shorten term
        var saveShort = saveLower;
        var monthsCut = 0;
        if (newPrin <= 0) {
          saveShort = orig.interestEq;
          monthsCut = remMonths;
        } else if (r > 0 && orig.monthlyEq > newPrin * r) {
          var newMonths = Math.ceil(Math.log(orig.monthlyEq / (orig.monthlyEq - newPrin * r)) / Math.log(1 + r));
          newMonths = Math.min(remMonths, Math.max(1, newMonths));
          var totalPaidShort = orig.monthlyEq * newMonths;
          var intShort = Math.max(0, totalPaidShort - newPrin);
          saveShort = Math.max(0, orig.interestEq - intShort);
          monthsCut = Math.max(0, remMonths - newMonths);
        } else if (r === 0) {
          monthsCut = Math.round(prepay / (orig.monthlyEq || 1));
          saveShort = 0;
        }

        $('ppSaveShort').textContent = fmtMoney(saveShort);
        $('ppMonthsCut').textContent = '可提前约 ' + monthsCut + ' 个月（' + (monthsCut / 12).toFixed(1) + ' 年）还清';
        $('ppSaveLower').textContent = fmtMoney(saveLower);
        $('ppNewMonth').textContent = '新月供约 ' + fmtMoney(lower.monthlyEq) + '/月';
        $('ppExtraDiff').textContent = fmtMoney(Math.max(0, saveShort - saveLower));
      }
    }

    ['mgAmount', 'mgFundAmount', 'mgYears', 'mgRate', 'mgFundRate', 'ppRemainWan', 'ppRemainYears', 'ppPrepayWan'].forEach(function (id) {
      if ($(id)) $(id).addEventListener('input', calcMortgage);
    });
    calcMortgage();

    // Real Hourly Wage Calculator
    function calcHourlyWage() {
      if (!$('hrMonthlyPay')) return;
      var pay = Math.max(0, Number($('hrMonthlyPay').value) || 0);
      var days = Math.max(1, Number($('hrWorkDays').value) || 21.75);
      var workH = Math.max(0.5, Number($('hrDailyHours').value) || 9);
      var commuteH = Math.max(0, Number($('hrCommuteHours').value) || 0);
      var workMonth = days * workH;
      var commuteMonth = days * commuteH;
      var totalH = workMonth + commuteMonth;
      var realWage = totalH > 0 ? pay / totalH : 0;
      var nomWage = workMonth > 0 ? pay / workMonth : 0;
      var dailyWage = pay / days;

      $('hrRealWage').textContent = '¥' + realWage.toFixed(1) + '/时';
      $('hrNominalWage').textContent = '不含通勤时薪 ¥' + nomWage.toFixed(1) + '/时';
      $('hrTotalHours').textContent = Math.round(totalH) + ' 小时';
      $('hrCommuteMonth').textContent = '其中通勤占 ' + Math.round(commuteMonth) + ' 小时';
      $('hrDailyWage').textContent = fmtMoney(dailyWage) + '/天';
      $('hrPerMin').textContent = '每分钟约 ¥' + (realWage / 60).toFixed(2);
    }

    ['hrMonthlyPay', 'hrWorkDays', 'hrDailyHours', 'hrCommuteHours'].forEach(function (id) {
      if ($(id)) $(id).addEventListener('input', calcHourlyWage);
    });
    calcHourlyWage();
  }

  /* =========================================================
     4. Local Line-by-Line Text Diff Comparator (LCS)
     ========================================================= */
  function initTextDiffTool() {
    var leftEl = $('diffLeft');
    if (!leftEl) return;
    var rightEl = $('diffRight');
    var outEl = $('diffOutput');
    var statEl = $('diffStats');

    function computeDiff() {
      var a = leftEl.value.replace(/\r\n/g, '\n').split('\n');
      var b = rightEl.value.replace(/\r\n/g, '\n').split('\n');
      var m = a.length, n = b.length;

      if (m * n > 250000) {
        outEl.innerHTML = '<p class="helper-text">文本行数较多，请拆分为 500 行以内进行精确对比。</p>';
        return;
      }

      var dp = Array.from({ length: m + 1 }, function () { return new Int32Array(n + 1); });
      for (var i = m - 1; i >= 0; i--) {
        for (var j = n - 1; j >= 0; j--) {
          if (a[i] === b[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
          else dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
        }
      }

      var rows = [];
      var added = 0, removed = 0, same = 0;
      var x = 0, y = 0;
      while (x < m && y < n) {
        if (a[x] === b[y]) {
          rows.push({ type: 'same', lineA: x + 1, lineB: y + 1, text: a[x] });
          same++; x++; y++;
        } else if (dp[x + 1][y] >= dp[x][y + 1]) {
          rows.push({ type: 'del', lineA: x + 1, lineB: '', text: a[x] });
          removed++; x++;
        } else {
          rows.push({ type: 'add', lineA: '', lineB: y + 1, text: b[y] });
          added++; y++;
        }
      }
      while (x < m) { rows.push({ type: 'del', lineA: x + 1, lineB: '', text: a[x++] }); removed++; }
      while (y < n) { rows.push({ type: 'add', lineA: '', lineB: y + 1, text: b[y++] }); added++; }

      statEl.textContent = '相同 ' + same + ' 行 · 新增 ' + added + ' 行 · 删除 ' + removed + ' 行';
      outEl.innerHTML = rows.map(function (r) {
        var sign = r.type === 'add' ? '+' : (r.type === 'del' ? '-' : ' ');
        return '<div class="diff-row diff-' + r.type + '">' +
          '<span class="diff-num tnum">' + r.lineA + '</span>' +
          '<span class="diff-num tnum">' + r.lineB + '</span>' +
          '<span class="diff-sign">' + sign + '</span>' +
          '<span class="diff-code">' + escapeHtml(r.text) + '</span>' +
        '</div>';
      }).join('');
    }

    $('diffRunBtn').addEventListener('click', computeDiff);
    $('diffSwapBtn').addEventListener('click', function () {
      var tmp = leftEl.value;
      leftEl.value = rightEl.value;
      rightEl.value = tmp;
      computeDiff();
    });
    $('diffClearBtn').addEventListener('click', function () {
      leftEl.value = '';
      rightEl.value = '';
      computeDiff();
    });
    leftEl.addEventListener('input', computeDiff);
    rightEl.addEventListener('input', computeDiff);
    computeDiff();
  }

  /* =========================================================
     5. Color Palette & WCAG Contrast Checker
     ========================================================= */
  function initColorTool() {
    var fgEl = $('clrFg');
    if (!fgEl) return;
    var bgEl = $('clrBg');
    var fgHex = $('clrFgHex');
    var bgHex = $('clrBgHex');
    var preview = $('clrPreview');

    function hexToRgb(hex) {
      var c = (hex || '').replace('#', '').trim();
      if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
      if (!/^[0-9a-fA-F]{6}$/.test(c)) return null;
      return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
    }

    function rgbToHsl(r, g, b) {
      r /= 255; g /= 255; b /= 255;
      var max = Math.max(r, g, b), min = Math.min(r, g, b);
      var h = 0, s = 0, l = (max + min) / 2;
      if (max !== min) {
        var d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h /= 6;
      }
      return 'hsl(' + Math.round(h * 360) + ', ' + Math.round(s * 100) + '%, ' + Math.round(l * 100) + '%)';
    }

    function luminance(rgb) {
      var a = rgb.map(function (v) {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
    }

    function updateColor() {
      var fg = hexToRgb(fgEl.value);
      var bg = hexToRgb(bgEl.value);
      if (!fg || !bg) return;

      fgHex.value = fgEl.value.toUpperCase();
      bgHex.value = bgEl.value.toUpperCase();
      $('clrFgCodes').textContent = 'rgb(' + fg.join(', ') + ') · ' + rgbToHsl(fg[0], fg[1], fg[2]);
      $('clrBgCodes').textContent = 'rgb(' + bg.join(', ') + ') · ' + rgbToHsl(bg[0], bg[1], bg[2]);

      var l1 = luminance(fg);
      var l2 = luminance(bg);
      var ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      $('clrRatio').textContent = ratio.toFixed(2) + ' : 1';
      $('clrGrade').textContent = ratio >= 7 ? 'AAA 极佳可读' : (ratio >= 4.5 ? 'AA 正文达标' : (ratio >= 3 ? '仅大字号达标' : '对比度不足，建议调深文字或调亮背景'));

      preview.style.color = fgEl.value;
      preview.style.backgroundColor = bgEl.value;
    }

    fgEl.addEventListener('input', updateColor);
    bgEl.addEventListener('input', updateColor);
    function normalizeHex6(hex) {
      var c = (hex || '').replace('#', '').trim();
      if (c.length === 3 && /^[0-9a-fA-F]{3}$/.test(c)) {
        c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
      }
      return /^[0-9a-fA-F]{6}$/.test(c) ? ('#' + c.toUpperCase()) : null;
    }

    fgHex.addEventListener('change', function () { var h = normalizeHex6(fgHex.value); if (h) { fgEl.value = h; updateColor(); } });
    bgHex.addEventListener('change', function () { var h = normalizeHex6(bgHex.value); if (h) { bgEl.value = h; updateColor(); } });

    document.querySelectorAll('[data-palette-pair]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pair = btn.dataset.palettePair.split(',');
        fgEl.value = pair[0];
        bgEl.value = pair[1];
        updateColor();
        showToast('已套用配色方案');
      });
    });

    $('clrSwapBtn').addEventListener('click', function () {
      var tmp = fgEl.value;
      fgEl.value = bgEl.value;
      bgEl.value = tmp;
      updateColor();
    });

    updateColor();
  }

  initWatermarkTool();
  initTextCardTool();
  initCalculatorTool();
  initTextDiffTool();
  initColorTool();
})(window);
