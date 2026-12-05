/* 2026 China National Subsidy, Tax Deduction & Cash Benefit Self-Test Calculator (v7) */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }

  function fmt(n) {
    return '¥' + Math.round(n).toLocaleString('zh-CN');
  }

  function initSubsidyCalc() {
    var root = $('subsidyCalcRoot');
    if (!root) return;

    function calculate() {
      var taxRate = Number($('subTaxRate').value) || 0.1;

      // 1. Annual special additional deductions (monthly * 12 or fixed annual)
      var deductAnnual = 0;
      var rentTier = Number($('subRent').value) || 0;
      var hasMortgage = $('subMortgage').checked;
      // Note: Rent and Mortgage cannot be claimed simultaneously; pick higher if user checked both
      if (rentTier > 0 && hasMortgage) {
        deductAnnual += Math.max(rentTier, 1000) * 12;
        $('subHousingHint').textContent = '提示：租房与首套房贷不可同时扣除，已自动按更高一档计算。';
      } else {
        deductAnnual += (rentTier + (hasMortgage ? 1000 : 0)) * 12;
        $('subHousingHint').textContent = '租房扣除与房贷利息扣除二选一填报。';
      }

      var elderShare = Number($('subElder').value) || 0; // 0, 1500, 3000
      deductAnnual += elderShare * 12;

      var kids = Math.max(0, Number($('subKids').value) || 0);
      deductAnnual += kids * 2000 * 12;

      if ($('subDegreeEdu').checked) deductAnnual += 400 * 12;
      if ($('subCertTax').checked) deductAnnual += 3600;

      var estTaxSaved = deductAnnual * taxRate;

      // 2. Trade-in National Subsidies (国补)
      var phonePrice = Math.max(0, Number($('subPhonePrice').value) || 0);
      var phoneSub = 0;
      if (phonePrice > 0) {
        phoneSub = phonePrice <= 6000 ? Math.min(500, phonePrice * 0.15) : 0;
      }
      var appPrice = Math.max(0, Number($('subAppliancePrice').value) || 0);
      var appCount = Math.min(10, Math.max(1, Number($('subApplianceCount').value) || 1));
      var appSub = appPrice > 0 ? Math.min(1500 * appCount, appPrice * 0.15) : 0;

      var carSub = Number($('subCarType').value) || 0;

      var tradeInTotal = phoneSub + appSub + carSub;

      // 3. Direct HRSS Skill Subsidy + Family Health & Travel Perks
      var skillCash = Number($('subSkillCert').value) || 0;
      var elderCheckup = $('subParentCheckup').checked ? 600 : 0;

      var grandTotal = estTaxSaved + tradeInTotal + skillCash + elderCheckup;

      $('outDeductBase').textContent = fmt(deductAnnual);
      $('outTaxSaved').textContent = fmt(estTaxSaved);
      $('outTradeIn').textContent = fmt(tradeInTotal);
      $('outSkillAndHealth').textContent = fmt(skillCash + elderCheckup);
      $('outGrandSubsidy').textContent = fmt(grandTotal);

      var segTax = $('segTax');
      var segTrade = $('segTrade');
      var segCash = $('segCash');
      if (segTax && segTrade && segCash) {
        var denom = grandTotal > 0 ? grandTotal : 1;
        var pTax = grandTotal > 0 ? Math.round((estTaxSaved / denom) * 100) : 34;
        var pTrade = grandTotal > 0 ? Math.round((tradeInTotal / denom) * 100) : 33;
        var pCash = grandTotal > 0 ? Math.max(0, 100 - pTax - pTrade) : 33;
        segTax.style.width = pTax + '%';
        segTrade.style.width = pTrade + '%';
        segCash.style.width = pCash + '%';
        if ($('pctTax')) $('pctTax').textContent = pTax + '%';
        if ($('pctTrade')) $('pctTrade').textContent = pTrade + '%';
        if ($('pctCash')) $('pctCash').textContent = pCash + '%';
      }
    }

    root.querySelectorAll('input, select').forEach(function (el) {
      el.addEventListener('input', calculate);
      el.addEventListener('change', calculate);
    });

    var shareBtn = $('shareSubsidyResultBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var total = $('outGrandSubsidy').textContent;
        var msg = '我刚用自在小站「2026 国补与个税退税自测计算器」算了一下，今年预计能退税+领国补共省下 ' + total + '！你也花 10 秒测测别漏领：https://zjzy.loc.cc/tools/subsidy-calc/';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).then(function () {
            var toast = $('toast');
            if (toast) {
              toast.textContent = '已复制测算结果与分享链接';
              toast.hidden = false;
              setTimeout(function () { toast.hidden = true; }, 2400);
            }
          });
        }
      });
    }

    calculate();
  }

  initSubsidyCalc();
})();
