
import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  LayoutDashboard, Package, Plus, ShoppingCart, ClipboardList,
  ChartNoAxesCombined, Search, Bell, Languages, Menu, AlertTriangle,
  TrendingUp, X, Check, Pill, Clock3, ChevronRight, UserRound,
  CircleHelp, Moon, Sun, Trash2, IndianRupee, ArrowUpRight,
  Save, History, CalendarDays, Boxes, PackagePlus, Activity,
  Receipt, Filter, RotateCcw
} from 'lucide-react';
import './style.css';

const initialMedicines = [];
const today = () => new Date().toLocaleDateString('en-CA');

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2
}).format(Number(value) || 0);

const translations = {
  en: {
    subtitle: 'Pharmacy management',
    dashboard: 'Dashboard',
    stock: 'My Stock',
    add: 'Add Stock',
    sale: 'Record Sale',
    restock: 'Restock List',
    reports: 'Reports',
    menu: 'MENU',
    overview: 'OVERVIEW',
    greeting: 'Good evening',
    welcome: 'Here is what is happening at your pharmacy today.',
    total: 'Total medicines',
    low: 'Low stock items',
    today: "Today's revenue",
    expiry: 'Near expiry',
    quick: 'Quick actions',
    quickSub: 'Common tasks, right at your fingertips.',
    lowTitle: 'Low stock medicines',
    expiryTitle: 'Expiry reminders',
    recent: 'Recent sales',
    viewAll: 'View all',
    search: 'Search medicines...',
    owner: 'Pharmacy owner',
    help: 'Need help?',
    addHint: 'Add a medicine to inventory',
    saleHint: 'Create a new transaction',
    stockHint: 'Browse your inventory',
    restockHint: 'Review items to reorder',
    device: 'Your data is saved on this device',
    noStock: 'No medicines added yet.',
    noSales: 'No sales recorded yet.',
    allGood: 'Your stock levels look good.',
    noExpiry: 'No upcoming expiries found.',
    inventory: 'Inventory',
    addMedicine: 'Add medicine',
    medicineName: 'Medicine name',
    company: 'Company / Brand',
    batch: 'Batch number',
    quantity: 'Quantity',
    minimum: 'Minimum stock level',
    purchase: 'Purchase price',
    selling: 'Selling price',
    expiryDate: 'Expiry date',
    save: 'Save medicine',
    cancel: 'Cancel',
    choose: 'Choose a medicine',
    available: 'Available stock',
    unitPrice: 'Price per unit',
    totalAmount: 'Total amount',
    completeSale: 'Complete sale',
    revenue: 'Total revenue',
    profit: 'Estimated profit',
    units: 'Units sold',
    products: 'Products in stock',
    history: 'Sales history',
    date: 'Date',
    time: 'Time',
    medicine: 'Medicine',
    action: 'Action',
    status: 'Status',
    reorder: 'Suggested reorder',
    all: 'All medicines',
    filter: 'Search inventory',
    emptySearch: 'No matching medicines found.',
    saveSuccess: 'Medicine added successfully.',
    saleSuccess: 'Sale recorded successfully.',
    deleteSuccess: 'Medicine deleted.',
    invalid: 'Please enter valid medicine details.',
    insufficient: 'Not enough stock available.',
    selectMedicine: 'Please select a medicine.',
    deleteConfirm: 'Delete this medicine from your inventory?',
    dashboardSub: 'Your pharmacy at a glance',
    stockSub: 'Manage and monitor your medicine inventory.',
    addSub: 'Add a new medicine to your pharmacy inventory.',
    saleSub: 'Record a customer purchase and update stock automatically.',
    restockSub: 'Keep track of medicines that need replenishment.',
    reportsSub: 'Track revenue, profit and your sales history.',
    noRestock: 'Nothing needs restocking right now.',
    salesToday: 'sales today',
    unitsAvailable: 'units available',
    lowLabel: 'Low stock',
    healthy: 'In stock',
    expiringSoon: 'Expiring soon',
    expired: 'Expired',
    days: 'days',
    allTime: 'All recorded transactions',
    profitNote: 'Calculated using purchase cost saved at sale time',
    language: 'Language',
    notifications: 'Notifications',
    close: 'Close',
    required: 'Required',
    sales: 'Sales',
    stockValue: 'Stock value',
    todayLabel: 'Today',
    noData: 'No data available yet'
  },
  as: {
    subtitle: 'ফাৰ্মাচী পৰিচালনা',
    dashboard: 'ডেশ্বব’ৰ্ড',
    stock: 'মোৰ ষ্টক',
    add: 'ষ্টক যোগ',
    sale: 'বিক্ৰী লিখক',
    restock: 'পুনৰ অৰ্ডাৰ',
    reports: 'ৰিপ’ৰ্ট',
    menu: 'মেনু',
    overview: 'সাৰাংশ',
    greeting: 'শুভ সন্ধিয়া',
    welcome: 'আজি আপোনাৰ ফাৰ্মাচীৰ অৱস্থা ইয়াত চাওক।',
    total: 'মুঠ ঔষধ',
    low: 'কম ষ্টক',
    today: 'আজিৰ বিক্ৰী',
    expiry: 'ম্যাদ শেষ হ’ব',
    quick: 'দ্ৰুত কাম',
    quickSub: 'সাধাৰণ কামসমূহ সহজে কৰক।',
    lowTitle: 'কম ষ্টক থকা ঔষধ',
    expiryTitle: 'ম্যাদৰ সোঁৱৰনি',
    recent: 'শেহতীয়া বিক্ৰী',
    viewAll: 'সকলো চাওক',
    search: 'ঔষধ বিচাৰক...',
    owner: 'ফাৰ্মাচীৰ মালিক',
    help: 'সহায় লাগিব?',
    addHint: 'নতুন ঔষধ যোগ কৰক',
    saleHint: 'নতুন বিক্ৰী লিখক',
    stockHint: 'সকলো ঔষধ চাওক',
    restockHint: 'পুনৰ অৰ্ডাৰ কৰিবলগীয়া ঔষধ',
    device: 'তথ্য এই ডিভাইচত সংৰক্ষিত হয়',
    noStock: 'এতিয়ালৈ কোনো ঔষধ যোগ কৰা হোৱা নাই।',
    noSales: 'এতিয়ালৈ কোনো বিক্ৰী নাই।',
    allGood: 'ষ্টকৰ অৱস্থা ভাল।',
    noExpiry: 'নিকটৱৰ্তী ম্যাদ উকলাৰ তথ্য নাই।',
    inventory: 'ঔষধৰ তালিকা',
    addMedicine: 'ঔষধ যোগ কৰক',
    medicineName: 'ঔষধৰ নাম',
    company: 'কোম্পানী / ব্ৰেণ্ড',
    batch: 'বেচ নম্বৰ',
    quantity: 'পৰিমাণ',
    minimum: 'নূন্যতম ষ্টক',
    purchase: 'ক্ৰয় মূল্য',
    selling: 'বিক্ৰী মূল্য',
    expiryDate: 'ম্যাদ উকলাৰ তাৰিখ',
    save: 'ঔষধ সংৰক্ষণ কৰক',
    cancel: 'বাতিল',
    choose: 'ঔষধ বাছনি কৰক',
    available: 'উপলব্ধ ষ্টক',
    unitPrice: 'প্ৰতি ইউনিটৰ মূল্য',
    totalAmount: 'মুঠ মূল্য',
    completeSale: 'বিক্ৰী সম্পূৰ্ণ কৰক',
    revenue: 'মুঠ বিক্ৰী',
    profit: 'আনুমানিক লাভ',
    units: 'বিক্ৰী হোৱা ইউনিট',
    products: 'মজুত থকা ঔষধ',
    history: 'বিক্ৰীৰ ইতিহাস',
    date: 'তাৰিখ',
    time: 'সময়',
    medicine: 'ঔষধ',
    action: 'কাৰ্য',
    status: 'অৱস্থা',
    reorder: 'পুনৰ অৰ্ডাৰ',
    all: 'সকলো ঔষধ',
    filter: 'ঔষধ বিচাৰক',
    emptySearch: 'কোনো মিল থকা ঔষধ পোৱা নগ’ল।',
    saveSuccess: 'ঔষধ সফলভাৱে যোগ কৰা হ’ল।',
    saleSuccess: 'বিক্ৰী সফলভাৱে সংৰক্ষণ কৰা হ’ল।',
    deleteSuccess: 'ঔষধ আঁতৰোৱা হ’ল।',
    invalid: 'অনুগ্ৰহ কৰি সঠিক তথ্য দিয়ক।',
    insufficient: 'পৰ্যাপ্ত ষ্টক নাই।',
    selectMedicine: 'এটা ঔষধ বাছনি কৰক।',
    deleteConfirm: 'এই ঔষধটো ষ্টকৰ পৰা আঁতৰাবনে?',
    dashboardSub: 'আপোনাৰ ফাৰ্মাচীৰ চমু ছবি',
    stockSub: 'ঔষধৰ ষ্টক পৰিচালনা কৰক।',
    addSub: 'ফাৰ্মাচীৰ ষ্টকত নতুন ঔষধ যোগ কৰক।',
    saleSub: 'গ্ৰাহকৰ ক্ৰয় লিখক আৰু ষ্টক আপডেট কৰক।',
    restockSub: 'পুনৰ কিনিবলগীয়া ঔষধসমূহ চাওক।',
    reportsSub: 'বিক্ৰী, লাভ আৰু ইতিহাস চাওক।',
    noRestock: 'এতিয়া পুনৰ অৰ্ডাৰ কৰাৰ প্ৰয়োজন নাই।',
    salesToday: 'আজিৰ বিক্ৰী',
    unitsAvailable: 'ইউনিট উপলব্ধ',
    lowLabel: 'কম ষ্টক',
    healthy: 'ষ্টক আছে',
    expiringSoon: 'ম্যাদ শেষ হ’ব',
    expired: 'ম্যাদ উকলিছে',
    days: 'দিন',
    allTime: 'সকলো সংৰক্ষিত বিক্ৰী',
    profitNote: 'বিক্ৰীৰ সময়ত সংৰক্ষিত ক্ৰয় মূল্যৰ ভিত্তিত',
    language: 'ভাষা',
    notifications: 'জাননী',
    close: 'বন্ধ কৰক',
    required: 'আৱশ্যক',
    sales: 'বিক্ৰী',
    stockValue: 'ষ্টকৰ মূল্য',
    todayLabel: 'আজি',
    noData: 'এতিয়ালৈ তথ্য নাই'
  }
};

