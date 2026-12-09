(function () {
  var STUDIO_DOCS = {
    'FF-2026-005': {
      badge: 'CHANGE ORDER',
      client: 'Veridian Health Tech',
      attn: 'Dr. Marcus Cole',
      project: 'Patient Portal UX & Design System',
      issue: 'Nov 20, 2026',
      due: 'Dec 04, 2026',
      status: 'Overdue',
      line: 'Scope Change Order — Nov 18, 2026 (TS-004)',
      qty: '6.8',
      rate: '$125.00',
      total: '$850.00'
    },
    'FF-2026-006': {
      badge: 'QUOTE',
      client: 'Kestrel Outdoor Gear',
      attn: 'Samira Patel',
      project: 'Q1 Product Launch Landing Pages',
      issue: 'Dec 04, 2026',
      due: 'Dec 18, 2026',
      status: 'Sent',
      line: 'Q1 Product Launch Landing Pages (50% Deposit Quote)',
      qty: '1',
      rate: '$3,200.00',
      total: '$3,200.00'
    },
    'FF-2026-003': {
      badge: 'DEPOSIT INVOICE',
      client: 'Veridian Health Tech',
      attn: 'Dr. Marcus Cole',
      project: 'Patient Portal UX & Design System',
      issue: 'Aug 10, 2026',
      due: 'Aug 24, 2026',
      status: 'Paid',
      line: 'Patient Portal UX — 50% Kickoff Deposit',
      qty: '1',
      rate: '$3,100.00',
      total: '$3,100.00'
    },
    'FF-2026-004': {
      badge: 'INVOICE',
      client: 'Harbor Architecture',
      attn: 'David Chen',
      project: 'Portfolio Rebuild & CMS Migration',
      issue: 'Oct 25, 2026',
      due: 'Nov 08, 2026',
      status: 'Overdue',
      line: 'Milestone Deliverable — Sep 12, 2026 (TS-003)',
      qty: '19.5',
      rate: '$100.00',
      total: '$1,950.00'
    }
  };

  var activeStudioRef = 'FF-2026-005';

  function renderStudioCard(ref) {
    var d = STUDIO_DOCS[ref] || STUDIO_DOCS['FF-2026-005'];
    var btns = Object.keys(STUDIO_DOCS).map(function (k) {
      return '<button class="doc-btn ' + (k === ref ? 'active' : '') + '" data-ref="' + k + '">' + k + ' (' + STUDIO_DOCS[k].badge + ')</button>';
    }).join('');
    return (
      '<div class="studio-controls"><strong style="font-size:12.5px;color:#475569">Switch Reference # (H2):</strong>' + btns + '</div>' +
      '<div class="studio-doc">' +
        '<div class="sd-head"><div><strong style="font-size:18px">Northbeam Digital</strong><div style="font-size:12px;color:#94A3B8">510 Congress Ave, Austin, TX • taylor@northbeamdigital.example</div></div><div style="font-size:20px;font-weight:900;color:#5EEAD4">' + d.badge + '</div></div>' +
        '<div class="sd-body">' +
          '<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:14px;margin-bottom:14px">' +
            '<div><div style="font-size:11px;font-weight:800;color:#0D9488">PREPARED FOR</div><strong>' + d.client + '</strong><div style="font-size:12.5px;color:#64748B">Attn: ' + d.attn + ' • ' + d.project + '</div></div>' +
            '<div style="text-align:right;font-size:12.5px"><div><strong>Ref:</strong> ' + ref + '</div><div><strong>Issued:</strong> ' + d.issue + ' • <strong>Due:</strong> ' + d.due + '</div><div><strong>Status:</strong> ' + d.status + '</div></div>' +
          '</div>' +
          '<table class="pv-tbl"><thead><tr><th>Deliverable / Scope Line Item</th><th class="r">Qty/Hrs</th><th class="r">Rate</th><th class="r">Amount</th></tr></thead>' +
          '<tbody><tr><td>' + d.line + '</td><td class="r">' + d.qty + '</td><td class="r">' + d.rate + '</td><td class="r"><strong>' + d.total + '</strong></td></tr></tbody></table>' +
          '<div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;background:#F0FDFA;border:1px solid #99F6E4;padding:10px 14px;border-radius:8px;font-size:13px"><span>Payment: pay.northbeamdigital.example | ACH 021000021</span><strong style="font-size:16px;color:#0F172A">TOTAL DUE: ' + d.total + '</strong></div>' +
        '</div>' +
      '</div>'
    );
  }

  var TABS = {
    dashboard: function () {
      return (
        '<div class="pv-kpis">' +
          '<div class="pv-kpi"><div class="h" style="background:#059669">YTD PAID</div><div class="v">$10,300</div></div>' +
          '<div class="pv-kpi"><div class="h" style="background:#4F46E5">RECEIVABLES</div><div class="v">$5,200</div></div>' +
          '<div class="pv-kpi"><div class="h" style="background:#E11D48">OVERDUE ($)</div><div class="v">$2,800</div></div>' +
          '<div class="pv-kpi"><div class="h" style="background:#D97706">DEDUCTIBLE</div><div class="v">$2,000</div></div>' +
          '<div class="pv-kpi"><div class="h" style="background:#0D9488">NET PROFIT</div><div class="v">$8,300</div></div>' +
          '<div class="pv-kpi"><div class="h" style="background:#7C3AED">TAX (28%)</div><div class="v">$2,324</div></div>' +
        '</div>' +
        '<div class="table-scroll"><table class="pv-tbl"><thead><tr><th>Quarter</th><th class="r">Collected Cash</th><th class="r">Deductible Expenses</th><th class="r">Est. Tax Reserve (28%)</th></tr></thead>' +
        '<tbody>' +
          '<tr><td><strong>Q1 (Jan–Mar)</strong></td><td class="r">$4,800</td><td class="r">$348</td><td class="r"><strong>$1,247</strong></td></tr>' +
          '<tr><td><strong>Q2 (Apr–Jun)</strong></td><td class="r">$2,400</td><td class="r">$485</td><td class="r"><strong>$536</strong></td></tr>' +
          '<tr><td><strong>Q3 (Jul–Sep)</strong></td><td class="r">$3,100</td><td class="r">$970</td><td class="r"><strong>$596</strong></td></tr>' +
          '<tr><td><strong>Q4 (Oct–Dec)</strong></td><td class="r">$0</td><td class="r">$197</td><td class="r"><strong>$0</strong></td></tr>' +
          '<tr style="background:#F0FDFA"><td><strong>Annual Total</strong></td><td class="r"><strong>$10,300</strong></td><td class="r"><strong>$2,000</strong></td><td class="r"><strong>$2,379</strong></td></tr>' +
        '</tbody></table></div>'
      );
    },
    projects: function () {
      return (
        '<div class="table-scroll"><table class="pv-tbl"><thead><tr><th>ID</th><th>Client</th><th>Project</th><th>Handover Gate (Auto)</th><th>Revs</th><th>Scope Alert (Auto)</th><th class="r">Eff. $/Hr</th></tr></thead>' +
        '<tbody>' +
          '<tr><td><strong>PRJ-001</strong></td><td>Cedar &amp; Co. Roasters</td><td>Shopify Redesign</td><td><span class="pill pill-gry">Released</span></td><td>1 / 2</td><td><span class="pill pill-grn">Within Scope</span></td><td class="r"><strong>$120.00</strong></td></tr>' +
          '<tr><td><strong>PRJ-002</strong></td><td>Veridian Health Tech</td><td>Patient Portal UX</td><td><span class="pill pill-red">Hold — Overdue Balance</span></td><td><strong>3 / 2</strong></td><td><span class="pill pill-red">Over Scope!</span></td><td class="r"><strong>$109.15</strong></td></tr>' +
          '<tr><td><strong>PRJ-003</strong></td><td>Apex Logistics LLC</td><td>Analytics Retainer</td><td><span class="pill pill-grn">Cleared</span></td><td>1 / 3</td><td><span class="pill pill-grn">Within Scope</span></td><td class="r"><strong>$94.12</strong></td></tr>' +
          '<tr><td><strong>PRJ-004</strong></td><td>Harbor Architecture</td><td>Portfolio Rebuild</td><td><span class="pill pill-red">Hold — Overdue Balance</span></td><td><strong>2 / 2</strong></td><td><span class="pill pill-amb">At Limit</span></td><td class="r"><strong>$108.33</strong></td></tr>' +
          '<tr><td><strong>PRJ-005</strong></td><td>Kestrel Outdoor Gear</td><td>Launch Landing Pages</td><td><span class="pill pill-amb">Hold — Deposit Unpaid</span></td><td>0 / 2</td><td><span class="pill pill-grn">Within Scope</span></td><td class="r">—</td></tr>' +
        '</tbody></table></div>'
      );
    },
    timescope: function () {
      return (
        '<div class="table-scroll"><table class="pv-tbl"><thead><tr><th>Entry</th><th>Project</th><th>Client (Auto)</th><th>Entry Type</th><th class="r">Hrs</th><th class="r">Amount</th><th>Status</th><th>Invoice #</th></tr></thead>' +
        '<tbody>' +
          '<tr><td><strong>TS-004</strong></td><td>PRJ-002</td><td>Veridian Health Tech</td><td><span class="pill pill-pur">Scope Change Order</span></td><td class="r">6.80</td><td class="r">$850.00</td><td><span class="pill pill-grn">Billed</span></td><td>FF-2026-005</td></tr>' +
          '<tr><td><strong>TS-005</strong></td><td>PRJ-002</td><td>Veridian Health Tech</td><td><span class="pill pill-pur">Scope Change Order</span></td><td class="r">6.00</td><td class="r"><strong>$750.00</strong></td><td><span class="pill pill-amb">Unbilled</span></td><td><em>1-Click Ready</em></td></tr>' +
          '<tr><td><strong>TS-006</strong></td><td>PRJ-003</td><td>Apex Logistics LLC</td><td>Billable Time</td><td class="r">5.50</td><td class="r"><strong>$660.00</strong></td><td><span class="pill pill-amb">Unbilled</span></td><td><em>1-Click Ready</em></td></tr>' +
          '<tr><td><strong>TS-001</strong></td><td>PRJ-001</td><td>Cedar &amp; Co. Roasters</td><td>Milestone Deliverable</td><td class="r">40.00</td><td class="r">$4,800.00</td><td><span class="pill pill-grn">Billed</span></td><td>FF-2026-001</td></tr>' +
        '</tbody></table></div>'
      );
    },
    invoices: function () {
      return (
        '<div class="table-scroll"><table class="pv-tbl"><thead><tr><th>Ref #</th><th>Client (Auto)</th><th>Doc Type</th><th>Due Date</th><th class="r">Total Due</th><th>Status</th><th class="r">Days Overdue</th></tr></thead>' +
        '<tbody>' +
          '<tr><td><strong>FF-2026-001</strong></td><td>Cedar &amp; Co. Roasters</td><td>Invoice</td><td>2026-03-01</td><td class="r">$4,800.00</td><td><span class="pill pill-grn">Paid</span></td><td class="r">0</td></tr>' +
          '<tr><td><strong>FF-2026-004</strong></td><td>Harbor Architecture</td><td>Invoice</td><td>2026-11-08</td><td class="r"><strong>$1,950.00</strong></td><td><span class="pill pill-red">Overdue</span></td><td class="r"><strong>31</strong></td></tr>' +
          '<tr><td><strong>FF-2026-005</strong></td><td>Veridian Health Tech</td><td><span class="pill pill-pur">Change Order</span></td><td>2026-12-04</td><td class="r"><strong>$850.00</strong></td><td><span class="pill pill-red">Overdue</span></td><td class="r"><strong>5</strong></td></tr>' +
          '<tr><td><strong>FF-2026-006</strong></td><td>Kestrel Outdoor Gear</td><td>Quote</td><td>2026-12-18</td><td class="r">$3,200.00</td><td><span class="pill pill-blu">Sent</span></td><td class="r">0 <em>(excl. AR)</em></td></tr>' +
          '<tr><td><strong>FF-2026-007</strong></td><td>Apex Logistics LLC</td><td>Invoice</td><td>2026-12-16</td><td class="r">$2,400.00</td><td><span class="pill pill-blu">Sent</span></td><td class="r">0</td></tr>' +
        '</tbody></table></div>'
      );
    },
    expenses: function () {
      return (
        '<div class="table-scroll"><table class="pv-tbl"><thead><tr><th>ID</th><th>Date</th><th>Vendor</th><th>Category</th><th class="r">Amount</th><th>Deductible?</th><th>Quarter</th></tr></thead>' +
        '<tbody>' +
          '<tr><td><strong>EXP-001</strong></td><td>2026-01-10</td><td>Google Workspace</td><td>Software &amp; SaaS</td><td class="r">$168.00</td><td>Yes</td><td>Q1</td></tr>' +
          '<tr><td><strong>EXP-002</strong></td><td>2026-02-18</td><td>Figma</td><td>Software &amp; SaaS</td><td class="r">$180.00</td><td>Yes</td><td>Q1</td></tr>' +
          '<tr><td><strong>EXP-003</strong></td><td>2026-04-12</td><td>Dell</td><td>Hardware &amp; Gear</td><td class="r">$485.00</td><td>Yes</td><td>Q2</td></tr>' +
          '<tr><td><strong>EXP-004</strong></td><td>2026-07-08</td><td>QA Specialist</td><td>Contractors</td><td class="r">$520.00</td><td>Yes</td><td>Q3</td></tr>' +
          '<tr><td><strong>EXP-005</strong></td><td>2026-09-15</td><td>Fiber ISP</td><td>Home Office</td><td class="r">$450.00</td><td>Yes</td><td>Q3</td></tr>' +
          '<tr><td><strong>EXP-006</strong></td><td>2026-11-05</td><td>Stripe</td><td>Payment &amp; Bank Fees</td><td class="r">$197.00</td><td>Yes</td><td>Q4</td></tr>' +
        '</tbody></table></div>'
      );
    },
    studio: function () {
      return renderStudioCard(activeStudioRef);
    }
  };

  function showTab(key) {
    var stage = document.getElementById('previewStage');
    if (!stage || !TABS[key]) return;
    stage.innerHTML = TABS[key]();
    document.querySelectorAll('.ptab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === key;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (key === 'studio') {
      stage.querySelectorAll('.doc-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeStudioRef = btn.getAttribute('data-ref');
          showTab('studio');
        });
      });
    }
  }

  document.querySelectorAll('.ptab').forEach(function (b) {
    b.addEventListener('click', function () { showTab(b.getAttribute('data-tab')); });
  });
  showTab('dashboard');

  // Scope-Creep & Effective Hourly Rate Calculator
  function fmtMoney(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function updateCalc() {
    var fee = Math.max(0, parseFloat(document.getElementById('cFee').value) || 0);
    var est = Math.max(1, parseFloat(document.getElementById('cEstHrs').value) || 1);
    var extra = Math.max(0, parseFloat(document.getElementById('cExtraHrs').value) || 0);
    var coRate = Math.max(0, parseFloat(document.getElementById('cCoRate').value) || 0);
    var saas = Math.max(0, parseFloat(document.getElementById('cSaasMo').value) || 0);

    var planned = fee / est;
    var actual = fee / (est + extra);
    var dropPct = planned > 0 ? ((planned - actual) / planned) * 100 : 0;
    var coQuote = extra * coRate;
    var saasSave = Math.max(0, Math.round(saas * 36 - 19));

    document.getElementById('outPlanned').textContent = fmtMoney(planned) + '/hr';
    document.getElementById('outActual').textContent = fmtMoney(actual) + '/hr';
    document.getElementById('outDrop').textContent = extra > 0 ? ('-' + dropPct.toFixed(1) + '% margin erosion') : '0% — Right on estimate';
    document.getElementById('outCo').textContent = fmtMoney(coQuote);
    document.getElementById('outSaas').textContent = '$' + saasSave.toLocaleString('en-US');

    var adv = document.getElementById('outAdvice');
    if (extra === 0) {
      adv.innerHTML = '<strong>Clean Scope!</strong> Lock your revision cap inside FreelanceFlow OS and keep your effective rate steady at <strong>' + fmtMoney(planned) + '/hr</strong>.';
    } else {
      adv.innerHTML = '<strong>Scope Creep Alert:</strong> Absorbing ' + extra + ' unbilled hours slashes your real rate from <strong>' + fmtMoney(planned) + '/hr</strong> down to <strong>' + fmtMoney(actual) + '/hr</strong>. Logging those hours as a <strong>Scope Change Order</strong> recovers <strong>' + fmtMoney(coQuote) + '</strong> — paying for FreelanceFlow OS ' + Math.max(1, Math.round(coQuote / 19)) + '× over on a single project.';
    }
  }

  ['cFee', 'cEstHrs', 'cExtraHrs', 'cCoRate', 'cSaasMo'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', updateCalc);
  });
  updateCalc();
})();
