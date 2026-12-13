(() => {
  const KEY = 'agro-buddy-data-v1';
  const LEGACY_KEY = 'hazi-agro-data-v1';
  function farmDateString(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(date);
    const values = Object.fromEntries(parts.filter(part => part.type !== 'literal').map(part => [part.type, part.value]));
    return `${values.year}-${values.month}-${values.day}`;
  }
  const today = farmDateString();
  const seed = { transactions: [], cattle: [], sales: [], ponds: [], tasks: [], settings: { name: 'Agro Buddy', locale: 'bn', theme: 'light' } };
  let data;
  try { data = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem(LEGACY_KEY)) || structuredClone(seed); }
  catch { data = structuredClone(seed); }
  if (!Array.isArray(data.transactions)) data.transactions = [];
  if (!Array.isArray(data.cattle)) data.cattle = [];
  if (!Array.isArray(data.sales)) data.sales = [];
  if (!Array.isArray(data.ponds)) data.ponds = [];
  if (!Array.isArray(data.tasks)) data.tasks = [];
  data.settings = { ...seed.settings, ...(data.settings || {}) };
  if (data.settings?.name === 'Hazi Agro Group') data.settings.name = 'Agro Buddy';
  try { if (!localStorage.getItem(KEY) && localStorage.getItem(LEGACY_KEY)) localStorage.setItem(KEY, JSON.stringify(data)); } catch {}
  const $ = sel => document.querySelector(sel);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const dictionary = {
    bn: { dashboard:'ড্যাশবোর্ড',accounts:'আয়-ব্যয়',cattle:'গরু',sales:'দুধ বিক্রি',ponds:'পুকুর ও মাছ',tasks:'কাজ ও রিমাইন্ডার',reports:'রিপোর্ট',farmLocation:'কুষ্টিয়া · মিরপুর',owner:'মালিক · অ্যাডমিন',greeting:'আপনার খামারের সারাংশ',offlineReady:'অফলাইন প্রস্তুত',version:'সংস্করণ 1.2.0',welcome:'আসসালামু আলাইকুম, Toufik',subwelcome:'আজ আপনার খামারের অবস্থা এক নজরে দেখুন।',today:'আজ',income:'মোট আয়',expenses:'চলতি খরচ',profit:'অপারেটিং লাভ',due:'পাওনা',month:'এই মাস',cowCount:'মোট গরু',milkToday:'আজকের দুধ',pondCount:'সক্রিয় পুকুর',openTasks:'বাকি কাজ',trend:'আয়-ব্যয়ের ধারা',last7:'গত ৭ দিন',incomeLegend:'আয়',expenseLegend:'চলতি খরচ',todayWork:'আজকের কাজ',seeAll:'সব দেখুন',recent:'সাম্প্রতিক লেনদেন',cashflow:'টাকার অবস্থান',quick:'দ্রুত এন্ট্রি',addTransaction:'লেনদেন যোগ',buyCattle:'গরু কেনা',milkSale:'দুধ বিক্রি',newTask:'কাজ যোগ',approved:'নিশ্চিত',pending:'অনুমোদনের অপেক্ষায়',local:'স্থানীয় বিক্রি',vendors:'বিক্রেতা',cattleTitle:'গরুর হিসাব',cattleDesc:'গরু কেনা ও মোট সংখ্যা',salesTitle:'দুধ বিক্রি',salesDesc:'দৈনিক বিক্রি, বিক্রেতা ও পাওনা',pondsTitle:'পুকুর ও মাছ',pondsDesc:'পুকুরের ট্রিটমেন্ট ও খরচ',tasksTitle:'কাজ ও রিমাইন্ডার',tasksDesc:'কাজ বরাদ্দ, সময় ও সম্পন্নের অবস্থা',reportsTitle:'রিপোর্ট',reportsDesc:'ব্যবসার হিসাব ডাউনলোড করুন',accountsTitle:'আয়-ব্যয়ের খাতা',accountsDesc:'মূলধন, ঋণ, আয় ও খরচ আলাদা রাখুন',add:'যোগ করুন',exportCsv:'Excel/CSV ডাউনলোড',exportPdf:'PDF প্রিন্ট',date:'তারিখ',type:'ধরন',category:'খাত',amount:'পরিমাণ (৳)',medium:'টাকার মাধ্যম',note:'বিবরণ',status:'অবস্থা',action:'অ্যাকশন',noData:'এখনো কোনো তথ্য নেই',addFirst:'প্রথম এন্ট্রি যোগ করুন',incomeType:'আয়',expenseType:'চলতি খরচ',capitalType:'নিজের মূলধন',loanType:'ঋণ',purchaseType:'গরু কেনা',localSale:'স্থানীয়',vendorSale:'বিক্রেতা',liters:'লিটার',pricePerLiter:'প্রতি লিটার দাম',buyer:'ক্রেতা / বিক্রেতা',paidAmount:'এখন পেয়েছেন (৳)',cattleNumber:'গরুর সংখ্যা',totalPrice:'মোট দাম (৳)',seller:'বিক্রেতার নাম',paymentStatus:'পরিশোধের অবস্থা',paid:'পরিশোধিত',unpaid:'বাকি',pondName:'পুকুরের নাম',treatment:'ট্রিটমেন্ট / খাবার',assignee:'দায়িত্বপ্রাপ্ত',area:'সেক্টর',dueDate:'কাজের তারিখ',title:'কাজের নাম',save:'সংরক্ষণ করুন',cancel:'বাতিল',taskDone:'সম্পন্ন',markDone:'সম্পন্ন করুন',adminApproval:'অ্যাডমিন অনুমোদন',cash:'নগদ',bank:'ব্যাংক',bKash:'বিকাশ',nagad:'নগদ (মোবাইল)',rocket:'রকেট',cashBalance:'নগদ',bankBalance:'ব্যাংক',walletBalance:'মোবাইল ওয়ালেট',invested:'মূলধন ও ঋণ',purchaseOut:'গরু কেনা',net:'নিট নগদ প্রবাহ',profitHint:'আয় − চলতি খরচ',dueHint:'অপরিশোধিত বিক্রি',recentLabel:'সাম্প্রতিক ৫টি',expensesByCategory:'খরচের খাত',settings:'সেটিংস',businessName:'ব্যবসার নাম',language:'ভাষা',theme:'থিম',light:'লাইট',dark:'ডার্ক',dataNotice:'এই সংস্করণের তথ্য এই ডিভাইসের ব্রাউজারে থাকে। একাধিক ডিভাইসে সিঙ্কের সার্ভার এখনো যুক্ত হয়নি।',receipt:'রসিদের ছবি (ঐচ্ছিক)',csvDownloaded:'CSV রিপোর্ট ডাউনলোড হয়েছে',saved:'তথ্য সংরক্ষণ হয়েছে',offlineSaved:'অফলাইনে সংরক্ষিত হয়েছে',monthProfit:'মাসের অপারেটিং লাভ',yearProfit:'বছরের অপারেটিং লাভ',loanOutstanding:'ঋণ (রেকর্ড)',labor:'কর্মচারীর বেতন',fishSales:'মাছ বিক্রি',confirmDelete:'এই এন্ট্রি মুছবেন?',financialDisclaimer:'লাভের হিসাবে মূলধন, ঋণ ও গরু কেনা চলতি আয়-খরচের বাইরে দেখানো হয়।' },
    en: { dashboard:'Dashboard',accounts:'Accounts',cattle:'Cattle',sales:'Milk sales',ponds:'Ponds & fish',tasks:'Tasks & reminders',reports:'Reports',farmLocation:'Kushtia · Mirpur',owner:'Owner · Admin',greeting:'Your farm at a glance',offlineReady:'Offline ready',version:'Version 1.2.0',welcome:'Welcome, Toufik',subwelcome:'Here is the latest view of your farm.',today:'Today',income:'Total income',expenses:'Operating costs',profit:'Operating profit',due:'Receivables',month:'This month',cowCount:'Total cattle',milkToday:'Milk today',pondCount:'Active ponds',openTasks:'Open tasks',trend:'Income and cost trend',last7:'Last 7 days',incomeLegend:'Income',expenseLegend:'Operating costs',todayWork:'Today’s work',seeAll:'View all',recent:'Recent transactions',cashflow:'Money position',quick:'Quick entry',addTransaction:'Add transaction',buyCattle:'Buy cattle',milkSale:'Milk sale',newTask:'Add task',approved:'Approved',pending:'Pending approval',local:'Local sales',vendors:'Vendors',cattleTitle:'Cattle records',cattleDesc:'Purchases and herd count',salesTitle:'Milk sales',salesDesc:'Daily sales, vendors and receivables',pondsTitle:'Ponds & fish',pondsDesc:'Pond treatments and costs',tasksTitle:'Tasks & reminders',tasksDesc:'Assign work, due dates and completion',reportsTitle:'Reports',reportsDesc:'Download business records',accountsTitle:'Income and expense ledger',accountsDesc:'Keep capital, loans, income and costs separate',add:'Add',exportCsv:'Download CSV',exportPdf:'Print / Save PDF',date:'Date',type:'Type',category:'Category',amount:'Amount (৳)',medium:'Payment method',note:'Description',status:'Status',action:'Action',noData:'No records yet',addFirst:'Add the first record',incomeType:'Income',expenseType:'Operating cost',capitalType:'Owner capital',loanType:'Loan',purchaseType:'Cattle purchase',localSale:'Local',vendorSale:'Vendor',liters:'Litres',pricePerLiter:'Price per litre',buyer:'Buyer / vendor',paidAmount:'Received now (৳)',cattleNumber:'Number of cattle',totalPrice:'Total price (৳)',seller:'Seller name',paymentStatus:'Payment status',paid:'Paid',unpaid:'Due',pondName:'Pond name',treatment:'Treatment / feed',assignee:'Assigned to',area:'Sector',dueDate:'Task date',title:'Task name',save:'Save',cancel:'Cancel',taskDone:'Complete',markDone:'Mark complete',adminApproval:'Admin approval',cash:'Cash',bank:'Bank',bKash:'bKash',nagad:'Nagad',rocket:'Rocket',cashBalance:'Cash',bankBalance:'Bank',walletBalance:'Mobile wallet',invested:'Capital and loan',purchaseOut:'Cattle purchases',net:'Net cash flow',profitHint:'Income − operating costs',dueHint:'Unpaid sales',recentLabel:'Latest 5',expensesByCategory:'Costs by category',settings:'Settings',businessName:'Business name',language:'Language',theme:'Theme',light:'Light',dark:'Dark',dataNotice:'This version saves data in this browser on this device. Cloud sync across devices is not connected yet.',receipt:'Receipt image (optional)',csvDownloaded:'CSV report downloaded',saved:'Record saved',offlineSaved:'Saved offline',monthProfit:'Monthly operating profit',yearProfit:'Yearly operating profit',loanOutstanding:'Loan records',labor:'Employee wages',fishSales:'Fish sales',confirmDelete:'Delete this record?',financialDisclaimer:'Capital, loans and cattle purchases are shown outside operating income and costs.' }
  };
  Object.assign(dictionary.bn,{edit:'সম্পাদনা',update:'আপডেট',delete:'মুছুন',saved:'সফলভাবে সংরক্ষণ হয়েছে',updated:'সফলভাবে আপডেট হয়েছে',deleted:'সফলভাবে মুছে ফেলা হয়েছে'});
  Object.assign(dictionary.en,{edit:'Edit',update:'Update',delete:'Delete',saved:'Saved successfully',updated:'Updated successfully',deleted:'Deleted successfully'});
  const t = key => dictionary[data.settings.locale]?.[key] || dictionary.bn[key] || key;
  const money = n => new Intl.NumberFormat(data.settings.locale === 'bn' ? 'bn-BD' : 'en-BD', { style:'currency', currency:'BDT', maximumFractionDigits:0 }).format(Number(n || 0));
  const num = n => new Intl.NumberFormat(data.settings.locale === 'bn' ? 'bn-BD' : 'en-BD', { maximumFractionDigits:1 }).format(Number(n || 0));
  const formatDate = value => { if (!value) return '—'; return new Date(`${value}T00:00:00`).toLocaleDateString(data.settings.locale === 'bn' ? 'bn-BD' : 'en-BD', { day:'numeric', month:'short' }); };
  const persist = () => { localStorage.setItem(KEY, JSON.stringify(data)); };
  const approvedTransactions = () => data.transactions.filter(x => x.status !== 'pending' && x.status !== 'planned');
  const total = (rows, type, from) => rows.filter(x => x.type === type && (!from || x.date >= from)).reduce((s, x) => s + Number(x.amount || 0), 0);
  const monthStart = `${today.slice(0,7)}-01`;
  const revenue = total(approvedTransactions(), 'income');
  const operatingCost = total(approvedTransactions(), 'expense');
  const purchaseCost = total(approvedTransactions(), 'purchase');
  const receivables = data.sales.reduce((s, x) => s + Math.max(0, Number(x.amount || 0) - Number(x.paidAmount || 0)), 0);
  const openTasks = data.tasks.filter(x => x.status !== 'done').length;
  const barChart = () => {
    const dates = Array.from({ length:7 }, (_, i) => { const d = new Date(); d.setUTCDate(d.getUTCDate() - (6-i)); return farmDateString(d); });
    const sums = dates.map(date => ({ date, inc: data.transactions.filter(x => x.date === date && x.type === 'income' && x.status !== 'pending').reduce((s,x)=>s+Number(x.amount),0), exp: data.transactions.filter(x => x.date === date && x.type === 'expense' && x.status !== 'pending').reduce((s,x)=>s+Number(x.amount),0) }));
    const max = Math.max(1, ...sums.flatMap(x=>[x.inc,x.exp]));
    return sums.map(x => `<div class="bar-group"><div class="bar income" style="height:${Math.max(3,x.inc/max*100)}%" title="${esc(money(x.inc))}"></div><div class="bar expense" style="height:${Math.max(3,x.exp/max*100)}%" title="${esc(money(x.exp))}"></div><span class="bar-label">${formatDate(x.date)}</span></div>`).join('');
  };
  const kindName = type => ({ income:t('incomeType'), expense:t('expenseType'), capital:t('capitalType'), loan:t('loanType'), purchase:t('purchaseType') })[type] || type;
  const cashIn = type => ['income','capital','loan'].includes(type);
  const rowActions = (kind,id) => `<div class="row-actions"><button class="row-action" data-edit="${kind}:${esc(id)}">${t('edit')}</button><button class="row-action delete" data-delete="${kind}:${esc(id)}">${t('delete')}</button></div>`;
  function linkedSource(transactionId){
    for(const [kind,items] of [['cattle',data.cattle],['sale',data.sales],['pond',data.ponds]]){const row=items.find(x=>`tx-${x.id}`===transactionId);if(row)return {kind,id:row.id};}
    return null;
  }
  function renderDashboard() {
    const last = [...data.transactions].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
    const transactionRows = last.length ? last.map(x=>`<tr><td>${formatDate(x.date)}</td><td>${esc(x.category)}</td><td><span class="kind ${esc(x.type)}">${kindName(x.type)}</span></td><td class="${cashIn(x.type)?'amount-in':'amount-out'}">${cashIn(x.type)?'+':'−'}${money(x.amount)}</td><td>${esc(x.medium || '—')}</td></tr>`).join('') : `<tr><td colspan="5" class="empty">${t('noData')}</td></tr>`;
    const works = [...data.tasks].sort((a,b)=>a.due.localeCompare(b.due)).slice(0,4).map(x=>`<div class="work-row"><button class="work-check ${x.status==='done'?'done':''}" data-complete="${esc(x.id)}">${x.status==='done'?'✓':''}</button><div class="work-copy"><strong>${esc(x.title)}</strong><small>${esc(x.area)} · ${esc(x.assignee || '—')} · ${formatDate(x.due)}</small></div><span class="priority ${x.status==='done'?'done':''}">${x.status==='done'?t('taskDone'):t('pending')}</span></div>`).join('') || `<div class="empty">${t('noData')}</div>`;
    const monthRevenue = total(approvedTransactions(),'income',monthStart), monthCost=total(approvedTransactions(),'expense',monthStart);
    $('#content').innerHTML = `<div class="welcome-row"><div><h2>${t('welcome')}</h2><p>${t('subwelcome')}</p></div><span class="date-chip">${new Date().toLocaleDateString(data.settings.locale==='bn'?'bn-BD':'en-BD',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Dhaka'})}</span></div>
      <section class="metric-grid">
        <article class="metric"><div class="metric-top"><span>${t('income')} · ${t('month')}</span><span class="metric-icon">↗</span></div><strong>${money(monthRevenue)}</strong><small class="positive">${num(data.sales.filter(x=>x.date===today).reduce((s,x)=>s+Number(x.liters||0),0))} ${t('liters')} ${t('milkToday')}</small></article>
        <article class="metric"><div class="metric-top"><span>${t('expenses')} · ${t('month')}</span><span class="metric-icon">↘</span></div><strong>${money(monthCost)}</strong><small>${t('profitHint')}</small></article>
        <article class="metric"><div class="metric-top"><span>${t('profit')} · ${t('month')}</span><span class="metric-icon">◎</span></div><strong class="${monthRevenue-monthCost<0?'negative':'positive'}">${money(monthRevenue-monthCost)}</strong><small>${t('financialDisclaimer')}</small></article>
        <article class="metric"><div class="metric-top"><span>${t('due')}</span><span class="metric-icon">◷</span></div><strong>${money(receivables)}</strong><small>${t('dueHint')}</small></article>
      </section>
      <div class="dashboard-grid"><section class="panel"><div class="panel-head"><div><h3>${t('trend')}</h3><p>${t('last7')}</p></div><span class="pill">${t('month')}</span></div><div class="chart">${barChart()}</div><div class="chart-legend"><span><i class="legend-dot" style="background:#579468"></i>${t('incomeLegend')}</span><span><i class="legend-dot" style="background:#d6ae63"></i>${t('expenseLegend')}</span></div></section>
      <section class="panel"><div class="panel-head"><div><h3>${t('todayWork')}</h3><p>${openTasks} ${t('openTasks')}</p></div><button class="button ghost" data-go="tasks">${t('seeAll')}</button></div><div class="work-list">${works}</div></section></div>
      <div class="bottom-grid"><section class="panel"><div class="panel-head"><div><h3>${t('recent')}</h3><p>${t('recentLabel')}</p></div><button class="button ghost" data-go="accounts">${t('seeAll')}</button></div><div class="table-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('category')}</th><th>${t('type')}</th><th>${t('amount')}</th><th>${t('medium')}</th></tr></thead><tbody>${transactionRows}</tbody></table></div></section>
      <section class="panel"><div class="panel-head"><div><h3>${t('quick')}</h3><p>${t('farmLocation')}</p></div></div><div class="quick-list"><button class="quick-link" data-add="transaction"><span class="quick-icon">৳</span><span>${t('addTransaction')}</span><em>＋</em></button><button class="quick-link" data-add="cattle"><span class="quick-icon">♧</span><span>${t('buyCattle')}</span><em>＋</em></button><button class="quick-link" data-add="sale"><span class="quick-icon">◉</span><span>${t('milkSale')}</span><em>＋</em></button><button class="quick-link" data-add="task"><span class="quick-icon">✓</span><span>${t('newTask')}</span><em>＋</em></button></div></section></div>`;
    bindPageButtons();
  }
  function viewToolbar(title, desc, buttonText, action) { return `<div class="view-toolbar"><div><h2>${title}</h2><p>${desc}</p></div><button class="button primary" data-add="${action}">＋ ${buttonText}</button></div>`; }
  function renderAccounts() {
    const rows = [...data.transactions].sort((a,b)=>b.date.localeCompare(a.date)).map(x=>{const source=linkedSource(x.id),kind=source?.kind||'transaction',id=source?.id||x.id;return `<tr><td>${formatDate(x.date)}</td><td>${esc(x.category)}</td><td><span class="kind ${esc(x.type)}">${kindName(x.type)}</span></td><td class="${cashIn(x.type)?'amount-in':'amount-out'}">${cashIn(x.type)?'+':'−'}${money(x.amount)}</td><td>${esc(x.medium||'—')}</td><td><span class="pill ${x.status==='pending'?'pending':''}">${x.status==='pending'?t('pending'):x.status==='planned'?t('loanType'):t('approved')}</span></td><td>${rowActions(kind,id)}</td></tr>`;}).join('') || `<tr><td colspan="7" class="empty">${t('noData')}</td></tr>`;
    $('#content').innerHTML = `${viewToolbar(t('accountsTitle'),t('accountsDesc'),t('add'), 'transaction')}<section class="section-cards"><div class="mini-card"><small>${t('income')}</small><strong>${money(revenue)}</strong><span>${t('approved')}</span></div><div class="mini-card"><small>${t('expenses')}</small><strong>${money(operatingCost)}</strong><span>${t('profitHint')}</span></div><div class="mini-card"><small>${t('purchaseOut')}</small><strong>${money(purchaseCost)}</strong><span>${t('invested')}</span></div></section><section class="data-panel" style="margin-top:14px"><div class="table-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('category')}</th><th>${t('type')}</th><th>${t('amount')}</th><th>${t('medium')}</th><th>${t('status')}</th><th>${t('action')}</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
    bindPageButtons();
  }
  function renderCattle() {
    const n=data.cattle.reduce((s,x)=>s+Number(x.count||0),0); const rows=data.cattle.slice().reverse().map(x=>`<tr><td>${formatDate(x.date)}</td><td>${num(x.count)}</td><td>${esc(x.seller||'—')}</td><td>${money(x.amount)}</td><td>${esc(x.medium||'—')}</td><td><span class="pill ${x.payment==='due'?'pending':''}">${x.payment==='due'?t('unpaid'):t('paid')}</span></td><td>${rowActions('cattle',x.id)}</td></tr>`).join('')||`<tr><td colspan="7" class="empty">${t('noData')}</td></tr>`;
    $('#content').innerHTML=`${viewToolbar(t('cattleTitle'),t('cattleDesc'),t('buyCattle'),'cattle')}<section class="section-cards"><div class="mini-card"><small>${t('cowCount')}</small><strong>${num(n)}</strong><span>${t('cattleTitle')}</span></div><div class="mini-card"><small>${t('purchaseOut')}</small><strong>${money(purchaseCost)}</strong><span>${t('expenses')}</span></div><div class="mini-card"><small>${t('month')}</small><strong>${num(data.cattle.filter(x=>x.date>=monthStart).reduce((s,x)=>s+Number(x.count),0))}</strong><span>${t('cattleTitle')}</span></div></section><section class="data-panel" style="margin-top:14px"><div class="table-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('cattleNumber')}</th><th>${t('seller')}</th><th>${t('totalPrice')}</th><th>${t('medium')}</th><th>${t('paymentStatus')}</th><th>${t('action')}</th></tr></thead><tbody>${rows}</tbody></table></div></section><p class="eyebrow" style="margin:14px 3px">Individual animal records can be added in a later version.</p>`; bindPageButtons();
  }
  function renderSales() {
    const rows=data.sales.slice().reverse().map(x=>`<tr><td>${formatDate(x.date)}</td><td>${esc(x.buyer||t(x.channel==='vendor'?'vendorSale':'localSale'))}</td><td>${num(x.liters)} ${t('liters')}</td><td>${money(x.amount)}</td><td>${money(x.paidAmount)}</td><td>${money(Math.max(0,x.amount-x.paidAmount))}</td><td>${esc(x.medium||'—')}</td><td>${rowActions('sale',x.id)}</td></tr>`).join('')||`<tr><td colspan="8" class="empty">${t('noData')}</td></tr>`;
    const litres=data.sales.reduce((s,x)=>s+Number(x.liters||0),0), outstanding=receivables;
    $('#content').innerHTML=`${viewToolbar(t('salesTitle'),t('salesDesc'),t('add'),'sale')}<section class="section-cards"><div class="mini-card"><small>${t('milkToday')}</small><strong>${num(litres)} ${t('liters')}</strong><span>${t('salesTitle')}</span></div><div class="mini-card"><small>${t('income')}</small><strong>${money(data.sales.reduce((s,x)=>s+Number(x.amount||0),0))}</strong><span>${t('approved')}</span></div><div class="mini-card"><small>${t('due')}</small><strong>${money(outstanding)}</strong><span>${t('dueHint')}</span></div></section><section class="data-panel" style="margin-top:14px"><div class="table-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('buyer')}</th><th>${t('liters')}</th><th>${t('amount')}</th><th>${t('paidAmount')}</th><th>${t('due')}</th><th>${t('medium')}</th><th>${t('action')}</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;bindPageButtons();
  }
  function renderPonds() {
    const rows=data.ponds.slice().reverse().map(x=>`<tr><td>${formatDate(x.date)}</td><td>${esc(x.pond)}</td><td>${esc(x.treatment)}</td><td>${money(x.amount)}</td><td>${esc(x.note||'—')}</td><td>${rowActions('pond',x.id)}</td></tr>`).join('')||`<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`;
    $('#content').innerHTML=`${viewToolbar(t('pondsTitle'),t('pondsDesc'),t('add'),'pond')}<section class="section-cards"><div class="mini-card"><small>${t('pondCount')}</small><strong>${new Set(data.ponds.map(x=>x.pond)).size}</strong><span>${t('pondsTitle')}</span></div><div class="mini-card"><small>${t('expenses')}</small><strong>${money(data.ponds.reduce((s,x)=>s+Number(x.amount||0),0))}</strong><span>${t('treatment')}</span></div><div class="mini-card"><small>${t('fishSales')}</small><strong>${money(0)}</strong><span>${t('reports')}</span></div></section><section class="data-panel" style="margin-top:14px"><div class="table-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('pondName')}</th><th>${t('treatment')}</th><th>${t('amount')}</th><th>${t('note')}</th><th>${t('action')}</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;bindPageButtons();
  }
  function renderTasks() {
    const rows=data.tasks.slice().sort((a,b)=>a.due.localeCompare(b.due)).map(x=>`<tr><td>${formatDate(x.due)}</td><td>${esc(x.title)}</td><td>${esc(x.area)}</td><td>${esc(x.assignee||'—')}</td><td><span class="pill ${x.status==='done'?'':'pending'}">${x.status==='done'?t('taskDone'):t('pending')}</span></td><td><div class="row-actions">${x.status==='done'?'':`<button class="button secondary" data-complete="${esc(x.id)}">${t('markDone')}</button>`}${rowActions('task',x.id)}</div></td></tr>`).join('')||`<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`;
    $('#content').innerHTML=`${viewToolbar(t('tasksTitle'),t('tasksDesc'),t('add'),'task')}<section class="section-cards"><div class="mini-card"><small>${t('openTasks')}</small><strong>${openTasks}</strong><span>${t('pending')}</span></div><div class="mini-card"><small>${t('taskDone')}</small><strong>${data.tasks.filter(x=>x.status==='done').length}</strong><span>${t('todayWork')}</span></div><div class="mini-card"><small>${t('area')}</small><strong>${new Set(data.tasks.map(x=>x.area)).size}</strong><span>${t('tasksTitle')}</span></div></section><section class="data-panel" style="margin-top:14px"><div class="table-wrap"><table><thead><tr><th>${t('dueDate')}</th><th>${t('title')}</th><th>${t('area')}</th><th>${t('assignee')}</th><th>${t('status')}</th><th>${t('action')}</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;bindPageButtons();
  }
  function renderReports() {
    const mRev=total(approvedTransactions(),'income',monthStart),mCost=total(approvedTransactions(),'expense',monthStart), yStart=`${today.slice(0,4)}-01`, yRev=total(approvedTransactions(),'income',yStart), yCost=total(approvedTransactions(),'expense',yStart);
    $('#content').innerHTML=`<div class="view-toolbar"><div><h2>${t('reportsTitle')}</h2><p>${t('reportsDesc')}</p></div><div><button class="button ghost" data-print>⎙ ${t('exportPdf')}</button> <button class="button primary" data-export>↓ ${t('exportCsv')}</button></div></div><section class="section-cards"><div class="mini-card"><small>${t('monthProfit')}</small><strong>${money(mRev-mCost)}</strong><span>${t('month')}</span></div><div class="mini-card"><small>${t('yearProfit')}</small><strong>${money(yRev-yCost)}</strong><span>${new Date().getFullYear()}</span></div><div class="mini-card"><small>${t('due')}</small><strong>${money(receivables)}</strong><span>${t('dueHint')}</span></div></section><section class="panel" style="margin-top:14px"><div class="panel-head"><div><h3>${t('cashflow')}</h3><p>${t('financialDisclaimer')}</p></div></div><div class="settings-row"><div><strong>${t('income')}</strong><small>${t('approved')}</small></div><b>${money(revenue)}</b></div><div class="settings-row"><div><strong>${t('expenses')}</strong><small>${t('profitHint')}</small></div><b>${money(operatingCost)}</b></div><div class="settings-row"><div><strong>${t('purchaseOut')}</strong><small>${t('invested')}</small></div><b>${money(purchaseCost)}</b></div><div class="settings-row"><div><strong>${t('capitalType')}</strong></div><b>${money(total(approvedTransactions(),'capital'))}</b></div><div class="settings-row"><div><strong>${t('loanType')}</strong></div><b>${money(total(data.transactions,'loan'))}</b></div></section>`;
    bindPageButtons();$('#content').querySelector('[data-print]')?.addEventListener('click',()=>window.print());
  }
  function renderSettings() {
    $('#content').innerHTML=`<div class="view-toolbar"><div><h2>${t('settings')}</h2><p>${esc(data.settings.name)} · v1.2.0</p></div></div><section class="panel"><div class="settings-row"><div><strong>${t('businessName')}</strong><small>Shown in the app header</small></div><button class="button ghost" data-add="settings">${t('businessName')}</button></div><div class="settings-row"><div><strong>${t('language')}</strong><small>বাংলা / English</small></div><button class="language-button" id="settingsLanguage">${data.settings.locale==='bn'?'বাংলা':'English'}</button></div><div class="settings-row"><div><strong>${t('theme')}</strong><small>${t(data.settings.theme)}</small></div><button class="button ghost" id="settingsTheme">☼ ${t(data.settings.theme)}</button></div><div class="settings-row"><div><strong>Backup</strong><small>${t('dataNotice')}</small></div><button class="button ghost" data-backup>JSON</button></div></section><div class="panel" style="margin-top:14px;color:#90998d;font-size:10px;line-height:1.7">${t('dataNotice')}<br>${t('financialDisclaimer')}</div>`;
    bindPageButtons();$('#settingsLanguage')?.addEventListener('click',toggleLanguage);$('#settingsTheme')?.addEventListener('click',toggleTheme);$('#content').querySelector('[data-backup]')?.addEventListener('click',backupData);
  }
  const titles={dashboard:'dashboard',accounts:'accountsTitle',cattle:'cattleTitle',sales:'salesTitle',ponds:'pondsTitle',tasks:'tasksTitle',reports:'reportsTitle',settings:'settings'};
  function render(view='dashboard') {
    document.body.classList.toggle('dark',data.settings.theme==='dark');
    document.documentElement.lang=data.settings.locale;
    document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
    $('#brandName').textContent=data.settings.name.toUpperCase();
    $('#footerBusinessName').textContent=data.settings.name;
    $('#pageTitle').textContent=t(titles[view]||'dashboard');
    $('#taskBadge').textContent=openTasks;
    $('#languageToggle').textContent=data.settings.locale==='bn'?'EN':'বাংলা';
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
    ({dashboard:renderDashboard,accounts:renderAccounts,cattle:renderCattle,sales:renderSales,ponds:renderPonds,tasks:renderTasks,reports:renderReports,settings:renderSettings}[view]||renderDashboard)();
    window.currentView=view;
  }
  function input(name,label,type='text',required=true,extra='') { return `<div class="field"><label>${label}${required?' *':''}</label><input name="${name}" type="${type}" ${required?'required':''} ${extra}></div>`; }
  function select(name,label,options,required=true) { return `<div class="field"><label>${label}${required?' *':''}</label><select name="${name}" ${required?'required':''}>${options.map(x=>`<option value="${esc(x[0])}">${esc(x[1])}</option>`).join('')}</select></div>`; }
  function openForm(kind, editId='') {
    const forms={
      transaction:{ title:t('addTransaction'), fields:select('type',t('type'),[['income',t('incomeType')],['expense',t('expenseType')],['capital',t('capitalType')],['loan',t('loanType')],['purchase',t('purchaseType')]])+input('date',t('date'),'date',true,`value="${today}"`)+input('category',t('category'))+input('amount',t('amount'),'number',true,'min="1" step="0.01"')+select('medium',t('medium'),[['Cash',t('cash')],['Bank',t('bank')],['bKash',t('bKash')],['Nagad',t('nagad')],['Rocket',t('rocket')]])+`<div class="field"><label>${t('note')}</label><textarea name="note"></textarea></div><div class="field"><label>${t('receipt')}</label><input type="file" name="receipt" accept="image/*"></div>` },
      cattle:{title:t('buyCattle'),fields:input('date',t('date'),'date',true,`value="${today}"`)+input('count',t('cattleNumber'),'number',true,'min="1" step="1"')+input('amount',t('totalPrice'),'number',true,'min="1" step="0.01"')+input('seller',t('seller'))+select('medium',t('medium'),[['Cash',t('cash')],['Bank',t('bank')],['bKash',t('bKash')],['Nagad',t('nagad')],['Rocket',t('rocket')]])+select('payment',t('paymentStatus'),[['paid',t('paid')],['due',t('unpaid')]])},
      sale:{title:t('milkSale'),fields:input('date',t('date'),'date',true,`value="${today}"`)+select('channel',t('type'),[['local',t('localSale')],['vendor',t('vendorSale')]])+input('buyer',t('buyer'), 'text',false)+input('liters',t('liters'),'number',true,'min="0.1" step="0.1"')+input('rate',t('pricePerLiter'),'number',true,'min="1" step="0.01"')+input('paidAmount',t('paidAmount'),'number',true,'min="0" step="0.01" value="0"')+select('medium',t('medium'),[['Cash',t('cash')],['Bank',t('bank')],['bKash',t('bKash')],['Nagad',t('nagad')],['Rocket',t('rocket')]])},
      pond:{title:t('pondsTitle'),fields:input('date',t('date'),'date',true,`value="${today}"`)+input('pond',t('pondName'))+input('treatment',t('treatment'))+input('amount',t('amount'),'number',true,'min="0" step="0.01"')+select('medium',t('medium'),[['Cash',t('cash')],['Bank',t('bank')],['bKash',t('bKash')],['Nagad',t('nagad')],['Rocket',t('rocket')]])+`<div class="field"><label>${t('note')}</label><textarea name="note"></textarea></div>`},
      task:{title:t('newTask'),fields:input('title',t('title'))+input('area',t('area'))+input('assignee',t('assignee'),'text',false)+input('due',t('dueDate'),'date',true,`value="${today}"`)},
      settings:{title:t('businessName'),fields:input('name',t('businessName'),'text',true,`value="${esc(data.settings.name)}"`)}
    };
    const cfg=forms[kind];if(!cfg)return;
    const form=$('#entryForm'), editing=Boolean(editId);
    $('#dialogTitle').textContent=editing?`${t('edit')} · ${cfg.title}`:cfg.title;
    $('#dialogEyebrow').textContent=editing?t('edit'):t('add');
    $('#saveEntry').textContent=editing?t('update'):t('save');
    $('#formFields').innerHTML=cfg.fields;form.dataset.kind=kind;form.dataset.editId=editId||'';form.reset();
    if(kind==='settings')$('#formFields [name=name]').value=data.settings.name;
    if(kind==='transaction'&&!editing)$('#formFields [name=date]').value=today;
    if(['cattle','sale','pond','task'].includes(kind)&&!editing){const date=$('#formFields [name=date]')||$('#formFields [name=due]');if(date)date.value=today;}
    if(editing){
      const list={transaction:data.transactions,cattle:data.cattle,sale:data.sales,pond:data.ponds,task:data.tasks}[kind];
      const record=list?.find(x=>x.id===editId);
      if(record){const values={...record};if(kind==='sale')values.rate=record.liters?Number(record.amount/record.liters).toFixed(2):'';for(const [name,value] of Object.entries(values)){const field=form.querySelector(`[name="${name}"]`);if(field&&field.type!=='file')field.value=value??'';}}
    }
    $('#entryDialog').showModal();
  }
  async function saveForm(event) {
    const form=$('#entryForm');const kind=form.dataset.kind;if(!kind)return;
    const submitter=event.submitter;if(submitter?.value==='cancel')return;
    event.preventDefault();if(!form.reportValidity())return;
    const fd=new FormData(form), val=name=>String(fd.get(name)||'').trim(), editId=form.dataset.editId, id=editId||crypto.randomUUID();
    const receiptFile=fd.get('receipt');
    let receiptData='';
    if(receiptFile instanceof File && receiptFile.size){
      if(receiptFile.size>350000){alert(data.settings.locale==='bn'?'রসিদের ছবি ৩৫০ KB-এর কম হতে হবে।':'Receipt image must be under 350 KB.');return;}
      receiptData=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result||''));reader.onerror=reject;reader.readAsDataURL(receiptFile);});
    }
    if(kind==='transaction'){
      const type=val('type');
      const old=data.transactions.find(x=>x.id===id);const row={...old,id,date:val('date'),type,category:val('category'),amount:Number(val('amount')),medium:val('medium'),note:val('note'),receiptData:receiptData||old?.receiptData,status:'approved'};
      upsert(data.transactions,row);
    } else if(kind==='cattle'){
      const row={id,date:val('date'),count:Number(val('count')),amount:Number(val('amount')),seller:val('seller'),medium:val('medium'),payment:val('payment')};upsert(data.cattle,row);
      upsert(data.transactions,{id:`tx-${id}`,date:row.date,type:'purchase',category:'Cattle purchase',amount:row.amount,medium:row.medium,note:`${row.count} cattle · ${row.seller}`,status:'approved'});
    } else if(kind==='sale'){
      const liters=Number(val('liters')),amount=liters*Number(val('rate')),paidAmount=Number(val('paidAmount'));
      if(paidAmount>amount){alert(data.settings.locale==='bn'?'এখন পাওয়া টাকা মোট বিক্রির চেয়ে বেশি হতে পারবে না।':'Amount received cannot exceed the sale total.');return;}
      const row={id,date:val('date'),channel:val('channel'),buyer:val('buyer'),liters,amount,paidAmount,medium:val('medium')};upsert(data.sales,row);
      upsert(data.transactions,{id:`tx-${id}`,date:row.date,type:'income',category:`Milk sale · ${row.buyer||row.channel}`,amount:row.amount,medium:row.medium,note:`${row.liters} L`,status:'approved'});
    } else if(kind==='pond'){
      const row={id,date:val('date'),pond:val('pond'),treatment:val('treatment'),amount:Number(val('amount')),medium:val('medium'),note:val('note')};upsert(data.ponds,row);
      upsert(data.transactions,{id:`tx-${id}`,date:row.date,type:'expense',category:`Pond · ${row.treatment}`,amount:row.amount,medium:row.medium,note:row.pond,status:'approved'});
    } else if(kind==='task') upsert(data.tasks,{id,title:val('title'),area:val('area'),assignee:val('assignee'),due:val('due'),status:data.tasks.find(x=>x.id===id)?.status||'open'});
    else if(kind==='settings') data.settings.name=val('name')||'Agro Buddy';
    persist();$('#entryDialog').close();render(window.currentView||'dashboard');toast(editId?t('updated'):t('saved'));
  }
  function upsert(list,row){const index=list.findIndex(x=>x.id===row.id);if(index<0)list.push(row);else list[index]={...list[index],...row};}
  function deleteEntry(kind,id){
    if(kind==='transaction'){const source=linkedSource(id);if(source){kind=source.kind;id=source.id;}else data.transactions=data.transactions.filter(x=>x.id!==id);}
    const collection={cattle:data.cattle,sale:data.sales,pond:data.ponds,task:data.tasks}[kind];
    if(collection){collection.splice(0,collection.length,...collection.filter(x=>x.id!==id));if(kind!=='task')data.transactions=data.transactions.filter(x=>x.id!==`tx-${id}`);}
    persist();render(window.currentView||'dashboard');toast(t('deleted'));
  }
  function bindPageButtons() {
    document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>openForm(b.dataset.add)));
    document.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>{const [kind,id]=b.dataset.edit.split(':');openForm(kind,id);}));
    document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>render(b.dataset.go)));
    document.querySelectorAll('[data-complete]').forEach(b=>b.addEventListener('click',()=>{const task=data.tasks.find(x=>x.id===b.dataset.complete);if(task){task.status='done';persist();render(window.currentView||'dashboard');toast(t('saved'));}}));
    document.querySelectorAll('[data-delete]').forEach(b=>b.addEventListener('click',()=>{if(!confirm(t('confirmDelete')))return;const [kind,id]=b.dataset.delete.split(':');deleteEntry(kind,id);}));
    $('#content').querySelector('[data-export]')?.addEventListener('click',downloadCsv);
  }
  function downloadCsv() {
    const rows=[['Date','Type','Category','Amount BDT','Payment method','Note','Status'],...data.transactions.map(x=>[x.date,kindName(x.type),x.category,x.amount,x.medium||'',x.note||'',x.status||'approved'])];
    const csv='\uFEFF'+rows.map(row=>row.map(value=>`"${String(value).replaceAll('"','""')}"`).join(',')).join('\r\n');
    download('agro-buddy-transactions.csv',new Blob([csv],{type:'text/csv;charset=utf-8'}));toast(t('csvDownloaded'));
  }
  function backupData(){download('agro-buddy-backup.json',new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));}
  function download(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
  let toastTimer;function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400);}
  function toggleLanguage(){data.settings.locale=data.settings.locale==='bn'?'en':'bn';persist();render(window.currentView||'dashboard');}
  function toggleTheme(){data.settings.theme=data.settings.theme==='dark'?'light':'dark';persist();render(window.currentView||'dashboard');}
  $('#navigation').addEventListener('click',event=>{const button=event.target.closest('[data-view]');if(button){render(button.dataset.view);$('#sidebar').classList.remove('open');}});
  $('#languageToggle').addEventListener('click',toggleLanguage);$('#themeToggle').addEventListener('click',toggleTheme);$('#settingsButton').addEventListener('click',()=>render('settings'));$('#menuToggle').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
  $('#entryForm').addEventListener('submit',saveForm);
  const closeDialog=()=>$('#entryDialog').close();
  $('#closeEntry').addEventListener('click',closeDialog);$('#cancelEntry').addEventListener('click',closeDialog);
  $('#entryDialog').addEventListener('click',event=>{if(event.target===$('#entryDialog'))closeDialog();});
  window.addEventListener('online',()=>{const el=$('#connection');el.classList.remove('offline');el.querySelector('span').textContent=t('offlineReady');});
  window.addEventListener('offline',()=>{const el=$('#connection');el.classList.add('offline');el.querySelector('span').textContent=data.settings.locale==='bn'?'অফলাইনে':'Offline';});
  if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
  render('dashboard');
})();