function App() {
  const [lang, setLang] = useState('en');
  const [active, setActive] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('medistock-theme') || 'light');
  const [medicines, setMedicines] = useState(() => readStorage('medistock-medicines', initialMedicines));
  const [sales, setSales] = useState(() => readStorage('medistock-sales', []));
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState('');
  const t = translations[lang];

  useEffect(() => localStorage.setItem('medistock-theme', theme), [theme]);
  useEffect(() => localStorage.setItem('medistock-medicines', JSON.stringify(medicines)), [medicines]);
  useEffect(() => localStorage.setItem('medistock-sales', JSON.stringify(sales)), [sales]);

  const nav = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'stock', label: t.stock, icon: Package },
    { id: 'add', label: t.add, icon: Plus },
    { id: 'sale', label: t.sale, icon: ShoppingCart },
    { id: 'restock', label: t.restock, icon: ClipboardList },
    { id: 'reports', label: t.reports, icon: ChartNoAxesCombined }
  ];

  const notify = message => {
    setNotice(message);
    window.clearTimeout(window.noticeTimer);
    window.noticeTimer = window.setTimeout(() => setNotice(''), 3200);
  };

  const go = page => {
    setActive(page);
    setMenuOpen(false);
    setSearch('');
  };

  const lowStock = medicines.filter(m => Number(m.quantity) <= Number(m.minStock));
  const nearExpiry = medicines.filter(m => {
    if (!m.expiry) return false;
    const days = (new Date(`${m.expiry}T00:00:00`) - new Date(`${today()}T00:00:00`)) / 86400000;
    return days >= 0 && days <= 90;
  });
  const todaysSales = sales.filter(s => s.date === today());
  const todayRevenue = todaysSales.reduce((sum, s) => sum + Number(s.total), 0);
  const page = nav.find(item => item.id === active);
  const filteredMedicines = useMemo(() => medicines.filter(m =>
    `${m.name} ${m.company || ''} ${m.batch || ''}`.toLowerCase().includes(search.toLowerCase())
  ), [medicines, search]);

  const addMedicine = data => {
    setMedicines(current => [...current, { ...data, id: crypto.randomUUID() }]);
    go('stock');
    notify(t.saveSuccess);
  };

  const deleteMedicine = id => {
    if (!window.confirm(t.deleteConfirm)) return;
    setMedicines(current => current.filter(m => m.id !== id));
    notify(t.deleteSuccess);
  };

  const recordSale = (medicineId, quantity) => {
    const medicine = medicines.find(m => m.id === medicineId);
    const qty = Number(quantity);
    if (!medicine) {
      notify(t.selectMedicine);
      return false;
    }
    if (!Number.isInteger(qty) || qty < 1) {
      notify(t.invalid);
      return false;
    }
    if (qty > Number(medicine.quantity)) {
      notify(t.insufficient);
      return false;
    }

    const price = Number(medicine.sellingPrice);
    const cost = Number(medicine.purchasePrice);
    const sale = {
      id: crypto.randomUUID(),
      medicineId,
      medicineName: medicine.name,
      quantity: qty,
      price,
      unitCost: cost,
      total: qty * price,
      profit: qty * (price - cost),
      date: today(),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };

    setMedicines(current => current.map(m =>
      m.id === medicineId ? { ...m, quantity: Number(m.quantity) - qty } : m
    ));
    setSales(current => [sale, ...current]);
    notify(t.saleSuccess);
    return true;
  };

  const pageInfo = {
    dashboard: [t.dashboard, t.dashboardSub],
    stock: [t.stock, t.stockSub],
    add: [t.add, t.addSub],
    sale: [t.sale, t.saleSub],
    restock: [t.restock, t.restockSub],
    reports: [t.reports, t.reportsSub]
  }[active];

  return (
    <div className={`app ${lang === 'as' ? 'assamese' : ''}`} data-theme={theme}>
      {menuOpen && <button className="mobile-scrim" onClick={() => setMenuOpen(false)} aria-label="Close menu" />}
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Pill size={23} strokeWidth={2.2} /></div>
          <div className="brand-copy">
            <strong>MediStock</strong>
            <span>{t.subtitle}</span>
          </div>
          <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>

        <div className="nav-caption">{t.overview}</div>
        <nav className="nav-list">
          {nav.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${active === id ? 'active' : ''}`} onClick={() => go(id)}>
              <Icon size={19} strokeWidth={2} />
              <span>{label}</span>
              {active === id && <ChevronRight size={16} className="nav-chevron" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon"><CircleHelp size={19} /></div>
            <div><strong>{t.help}</strong><span>MediStock support</span></div>
          </div>
          <div className="profile-row">
            <div className="profile-avatar"><UserRound size={19} /></div>
            <div className="profile-copy"><strong>{t.owner}</strong><span>Administrator</span></div>
            <span className="online-dot" />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
            <div className="breadcrumb"><span>MediStock</span><ChevronRight size={14} /><strong>{pageInfo[0]}</strong></div>
          </div>
          <div className="topbar-right">
            <label className="global-search">
              <Search size={17} />
              <input value={search} onChange={e => { setSearch(e.target.value); if (active !== 'stock') setActive('stock'); }} placeholder={t.search} />
              <kbd>⌘ K</kbd>
            </label>
            <button className="top-icon" onClick={() => notify(`${lowStock.length} low stock · ${nearExpiry.length} near expiry`)} title={t.notifications}><Bell size={19} />{(lowStock.length + nearExpiry.length) > 0 && <i />}</button>
            <button className="language-button" onClick={() => setLang(v => v === 'en' ? 'as' : 'en')}><Languages size={17} /><span>{lang === 'en' ? 'English' : 'অসমীয়া'}</span></button>
            <button className="theme-button" onClick={() => setTheme(v => v === 'light' ? 'dark' : 'light')} aria-label="Toggle theme">{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}</button>
          </div>
        </header>

        <div className="page-content">
          <div className="page-intro">
            <div>
              <div className="eyebrow">PHARMACY MANAGEMENT</div>
              <h1>{pageInfo[0]}</h1>
              <p>{pageInfo[1]}</p>
            </div>
            <div className="today-chip"><CalendarDays size={16} />{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
          </div>

          {active === 'dashboard' && <Dashboard t={t} medicines={medicines} sales={sales} lowStock={lowStock} nearExpiry={nearExpiry} todayRevenue={todayRevenue} go={go} />}
          {active === 'stock' && <StockPage t={t} medicines={filteredMedicines} total={medicines.length} search={search} onDelete={deleteMedicine} onAdd={() => go('add')} />}
          {active === 'add' && <AddStockPage t={t} onAdd={addMedicine} />}
          {active === 'sale' && <SalePage t={t} medicines={medicines} sales={sales} onSale={recordSale} />}
          {active === 'restock' && <RestockPage t={t} medicines={lowStock} onAdd={() => go('add')} />}
          {active === 'reports' && <ReportsPage t={t} sales={sales} medicines={medicines} />}

          <footer className="app-footer"><span>© {new Date().getFullYear()} MediStock</span><span><span className="footer-status" />{t.device}</span></footer>
        </div>
      </main>

      {notice && <div className="toast"><span className="toast-check"><Check size={16} /></span>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={16} /></button></div>}
    </div>
  );
}

function Dashboard({ t, medicines, sales, lowStock, nearExpiry, todayRevenue, go }) {
  const todaySales = sales.filter(s => s.date === today());
  const stockValue = medicines.reduce((sum, m) => sum + Number(m.quantity) * Number(m.purchasePrice), 0);
  const actions = [
    { id: 'add', icon: PackagePlus, title: t.add, hint: t.addHint, color: 'mint' },
    { id: 'sale', icon: ShoppingCart, title: t.sale, hint: t.saleHint, color: 'blue' },
    { id: 'stock', icon: Boxes, title: t.stock, hint: t.stockHint, color: 'violet' },
    { id: 'restock', icon: ClipboardList, title: t.restock, hint: t.restockHint, color: 'amber' }
  ];

  return (
    <>
      <section className="metric-grid">
        <Metric icon={Package} label={t.total} value={medicines.length} foot={t.inventory} color="mint" />
        <Metric icon={AlertTriangle} label={t.low} value={lowStock.length} foot={lowStock.length ? t.lowLabel : t.allGood} color="amber" />
        <Metric icon={IndianRupee} label={t.today} value={money(todayRevenue)} foot={`${todaySales.length} ${t.salesToday}`} color="blue" />
        <Metric icon={Clock3} label={t.expiry} value={nearExpiry.length} foot="Next 90 days" color="rose" />
      </section>

      <section className="section-area">
        <SectionTitle title={t.quick} subtitle={t.quickSub} />
        <div className="quick-grid">
          {actions.map(({ id, icon: Icon, title, hint, color }) => (
            <button className="quick-card" key={id} onClick={() => go(id)}>
              <span className={`quick-icon ${color}`}><Icon size={22} /></span>
              <span className="quick-text"><strong>{title}</strong><small>{hint}</small></span>
              <ArrowUpRight size={18} className="quick-arrow" />
            </button>
          ))}
        </div>
      </section>

      <div className="dashboard-columns">
        <section className="surface-card">
          <div className="card-heading"><SectionTitle title={t.lowTitle} subtitle="Medicines at or below minimum level" /><button className="subtle-link" onClick={() => go('restock')}>{t.viewAll}<ChevronRight size={15} /></button></div>
          {lowStock.length === 0 ? <Empty text={t.allGood} /> : lowStock.slice(0, 5).map(m => (
            <div className="list-row" key={m.id}>
              <span className="medicine-symbol"><Pill size={17} /></span>
              <div className="list-main"><strong>{m.name}</strong><small>{m.company || '—'}</small></div>
              <span className="quantity-pill warning">{m.quantity} left</span>
            </div>
          ))}
        </section>

        <section className="surface-card">
          <div className="card-heading"><SectionTitle title={t.expiryTitle} subtitle="Expiring within the next 90 days" /><Clock3 size={19} className="muted-icon" /></div>
          {nearExpiry.length === 0 ? <Empty text={t.noExpiry} /> : nearExpiry.slice(0, 5).map(m => (
            <div className="list-row" key={m.id}>
              <span className="medicine-symbol amber-symbol"><Clock3 size={17} /></span>
              <div className="list-main"><strong>{m.name}</strong><small>Expiry: {m.expiry}</small></div>
              <span className="quantity-pill warning">Review</span>
            </div>
          ))}
        </section>
      </div>

      <section className="surface-card recent-card">
        <div className="card-heading"><SectionTitle title={t.recent} subtitle="Your latest recorded transactions" /><button className="subtle-link" onClick={() => go('reports')}>{t.viewAll}<ChevronRight size={15} /></button></div>
        {sales.length === 0 ? <Empty text={t.noSales} /> : <div className="table-scroll"><table className="data-table"><thead><tr><th>{t.medicine}</th><th>{t.quantity}</th><th>{t.time}</th><th className="align-right">Total</th></tr></thead><tbody>{sales.slice(0, 5).map(s => <tr key={s.id}><td><strong>{s.medicineName}</strong></td><td>{s.quantity}</td><td>{s.time} · {s.date}</td><td className="align-right"><strong>{money(s.total)}</strong></td></tr>)}</tbody></table></div>}
      </section>

      <div className="stock-value-strip"><span className="stock-value-icon"><Activity size={18} /></span><div><strong>{t.stockValue}</strong><small>Current inventory purchase value</small></div><b>{money(stockValue)}</b></div>
    </>
  );
}

function Metric({ icon: Icon, label, value, foot, color }) {
  return <div className="metric-card"><div className="metric-top"><span className={`metric-icon ${color}`}><Icon size={20} /></span><span className="metric-trend"><Activity size={14} /></span></div><div className="metric-label">{label}</div><div className="metric-value">{value}</div><div className="metric-foot">{foot}</div></div>;
}

function SectionTitle({ title, subtitle }) {
  return <div className="section-title"><h2>{title}</h2><p>{subtitle}</p></div>;
}

function Empty({ children, text }) {
  return <div className="empty-state"><span className="empty-icon"><Package size={20} /></span><p>{text || children}</p></div>;
}

function PageHeader({ title, subtitle, action }) {
  return <div className="content-heading"><div><h2>{title}</h2><p>{subtitle}</p></div>{action}</div>;
}

function StockPage({ t, medicines, total, search, onDelete, onAdd }) {
  return (
    <>
      <div className="page-summary-row"><div className="summary-box"><span>{t.all}</span><strong>{total}</strong></div><div className="summary-box"><span>{t.low}</span><strong>{medicines.filter(m => Number(m.quantity) <= Number(m.minStock)).length}</strong></div><button className="button-primary" onClick={onAdd}><Plus size={17} />{t.addMedicine}</button></div>
      <section className="surface-card table-card">
        <div className="card-heading"><SectionTitle title={t.inventory} subtitle={`${medicines.length} medicines displayed`} /><span className="table-filter"><Filter size={15} />{t.filter}</span></div>
        {medicines.length === 0 ? <Empty text={search ? t.emptySearch : t.noStock} /> : <div className="table-scroll"><table className="data-table"><thead><tr><th>{t.medicine}</th><th>{t.company}</th><th>{t.batch}</th><th>{t.quantity}</th><th>{t.purchase}</th><th>{t.selling}</th><th>{t.expiryDate}</th><th>{t.action}</th></tr></thead><tbody>{medicines.map(m => <tr key={m.id}><td><div className="medicine-cell"><span className="table-medicine-icon"><Pill size={16} /></span><strong>{m.name}</strong></div></td><td>{m.company || '—'}</td><td>{m.batch || '—'}</td><td><span className={`quantity-pill ${Number(m.quantity) <= Number(m.minStock) ? 'warning' : 'good'}`}>{m.quantity}</span></td><td>{money(m.purchasePrice)}</td><td>{money(m.sellingPrice)}</td><td>{m.expiry || '—'}</td><td><button className="icon-action danger" onClick={() => onDelete(m.id)} title="Delete medicine"><Trash2 size={16} /></button></td></tr>)}</tbody></table></div>}
      </section>
    </>
  );
}

function AddStockPage({ t, onAdd }) {
  const [form, setForm] = useState({ name: '', company: '', batch: '', quantity: '', minStock: '5', purchasePrice: '', sellingPrice: '', expiry: '' });
  const [error, setError] = useState('');
  const update = e => setForm(current => ({ ...current, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    const quantity = Number(form.quantity);
    const minStock = Number(form.minStock);
    const purchasePrice = Number(form.purchasePrice);
    const sellingPrice = Number(form.sellingPrice);
    if (!form.name.trim() || form.quantity === '' || !Number.isInteger(quantity) || quantity < 0 || !Number.isInteger(minStock) || minStock < 0 || form.purchasePrice === '' || form.sellingPrice === '' || purchasePrice < 0 || sellingPrice < 0 || !Number.isFinite(purchasePrice) || !Number.isFinite(sellingPrice)) {
      setError(t.invalid);
      return;
    }
    onAdd({ ...form, name: form.name.trim(), quantity, minStock, purchasePrice, sellingPrice });
    setForm({ name: '', company: '', batch: '', quantity: '', minStock: '5', purchasePrice: '', sellingPrice: '', expiry: '' });
    setError('');
  };

  return (
    <section className="surface-card form-card">
      <div className="form-card-heading"><span className="form-heading-icon"><PackagePlus size={21} /></span><div><h2>{t.addMedicine}</h2><p>{t.addSub}</p></div></div>
      <form onSubmit={submit}>
        <div className="form-section-label">MEDICINE INFORMATION</div>
        <div className="form-grid">
          <Field label={`${t.medicineName} *`} name="name" value={form.name} onChange={update} placeholder="e.g. Paracetamol 500 mg" required />
          <Field label={t.company} name="company" value={form.company} onChange={update} placeholder="Manufacturer or brand" />
          <Field label={t.batch} name="batch" value={form.batch} onChange={update} placeholder="Enter batch number" />
          <Field label={t.expiryDate} name="expiry" type="date" value={form.expiry} onChange={update} />
        </div>
        <div className="form-section-label form-section-spaced">STOCK & PRICING</div>
        <div className="form-grid">
          <Field label={`${t.quantity} *`} name="quantity" type="number" min="0" step="1" value={form.quantity} onChange={update} placeholder="0" required />
          <Field label={t.minimum} name="minStock" type="number" min="0" step="1" value={form.minStock} onChange={update} />
          <Field label={`${t.purchase} (₹) *`} name="purchasePrice" type="number" min="0" step="0.01" value={form.purchasePrice} onChange={update} placeholder="0.00" required />
          <Field label={`${t.selling} (₹) *`} name="sellingPrice" type="number" min="0" step="0.01" value={form.sellingPrice} onChange={update} placeholder="0.00" required />
        </div>
        {error && <div className="form-error"><AlertTriangle size={16} />{error}</div>}
        <div className="form-actions"><button type="reset" className="button-secondary" onClick={() => { setForm({ name: '', company: '', batch: '', quantity: '', minStock: '5', purchasePrice: '', sellingPrice: '', expiry: '' }); setError(''); }}><RotateCcw size={16} />{t.cancel}</button><button type="submit" className="button-primary"><Save size={17} />{t.save}</button></div>
      </form>
    </section>
  );
}

function Field({ label, name, value, onChange, type = 'text', ...props }) {
  return <label className="form-field"><span>{label}</span><input name={name} type={type} value={value} onChange={onChange} {...props} /></label>;
}

function SalePage({ t, medicines, sales, onSale }) {
  const [medicineId, setMedicineId] = useState('');
  const [quantity, setQuantity] = useState('1');
  const selected = medicines.find(m => m.id === medicineId);
  const qty = Number(quantity);
  const total = selected && Number.isInteger(qty) && qty > 0 ? qty * Number(selected.sellingPrice) : 0;
  const submit = e => {
    e.preventDefault();
    if (onSale(medicineId, quantity)) {
      setMedicineId('');
      setQuantity('1');
    }
  };

  return (
    <>
      <section className="surface-card form-card sale-form-card">
        <div className="form-card-heading"><span className="form-heading-icon blue-bg"><Receipt size={21} /></span><div><h2>{t.sale}</h2><p>{t.saleSub}</p></div></div>
        {medicines.length === 0 ? <Empty text={t.noStock} /> : <form onSubmit={submit}>
          <div className="form-grid sale-grid">
            <label className="form-field"><span>{t.medicine} *</span><select value={medicineId} onChange={e => setMedicineId(e.target.value)} required><option value="">{t.choose}</option>{medicines.map(m => <option key={m.id} value={m.id}>{m.name} — {m.quantity} {t.unitsAvailable}</option>)}</select></label>
            <Field label={`${t.quantity} *`} type="number" min="1" max={selected?.quantity || undefined} step="1" value={quantity} onChange={e => setQuantity(e.target.value)} required />
          </div>
          {selected && <div className="sale-calculation"><div><span>{t.available}</span><strong>{selected.quantity}</strong></div><div><span>{t.unitPrice}</span><strong>{money(selected.sellingPrice)}</strong></div><div className="sale-total"><span>{t.totalAmount}</span><strong>{money(total)}</strong></div></div>}
          <div className="form-actions"><button type="submit" className="button-primary" disabled={!selected || qty < 1 || qty > Number(selected?.quantity)}><ShoppingCart size={17} />{t.completeSale}</button></div>
        </form>}
      </section>

      <section className="surface-card recent-card"><div className="card-heading"><SectionTitle title={t.recent} subtitle="Latest recorded transactions" /><History size={19} className="muted-icon" /></div>
        {sales.length === 0 ? <Empty text={t.noSales} /> : <div className="table-scroll"><table className="data-table"><thead><tr><th>{t.date}</th><th>{t.time}</th><th>{t.medicine}</th><th>{t.quantity}</th><th>{t.totalAmount}</th></tr></thead><tbody>{sales.slice(0, 10).map(s => <tr key={s.id}><td>{s.date}</td><td>{s.time}</td><td><strong>{s.medicineName}</strong></td><td>{s.quantity}</td><td><strong>{money(s.total)}</strong></td></tr>)}</tbody></table></div>}
      </section>
    </>
  );
}

function RestockPage({ t, medicines, onAdd }) {
  return <section className="surface-card table-card"><div className="card-heading"><SectionTitle title={t.restock} subtitle={t.restockSub} /><button className="button-primary" onClick={onAdd}><Plus size={17} />{t.addMedicine}</button></div>
    {medicines.length === 0 ? <Empty text={t.noRestock} /> : <div className="table-scroll"><table className="data-table"><thead><tr><th>{t.medicine}</th><th>{t.company}</th><th>{t.quantity}</th><th>{t.minimum}</th><th>{t.reorder}</th><th>{t.status}</th></tr></thead><tbody>{medicines.map(m => <tr key={m.id}><td><strong>{m.name}</strong></td><td>{m.company || '—'}</td><td><span className="quantity-pill warning">{m.quantity}</span></td><td>{m.minStock}</td><td><strong>{Math.max(0, Number(m.minStock) * 2 - Number(m.quantity))}</strong></td><td><span className="status-label warning-label">Restock needed</span></td></tr>)}</tbody></table></div>}
  </section>;
}

function ReportsPage({ t, sales, medicines }) {
  const revenue = sales.reduce((sum, s) => sum + Number(s.total), 0);
  const profit = sales.reduce((sum, s) => sum + Number(s.profit ?? ((Number(s.price) - Number(s.unitCost || 0)) * Number(s.quantity))), 0);
  const units = sales.reduce((sum, s) => sum + Number(s.quantity), 0);
  const stockValue = medicines.reduce((sum, m) => sum + Number(m.quantity) * Number(m.purchasePrice), 0);
  return <>
    <div className="report-metrics">
      <Metric icon={IndianRupee} label={t.revenue} value={money(revenue)} foot={t.allTime} color="mint" />
      <Metric icon={TrendingUp} label={t.profit} value={money(profit)} foot={t.profitNote} color="blue" />
      <Metric icon={ShoppingCart} label={t.units} value={units} foot={t.allTime} color="violet" />
      <Metric icon={Boxes} label={t.stockValue} value={money(stockValue)} foot={`${medicines.length} ${t.products}`} color="amber" />
    </div>
    <section className="surface-card recent-card"><div className="card-heading"><SectionTitle title={t.history} subtitle={t.allTime} /><History size={19} className="muted-icon" /></div>
      {sales.length === 0 ? <Empty text={t.noData} /> : <div className="table-scroll"><table className="data-table"><thead><tr><th>{t.date}</th><th>{t.time}</th><th>{t.medicine}</th><th>{t.quantity}</th><th>{t.unitPrice}</th><th className="align-right">{t.totalAmount}</th></tr></thead><tbody>{sales.map(s => <tr key={s.id}><td>{s.date}</td><td>{s.time}</td><td><strong>{s.medicineName}</strong></td><td>{s.quantity}</td><td>{money(s.price)}</td><td className="align-right"><strong>{money(s.total)}</strong></td></tr>)}</tbody></table></div>}
    </section>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
