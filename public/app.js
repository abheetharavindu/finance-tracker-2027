let state = {
  cashInHand: 85000,
  liabilities: [],
  transactions: JSON.parse(localStorage.getItem('ab_finance_tx') || '[]')
};

const fmt = (n) => 'LKR ' + Number(n).toLocaleString('en-LK', { maximumFractionDigits: 0 });

async function init() {
  document.getElementById('txDate').value = new Date().toISOString().split('T')[0];

  document.getElementById('txMethod').addEventListener('change', (e) => {
    document.getElementById('ccWarning').classList.toggle('hidden', e.target.value !== 'card');
  });

  const res = await fetch('/api/index.php');
  const data = await res.json();
  state.liabilities = data.liabilities.sort((a, b) => b.monthly_rate - a.monthly_rate);
  state.cashInHand = data.user.cash_in_hand;

  renderDashboard();
  renderTransactions();
}

function renderDashboard() {
  const totalDebt = state.liabilities.reduce((s, l) => s + l.principal, 0);
  const totalMonthlyInt = state.liabilities.reduce((s, l) => s + (l.principal * (l.monthly_rate / 100)), 0);

  document.getElementById('kpiDebt').innerText = fmt(totalDebt);
  document.getElementById('kpiInterest').innerText = fmt(totalMonthlyInt);
  document.getElementById('kpiCash').innerText = fmt(state.cashInHand);

  const tbody = document.getElementById('liabilitiesBody');
  tbody.innerHTML = state.liabilities.map(l => {
    const monthlyInt = l.principal * (l.monthly_rate / 100);
    const daysLeft = Math.ceil((new Date(l.expire_date) - new Date()) / (1000 * 60 * 60 * 24));
    const badgeColor = daysLeft < 100 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-50 text-emerald-700';

    return `
      <tr class="hover:bg-slate-50">
        <td class="px-4 py-3">
          <div class="font-semibold text-[#0B1F3A]">${l.provider}</div>
          <div class="text-xs text-slate-500">${l.item_name}</div>
        </td>
        <td class="px-4 py-3 text-xs font-mono text-slate-600">${l.ticket_no}</td>
        <td class="px-4 py-3 text-right font-semibold">${Number(l.principal).toLocaleString()}</td>
        <td class="px-4 py-3 text-right text-xs font-bold ${l.monthly_rate >= 2.3 ? 'text-rose-600' : 'text-slate-600'}">${l.monthly_rate}%</td>
        <td class="px-4 py-3 text-right text-amber-700 font-medium">${Math.round(monthlyInt).toLocaleString()}</td>
        <td class="px-4 py-3">
          <span class="text-[11px] font-semibold px-2 py-1 rounded-full ${badgeColor}">
            ${l.expire_date} (${daysLeft}d)
          </span>
        </td>
      </tr>
    `;
  }).join('');

  renderCharts();
}

function renderCharts() {
  const byProvider = {};
  const intByProvider = {};
  state.liabilities.forEach(l => {
    byProvider[l.provider] = (byProvider[l.provider] || 0) + l.principal;
    intByProvider[l.provider] = (intByProvider[l.provider] || 0) + (l.principal * l.monthly_rate / 100);
  });

  new Chart(document.getElementById('debtChart'), {
    type: 'doughnut',
    data: {
      labels: Object.keys(byProvider),
      datasets: [{
        data: Object.values(byProvider),
        backgroundColor: ['#0B1F3A', '#E68A00', '#12B5A6']
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
  });

  new Chart(document.getElementById('interestChart'), {
    type: 'bar',
    data: {
      labels: Object.keys(intByProvider),
      datasets: [{
        label: 'Monthly Interest (LKR)',
        data: Object.values(intByProvider).map(Math.round),
        backgroundColor: ['#24559A', '#E68A00', '#12B5A6'],
        borderRadius: 6
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
  });
}

document.getElementById('logForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const tx = {
    date: document.getElementById('txDate').value,
    type: document.getElementById('txType').value,
    category: document.getElementById('txCategory').value,
    method: document.getElementById('txMethod').value,
    amount: Number(document.getElementById('txAmount').value)
  };
  state.transactions.unshift(tx);
  localStorage.setItem('ab_finance_tx', JSON.stringify(state.transactions));

  if (tx.method === 'cash' || tx.method === 'bank') {
    state.cashInHand += (tx.type === 'income' ? tx.amount : -tx.amount);
  }
  renderDashboard();
  renderTransactions();
  e.target.reset();
  document.getElementById('txDate').value = new Date().toISOString().split('T')[0];
});

function renderTransactions() {
  const list = document.getElementById('txList');
  if (!state.transactions.length) {
    list.innerHTML = `<p class="text-xs text-slate-400 py-3">No daily logs yet. Start adding today's expenses above.</p>`;
    return;
  }
  list.innerHTML = state.transactions.slice(0, 10).map(t => `
    <div class="py-2 flex justify-between items-center">
      <div>
        <span class="font-medium text-[#0B1F3A]">${t.category}</span>
        <span class="text-xs text-slate-400 ml-2">${t.date} • ${t.method.toUpperCase()}</span>
      </div>
      <span class="font-semibold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}">
        ${t.type === 'income' ? '+' : '-'}${Number(t.amount).toLocaleString()}
      </span>
    </div>
  `).join('');
}

function exportForAI() {
  const totalDebt = state.liabilities.reduce((s, l) => s + l.principal, 0);
  const summary = `Financial Snapshot (${new Date().toISOString().split('T')[0]}):
- Cash in Hand: ${fmt(state.cashInHand)}
- Total Active Debt: ${fmt(totalDebt)}
- Recent Logs (${state.transactions.length} entries):
${state.transactions.slice(0, 7).map(t => `  * ${t.date} | ${t.type} | ${t.category} (${t.method}): LKR ${t.amount}`).join('\n')}`;

  navigator.clipboard.writeText(summary);
  alert('Summary copied! Paste it in Gemini chat for updated weekly guidance.');
}

init();
