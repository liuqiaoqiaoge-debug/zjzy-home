/* 2026 China Individual Income Tax (7-Bracket IIT + Year-End Bonus PK + Smart Refund Optimizer) & National Subsidy Calculator (v15) */
(function () {
  'use strict';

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
    showToast._t = setTimeout(function () { toast.hidden = true; }, 2400);
  }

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
    { limit: 3000, rate: 0.03, quick: 0 },
    { limit: 12000, rate: 0.10, quick: 210 },
    { limit: 25000, rate: 0.20, quick: 1410 },
    { limit: 35000, rate: 0.25, quick: 2660 },
    { limit: 55000, rate: 0.30, quick: 4410 },
    { limit: 80000, rate: 0.35, quick: 7160 },
    { limit: Infinity, rate: 0.45, quick: 15160 }
  ];

  function calcAnnualTax(taxable) {
    if (taxable <= 0) {
      return { tax: 0, rate: 0, quick: 0, label: '0%（未达起征点免税）' };
    }
    for (var i = 0; i < ANNUAL_BRACKETS.length; i++) {
      var b = ANNUAL_BRACKETS[i];
      if (taxable <= b.limit) {
        return {
          tax: Math.max(0, taxable * b.rate - b.quick),
          rate: b.rate,
          quick: b.quick,
          label: b.label
        };
      }
    }
    return { tax: 0, rate: 0, quick: 0, label: '0%' };
  }

  function calcSeparateBonusTax(bonus) {
    if (bonus <= 0) return { tax: 0, rate: 0, quick: 0 };
    var monthly = bonus / 12;
    for (var i = 0; i < BONUS_BRACKETS.length; i++) {
      var b = BONUS_BRACKETS[i];
      if (monthly <= b.limit) {
        return {
          tax: Math.max(0, bonus * b.rate - b.quick),
          rate: b.rate,
          quick: b.quick
        };
      }
    }
    return { tax: 0, rate: 0, quick: 0 };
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

    /* === Social Insurance + Housing Fund Mode Toggle === */
    var insModeBtns = root.querySelectorAll('[data-ins-mode]');
    var insMode = 'rate';
    insModeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        insMode = btn.getAttribute('data-ins-mode');
        insModeBtns.forEach(function (b) {
          var on = b.getAttribute('data-ins-mode') === insMode;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        $('insRateBox').hidden = insMode !== 'rate';
        $('insAmountBox').hidden = insMode !== 'amount';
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
        if (hintEl) hintEl.textContent = '提示：租房与首套房贷利息不可同时享，已自动按更高一档（' + housingMonthly + ' 元/月）计算。';
      } else {
        housingMonthly = rent + (hasMortgage ? 1000 : 0);
        if (hintEl) hintEl.textContent = '租房扣除与首套房贷利息二选一填报。';
      }

      var elder = Math.max(0, num('subElder', 0));
      var kids = Math.min(6, Math.max(0, num('subKids', 0)));
      var degreeEdu = ($('subDegreeEdu') && $('subDegreeEdu').checked) ? 400 : 0;
      var certAnnual = ($('subCertTax') && $('subCertTax').checked) ? 3600 : 0;
      var medicalAnnual = Math.min(80000, Math.max(0, num('taxMedical', 0)));
      var pensionAnnual = Math.min(12000, Math.max(0, num('taxPension', 0)));
      var healthInsAnnual = Math.min(2400, Math.max(0, num('taxHealthIns', 0)));

      var monthlyTotal = housingMonthly + elder + kids * 2000 + degreeEdu;
      var annualSpecial = monthlyTotal * 12 + certAnnual + medicalAnnual;
      var total = annualSpecial + pensionAnnual + healthInsAnnual;
      return {
        rent: rent,
        hasMortgage: hasMortgage,
        elder: elder,
        kids: kids,
        certAnnual: certAnnual,
        annualSpecial: annualSpecial,
        pensionAnnual: pensionAnnual,
        healthInsAnnual: healthInsAnnual,
        total: total
      };
    }

    var latestTaxSummaryText = '';

    function calculateTax() {
      var annualSalary = Math.max(0, num('taxAnnualSalary', 0));
      var bonus = Math.max(0, num('taxBonus', 0));
      var totalGross = annualSalary + bonus;

      var insMonthly = 0;
      var fundMonthly = 0;
      if (insMode === 'rate') {
        var base = Math.max(0, num('taxInsBase', annualSalary / 12));
        var socialPct = Math.min(30, Math.max(0, num('taxSocialPct', 10.5)));
        var fundPct = Math.min(12, Math.max(0, num('taxFundPct', 7)));
        insMonthly = base * (socialPct / 100);
        fundMonthly = base * (fundPct / 100);
      } else {
        insMonthly = Math.max(0, num('taxSocialFixed', 0));
        fundMonthly = Math.max(0, num('taxFundFixed', 0));
      }
      var annualInsTotal = (insMonthly + fundMonthly) * 12;

      var standardDeduct = 60000;
      var spec = getSpecialDeductions();

      // Scenario 1: Bonus Separate Taxation
      var taxableSalaryOnly = Math.max(0, annualSalary - standardDeduct - annualInsTotal - spec.total);
      var resSalaryOnly = calcAnnualTax(taxableSalaryOnly);
      var resBonusSep = calcSeparateBonusTax(bonus);
      var totalTaxSeparate = resSalaryOnly.tax + resBonusSep.tax;

      // Scenario 2: Bonus Merged into Comprehensive Income
      var taxableMerged = Math.max(0, totalGross - standardDeduct - annualInsTotal - spec.total);
      var resMerged = calcAnnualTax(taxableMerged);
      var totalTaxMerged = resMerged.tax;

      var useMerged = bonus > 0 && totalTaxMerged < totalTaxSeparate;
      var bestTax = useMerged ? totalTaxMerged : totalTaxSeparate;
      var bestRes = useMerged ? resMerged : resSalaryOnly;
      var bestRateLabel = bestRes.label;
      var bestTaxable = useMerged ? taxableMerged : taxableSalaryOnly;

      // Baseline tax WITHOUT special deductions / pension / health ins
      var baseTaxableNoSpec = Math.max(0, (useMerged ? totalGross : annualSalary) - standardDeduct - annualInsTotal);
      var baseTaxNoSpec = calcAnnualTax(baseTaxableNoSpec).tax + (useMerged ? 0 : resBonusSep.tax);
      var realDeductionSaving = Math.max(0, baseTaxNoSpec - bestTax);

      // Paid tax comparison
      var paidRaw = $('taxAlreadyPaid') ? String($('taxAlreadyPaid').value || '').trim() : '';
      var hasPaid = paidRaw !== '' && isFinite(Number(paidRaw));
      var paidTax = hasPaid ? Math.max(0, Number(paidRaw)) : 0;
      var refundDiff = paidTax - bestTax;

      var netAnnual = Math.max(0, totalGross - annualInsTotal - bestTax);
      var netMonthlyAvg = netAnnual / 12;

      // === Smart Refund Optimization Diagnostics (精确算出还能多退多少钱！) ===
      var optTips = [];
      var extraPotential = 0;

      // 1. Year-end bonus PK advice
      if (bonus > 0) {
        var bonusDiff = Math.abs(totalTaxSeparate - totalTaxMerged);
        if (bonusDiff >= 1) {
          optTips.push({
            level: 'good',
            title: useMerged ? '年终奖改选「并入综合所得计税」' : '年终奖改选「全年一次性奖金单独计税」',
            badge: '立省 ' + fmt(bonusDiff, 0),
            desc: '在个税 App 汇算页点进「工资薪金 → 奖金计税方式选择」，切换为推荐方式可直接比另一种多退/少交 ' + fmt(bonusDiff, 2) + '。'
          });
        }
      } else if (bestTax > 0) {
        optTips.push({
          level: 'info',
          title: '如果有年终奖，务必填上测试「单独 vs 合并」',
          badge: '常省 ¥500–¥5000',
          desc: '同一笔年终奖选错计税方式可能白白多交几千元税；3–6 月汇算时在个税 App 里来回点一次即可当场看到差额。'
        });
      }

      // 2. Personal Pension exact marginal benefit (honest 3% withdrawal tax warning!)
      var pensionGap = Math.max(0, 12000 - spec.pensionAnnual);
      if (pensionGap > 0 && bestTax > 0) {
        var taxWithFullPension = calcAnnualTax(Math.max(0, bestTaxable - pensionGap)).tax + (useMerged ? 0 : resBonusSep.tax);
        var pensionSave = Math.max(0, bestTax - taxWithFullPension);
        var netAfter3Pct = Math.max(0, pensionSave - pensionGap * 0.03);
        if (bestRes.rate >= 0.10 && pensionSave >= 100) {
          extraPotential += pensionSave;
          optTips.push({
            level: 'good',
            title: '年底 12/31 前补存个人养老金（还能存 ' + fmt(pensionGap, 0) + '）',
            badge: '明年多退 ' + fmt(pensionSave, 0),
            desc: '你目前处于 ' + Math.round(bestRes.rate * 100) + '% 税率档，存满年度额度明年 3 月可直接多退 ' + fmt(pensionSave, 0) + '（将来退休领取时统一按 3% 扣税，净赚税差约 ' + fmt(netAfter3Pct, 0) + '）。'
          });
        } else if (bestRes.rate > 0 && bestRes.rate <= 0.03) {
          optTips.push({
            level: 'warn',
            title: '当前在 3% 低税率档，不建议为了抵税去存个人养老金',
            badge: '避坑提醒',
            desc: '3% 档存个人养老金现在只省 3%，未来退休领取同样要交 3% 个税，没有税差收益还会锁住资金流动性。'
          });
        }
      }

      // 3. Tax-advantaged commercial health insurance (税优健康险 ¥2400/年)
      var healthGap = Math.max(0, 2400 - spec.healthInsAnnual);
      if (healthGap > 0 && bestRes.rate >= 0.10) {
        var taxWithHealth = calcAnnualTax(Math.max(0, bestTaxable - healthGap)).tax + (useMerged ? 0 : resBonusSep.tax);
        var healthSave = Math.max(0, bestTax - taxWithHealth);
        if (healthSave >= 50) {
          extraPotential += healthSave;
          optTips.push({
            level: 'info',
            title: '带「税优识别码」的商业健康险最高可抵 ¥2,400/年',
            badge: '最高多退 ' + fmt(healthSave, 0),
            desc: '如果你或家人买了符合国家税优目录的医疗险/护理险，把保单上的 18 位税优识别码填进个税 App「商业健康险」可再抵税。'
          });
        }
      }

      // 4. Couple allocation tip (高税率一方 100% 扣除)
      if ((spec.kids > 0 || spec.hasMortgage) && bestRes.rate >= 0.10) {
        optTips.push({
          level: 'good',
          title: '夫妻分摊技巧：子女教育与房贷优先由「高税率一方」100% 扣除',
          badge: '家庭多省数千元',
          desc: '若夫妻双方税率档位不同（例如一方 20% 档、一方 3% 档），不要各扣 50%，把 100% 额度集中填给高税率一方，每个孩子一年最多可多退 ¥4,080。'
        });
      }

      // 5. Missing common deductions reminder
      var missingHints = [];
      if (spec.elder === 0) missingHints.push('父母任一方满 60 周岁当月起即可扣赡养老人（独生 ¥3,000/月）');
      if (spec.certAnnual === 0) missingHints.push('当年考取教资/软考/会计/建造师等证书可定额扣 ¥3,600');
      if (spec.rent === 0 && !spec.hasMortgage) missingHints.push('工作城市无房租房可扣 ¥800–¥1,500/月（免房东房产证）');
      if (missingHints.length && bestTax > 0) {
        optTips.push({
          level: 'info',
          title: '防漏填自查（看看有没有漏掉的专项附加扣除）',
          badge: '颗粒归仓',
          desc: missingHints.join('；') + '。'
        });
      }

      // 6. <= ¥400 or <= ¥120k owe-tax exemption rule
      if (hasPaid && refundDiff < -0.5) {
        var oweAmt = Math.abs(refundDiff);
        if (oweAmt <= 400 || totalGross <= 120000) {
          optTips.unshift({
            level: 'good',
            title: '符合国家「免予补税豁免」条件！',
            badge: '免补 ' + fmt(oweAmt, 0),
            desc: '按国家税务总局规定：依法预缴后，只要年度综合所得 ≤ ¥12 万，或应补税额 ≤ ¥400，汇算时可免予补缴这笔税款。'
          });
        }
      }

      if (bestTax === 0 && !hasPaid) {
        optTips.unshift({
          level: 'good',
          title: '你今年实际应缴个税为 ¥0',
          badge: '全额免税',
          desc: '扣除起征点 ¥60,000、五险一金和专项扣除后已达免税线；如果平时某几个月份工资发得多被公司预扣过个税，明年 3–6 月汇算可 100% 全额退回！'
        });
      }

      renderOptTips($('taxOptList'), optTips.slice(0, 5));

      // === Update Top Strip (Placed high near top as requested!) ===
      var heroTitle = '';
      var heroValue = '';
      var heroSub = '';
      var modeClass = 'is-refund';

      if (hasPaid) {
        if (refundDiff >= 0.5) {
          heroTitle = '年度汇算预计可退税';
          heroValue = fmt(refundDiff, 2);
          heroSub = '已预缴 ' + fmt(paidTax, 2) + ' − 实际应缴 ' + fmt(bestTax, 2) + '（3–6 月直退本人一类银行卡）';
          modeClass = 'is-refund';
        } else if (refundDiff <= -0.5) {
          heroTitle = '年度汇算预计需补税';
          heroValue = fmt(Math.abs(refundDiff), 2);
          heroSub = '实际应缴 ' + fmt(bestTax, 2) + ' − 已预缴 ' + fmt(paidTax, 2) + (Math.abs(refundDiff) <= 400 || totalGross <= 120000 ? '（符合条件可免予补税）' : '');
          modeClass = 'is-owe';
        } else {
          heroTitle = '年度汇算无需退补税';
          heroValue = '¥0.00';
          heroSub = '已预缴个税与全年实际应缴税额持平。';
          modeClass = '';
        }
      } else {
        heroTitle = '已填专项扣除 · 全年可省/退税';
        heroValue = fmt(realDeductionSaving, 2);
        heroSub = '想算 3–6 月精准退/补差额？在第 1 步填入个税 App 里的「已预缴个税」即可';
        modeClass = 'is-refund';
      }

      // Sync BOTH top summary strip AND right sticky panel
      if ($('topTaxHeroTitle')) $('topTaxHeroTitle').textContent = heroTitle;
      if ($('topTaxHeroVal')) $('topTaxHeroVal').textContent = heroValue;
      if ($('topAnnualTaxVal')) $('topAnnualTaxVal').textContent = fmt(bestTax, 2);
      if ($('topTaxBracket')) $('topTaxBracket').textContent = bestRateLabel;
      if ($('topNetMonthlyVal')) $('topNetMonthlyVal').textContent = fmt(netMonthlyAvg, 0) + '/月';
      if ($('topPotentialVal')) {
        $('topPotentialVal').textContent = extraPotential > 0 ? ('还可再省 ' + fmt(extraPotential, 0)) : (bestTax === 0 ? '已达免税上限' : '已接近最优');
      }

      var heroBox = $('taxHeroBox');
      $('taxHeroTitle').textContent = heroTitle;
      $('taxHeroValue').textContent = heroValue;
      $('taxHeroSub').textContent = heroSub;
      if (heroBox) {
        heroBox.classList.remove('is-refund', 'is-owe');
        if (modeClass) heroBox.classList.add(modeClass);
      }

      $('outAnnualTaxDue').textContent = fmt(bestTax, 2);
      $('outTaxBracket').textContent = bestRateLabel;
      $('outNetMonthly').textContent = fmt(netMonthlyAvg, 0) + '/月';
      $('outNetAnnual').textContent = '全年税后到手 ' + fmt(netAnnual, 0);

      $('rowGross').textContent = fmt(totalGross, 0);
      $('rowStandard').textContent = '−' + fmt(standardDeduct, 0);
      $('rowIns').textContent = '−' + fmt(annualInsTotal, 0) + '（社保 ' + fmt(insMonthly, 0) + ' + 公积金 ' + fmt(fundMonthly, 0) + '/月）';
      $('rowSpec').textContent = '−' + fmt(spec.total, 0);
      $('rowTaxable').textContent = fmt(bestTaxable, 0);
      $('rowTaxDue').textContent = fmt(bestTax, 2);

      var bonusCard = $('bonusPkCard');
      if (bonusCard) {
        if (bonus > 0) {
          bonusCard.hidden = false;
          var diff = Math.abs(totalTaxSeparate - totalTaxMerged);
          $('pkSeparateTax').textContent = fmt(totalTaxSeparate, 2);
          $('pkMergedTax').textContent = fmt(totalTaxMerged, 2);
          if (diff < 0.5) {
            $('pkAdvice').textContent = '两种计税方式总税额相同，任选其一即可。';
          } else if (useMerged) {
            $('pkAdvice').textContent = '推荐选择「并入综合所得计税」，比单独计税多省 ' + fmt(diff, 2) + '！';
          } else {
            $('pkAdvice').textContent = '推荐选择「全年一次性奖金单独计税」，比合并计税多省 ' + fmt(diff, 2) + '！';
          }
        } else {
          bonusCard.hidden = true;
        }
      }

      latestTaxSummaryText =
        '【2026 个税退税精算明细】\n' +
        '全年税前收入：' + fmt(totalGross, 0) + '（含年终奖 ' + fmt(bonus, 0) + '）\n' +
        '全年五险一金个人缴纳：' + fmt(annualInsTotal, 0) + '\n' +
        '专项附加扣除+养老金/健康险：' + fmt(spec.total, 0) + '\n' +
        '适用税率档位：' + bestRateLabel + '\n' +
        '全年应缴个税：' + fmt(bestTax, 2) + '（扣除项省税 ' + fmt(realDeductionSaving, 2) + '）\n' +
        (hasPaid ? ('已预缴 ' + fmt(paidTax, 2) + ' → ' + (refundDiff >= 0 ? '预计退税 ' + fmt(refundDiff, 2) : '预计补税 ' + fmt(Math.abs(refundDiff), 2)) + '\n') : '') +
        '平均每月税后到手：' + fmt(netMonthlyAvg, 0);
    }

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

      $('outShopGrand').textContent = fmt(totalSub, 0);
      $('outShopPhone').textContent = fmt(phoneSub, 0);
      $('outShopApp').textContent = fmt(appSub, 0);
      $('outShopCar').textContent = fmt(carSub, 0);
      $('outShopSkill').textContent = fmt(skillCash, 0);
    }

    root.querySelectorAll('input, select').forEach(function (el) {
      if (el.id === 'taxMonthlySalary' || el.id === 'taxAnnualSalary') return;
      el.addEventListener('input', function () { calculateTax(); calculateSubsidy(); });
      el.addEventListener('change', function () { calculateTax(); calculateSubsidy(); });
    });

    if ($('taxCalcNowBtn')) {
      $('taxCalcNowBtn').addEventListener('click', function () {
        calculateTax();
        var box = $('taxResultAnchor');
        if (box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        showToast('已按官方 7 级累进税率表更新精算结果');
      });
    }

    if ($('taxResetBtn')) {
      $('taxResetBtn').addEventListener('click', function () {
        baseTouched = false;
        $('taxMonthlySalary').value = 12000;
        $('taxAnnualSalary').value = 144000;
        $('taxBonus').value = 0;
        $('taxInsBase').value = 12000;
        $('taxSocialPct').value = 10.5;
        $('taxFundPct').value = 7;
        $('taxSocialFixed').value = 1260;
        $('taxFundFixed').value = 840;
        $('subRent').value = 1500;
        $('subMortgage').checked = false;
        $('subElder').value = 0;
        $('subKids').value = 0;
        $('subDegreeEdu').checked = false;
        $('subCertTax').checked = false;
        $('taxMedical').value = 0;
        $('taxPension').value = 0;
        if ($('taxHealthIns')) $('taxHealthIns').value = 0;
        $('taxAlreadyPaid').value = '';
        calculateTax();
        showToast('已恢复默认示例参数');
      });
    }

    if ($('copyTaxSummaryBtn')) {
      $('copyTaxSummaryBtn').addEventListener('click', function () {
        calculateTax();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(latestTaxSummaryText).then(function () {
            showToast('已复制个税精算明细');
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

    calculateTax();
    calculateSubsidy();
  }

  initCalculator();
})();
