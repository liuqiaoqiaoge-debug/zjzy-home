/* 2026 China IIT App-Workflow Simulator (Multi-Bonus Optimizer + 6 Cliff Detector + 1:1 Settlement Ledger) & Subsidy Calculator (v16) */
(function (rootScope) {
  'use strict';

  var ANNUAL_BRACKETS = [
    { limit: 36000, rate: 0.03, quick: 0, label: '3% 档（≤ 3.6万）' },
    { limit: 144000, rate: 0.10, quick: 2520, label: '10% 档（3.6万–14.4万）' },
    { limit: 300000, rate: 0.20, quick: 16920, label: '20% 档（14.4万–30万）' },
    { limit: 420000, rate: 0.25, quick: 31920, label: '25% 档（30万–42万）' },
    { limit: 660000, rate: 0.30, quick: 52920, label: '30% 档（42万–66万）' },
    { limit: 960000, rate: 0.35, quick: 85920, label: '35% 档（66万–96万）' },
    { limit: Infinity, rate: 0.45, quick: 181920, label: '45% 档（> 96万）' }
  ];

  var BONUS_BRACKETS = [
    { limit: 3000, rate: 0.03, quick: 0, label: '3%' },
    { limit: 12000, rate: 0.10, quick: 210, label: '10%' },
    { limit: 25000, rate: 0.20, quick: 1410, label: '20%' },
    { limit: 35000, rate: 0.25, quick: 2660, label: '25%' },
    { limit: 55000, rate: 0.30, quick: 4410, label: '30%' },
    { limit: 80000, rate: 0.35, quick: 7160, label: '35%' },
    { limit: Infinity, rate: 0.45, quick: 15160, label: '45%' }
  ];

  // Official 6 Year-End Bonus Tax Cliffs (单独计税无效区间：税前发得更多，税后到手反而更少)
  var BONUS_CLIFFS = [
    { threshold: 36000, max: 38566.67, fromRate: '3%', toRate: '10%' },
    { threshold: 144000, max: 160500, fromRate: '10%', toRate: '20%' },
    { threshold: 300000, max: 318333.33, fromRate: '20%', toRate: '25%' },
    { threshold: 420000, max: 447500, fromRate: '25%', toRate: '30%' },
    { threshold: 660000, max: 706538.46, fromRate: '30%', toRate: '35%' },
    { threshold: 960000, max: 1120000, fromRate: '35%', toRate: '45%' }
  ];

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function calcAnnualTax(taxable) {
    if (taxable <= 0) {
      return { tax: 0, rate: 0, quick: 0, label: '0%（未达起征点免税）' };
    }
    for (var i = 0; i < ANNUAL_BRACKETS.length; i++) {
      var b = ANNUAL_BRACKETS[i];
      if (taxable <= b.limit) {
        return {
          tax: round2(Math.max(0, taxable * b.rate - b.quick)),
          rate: b.rate,
          quick: b.quick,
          label: b.label
        };
      }
    }
    return { tax: 0, rate: 0, quick: 0, label: '0%' };
  }

  function calcSeparateBonusTax(bonus) {
    if (bonus <= 0) return { tax: 0, rate: 0, quick: 0, label: '0%' };
    var monthly = bonus / 12;
    for (var i = 0; i < BONUS_BRACKETS.length; i++) {
      var b = BONUS_BRACKETS[i];
      if (monthly <= b.limit) {
        return {
          tax: round2(Math.max(0, bonus * b.rate - b.quick)),
          rate: b.rate,
          quick: b.quick,
          label: b.label
        };
      }
    }
    return { tax: 0, rate: 0, quick: 0, label: '0%' };
  }

  function detectBonusCliff(amount) {
    if (!amount || amount <= 0) return null;
    for (var i = 0; i < BONUS_CLIFFS.length; i++) {
      var c = BONUS_CLIFFS[i];
      if (amount > c.threshold && amount <= c.max) {
        var taxNow = calcSeparateBonusTax(amount).tax;
        var taxAtThreshold = calcSeparateBonusTax(c.threshold).tax;
        var netNow = amount - taxNow;
        var netAtThreshold = c.threshold - taxAtThreshold;
        var netLoss = round2(netAtThreshold - netNow);
        if (netLoss > 0.01) {
          return {
            threshold: c.threshold,
            max: c.max,
            fromRate: c.fromRate,
            toRate: c.toRate,
            extraTax: round2(taxNow - taxAtThreshold),
            netLoss: netLoss
          };
        }
      }
    }
    return null;
  }

  function evaluateSinglePlan(params, sepBonusItem) {
    var annualSalary = Math.max(0, Number(params.annualSalary) || 0);
    var laborIncome = Math.max(0, Number(params.laborIncome) || 0);
    var royaltyBook = Math.max(0, Number(params.royaltyBook) || 0);
    var franchiseIncome = Math.max(0, Number(params.franchiseIncome) || 0);
    var otherCompIncome = round2(laborIncome * 0.8 + royaltyBook * 0.56 + franchiseIncome * 0.8);

    var bonuses = Array.isArray(params.bonuses) ? params.bonuses : [];
    var totalBonusAll = 0;
    for (var i = 0; i < bonuses.length; i++) {
      totalBonusAll += Math.max(0, Number(bonuses[i].amount) || 0);
    }

    var sepAmount = sepBonusItem ? Math.max(0, Number(sepBonusItem.amount) || 0) : 0;
    var mergedBonusAmount = Math.max(0, totalBonusAll - sepAmount);

    var compIncome = round2(annualSalary + mergedBonusAmount + otherCompIncome);
    var standardDeduct = 60000;
    var annualInsTotal = Math.max(0, Number(params.annualInsTotal) || 0);
    var annualSpecial = Math.max(0, Number(params.annualSpecial) || 0);
    var pensionAnnual = Math.min(12000, Math.max(0, Number(params.pensionAnnual) || 0));
    var healthInsAnnual = Math.min(2400, Math.max(0, Number(params.healthInsAnnual) || 0));
    var annuityAnnual = Math.max(0, Number(params.annuityAnnual) || 0);
    var rawDonation = Math.max(0, Number(params.donationAnnual) || 0);
    var relief = Math.max(0, Number(params.relief) || 0);

    var otherDeductBase = round2(pensionAnnual + healthInsAnnual + annuityAnnual);
    var preDonationTaxable = Math.max(0, compIncome - standardDeduct - annualInsTotal - annualSpecial - otherDeductBase);
    var donationCap = round2(preDonationTaxable * 0.30);
    var allowedDonation = round2(Math.min(rawDonation, donationCap));
    var otherDeductTotal = round2(otherDeductBase + allowedDonation);

    var compTaxable = round2(Math.max(0, preDonationTaxable - allowedDonation));
    var compRes = calcAnnualTax(compTaxable);
    var sepRes = calcSeparateBonusTax(sepAmount);

    var grossTax = round2(compRes.tax + sepRes.tax);
    var totalTaxDue = round2(Math.max(0, grossTax - relief));

    return {
      key: sepBonusItem ? sepBonusItem.id : 'all-merged',
      title: sepBonusItem
        ? ('仅「' + sepBonusItem.name + '」单独计税' + (bonuses.filter(function (b) { return b.amount > 0; }).length > 1 ? '，其余并入' : ''))
        : '全部并入综合所得计税',
      sepBonusId: sepBonusItem ? sepBonusItem.id : null,
      sepBonusName: sepBonusItem ? sepBonusItem.name : '',
      sepBonusAmount: sepAmount,
      mergedBonusAmount: mergedBonusAmount,
      totalBonusAll: totalBonusAll,
      otherCompIncome: otherCompIncome,
      compIncome: compIncome,
      standardDeduct: standardDeduct,
      annualInsTotal: annualInsTotal,
      annualSpecial: annualSpecial,
      otherDeductBase: otherDeductBase,
      allowedDonation: allowedDonation,
      donationCap: donationCap,
      donationClipped: rawDonation > donationCap + 0.01,
      otherDeductTotal: otherDeductTotal,
      compTaxable: compTaxable,
      compRes: compRes,
      sepRes: sepRes,
      relief: relief,
      grossTax: grossTax,
      totalTaxDue: totalTaxDue
    };
  }

  function evaluateAllBonusPlans(params) {
    var bonuses = (Array.isArray(params.bonuses) ? params.bonuses : []).map(function (b, idx) {
      return {
        id: b.id || ('b' + (idx + 1)),
        name: (b.name && String(b.name).trim()) || ('第 ' + (idx + 1) + ' 笔奖金'),
        amount: Math.max(0, Number(b.amount) || 0)
      };
    });
    var activeBonuses = bonuses.filter(function (b) { return b.amount > 0; });

    var mergedPlan = evaluateSinglePlan(params, null);
    var plans = [mergedPlan];
    for (var i = 0; i < activeBonuses.length; i++) {
      plans.push(evaluateSinglePlan(params, activeBonuses[i]));
    }

    var bestPlan = plans[0];
    var worstPlan = plans[0];
    for (var j = 1; j < plans.length; j++) {
      if (plans[j].totalTaxDue < bestPlan.totalTaxDue - 0.005) {
        bestPlan = plans[j];
      }
      if (plans[j].totalTaxDue > worstPlan.totalTaxDue + 0.005) {
        worstPlan = plans[j];
      }
    }

    var maxSpread = round2(Math.max(0, worstPlan.totalTaxDue - bestPlan.totalTaxDue));
    var cliffs = [];
    for (var k = 0; k < activeBonuses.length; k++) {
      var cliff = detectBonusCliff(activeBonuses[k].amount);
      if (cliff) {
        cliffs.push({
          bonus: activeBonuses[k],
          cliff: cliff
        });
      }
    }

    return {
      activeBonuses: activeBonuses,
      plans: plans,
      bestPlan: bestPlan,
      worstPlan: worstPlan,
      maxSpread: maxSpread,
      cliffs: cliffs
    };
  }

  var TaxEngine = {
    ANNUAL_BRACKETS: ANNUAL_BRACKETS,
    BONUS_BRACKETS: BONUS_BRACKETS,
    BONUS_CLIFFS: BONUS_CLIFFS,
    calcAnnualTax: calcAnnualTax,
    calcSeparateBonusTax: calcSeparateBonusTax,
    detectBonusCliff: detectBonusCliff,
    evaluateSinglePlan: evaluateSinglePlan,
    evaluateAllBonusPlans: evaluateAllBonusPlans
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TaxEngine;
  }
  if (rootScope) {
    rootScope.ZjzyTaxEngine = TaxEngine;
  }

  if (typeof document === 'undefined') return;

  function $(id) { return document.getElementById(id); }

  function num(id, fallback) {
    var el = $(id);
    if (!el) return fallback || 0;
    var raw = String(el.value || '').trim();
    if (raw === '') return fallback || 0;
    var v = Number(raw);
    return isFinite(v) ? v : (fallback || 0);
  }

  function fmt(n, decimals) {
    var d = typeof decimals === 'number' ? decimals : 0;
    var abs = Math.abs(n);
    var s = abs.toLocaleString('zh-CN', { minimumFractionDigits: d, maximumFractionDigits: d });
    return (n < 0 ? '-¥' : '¥') + s;
  }

  function showToast(msg) {
    var toast = $('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.hidden = true; }, 2600);
  }

  function renderOptTips(listEl, tips) {
    if (!listEl) return;
    listEl.innerHTML = '';
    tips.forEach(function (tip) {
      var li = document.createElement('li');
      li.className = 'tax-opt-item is-' + tip.level;

      var head = document.createElement('div');
      head.className = 'tax-opt-head';
      var title = document.createElement('strong');
      title.textContent = tip.title;
      head.appendChild(title);
      if (tip.badge) {
        var b = document.createElement('span');
        b.className = 'tax-opt-badge tnum';
        b.textContent = tip.badge;
        head.appendChild(b);
      }
      li.appendChild(head);

      var p = document.createElement('p');
      p.textContent = tip.desc;
      li.appendChild(p);
      listEl.appendChild(li);
    });
  }

  function initCalculator() {
    var root = $('subsidyCalcRoot');
    if (!root) return;

    /* === Top-Level Mode Tabs === */
    var tabBtns = root.querySelectorAll('[data-calc-tab]');
    var panels = root.querySelectorAll('[data-calc-panel]');

    function switchTab(target) {
      tabBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-calc-tab') === target;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-calc-panel') !== target;
      });
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-calc-tab'));
      });
    });

    if (window.location.hash === '#subsidy') switchTab('subsidy');

    /* === Dynamic Multi-Bonus State (mirrors 个税 App「奖金计税方式选择」) === */
    var bonusSeq = 2;
    var bonusItems = [
      { id: 'b1', name: '第 1 笔奖金（年终奖）', amount: 0 }
    ];
    // 'all-merged' or a bonus id like 'b1'
    var selectedBonusMode = 'b1';

    function ensureValidSelectedBonusMode() {
      var active = bonusItems.filter(function (b) { return b.amount > 0; });
      if (active.length === 0) {
        selectedBonusMode = 'all-merged';
        return;
      }
      if (selectedBonusMode === 'all-merged') return;
      var found = active.some(function (b) { return b.id === selectedBonusMode; });
      if (!found) {
        selectedBonusMode = active[0].id;
      }
    }

    function renderBonusRows() {
      var listEl = $('bonusRowsList');
      if (!listEl) return;
      listEl.innerHTML = '';

      var mergeRadio = $('bonusPickMerged');
      var mergeLabel = $('bonusAllMergeLabel');
      if (mergeRadio) mergeRadio.checked = (selectedBonusMode === 'all-merged');
      if (mergeLabel) mergeLabel.classList.toggle('is-selected', selectedBonusMode === 'all-merged');

      bonusItems.forEach(function (item, idx) {
        var row = document.createElement('div');
        var isSep = (selectedBonusMode === item.id && item.amount > 0);
        row.className = 'bonus-row-item' + (isSep ? ' is-selected' : '');

        // Radio pick for Separate Taxation (only 1 allowed per year!)
        var radioLabel = document.createElement('label');
        radioLabel.className = 'bonus-sep-radio';
        radioLabel.title = '勾选此笔使用「全年一次性奖金单独计税」';

        var radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'bonusSeparatePick';
        radio.value = item.id;
        radio.checked = (selectedBonusMode === item.id);
        radio.disabled = item.amount <= 0;
        radio.addEventListener('change', function () {
          if (radio.checked) {
            selectedBonusMode = item.id;
            syncBonusRowStates();
            calculateTax();
          }
        });

        var radioText = document.createElement('span');
        radioText.textContent = '单独计税';
        radioLabel.appendChild(radio);
        radioLabel.appendChild(radioText);

        // Name input
        var nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.className = 'field-input bonus-name-input';
        nameInput.value = item.name;
        nameInput.placeholder = '例如：年终奖 / 13薪 / 季度奖';
        nameInput.setAttribute('aria-label', '第 ' + (idx + 1) + ' 笔奖金名称');
        nameInput.addEventListener('input', function () {
          item.name = nameInput.value.trim() || ('第 ' + (idx + 1) + ' 笔奖金');
          calculateTax();
        });

        // Amount input
        var amtWrap = document.createElement('div');
        amtWrap.className = 'bonus-amt-wrap';
        var amtInput = document.createElement('input');
        amtInput.type = 'number';
        amtInput.className = 'field-input tnum bonus-amt-input';
        amtInput.value = item.amount;
        amtInput.min = '0';
        amtInput.step = '1000';
        amtInput.placeholder = '金额（元）';
        amtInput.setAttribute('aria-label', item.name + '金额（元）');
        amtInput.addEventListener('input', function () {
          var prevAmt = item.amount;
          var v = Number(String(amtInput.value || '').trim());
          item.amount = isFinite(v) && v >= 0 ? v : 0;
          radio.disabled = item.amount <= 0;
          // Auto-select separate mode when first bonus goes from 0 to >0 and user hasn't picked another
          if (prevAmt === 0 && item.amount > 0 && bonusItems.filter(function (b) { return b.amount > 0; }).length === 1) {
            selectedBonusMode = item.id;
          }
          ensureValidSelectedBonusMode();
          syncBonusRowStates();
          calculateTax();
        });
        amtWrap.appendChild(amtInput);

        // Status pill
        var tag = document.createElement('span');
        tag.className = 'bonus-row-tag tnum';
        tag.setAttribute('data-bonus-tag', item.id);

        row.appendChild(radioLabel);
        row.appendChild(nameInput);
        row.appendChild(amtWrap);
        row.appendChild(tag);

        if (bonusItems.length > 1) {
          var delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'bonus-del-btn';
          delBtn.textContent = '删除';
          delBtn.setAttribute('aria-label', '删除 ' + item.name);
          delBtn.addEventListener('click', function () {
            bonusItems = bonusItems.filter(function (b) { return b.id !== item.id; });
            if (selectedBonusMode === item.id) selectedBonusMode = 'all-merged';
            ensureValidSelectedBonusMode();
            renderBonusRows();
            calculateTax();
          });
          row.appendChild(delBtn);
        }

        listEl.appendChild(row);
      });

      syncBonusRowStates();
    }

    function syncBonusRowStates() {
      var mergeRadio = $('bonusPickMerged');
      var mergeLabel = $('bonusAllMergeLabel');
      if (mergeRadio) mergeRadio.checked = (selectedBonusMode === 'all-merged');
      if (mergeLabel) mergeLabel.classList.toggle('is-selected', selectedBonusMode === 'all-merged');

      var listEl = $('bonusRowsList');
      if (!listEl) return;
      var rows = listEl.querySelectorAll('.bonus-row-item');
      bonusItems.forEach(function (item, idx) {
        var row = rows[idx];
        if (!row) return;
        var radio = row.querySelector('input[type="radio"]');
        var isSep = (selectedBonusMode === item.id && item.amount > 0);
        if (radio) {
          radio.disabled = item.amount <= 0;
          radio.checked = isSep;
        }
        row.classList.toggle('is-selected', isSep);
        var tag = row.querySelector('[data-bonus-tag]');
        if (tag) {
          if (item.amount <= 0) {
            tag.textContent = '未填写';
            tag.className = 'bonus-row-tag tnum';
          } else if (isSep) {
            var sepInfo = calcSeparateBonusTax(item.amount);
            tag.textContent = '单独计税（' + sepInfo.label + '）';
            tag.className = 'bonus-row-tag tnum is-sep';
          } else {
            tag.textContent = '并入综合所得';
            tag.className = 'bonus-row-tag tnum is-merge';
          }
        }
      });
    }

    if ($('bonusPickMerged')) {
      $('bonusPickMerged').addEventListener('change', function () {
        if ($('bonusPickMerged').checked) {
          selectedBonusMode = 'all-merged';
          syncBonusRowStates();
          calculateTax();
        }
      });
    }

    if ($('addBonusBtn')) {
      $('addBonusBtn').addEventListener('click', function () {
        if (bonusItems.length >= 5) {
          showToast('最多支持同时模拟 5 笔奖金');
          return;
        }
        var nextNum = bonusItems.length + 1;
        var defaults = ['第 1 笔奖金（年终奖）', '第 2 笔奖金（13薪/季度奖）', '第 3 笔奖金（前东家奖金）', '第 4 笔奖金', '第 5 笔奖金'];
        bonusItems.push({
          id: 'b' + (bonusSeq++),
          name: defaults[nextNum - 1] || ('第 ' + nextNum + ' 笔奖金'),
          amount: 0
        });
        renderBonusRows();
        calculateTax();
      });
    }

    /* === Social Insurance + Housing Fund Mode Toggle === */
    var insModeBtns = root.querySelectorAll('[data-ins-mode]');
    var insMode = 'rate';

    function setInsMode(mode) {
      insMode = mode;
      insModeBtns.forEach(function (b) {
        var on = b.getAttribute('data-ins-mode') === insMode;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if ($('insRateBox')) $('insRateBox').hidden = insMode !== 'rate';
      if ($('insAmountBox')) $('insAmountBox').hidden = insMode !== 'amount';
      if ($('insAnnualBox')) $('insAnnualBox').hidden = insMode !== 'annual';
    }

    insModeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setInsMode(btn.getAttribute('data-ins-mode'));
        calculateTax();
      });
    });

    /* === Sync Monthly <-> Annual Income === */
    var monthlyEl = $('taxMonthlySalary');
    var annualEl = $('taxAnnualSalary');
    var baseEl = $('taxInsBase');
    var baseTouched = false;

    if (baseEl) {
      baseEl.addEventListener('input', function () { baseTouched = true; });
    }
    if (monthlyEl && annualEl) {
      monthlyEl.addEventListener('input', function () {
        var m = Math.max(0, num('taxMonthlySalary', 0));
        annualEl.value = Math.round(m * 12);
        if (baseEl && !baseTouched) baseEl.value = Math.round(m);
        calculateTax();
      });
      annualEl.addEventListener('input', function () {
        var a = Math.max(0, num('taxAnnualSalary', 0));
        monthlyEl.value = Math.round(a / 12);
        if (baseEl && !baseTouched) baseEl.value = Math.round(a / 12);
        calculateTax();
      });
    }

    function getSpecialDeductions() {
      var rent = Math.max(0, num('subRent', 0));
      var hasMortgage = $('subMortgage') && $('subMortgage').checked;
      var housingMonthly = 0;
      var hintEl = $('subHousingHint');

      if (rent > 0 && hasMortgage) {
        housingMonthly = Math.max(rent, 1000);
        if (hintEl) hintEl.textContent = '提示：住房租金与首套房贷利息不可同时享，已自动按更高一档（' + housingMonthly + ' 元/月）计算。';
      } else {
        housingMonthly = rent + (hasMortgage ? 1000 : 0);
        if (hintEl) hintEl.textContent = '住房租金与首套住房贷款利息二选一填报。';
      }

      var elder = Math.max(0, num('subElder', 0));
      var kids = Math.min(6, Math.max(0, num('subKids', 0)));
      var degreeEdu = ($('subDegreeEdu') && $('subDegreeEdu').checked) ? 400 : 0;
      var certAnnual = ($('subCertTax') && $('subCertTax').checked) ? 3600 : 0;
      var medicalAnnual = Math.min(80000, Math.max(0, num('taxMedical', 0)));

      var pensionAnnual = Math.min(12000, Math.max(0, num('taxPension', 0)));
      var healthInsAnnual = Math.min(2400, Math.max(0, num('taxHealthIns', 0)));
      var annuityAnnual = Math.max(0, num('taxAnnuity', 0));
      var donationAnnual = Math.max(0, num('taxDonation', 0));

      var monthlyTotal = housingMonthly + elder + kids * 2000 + degreeEdu;
      var annualSpecial = monthlyTotal * 12 + certAnnual + medicalAnnual;

      return {
        rent: rent,
        hasMortgage: hasMortgage,
        elder: elder,
        kids: kids,
        certAnnual: certAnnual,
        annualSpecial: annualSpecial,
        pensionAnnual: pensionAnnual,
        healthInsAnnual: healthInsAnnual,
        annuityAnnual: annuityAnnual,
        donationAnnual: donationAnnual
      };
    }

    var latestTaxSummaryText = '';
    var latestBestPlanKey = 'all-merged';

    function applyBestPlanNow() {
      selectedBonusMode = latestBestPlanKey;
      syncBonusRowStates();
      calculateTax();
      showToast('已一键切换为最省钱的奖金计税选法！');
    }

    if ($('applyBestBonusBtn')) {
      $('applyBestBonusBtn').addEventListener('click', applyBestPlanNow);
    }
    if ($('quickFixBonusBtn')) {
      $('quickFixBonusBtn').addEventListener('click', applyBestPlanNow);
    }

    function calculateTax() {
      ensureValidSelectedBonusMode();
      syncBonusRowStates();

      var annualSalary = Math.max(0, num('taxAnnualSalary', 0));
      var laborIncome = Math.max(0, num('taxLaborIncome', 0));
      var royaltyBook = Math.max(0, num('taxRoyaltyBook', 0));
      var franchiseIncome = Math.max(0, num('taxFranchiseIncome', 0));
      var relief = Math.max(0, num('taxRelief', 0));

      var annualInsTotal = 0;
      var insBreakdownNote = '';
      if (insMode === 'rate') {
        var base = Math.max(0, num('taxInsBase', annualSalary / 12));
        var socialPct = Math.min(30, Math.max(0, num('taxSocialPct', 10.5)));
        var fundPct = Math.min(12, Math.max(0, num('taxFundPct', 7)));
        var insMonthly = base * (socialPct / 100);
        var fundMonthly = base * (fundPct / 100);
        annualInsTotal = round2((insMonthly + fundMonthly) * 12);
        insBreakdownNote = '（社保 ' + fmt(insMonthly, 0) + ' + 公积金 ' + fmt(fundMonthly, 0) + '/月）';
      } else if (insMode === 'amount') {
        var sFixed = Math.max(0, num('taxSocialFixed', 0));
        var fFixed = Math.max(0, num('taxFundFixed', 0));
        annualInsTotal = round2((sFixed + fFixed) * 12);
        insBreakdownNote = '（社保 ' + fmt(sFixed, 0) + ' + 公积金 ' + fmt(fFixed, 0) + '/月）';
      } else {
        annualInsTotal = Math.max(0, num('taxInsAnnualDirect', 0));
        insBreakdownNote = '（按 App 年总额直填）';
      }

      var spec = getSpecialDeductions();

      var evalParams = {
        annualSalary: annualSalary,
        laborIncome: laborIncome,
        royaltyBook: royaltyBook,
        franchiseIncome: franchiseIncome,
        bonuses: bonusItems,
        annualInsTotal: annualInsTotal,
        annualSpecial: spec.annualSpecial,
        pensionAnnual: spec.pensionAnnual,
        healthInsAnnual: spec.healthInsAnnual,
        annuityAnnual: spec.annuityAnnual,
        donationAnnual: spec.donationAnnual,
        relief: relief
      };

      var evaluation = evaluateAllBonusPlans(evalParams);
      var bestPlan = evaluation.bestPlan;
      var worstPlan = evaluation.worstPlan;
      latestBestPlanKey = bestPlan.key;

      // Find the plan matching the user's current radio selection
      var currentPlan = evaluation.plans[0];
      for (var p = 0; p < evaluation.plans.length; p++) {
        if (evaluation.plans[p].key === selectedBonusMode) {
          currentPlan = evaluation.plans[p];
          break;
        }
      }

      var overpayVsBest = round2(Math.max(0, currentPlan.totalTaxDue - bestPlan.totalTaxDue));
      var isOptimalNow = overpayVsBest < 0.5;
      var totalCashGross = round2(annualSalary + currentPlan.totalBonusAll + laborIncome + royaltyBook + franchiseIncome);

      // Update donation hint
      if ($('donationHint')) {
        if (currentPlan.donationClipped) {
          $('donationHint').textContent = '提示：公益捐赠已触发综合所得应纳税所得额 30% 上限，本年准予扣除 ' + fmt(currentPlan.allowedDonation, 2) + '。';
        } else {
          $('donationHint').textContent = '一般公益捐赠限额为综合所得应纳税所得额的 30%，超出部分不计入当年扣除。';
        }
      }

      // Baseline tax WITHOUT special/other deductions under current bonus mode (shows real deduction saving)
      var noSpecParams = Object.assign({}, evalParams, {
        annualSpecial: 0,
        pensionAnnual: 0,
        healthInsAnnual: 0,
        annuityAnnual: 0,
        donationAnnual: 0
      });
      var sepItemForBase = currentPlan.sepBonusId
        ? bonusItems.filter(function (b) { return b.id === currentPlan.sepBonusId; })[0]
        : null;
      var basePlanNoSpec = evaluateSinglePlan(noSpecParams, sepItemForBase);
      var realDeductionSaving = round2(Math.max(0, basePlanNoSpec.totalTaxDue - currentPlan.totalTaxDue));

      // Paid tax comparison
      var paidRaw = $('taxAlreadyPaid') ? String($('taxAlreadyPaid').value || '').trim() : '';
      var hasPaid = paidRaw !== '' && isFinite(Number(paidRaw));
      var paidTax = hasPaid ? Math.max(0, Number(paidRaw)) : 0;
      var refundDiff = round2(paidTax - currentPlan.totalTaxDue);

      var netAnnual = Math.max(0, totalCashGross - annualInsTotal - currentPlan.totalTaxDue);
      var netMonthlyAvg = netAnnual / 12;

      // === Render 6-Zone Year-End Bonus Cliff Alert ===
      var cliffEl = $('bonusCliffAlert');
      if (cliffEl) {
        if (evaluation.cliffs.length > 0) {
          cliffEl.hidden = false;
          var cliffHtml = evaluation.cliffs.map(function (cItem) {
            var b = cItem.bonus;
            var cl = cItem.cliff;
            return (
              '<div class="cliff-item">' +
                '<strong>⚠️ 触发年终奖计税盲区！「' + b.name + '」' + fmt(b.amount, 0) + ' 落入 ' + fmt(cl.threshold + 1, 0) + '–' + fmt(Math.floor(cl.max), 0) + ' 无效区间</strong>' +
                '<p>如果这笔奖金选「单独计税」，税率直接从 ' + cl.fromRate + ' 跳档到 ' + cl.toRate + '，比只发 ' + fmt(cl.threshold, 0) + ' 多交税 ' + fmt(cl.extraTax, 2) + '，<b>税后到手反而少拿 ' + fmt(cl.netLoss, 2) + '</b>！' +
                (bestPlan.key === 'all-merged'
                  ? '好消息：按你的收入，改选「全部并入综合所得计税」就能绕开盲区，立省 ' + fmt(round2(evaluateSinglePlan(evalParams, b).totalTaxDue - bestPlan.totalTaxDue), 2) + '！'
                  : '建议核对下方全部组合 PK 表，或发薪前与公司沟通避开临界点。') +
                '</p>' +
              '</div>'
            );
          }).join('');
          cliffEl.innerHTML = cliffHtml;
        } else {
          cliffEl.hidden = true;
          cliffEl.innerHTML = '';
        }
      }

      // === Render All Legal Bonus Combinations PK Table ===
      var comboBox = $('bonusComboBox');
      var comboList = $('bonusComboList');
      var spreadBadge = $('bonusSpreadBadge');
      var applyBestBtn = $('applyBestBonusBtn');

      if (comboBox && comboList) {
        if (evaluation.activeBonuses.length > 0) {
          comboBox.hidden = false;
          if (spreadBadge) {
            spreadBadge.textContent = evaluation.maxSpread >= 1
              ? ('最省与最坑相差 ' + fmt(evaluation.maxSpread, 2))
              : '各方案税额相同';
          }
          if (applyBestBtn) {
            applyBestBtn.hidden = isOptimalNow;
            if (!isOptimalNow) {
              applyBestBtn.textContent = '一键切换最优（立省 ' + fmt(overpayVsBest, 0) + '）';
            }
          }

          comboList.innerHTML = '';
          evaluation.plans.forEach(function (plan) {
            var isCur = plan.key === currentPlan.key;
            var isBest = Math.abs(plan.totalTaxDue - bestPlan.totalTaxDue) < 0.5;
            var extraCost = round2(plan.totalTaxDue - bestPlan.totalTaxDue);

            var rowBtn = document.createElement('button');
            rowBtn.type = 'button';
            rowBtn.className = 'bonus-combo-row' + (isCur ? ' is-current' : '') + (isBest ? ' is-best' : '');
            rowBtn.addEventListener('click', function () {
              selectedBonusMode = plan.key;
              syncBonusRowStates();
              calculateTax();
            });

            var left = document.createElement('div');
            left.className = 'combo-row-left';
            var titleEl = document.createElement('strong');
            titleEl.textContent = plan.title;
            left.appendChild(titleEl);

            var tags = document.createElement('div');
            tags.className = 'combo-row-tags';
            if (isBest) {
              var bTag = document.createElement('span');
              bTag.className = 'combo-tag is-best';
              bTag.textContent = '最省钱推荐';
              tags.appendChild(bTag);
            }
            if (isCur) {
              var cTag = document.createElement('span');
              cTag.className = 'combo-tag is-cur';
              cTag.textContent = '当前已勾选';
              tags.appendChild(cTag);
            }
            if (!isBest && extraCost >= 1) {
              var wTag = document.createElement('span');
              wTag.className = 'combo-tag is-warn tnum';
              wTag.textContent = '会多扣 ' + fmt(extraCost, 2);
              tags.appendChild(wTag);
            }
            left.appendChild(tags);

            var right = document.createElement('div');
            right.className = 'combo-row-right tnum';
            var taxStrong = document.createElement('strong');
            taxStrong.textContent = '总个税 ' + fmt(plan.totalTaxDue, 2);
            right.appendChild(taxStrong);
            if (hasPaid) {
              var diffSmall = document.createElement('small');
              var pDiff = round2(paidTax - plan.totalTaxDue);
              diffSmall.textContent = pDiff >= 0 ? ('退税 ' + fmt(pDiff, 2)) : ('补税 ' + fmt(Math.abs(pDiff), 2));
              diffSmall.className = pDiff >= 0 ? 'is-ok' : 'is-owe';
              right.appendChild(diffSmall);
            }

            rowBtn.appendChild(left);
            rowBtn.appendChild(right);
            comboList.appendChild(rowBtn);
          });
        } else {
          comboBox.hidden = true;
          if (applyBestBtn) applyBestBtn.hidden = true;
        }
      }

      // === Suboptimal Banner inside Right Result Column ===
      var subBanner = $('bonusSuboptimalBanner');
      if (subBanner) {
        if (!isOptimalNow && evaluation.activeBonuses.length > 0) {
          subBanner.hidden = false;
          $('suboptimalTitle').textContent = '⚠️ 当前奖金勾选方式会白白多扣 ' + fmt(overpayVsBest, 2) + '！';
          $('suboptimalDesc').textContent = '你在左侧勾选了「' + currentPlan.title + '」，如果改成「' + bestPlan.title + '」，总个税可从 ' + fmt(currentPlan.totalTaxDue, 2) + ' 直接降到 ' + fmt(bestPlan.totalTaxDue, 2) + '。';
        } else {
          subBanner.hidden = true;
        }
      }

      // === Smart Refund Optimization Diagnostics ===
      var optTips = [];
      var extraPotential = overpayVsBest;

      if (!isOptimalNow && evaluation.activeBonuses.length > 0) {
        optTips.push({
          level: 'warn',
          title: '立刻改选「' + bestPlan.title + '」',
          badge: '立省 ' + fmt(overpayVsBest, 0),
          desc: '这就是个税 App 里最常见的“换一笔勾选少扣几千元”！在 App「工资薪金 → 奖金计税方式选择」里切换为推荐选法，立省 ' + fmt(overpayVsBest, 2) + '。'
        });
      } else if (evaluation.activeBonuses.length > 0 && evaluation.maxSpread >= 1) {
        optTips.push({
          level: 'good',
          title: '已选中最优奖金方式：「' + bestPlan.title + '」',
          badge: '比最坑省 ' + fmt(evaluation.maxSpread, 0),
          desc: '去个税 App「工资薪金 → 奖金计税方式选择」照此勾选即可，避开了会多扣 ' + fmt(evaluation.maxSpread, 2) + ' 的坑。'
        });
      } else if (currentPlan.totalTaxDue > 0) {
        optTips.push({
          level: 'info',
          title: '有年终奖/13薪/季度奖？务必填到上方测试多笔勾选',
          badge: '常省 ¥1,000–¥5,000',
          desc: '全年只能勾选 1 笔奖金单独计税，填上全部奖金后本工具会自动遍历全部组合，帮你挑出退税最多的那一笔。'
        });
      }

      // Personal Pension marginal benefit (with honest 3% withdrawal tax note)
      var pensionGap = Math.max(0, 12000 - spec.pensionAnnual);
      if (pensionGap > 0 && currentPlan.compTaxable > 0) {
        var withFullPensionTax = calcAnnualTax(Math.max(0, currentPlan.compTaxable - pensionGap)).tax;
        var pensionSave = round2(Math.max(0, currentPlan.compRes.tax - withFullPensionTax));
        var netAfter3Pct = round2(Math.max(0, pensionSave - pensionGap * 0.03));
        if (currentPlan.compRes.rate >= 0.10 && pensionSave >= 100) {
          extraPotential += pensionSave;
          optTips.push({
            level: 'good',
            title: '12/31 前存满个人养老金（还可存 ' + fmt(pensionGap, 0) + '）',
            badge: '明年多退 ' + fmt(pensionSave, 0),
            desc: '你当前综合所得在 ' + Math.round(currentPlan.compRes.rate * 100) + '% 档，存满额度次年汇算可多退 ' + fmt(pensionSave, 0) + '（未来领取按 3% 扣税，净赚税差约 ' + fmt(netAfter3Pct, 0) + '）。'
          });
        } else if (currentPlan.compRes.rate > 0 && currentPlan.compRes.rate <= 0.03) {
          optTips.push({
            level: 'warn',
            title: '综合所得在 3% 档，没必要为了抵税去存个人养老金',
            badge: '避坑提醒',
            desc: '3% 档存个人养老金现在省 3%、退休领取也要交 3%，没有税差收益还会锁住资金流动性。'
          });
        }
      }

      // Commercial health insurance
      var healthGap = Math.max(0, 2400 - spec.healthInsAnnual);
      if (healthGap > 0 && currentPlan.compRes.rate >= 0.10) {
        var withHealthTax = calcAnnualTax(Math.max(0, currentPlan.compTaxable - healthGap)).tax;
        var healthSave = round2(Math.max(0, currentPlan.compRes.tax - withHealthTax));
        if (healthSave >= 50) {
          extraPotential += healthSave;
          optTips.push({
            level: 'info',
            title: '带 18 位税优识别码的商业健康险最高可抵 ¥2,400/年',
            badge: '最高多退 ' + fmt(healthSave, 0),
            desc: '若有符合国家税优目录的医疗险/护理险，可在个税 App「其他扣除 → 商业健康险」录入保单税优识别码抵税。'
          });
        }
      }

      // Couple 100% high-bracket tip
      if ((spec.kids > 0 || spec.hasMortgage) && currentPlan.compRes.rate >= 0.10) {
        optTips.push({
          level: 'good',
          title: '夫妻分摊技巧：子女与房贷优先放给「高税率一方」100% 扣除',
          badge: '家庭多退数千元',
          desc: '若夫妻双方税率档位不同（如 20% 档 vs 3% 档），不要各扣 50%，全部集中给高税率一方，每个孩子一年最多可多退 ¥4,080。'
        });
      }

      // <= ¥400 or <= ¥120k owe-tax exemption rule
      if (hasPaid && refundDiff < -0.5) {
        var oweAmt = Math.abs(refundDiff);
        if (oweAmt <= 400 || currentPlan.compIncome + currentPlan.sepBonusAmount <= 120000) {
          optTips.unshift({
            level: 'good',
            title: '符合国家「免予补税豁免」条件！',
            badge: '免补 ' + fmt(oweAmt, 0),
            desc: '依法预缴后，只要年度综合所得 ≤ ¥12 万，或应补税额 ≤ ¥400，汇算时可免予补缴这笔税款。'
          });
        }
      }

      if (currentPlan.totalTaxDue === 0 && !hasPaid) {
        optTips.unshift({
          level: 'good',
          title: '按当前方案全年应缴个税为 ¥0',
          badge: '全额免税',
          desc: '扣除起征点、三险一金和专项扣除后已达免税线；如果平时有月份被预扣过个税，明年 3–6 月汇算可 100% 全额退回！'
        });
      }

      renderOptTips($('taxOptList'), optTips.slice(0, 5));

      // === Update Top Strip & Right Hero ===
      var heroTitle = '';
      var heroValue = '';
      var heroSub = '';
      var modeClass = 'is-refund';

      if (hasPaid) {
        if (refundDiff >= 0.5) {
          heroTitle = 'App 结算单预计应退税额';
          heroValue = fmt(refundDiff, 2);
          heroSub = '已缴税额 ' + fmt(paidTax, 2) + ' − 应纳税额 ' + fmt(currentPlan.totalTaxDue, 2) + '（直退本人一类银行卡）';
          modeClass = 'is-refund';
        } else if (refundDiff <= -0.5) {
          heroTitle = 'App 结算单预计应补税额';
          heroValue = fmt(Math.abs(refundDiff), 2);
          heroSub = '应纳税额 ' + fmt(currentPlan.totalTaxDue, 2) + ' − 已缴税额 ' + fmt(paidTax, 2) +
            ((Math.abs(refundDiff) <= 400 || currentPlan.compIncome + currentPlan.sepBonusAmount <= 120000) ? '（符合条件可免予补税）' : '');
          modeClass = 'is-owe';
        } else {
          heroTitle = '年度汇算无需退补税';
          heroValue = '¥0.00';
          heroSub = '已缴税额与全年应纳税额持平。';
          modeClass = '';
        }
      } else {
        heroTitle = '已填扣除 · 全年可省/退税';
        heroValue = fmt(realDeductionSaving, 2);
        heroSub = '在第 4 步填入个税 App「收入纳税明细」里的已缴税额，即可 1:1 算出精准退/补差额';
        modeClass = 'is-refund';
      }

      var topPrimary = $('topTaxPrimaryCell');
      if (topPrimary) {
        topPrimary.classList.toggle('is-warn-state', !isOptimalNow || modeClass === 'is-owe');
      }
      if ($('topTaxHeroTitle')) $('topTaxHeroTitle').textContent = heroTitle;
      if ($('topTaxHeroVal')) $('topTaxHeroVal').textContent = heroValue;
      if ($('topBonusStatusNote')) {
        if (!isOptimalNow && evaluation.activeBonuses.length > 0) {
          $('topBonusStatusNote').textContent = '⚠️ 当前奖金选法多扣 ' + fmt(overpayVsBest, 2) + '，可点下方一键切换最优！';
        } else if (evaluation.activeBonuses.length > 0) {
          $('topBonusStatusNote').textContent = '✅ 已选最优奖金方案：' + currentPlan.title;
        } else {
          $('topBonusStatusNote').textContent = '对照官方个税 App 实时精算';
        }
      }
      if ($('topAnnualTaxVal')) $('topAnnualTaxVal').textContent = fmt(currentPlan.totalTaxDue, 2);
      if ($('topTaxBracket')) $('topTaxBracket').textContent = '综合所得 ' + currentPlan.compRes.label;
      if ($('topNetMonthlyVal')) $('topNetMonthlyVal').textContent = fmt(netMonthlyAvg, 0) + '/月';
      if ($('topPotentialVal')) {
        $('topPotentialVal').textContent = extraPotential >= 1
          ? ('还可再省 ' + fmt(extraPotential, 0))
          : (currentPlan.totalTaxDue === 0 ? '已达免税上限' : '当前已接近最优');
      }

      var heroBox = $('taxHeroBox');
      $('taxHeroTitle').textContent = heroTitle;
      $('taxHeroValue').textContent = heroValue;
      $('taxHeroSub').textContent = heroSub;
      if (heroBox) {
        heroBox.classList.remove('is-refund', 'is-owe');
        if (modeClass) heroBox.classList.add(modeClass);
      }

      $('outAnnualTaxDue').textContent = fmt(currentPlan.totalTaxDue, 2);
      $('outTaxBracket').textContent = '综合所得 ' + currentPlan.compRes.label;
      $('outNetMonthly').textContent = fmt(netMonthlyAvg, 0) + '/月';
      $('outNetAnnual').textContent = '全年税后到手 ' + fmt(netAnnual, 0);

      // === 1:1 Official App Settlement Ledger ===
      $('rowCompIncome').textContent = fmt(currentPlan.compIncome, 2);
      $('rowStandard').textContent = '−' + fmt(currentPlan.standardDeduct, 0);
      $('rowIns').textContent = '−' + fmt(currentPlan.annualInsTotal, 2) + insBreakdownNote;
      $('rowSpec').textContent = '−' + fmt(currentPlan.annualSpecial, 2);
      $('rowOtherDeduct').textContent = '−' + fmt(currentPlan.otherDeductTotal, 2);
      $('rowTaxable').textContent = fmt(currentPlan.compTaxable, 2);
      $('rowCompTax').textContent = fmt(currentPlan.compRes.tax, 2);

      var sepWrap = $('rowSepBonusWrap');
      if (sepWrap) {
        if (currentPlan.sepBonusAmount > 0) {
          sepWrap.hidden = false;
          $('rowSepBonusLabel').textContent = '加：单独计税奖金税额（' + currentPlan.sepBonusName + ' · ' + currentPlan.sepRes.label + '档）';
          $('rowSepBonusTax').textContent = '+' + fmt(currentPlan.sepRes.tax, 2);
        } else {
          sepWrap.hidden = true;
        }
      }

      var relWrap = $('rowReliefWrap');
      if (relWrap) {
        if (relief > 0) {
          relWrap.hidden = false;
          $('rowReliefVal').textContent = '−' + fmt(relief, 2);
        } else {
          relWrap.hidden = true;
        }
      }

      $('rowTaxDue').textContent = fmt(currentPlan.totalTaxDue, 2);

      var paidWrap = $('rowPaidWrap');
      var diffWrap = $('rowFinalDiffWrap');
      if (paidWrap && diffWrap) {
        if (hasPaid) {
          paidWrap.hidden = false;
          diffWrap.hidden = false;
          $('rowPaidVal').textContent = '−' + fmt(paidTax, 2);
          if (refundDiff >= 0) {
            $('rowFinalDiffLabel').textContent = '= 应退税额';
            $('rowFinalDiffVal').textContent = fmt(refundDiff, 2);
            diffWrap.className = 'is-final-diff is-ok';
          } else {
            $('rowFinalDiffLabel').textContent = '= 应补税额';
            $('rowFinalDiffVal').textContent = fmt(Math.abs(refundDiff), 2);
            diffWrap.className = 'is-final-diff is-owe';
          }
        } else {
          paidWrap.hidden = true;
          diffWrap.hidden = true;
        }
      }

      latestTaxSummaryText =
        '【2026 个税 App 1:1 对照结算单】\n' +
        '当前奖金方案：' + currentPlan.title + (isOptimalNow ? '（最优）' : ('（⚠️ 非最优，改选「' + bestPlan.title + '」可再省 ' + fmt(overpayVsBest, 2) + '）')) + '\n' +
        '综合所得收入额：' + fmt(currentPlan.compIncome, 2) + '\n' +
        '减除费用：−¥60,000 | 专项扣除：−' + fmt(currentPlan.annualInsTotal, 2) + '\n' +
        '专项附加扣除：−' + fmt(currentPlan.annualSpecial, 2) + ' | 其他扣除与捐赠：−' + fmt(currentPlan.otherDeductTotal, 2) + '\n' +
        '综合所得应纳税所得额：' + fmt(currentPlan.compTaxable, 2) + '（' + currentPlan.compRes.label + '）\n' +
        '综合所得应纳税额：' + fmt(currentPlan.compRes.tax, 2) +
        (currentPlan.sepBonusAmount > 0 ? (' + 单独计税奖金税额：' + fmt(currentPlan.sepRes.tax, 2)) : '') + '\n' +
        '全年应纳税额合计：' + fmt(currentPlan.totalTaxDue, 2) + '\n' +
        (hasPaid ? ('已缴税额：' + fmt(paidTax, 2) + ' → ' + (refundDiff >= 0 ? '应退税额 ' + fmt(refundDiff, 2) : '应补税额 ' + fmt(Math.abs(refundDiff), 2)) + '\n') : '') +
        '平均每月税后到手：' + fmt(netMonthlyAvg, 0);
    }

    /* === Real-World Presets (1-click demo of "多扣 3000" / "盲区" / "取消单独计税") === */
    function loadPreset(name) {
      baseTouched = false;
      setInsMode('rate');
      $('taxSocialPct').value = 10.5;
      $('taxFundPct').value = 7;
      $('taxLaborIncome').value = 0;
      $('taxRoyaltyBook').value = 0;
      $('taxFranchiseIncome').value = 0;
      $('taxMedical').value = 0;
      $('taxPension').value = 0;
      $('taxHealthIns').value = 0;
      $('taxAnnuity').value = 0;
      $('taxDonation').value = 0;
      $('taxRelief').value = 0;
      $('subMortgage').checked = false;
      $('subDegreeEdu').checked = false;
      $('subCertTax').checked = false;
      $('subKids').value = 0;
      $('subElder').value = 0;
      $('subRent').value = 1500;

      if (name === 'multi-trap') {
        // 典型案例：2 笔奖金（1万季度奖 + 3.6万年终奖），故意先停在错勾第1笔的状态，让用户一眼看到「多扣 ¥3,020」红框！
        $('taxMonthlySalary').value = 20000;
        $('taxAnnualSalary').value = 240000;
        $('taxInsBase').value = 20000;
        $('taxAlreadyPaid').value = 14580;
        bonusItems = [
          { id: 'b1', name: '第 1 笔奖金（季度奖/13薪）', amount: 10000 },
          { id: 'b2', name: '第 2 笔奖金（年终奖）', amount: 36000 }
        ];
        bonusSeq = 3;
        selectedBonusMode = 'b1'; // Intentionally suboptimal to demonstrate the ¥3,020 trap live!
        renderBonusRows();
        calculateTax();
        showToast('已加载案例1：错勾第 1 笔多扣 ¥3,020，点「一键切换最优」立省！');
      } else if (name === 'cliff-36500') {
        // 典型案例：年终奖 ¥36,500 踩进 36,001–38,566 计税盲区，改选全部并入立省 ¥1,533！
        $('taxMonthlySalary').value = 9000;
        $('taxAnnualSalary').value = 108000;
        $('taxInsBase').value = 9000;
        $('taxAlreadyPaid').value = 3773;
        bonusItems = [
          { id: 'b1', name: '第 1 笔奖金（年终奖）', amount: 36500 }
        ];
        bonusSeq = 2;
        selectedBonusMode = 'b1';
        renderBonusRows();
        calculateTax();
        showToast('已加载案例2：¥36,500 踩中 36,001 盲区，点改选「全部并入」立省 ¥1,533！');
      } else if (name === 'low-merge') {
        // 典型案例：月薪 7,500 + 专项扣除多，单独计税多交 ¥600，改选全部并入直接归零全额退税！
        $('taxMonthlySalary').value = 7500;
        $('taxAnnualSalary').value = 90000;
        $('taxInsBase').value = 7500;
        $('subRent').value = 1500;
        $('subElder').value = 1500;
        $('taxAlreadyPaid').value = 600;
        bonusItems = [
          { id: 'b1', name: '第 1 笔奖金（年终奖）', amount: 20000 }
        ];
        bonusSeq = 2;
        selectedBonusMode = 'b1';
        renderBonusRows();
        calculateTax();
        showToast('已加载案例3：取消勾选单独计税改为「全部并入」，¥600 全额退回！');
      } else {
        // Default clean scenario
        $('taxMonthlySalary').value = 12000;
        $('taxAnnualSalary').value = 144000;
        $('taxInsBase').value = 12000;
        $('taxSocialFixed').value = 1260;
        $('taxFundFixed').value = 840;
        $('taxInsAnnualDirect').value = 25200;
        $('taxAlreadyPaid').value = '';
        bonusItems = [
          { id: 'b1', name: '第 1 笔奖金（年终奖）', amount: 0 }
        ];
        bonusSeq = 2;
        selectedBonusMode = 'all-merged';
        renderBonusRows();
        calculateTax();
        showToast('已恢复常规示例参数');
      }
    }

    root.querySelectorAll('[data-tax-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        loadPreset(btn.getAttribute('data-tax-preset'));
      });
    });

    /* === Tab 2: 2026 Shopping Subsidy Calculator === */
    function calculateSubsidy() {
      var phonePrice = Math.max(0, num('subPhonePrice', 0));
      var phoneSub = 0;
      var phoneNote = '';
      if (phonePrice > 6000) {
        phoneNote = '单价超 ¥6,000 不在 3C 购新国补范围内（若叠平台券压至 ¥6,000 内可按实付核销）。';
      } else if (phonePrice > 0) {
        phoneSub = Math.min(500, phonePrice * 0.15);
        phoneNote = '立减 15%（封顶 ¥500），预计实付 ' + fmt(phonePrice - phoneSub, 0);
      } else {
        phoneNote = '填 0 表示暂不购买';
      }
      if ($('subPhoneNote')) $('subPhoneNote').textContent = phoneNote;

      var appPrice = Math.max(0, num('subAppliancePrice', 0));
      var appCount = Math.min(12, Math.max(1, num('subApplianceCount', 1)));
      var appSub = appPrice > 0 ? Math.min(1500 * appCount, appPrice * 0.15) : 0;
      if ($('subAppNote')) {
        $('subAppNote').textContent = appPrice > 0
          ? ('1 级能效补 15%（' + appCount + ' 件封顶 ' + fmt(1500 * appCount, 0) + '），预计实付 ' + fmt(appPrice - appSub, 0))
          : '填 0 表示暂不购买';
      }

      var carSub = Math.max(0, num('subCarType', 0));
      var skillCash = Math.max(0, num('subSkillCert', 0));
      var totalSub = phoneSub + appSub + carSub + skillCash;

      if ($('outShopGrand')) $('outShopGrand').textContent = fmt(totalSub, 0);
      if ($('outShopPhone')) $('outShopPhone').textContent = fmt(phoneSub, 0);
      if ($('outShopApp')) $('outShopApp').textContent = fmt(appSub, 0);
      if ($('outShopCar')) $('outShopCar').textContent = fmt(carSub, 0);
      if ($('outShopSkill')) $('outShopSkill').textContent = fmt(skillCash, 0);
    }

    root.querySelectorAll('input, select').forEach(function (el) {
      if (el.id === 'taxMonthlySalary' || el.id === 'taxAnnualSalary' || el.id === 'bonusPickMerged') return;
      el.addEventListener('input', function () { calculateTax(); calculateSubsidy(); });
      el.addEventListener('change', function () { calculateTax(); calculateSubsidy(); });
    });

    if ($('taxCalcNowBtn')) {
      $('taxCalcNowBtn').addEventListener('click', function () {
        calculateTax();
        var box = $('taxResultAnchor');
        if (box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        showToast('已按官方个税 App 结算口径更新结果');
      });
    }

    if ($('taxResetBtn')) {
      $('taxResetBtn').addEventListener('click', function () {
        loadPreset('default');
      });
    }

    if ($('copyTaxSummaryBtn')) {
      $('copyTaxSummaryBtn').addEventListener('click', function () {
        calculateTax();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(latestTaxSummaryText).then(function () {
            showToast('已复制个税 App 对照结算单');
          });
        }
      });
    }

    if ($('shopResetBtn')) {
      $('shopResetBtn').addEventListener('click', function () {
        $('subPhonePrice').value = 0;
        $('subAppliancePrice').value = 0;
        $('subApplianceCount').value = 1;
        $('subCarType').value = 0;
        $('subSkillCert').value = 0;
        calculateSubsidy();
        showToast('已清空购物国补金额');
      });
    }

    renderBonusRows();
    calculateTax();
    calculateSubsidy();
  }

  initCalculator();
})(typeof window !== 'undefined' ? window : globalThis);
