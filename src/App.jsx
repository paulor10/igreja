import React, { useEffect, useMemo, useState } from "react";

const STORAGE = {
  families: "ssvp-families-v1",
  visits: "ssvp-visits-v1",
  finance: "ssvp-finance-v1",
  meetings: "ssvp-meetings-v1",
  settings: "ssvp-settings-v1"
};

const INITIAL_FAMILIES = [
  { id: "family-silva", name: "Família Silva Santos", cpf: "12345678900", address: "Rua das Palmeiras, nº 125 - Bangu/RJ", neighborhood: "Bangu", members: "4 (2 crianças)", startedAt: "2024-03-15", reviewAt: "2027-01-15", status: "Ativa", avatar: "assets/family-silva.jpg" },
  { id: "family-oliveira", name: "Família Oliveira", cpf: "98765432100", address: "Rua São Jorge, nº 78 - Centro/RJ", neighborhood: "Centro", members: "1 (idosa)", startedAt: "2023-06-15", reviewAt: "2027-01-15", status: "Ativa", avatar: "assets/family-oliveira.jpg" },
  { id: "family-pereira", name: "Família Pereira Costa", cpf: "55555555555", address: "Avenida Brasil, nº 320 - Realengo/RJ", neighborhood: "Realengo", members: "3 (1 criança)", startedAt: "2024-08-22", reviewAt: "2027-02-22", status: "Em Renovação", avatar: "assets/family-pereira.jpg" }
];

const INITIAL_VISITS = [
  { id: "visit-1", familyId: "family-silva", date: "2026-12-15", responsible: "João Pedro", notes: "Família bem, sem necessidade no momento.", status: "Regular" },
  { id: "visit-2", familyId: "family-oliveira", date: "2026-12-10", responsible: "Maria Eduarda", notes: "Entrega de cesta e oração com a família.", status: "Regular" },
  { id: "visit-3", familyId: "family-pereira", date: "2026-12-01", responsible: "Carlos Henrique", notes: "Família com dificuldade na compra de remédios.", status: "Atenção" },
  { id: "visit-4", familyId: "family-silva", date: "2026-11-20", responsible: "Ana Paula", notes: "Residência em boas condições.", status: "Regular" },
  { id: "visit-5", familyId: "family-oliveira", date: "2026-11-15", responsible: "Lucas Santos", notes: "Necessita de roupas infantis.", status: "Observação" }
];

const INITIAL_FINANCE = [
  { id: "finance-income-sample", date: "2026-12-01", description: "Doações e contribuições (exemplo)", category: "Doações", type: "Entrada", amount: 875000 },
  { id: "finance-expense-sample", date: "2026-12-05", description: "Auxílio às famílias (exemplo)", category: "Assistência", type: "Despesa", amount: 798000 }
];

const INITIAL_SETTINGS = {
  message: "Servir aos irmãos é encontrar Cristo neles.",
  darkMode: false
};

const NAV_ITEMS = [
  { id: "Início", label: "Início", icon: "home" },
  { id: "Assistidos", label: "Assistidos", icon: "people" },
  { id: "Visitas", label: "Visitas", icon: "calendar" },
  { id: "Conferências", label: "Conferências", icon: "church" },
  { id: "Financeiro", label: "Financeiro", icon: "wallet" },
  { id: "Relatórios", label: "Relatórios", icon: "chart" },
  { id: "Configurações", label: "Configurações", icon: "settings" }
];

const ICONS = {
  home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h5v-6h4v6h5V9" /></>,
  people: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20v-1a6 6 0 0 1 12 0v1zm13-7a5 5 0 0 1 5 5v2h-4" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m4 4 2 2 4-4" /></>,
  church: <><path d="M4 20V9l8-5 8 5v11M2 20h20M9 20v-5h6v5M12 2v5m-2-2h4" /></>,
  wallet: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 9h18m-5 5h2" /><circle cx="16" cy="14" r=".7" /></>,
  chart: <><path d="M4 20V12h4v8zm6 0V8h4v12zm6 0V4h4v16z" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1-.1 1.8Z" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
  edit: <><path d="m4 16-.8 4.8L8 20l11.5-11.5-4-4L4 16Z" /><path d="m13.5 6.5 4 4" /></>,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  trash: <><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" /></>,
  arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 20h16" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>
};

function Icon({ name, size = 20, className = "" }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name] || ICONS.info}</svg>;
}

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    if (stored === null) return fallback;
    const parsed = JSON.parse(stored);
    if (Array.isArray(fallback) && !Array.isArray(parsed)) throw new Error(`Formato inválido para ${key}.`);
    return parsed;
  } catch (error) {
    console.error(`Não foi possível carregar ${key} do navegador:`, error);
    return fallback;
  }
}

function persistStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Não foi possível salvar ${key} no navegador:`, error);
    return false;
  }
}

function openInvoiceDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("ssvp-finance-invoices", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("invoices", { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Não foi possível abrir o armazenamento das notas fiscais."));
  });
}

async function saveInvoiceFile(id, file) {
  const database = await openInvoiceDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("invoices", "readwrite");
    transaction.objectStore("invoices").put({ id, file });
    transaction.oncomplete = () => { database.close(); resolve(); };
    transaction.onerror = () => { database.close(); reject(transaction.error || new Error("Não foi possível salvar o arquivo da nota fiscal.")); };
    transaction.onabort = () => { database.close(); reject(transaction.error || new Error("O salvamento da nota fiscal foi cancelado.")); };
  });
}

async function getInvoiceFile(id) {
  const database = await openInvoiceDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("invoices", "readonly");
    const request = transaction.objectStore("invoices").get(id);
    request.onsuccess = () => resolve(request.result?.file || null);
    request.onerror = () => reject(request.error || new Error("Não foi possível carregar o arquivo da nota fiscal."));
    transaction.oncomplete = () => database.close();
    transaction.onerror = () => { database.close(); reject(transaction.error || new Error("Não foi possível carregar o arquivo da nota fiscal.")); };
  });
}

async function deleteInvoiceFile(id) {
  if (!id) return;
  const database = await openInvoiceDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("invoices", "readwrite");
    transaction.objectStore("invoices").delete(id);
    transaction.oncomplete = () => { database.close(); resolve(); };
    transaction.onerror = () => { database.close(); reject(transaction.error || new Error("Não foi possível remover o arquivo da nota fiscal.")); };
    transaction.onabort = () => { database.close(); reject(transaction.error || new Error("A remoção da nota fiscal foi cancelada.")); };
  });
}

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function digitsOnly(value) {
  return String(value || "").replace(/\D/g, "");
}

function formatCpf(value) {
  const digits = digitsOnly(value).slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function todayIso() {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
}

function formatDate(value) {
  if (!value) return "—";
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

function formatMoney(cents) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format((cents || 0) / 100);
}

function sortedByDate(items, field = "date") {
  return [...items].sort((a, b) => String(b[field]).localeCompare(String(a[field])));
}

function IconButton({ label, icon, onClick, danger = false }) {
  return <button className={`icon-button${danger ? " icon-button--danger" : ""}`} type="button" aria-label={label} title={label} onClick={onClick}><Icon name={icon} size={17} /></button>;
}

function PageHeading({ icon, title, description, action }) {
  return <div className="page-heading">
    <div className="page-heading__mark"><Icon name={icon} size={25} /></div>
    <div className="page-heading__copy"><h1>{title}</h1><p>{description}</p></div>
    {action && <div className="page-heading__action">{action}</div>}
  </div>;
}

function Button({ children, variant = "primary", icon, onClick, type = "button", ...props }) {
  return <button className={`button button--${variant}`} type={type} onClick={onClick} {...props}>
    {icon && <Icon name={icon} size={17} />}{children}
  </button>;
}

function StatCard({ icon, label, value, note, tone = "blue" }) {
  return <article className={`stat-card stat-card--${tone}`}>
    <div className="stat-card__icon"><Icon name={icon} size={22} /></div>
    <div className="stat-card__copy"><span>{label}</span><strong>{value}</strong>{note && <small>{note}</small>}</div>
  </article>;
}

function EmptyState({ title, description, action }) {
  return <div className="empty-state">
    <div className="empty-state__icon"><Icon name="info" size={23} /></div>
    <strong>{title}</strong><p>{description}</p>{action}
  </div>;
}

function Modal({ title, onClose, children, size = "regular" }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section className={`modal modal--${size}`} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <header className="modal__header"><div><span className="eyebrow">PAINEL SSVP</span><h2 id="modal-title">{title}</h2></div><IconButton label="Fechar" icon="close" onClick={onClose} /></header>
      <div className="modal__body">{children}</div>
    </section>
  </div>;
}

function Field({ label, children, className = "" }) {
  return <label className={`field ${className}`}><span>{label}</span>{children}</label>;
}

function FamilyForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(() => initial || {
    name: "", cpf: "", address: "", neighborhood: "", members: "", startedAt: todayIso(), reviewAt: "", status: "Ativa"
  });
  const [error, setError] = useState("");
  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    const cpf = digitsOnly(form.cpf);
    if (cpf.length !== 11) return setError("O CPF deve ter 11 números.");
    setError("");
    onSave({ ...form, cpf });
  };

  return <form className="form-stack" onSubmit={submit}>
    <Field label="Nome da família"><input autoFocus name="name" value={form.name} onChange={change} maxLength="90" required placeholder="Ex.: Família Silva Santos" /></Field>
    <div className="form-grid">
      <Field label="CPF"><input name="cpf" inputMode="numeric" value={formatCpf(form.cpf)} onChange={(event) => setForm((current) => ({ ...current, cpf: digitsOnly(event.target.value).slice(0, 11) }))} required placeholder="000.000.000-00" /></Field>
      <Field label="Membros"><input name="members" value={form.members} onChange={change} maxLength="50" required placeholder="Ex.: 4 (2 crianças)" /></Field>
    </div>
    <Field label="Endereço"><input name="address" value={form.address} onChange={change} maxLength="140" required /></Field>
    <div className="form-grid">
      <Field label="Bairro"><input name="neighborhood" value={form.neighborhood} onChange={change} maxLength="60" required /></Field>
      <Field label="Status"><select name="status" value={form.status} onChange={change}><option>Ativa</option><option>Em Renovação</option><option>Aguardando Visita</option></select></Field>
    </div>
    <div className="form-grid">
      <Field label="Início do acompanhamento"><input type="date" name="startedAt" value={form.startedAt} onChange={change} required /></Field>
      <Field label="Próxima revisão"><input type="date" name="reviewAt" value={form.reviewAt} onChange={change} /></Field>
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="form-actions"><Button variant="quiet" onClick={onCancel}>Cancelar</Button><Button type="submit">{initial ? "Salvar alterações" : "Cadastrar família"}</Button></div>
  </form>;
}

function VisitForm({ initial, families, initialFamilyId, onSave, onCancel, onAddFamily }) {
  const [form, setForm] = useState(() => initial || {
    familyId: initialFamilyId || families[0]?.id || "",
    date: todayIso(), responsible: "", notes: "", status: "Regular"
  });
  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  if (!families.length) {
    return <EmptyState title="Cadastre uma família primeiro" description="As visitas precisam estar vinculadas a uma família." action={<Button onClick={onAddFamily}>Cadastrar família</Button>} />;
  }

  return <form className="form-stack" onSubmit={(event) => { event.preventDefault(); onSave(form); }}>
    <Field label="Família"><select autoFocus name="familyId" value={form.familyId} onChange={change} required>{families.map((family) => <option key={family.id} value={family.id}>{family.name}</option>)}</select></Field>
    <div className="form-grid">
      <Field label="Data da visita"><input name="date" type="date" value={form.date} onChange={change} required /></Field>
      <Field label="Vicentino responsável"><input name="responsible" value={form.responsible} onChange={change} required maxLength="80" /></Field>
    </div>
    <Field label="Observações"><textarea name="notes" value={form.notes} onChange={change} rows="3" maxLength="400" /></Field>
    <Field label="Status"><select name="status" value={form.status} onChange={change}><option>Regular</option><option>Atenção</option><option>Observação</option></select></Field>
    <div className="form-actions"><Button variant="quiet" onClick={onCancel}>Cancelar</Button><Button type="submit">{initial ? "Salvar alterações" : "Registrar visita"}</Button></div>
  </form>;
}

function FinanceForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(() => initial ? { ...initial, amount: (initial.amount / 100).toFixed(2) } : {
    date: todayIso(), description: "", category: "Doações", type: "Entrada", amount: "", invoiceNumber: "", invoiceFileName: "", invoiceFileType: "", invoiceFileId: ""
  });
  const [invoiceFile, setInvoiceFile] = useState(null);
  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  return <form className="form-stack" onSubmit={(event) => { event.preventDefault(); onSave({ ...form, invoiceFile, amount: Math.round(Number(form.amount) * 100) }); }}>
    <div className="form-grid">
      <Field label="Data"><input autoFocus name="date" type="date" value={form.date} onChange={change} required /></Field>
      <Field label="Tipo"><select name="type" value={form.type} onChange={change}><option>Entrada</option><option>Despesa</option></select></Field>
    </div>
    <Field label="Descrição"><input name="description" value={form.description} onChange={change} required maxLength="100" /></Field>
    <div className="form-grid">
      <Field label="Categoria"><input name="category" value={form.category} onChange={change} required maxLength="60" /></Field>
      <Field label="Valor (R$)"><input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={change} required /></Field>
    </div>
    <div className="form-grid">
      <Field label="Número da nota fiscal (opcional)"><input name="invoiceNumber" value={form.invoiceNumber || ""} onChange={change} maxLength="50" /></Field>
      <Field label="Anexar nota fiscal (PDF ou imagem)"><input type="file" accept="application/pdf,image/*" onChange={(event) => setInvoiceFile(event.target.files?.[0] || null)} />{form.invoiceFileName && <small className="file-hint">Anexada: {form.invoiceFileName}</small>}</Field>
    </div>
    <div className="form-actions"><Button variant="quiet" onClick={onCancel}>Cancelar</Button><Button type="submit">{initial ? "Salvar alterações" : "Adicionar lançamento"}</Button></div>
  </form>;
}

function MeetingForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(() => initial || { date: todayIso(), title: "", responsible: "", notes: "" });
  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  return <form className="form-stack" onSubmit={(event) => { event.preventDefault(); onSave(form); }}>
    <Field label="Data"><input autoFocus name="date" type="date" value={form.date} onChange={change} required /></Field>
    <Field label="Reunião ou atividade"><input name="title" value={form.title} onChange={change} required maxLength="100" /></Field>
    <Field label="Responsável"><input name="responsible" value={form.responsible} onChange={change} required maxLength="80" /></Field>
    <Field label="Observações"><textarea name="notes" value={form.notes} onChange={change} rows="3" maxLength="300" /></Field>
    <div className="form-actions"><Button variant="quiet" onClick={onCancel}>Cancelar</Button><Button type="submit">{initial ? "Salvar alterações" : "Salvar reunião"}</Button></div>
  </form>;
}

function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return <nav className="pagination" aria-label="Paginação">
    <button type="button" aria-label="Página anterior" disabled={page === 1} onClick={() => onChange(page - 1)}>‹</button>
    {Array.from({ length: pages }, (_, index) => index + 1).map((number) =>
      <button type="button" key={number} className={page === number ? "is-current" : ""} aria-current={page === number ? "page" : undefined} onClick={() => onChange(number)}>{number}</button>
    )}
    <button type="button" aria-label="Próxima página" disabled={page === pages} onClick={() => onChange(page + 1)}>›</button>
  </nav>;
}

function App() {
  const [families, setFamilies] = useState(() => readStorage(STORAGE.families, INITIAL_FAMILIES));
  const [visits, setVisits] = useState(() => readStorage(STORAGE.visits, INITIAL_VISITS));
  const [transactions, setTransactions] = useState(() => readStorage(STORAGE.finance, INITIAL_FINANCE));
  const [meetings, setMeetings] = useState(() => readStorage(STORAGE.meetings, []));
  const [settings, setSettings] = useState(() => readStorage(STORAGE.settings, INITIAL_SETTINGS));
  const [activePage, setActivePage] = useState("Início");
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState("");
  const [homeCpf, setHomeCpf] = useState("");
  const [familySearch, setFamilySearch] = useState("");
  const [familyStatus, setFamilyStatus] = useState("all");
  const [familyNeighborhood, setFamilyNeighborhood] = useState("all");
  const [familySort, setFamilySort] = useState("recent");
  const [familyPage, setFamilyPage] = useState(1);
  const [visitSearch, setVisitSearch] = useState("");
  const [visitDate, setVisitDate] = useState("all");
  const [visitFamily, setVisitFamily] = useState("all");
  const [visitStatus, setVisitStatus] = useState("all");
  const [visitPage, setVisitPage] = useState(1);
  const [settingsDraft, setSettingsDraft] = useState(settings);
  const [financeSearch, setFinanceSearch] = useState("");
  const [financeMonth, setFinanceMonth] = useState(() => todayIso().slice(0, 7));
  const [financeType, setFinanceType] = useState("all");
  const [conferenceSearch, setConferenceSearch] = useState("");
  const [downloadMessage, setDownloadMessage] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("theme-dark", settings.darkMode);
  }, [settings.darkMode]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!downloadMessage) return undefined;
    const timer = window.setTimeout(() => setDownloadMessage(""), 3200);
    return () => window.clearTimeout(timer);
  }, [downloadMessage]);

  const persist = (key, value, message) => {
    const saved = persistStorage(key, value);
    setNotice(saved ? message : "Não foi possível salvar neste navegador. Confira as permissões e o espaço disponível.");
    return saved;
  };

  const saveFamilies = (next, message) => {
    setFamilies(next);
    return persist(STORAGE.families, next, message);
  };
  const saveVisits = (next, message) => {
    setVisits(next);
    return persist(STORAGE.visits, next, message);
  };
  const saveTransactions = (next, message) => {
    const saved = persist(STORAGE.finance, next, message);
    if (saved) setTransactions(next);
    return saved;
  };
  const saveMeetings = (next, message) => {
    setMeetings(next);
    return persist(STORAGE.meetings, next, message);
  };
  const saveSettings = (next) => {
    setSettings(next);
    setSettingsDraft(next);
    return persist(STORAGE.settings, next, "Configurações salvas neste navegador.");
  };

  const getFamily = (familyId) => families.find((family) => family.id === familyId);
  const income = transactions.filter((item) => item.type === "Entrada").reduce((sum, item) => sum + item.amount, 0);
  const expenses = transactions.filter((item) => item.type === "Despesa").reduce((sum, item) => sum + item.amount, 0);
  const monthlyTransactions = transactions.filter((item) => item.date?.slice(0, 7) === financeMonth);
  const monthlyIncome = monthlyTransactions.filter((item) => item.type === "Entrada").reduce((sum, item) => sum + item.amount, 0);
  const monthlyExpenses = monthlyTransactions.filter((item) => item.type === "Despesa").reduce((sum, item) => sum + item.amount, 0);
  const monthlyBalance = monthlyIncome - monthlyExpenses;
  const monthlyExpenseCategories = Object.entries(monthlyTransactions
    .filter((item) => item.type === "Despesa")
    .reduce((totals, item) => {
      totals[item.category] = (totals[item.category] || 0) + item.amount;
      return totals;
    }, {}))
    .sort((a, b) => b[1] - a[1]);
  const canManageFinance = (settings.financeRole || "admin") === "admin";

  const filteredFamilies = useMemo(() => {
    const query = familySearch.trim().toLocaleLowerCase("pt-BR");
    return families.filter((family) => {
      const searchable = [family.name, family.cpf, family.address, family.neighborhood].join(" ").toLocaleLowerCase("pt-BR");
      return searchable.includes(query)
        && (familyStatus === "all" || family.status === familyStatus)
        && (familyNeighborhood === "all" || family.neighborhood === familyNeighborhood);
    }).sort((a, b) => familySort === "name"
      ? a.name.localeCompare(b.name, "pt-BR")
      : b.startedAt.localeCompare(a.startedAt));
  }, [families, familySearch, familyStatus, familyNeighborhood, familySort]);

  const filteredVisits = useMemo(() => {
    const query = visitSearch.trim().toLocaleLowerCase("pt-BR");
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 30);
    const cutoffIso = `${cutoff.getFullYear()}-${String(cutoff.getMonth() + 1).padStart(2, "0")}-${String(cutoff.getDate()).padStart(2, "0")}`;
    return visits.filter((visit) => {
      const family = getFamily(visit.familyId);
      const searchable = [family?.name, family?.cpf, family?.address, visit.responsible, visit.notes, visit.status].join(" ").toLocaleLowerCase("pt-BR");
      const matchesDate = visitDate === "all" || (visitDate === "recent" ? visit.date >= cutoffIso : visit.date < cutoffIso);
      return searchable.includes(query)
        && (visitFamily === "all" || visit.familyId === visitFamily)
        && (visitStatus === "all" || visit.status === visitStatus)
        && matchesDate;
    }).sort((a, b) => b.date.localeCompare(a.date));
  }, [visits, families, visitSearch, visitDate, visitFamily, visitStatus]);

  const filteredHomeVisits = sortedByDate(visits, "date").filter((visit) => {
    const family = getFamily(visit.familyId);
    return !digitsOnly(homeCpf) || family?.cpf.includes(digitsOnly(homeCpf));
  }).slice(0, 5);

  const familyPages = Math.max(1, Math.ceil(filteredFamilies.length / 3));
  const visitPages = Math.max(1, Math.ceil(filteredVisits.length / 5));
  const safeFamilyPage = Math.min(familyPage, familyPages);
  const safeVisitPage = Math.min(visitPage, visitPages);
  const pageFamilies = filteredFamilies.slice((safeFamilyPage - 1) * 3, safeFamilyPage * 3);
  const pageVisits = filteredVisits.slice((safeVisitPage - 1) * 5, safeVisitPage * 5);
  const uniqueVisitedFamilies = new Set(visits.map((visit) => visit.familyId)).size;
  const activeFamilies = families.filter((family) => family.status === "Ativa").length;
  const renewalFamilies = families.filter((family) => family.status === "Em Renovação").length;
  const waitingFamilies = families.filter((family) => family.status === "Aguardando Visita").length;
  const peopleCount = families.reduce((sum, family) => sum + (Number.parseInt(family.members, 10) || 0), 0);
  const neighborhoods = [...new Set(families.map((family) => family.neighborhood).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));

  function navigate(page) {
    setActivePage(page);
    if (page === "Configurações") setSettingsDraft(settings);
  }

  function showToast(message) {
    setNotice(message);
  }

  function closeDialog() {
    setDialog(null);
  }

  function openFamilyForm(family = null) {
    setDialog({ type: "family-form", family });
  }

  function openVisitForm(visit = null, familyId = "") {
    if (!families.length) {
      setDialog({ type: "family-form", family: null });
      setNotice("Cadastre uma família antes de registrar a visita.");
      return;
    }
    setDialog({ type: "visit-form", visit, familyId });
  }

  function saveFamily(values) {
    const duplicate = families.some((family) => family.cpf === values.cpf && family.id !== values.id);
    if (duplicate) {
      setNotice("Já existe uma família cadastrada com esse CPF.");
      return false;
    }
    const record = { ...values, id: values.id || makeId("family"), avatar: values.avatar || "assets/family-silva.jpg" };
    const next = values.id ? families.map((family) => family.id === values.id ? record : family) : [record, ...families];
    saveFamilies(next, values.id ? "Família atualizada." : "Família cadastrada.");
    setFamilyPage(1);
    setDialog(null);
    return true;
  }

  function saveVisit(values) {
    const record = { ...values, id: values.id || makeId("visit") };
    const next = values.id ? visits.map((visit) => visit.id === values.id ? record : visit) : [record, ...visits];
    saveVisits(next, values.id ? "Visita atualizada." : "Visita registrada.");
    setVisitPage(1);
    setDialog(null);
  }

  async function saveTransaction(values) {
    if (!canManageFinance) {
      setNotice("O perfil Assistente pode somente consultar os lançamentos.");
      return false;
    }
    if (!Number.isSafeInteger(values.amount) || values.amount <= 0) {
      setNotice("Informe um valor válido maior que zero.");
      return false;
    }
    const { invoiceFile, ...recordValues } = values;
    let invoiceFileId = values.invoiceFileId || "";
    let invoiceFileName = values.invoiceFileName || "";
    let invoiceFileType = values.invoiceFileType || "";
    let uploadedFileId = "";
    try {
      if (invoiceFile) {
        if (invoiceFile.size > 10 * 1024 * 1024) {
          setNotice("A nota fiscal deve ter até 10 MB.");
          return false;
        }
        if (invoiceFile.type !== "application/pdf" && !invoiceFile.type.startsWith("image/")) {
          setNotice("Anexe uma nota fiscal em PDF ou imagem.");
          return false;
        }
        uploadedFileId = makeId("invoice");
        await saveInvoiceFile(uploadedFileId, invoiceFile);
        invoiceFileId = uploadedFileId;
        invoiceFileName = invoiceFile.name;
        invoiceFileType = invoiceFile.type;
      }
    } catch (error) {
      console.error("Não foi possível salvar a nota fiscal:", error);
      setNotice("Não foi possível salvar a nota fiscal neste navegador.");
      return false;
    }
    const record = { ...recordValues, id: values.id || makeId("finance"), invoiceFileId, invoiceFileName, invoiceFileType };
    const next = values.id
      ? transactions.map((item) => item.id === values.id ? record : item)
      : [record, ...transactions];
    const saved = saveTransactions(next, values.id ? "Lançamento atualizado." : "Lançamento registrado.");
    if (!saved) {
      if (uploadedFileId) {
        try {
          await deleteInvoiceFile(uploadedFileId);
        } catch (error) {
          console.error("Não foi possível remover a nota fiscal não associada ao lançamento:", error);
        }
      }
      return false;
    }
    if (uploadedFileId && values.invoiceFileId && values.invoiceFileId !== uploadedFileId) {
      try {
        await deleteInvoiceFile(values.invoiceFileId);
      } catch (error) {
        console.error("Não foi possível remover o arquivo de nota fiscal substituído:", error);
        setNotice("Lançamento atualizado, mas o anexo anterior não foi removido.");
      }
    }
    setDialog(null);
    return true;
  }

  function saveMeeting(values) {
    const record = { ...values, id: values.id || makeId("meeting") };
    const next = values.id ? meetings.map((meeting) => meeting.id === values.id ? record : meeting) : [record, ...meetings];
    saveMeetings(next, values.id ? "Reunião atualizada." : "Reunião registrada.");
    setDialog(null);
  }

  function confirmDelete(title, description, onDelete) {
    setDialog({ type: "confirm", title, description, onConfirm: onDelete });
  }

  function removeFamily(family) {
    confirmDelete("Excluir família", `Excluir ${family.name}? As visitas continuarão no histórico.`, () => {
      saveFamilies(families.filter((item) => item.id !== family.id), "Família excluída.");
      setDialog(null);
    });
  }

  function removeVisit(visit) {
    confirmDelete("Excluir visita", "Deseja excluir este registro de visita?", () => {
      saveVisits(visits.filter((item) => item.id !== visit.id), "Visita excluída.");
      setDialog(null);
    });
  }

  function removeTransaction(transaction) {
    if (!canManageFinance) {
      setNotice("O perfil Assistente pode somente consultar os lançamentos.");
      return;
    }
    confirmDelete("Excluir lançamento", `Excluir “${transaction.description}”?`, () => {
      const saved = saveTransactions(transactions.filter((item) => item.id !== transaction.id), "Lançamento excluído.");
      setDialog(null);
      if (saved && transaction.invoiceFileId) {
        deleteInvoiceFile(transaction.invoiceFileId).catch((error) => {
          console.error("Não foi possível remover o arquivo da nota fiscal:", error);
          setNotice("Lançamento excluído, mas o arquivo da nota fiscal não foi removido.");
        });
      }
    });
  }

  async function downloadInvoice(transaction) {
    if (!transaction.invoiceFileId) return;
    try {
      const file = await getInvoiceFile(transaction.invoiceFileId);
      if (!file) {
        setNotice("O arquivo desta nota fiscal não está disponível neste navegador.");
        return;
      }
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = transaction.invoiceFileName || "nota-fiscal";
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error("Não foi possível abrir o arquivo da nota fiscal:", error);
      setNotice("Não foi possível abrir a nota fiscal.");
    }
  }

  function removeMeeting(meeting) {
    confirmDelete("Excluir reunião", `Excluir “${meeting.title}”?`, () => {
      saveMeetings(meetings.filter((item) => item.id !== meeting.id), "Reunião excluída.");
      setDialog(null);
    });
  }

  function showFamilyDetails(family) {
    setDialog({ type: "family-details", family });
  }

  function showVisitDetails(visit) {
    setDialog({ type: "visit-details", visit });
  }

  function downloadCsv(filename, headers, rows) {
    const csvCell = (value) => {
      let text = String(value ?? "");
      if (/^\s*[=+\-@]/.test(text)) text = `'${text}`;
      return `"${text.replace(/"/g, '""')}"`;
    };
    const content = [headers, ...rows].map((row) => row.map(csvCell).join(";")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", content], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
      link.remove();
    }, 1000);
    setDownloadMessage("Arquivo CSV gerado e baixado.");
  }

  function exportReport(type) {
    if (type === "families") {
      downloadCsv("familias-assistidas.csv", ["Família", "CPF", "Endereço", "Bairro", "Membros", "Status", "Início", "Próxima revisão"],
        families.map((family) => [family.name, formatCpf(family.cpf), family.address, family.neighborhood, family.members, family.status, formatDate(family.startedAt), formatDate(family.reviewAt)]));
    } else if (type === "visits") {
      downloadCsv("visitas-domiciliares.csv", ["Data", "Família", "CPF", "Responsável", "Status", "Observações"],
        sortedByDate(visits).map((visit) => {
          const family = getFamily(visit.familyId);
          return [formatDate(visit.date), family?.name || "Família removida", family ? formatCpf(family.cpf) : "", visit.responsible, visit.status, visit.notes];
        }));
    } else {
      downloadCsv("resumo-financeiro.csv", ["Data", "Descrição", "Categoria", "Tipo", "Valor", "Nota fiscal"],
        sortedByDate(transactions).map((item) => [formatDate(item.date), item.description, item.category, item.type, formatMoney(item.amount), item.invoiceNumber || ""]));
    }
  }

  function openDetailsAction(type, id) {
    if (type === "family") {
      const family = getFamily(id);
      if (family) showFamilyDetails(family);
    } else {
      const visit = visits.find((item) => item.id === id);
      if (visit) showVisitDetails(visit);
    }
  }

  function showFamilyActions(family) {
    setDialog({ type: "family-actions", family });
  }

  function showVisitActions(visit) {
    setDialog({ type: "visit-actions", visit });
  }

  function handleExit() {
    setDialog({
      type: "confirm",
      title: "Voltar ao início?",
      description: "Este painel não possui uma sessão de usuário conectada.",
      confirmLabel: "Voltar ao início",
      onConfirm: () => {
        setActivePage("Início");
        setDialog(null);
      }
    });
  }

  function dialogView() {
    if (!dialog) return null;
    if (dialog.type === "family-form") {
      return <Modal title={dialog.family ? "Editar família" : "Cadastrar família"} onClose={closeDialog}>
        <FamilyForm initial={dialog.family} onSave={saveFamily} onCancel={closeDialog} />
      </Modal>;
    }
    if (dialog.type === "visit-form") {
      const initial = dialog.visit ? { ...dialog.visit, id: dialog.visit.id } : { familyId: dialog.familyId || families[0]?.id, date: todayIso(), responsible: "", notes: "", status: "Regular" };
      return <Modal title={dialog.visit ? "Editar visita" : "Registrar visita"} onClose={closeDialog}>
        <VisitForm initial={dialog.visit ? initial : null} initialFamilyId={dialog.familyId} families={families}
          onSave={(values) => saveVisit({ ...values, id: dialog.visit?.id })}
          onCancel={closeDialog} onAddFamily={() => openFamilyForm()} />
      </Modal>;
    }
    if (dialog.type === "finance-form") {
      return <Modal title={dialog.transaction ? "Editar lançamento" : "Novo lançamento"} onClose={closeDialog}>
        <FinanceForm initial={dialog.transaction} onSave={(values) => saveTransaction({ ...values, id: dialog.transaction?.id })} onCancel={closeDialog} />
      </Modal>;
    }
    if (dialog.type === "meeting-form") {
      return <Modal title={dialog.meeting ? "Editar reunião" : "Nova reunião"} onClose={closeDialog}>
        <MeetingForm initial={dialog.meeting} onSave={(values) => saveMeeting({ ...values, id: dialog.meeting?.id })} onCancel={closeDialog} />
      </Modal>;
    }
    if (dialog.type === "confirm") {
      return <Modal title={dialog.title} onClose={closeDialog}>
        <p className="confirm-message">{dialog.description}</p>
        <div className="form-actions"><Button variant="quiet" onClick={closeDialog}>Cancelar</Button><Button variant="danger" onClick={dialog.onConfirm}>{dialog.confirmLabel || "Excluir"}</Button></div>
      </Modal>;
    }
    if (dialog.type === "family-details") {
      const family = dialog.family;
      return <Modal title={family.name} onClose={closeDialog}>
        <dl className="details-grid">
          <Detail label="CPF" value={formatCpf(family.cpf)} /><Detail label="Endereço" value={family.address} />
          <Detail label="Bairro" value={family.neighborhood} /><Detail label="Membros" value={family.members} />
          <Detail label="Status" value={family.status} /><Detail label="Início do acompanhamento" value={formatDate(family.startedAt)} />
          <Detail label="Próxima revisão" value={formatDate(family.reviewAt)} />
        </dl>
        <div className="form-actions"><Button variant="quiet" onClick={closeDialog}>Fechar</Button><Button onClick={() => openFamilyForm(family)} icon="edit">Editar cadastro</Button></div>
      </Modal>;
    }
    if (dialog.type === "visit-details") {
      const family = getFamily(dialog.visit.familyId);
      return <Modal title="Detalhes da visita" onClose={closeDialog}>
        <dl className="details-grid">
          <Detail label="Família" value={family?.name || "Família removida"} /><Detail label="Data" value={formatDate(dialog.visit.date)} />
          <Detail label="Responsável" value={dialog.visit.responsible} /><Detail label="Status" value={dialog.visit.status} />
          <Detail label="Observações" value={dialog.visit.notes} />
        </dl>
        <div className="form-actions"><Button variant="quiet" onClick={closeDialog}>Fechar</Button><Button onClick={() => setDialog({ type: "visit-form", visit: dialog.visit })} icon="edit">Editar visita</Button></div>
      </Modal>;
    }
    if (dialog.type === "family-actions") {
      const family = dialog.family;
      return <Modal title="Ações da família" onClose={closeDialog}>
        <p className="confirm-message">Escolha uma ação para <strong>{family.name}</strong>.</p>
        <div className="action-list">
          <Button variant="soft" icon="eye" onClick={() => showFamilyDetails(family)}>Ver detalhes</Button>
          <Button variant="soft" icon="edit" onClick={() => openFamilyForm(family)}>Editar família</Button>
          <Button variant="soft" icon="calendar" onClick={() => openVisitForm(null, family.id)}>Registrar visita</Button>
          <Button variant="danger" icon="trash" onClick={() => removeFamily(family)}>Excluir família</Button>
        </div>
      </Modal>;
    }
    if (dialog.type === "visit-actions") {
      const visit = dialog.visit;
      return <Modal title="Ações da visita" onClose={closeDialog}>
        <p className="confirm-message">Escolha uma ação para esta visita.</p>
        <div className="action-list">
          <Button variant="soft" icon="eye" onClick={() => showVisitDetails(visit)}>Ver detalhes</Button>
          <Button variant="soft" icon="edit" onClick={() => setDialog({ type: "visit-form", visit })}>Editar visita</Button>
          <Button variant="danger" icon="trash" onClick={() => removeVisit(visit)}>Excluir visita</Button>
        </div>
      </Modal>;
    }
    return null;
  }

  function renderHome() {
    const recentVisits = filteredHomeVisits;
    return <div className="view view--home">
      <section className="welcome-row">
        <div><span className="eyebrow">PAINEL DA CONFERÊNCIA</span><h1>Bom dia, João Pedro <span aria-hidden="true">👋</span></h1><p>Acompanhe as atividades e o cuidado com as famílias.</p></div>
        <div className="welcome-date"><span>Hoje</span><strong>{new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(new Date())}</strong></div>
      </section>
      <form className="global-search" role="search" onSubmit={(event) => {
        event.preventDefault();
        const found = recentVisits.length > 0;
        setNotice(found ? `${recentVisits.length} visita(s) correspondente(s) exibida(s).` : "Nenhuma visita encontrada para esse CPF.");
      }}>
        <Icon name="search" /><input value={homeCpf} onChange={(event) => setHomeCpf(formatCpf(event.target.value))} inputMode="numeric" placeholder="Pesquisar assistido por CPF..." aria-label="Pesquisar assistido por CPF" />
        <Button type="submit" icon="search">Buscar</Button>
      </form>
      <section className="stat-grid" aria-label="Indicadores">
        <StatCard icon="people" label="Assistidos ativos" value={activeFamilies} note={`${families.length} famílias acompanhadas`} />
        <StatCard icon="calendar" label="Visitas registradas" value={visits.length} note={`${uniqueVisitedFamilies} famílias visitadas`} tone="teal" />
        <StatCard icon="wallet" label="Entradas no período" value={formatMoney(income)} note="Dados demonstrativos" tone="gold" />
        <StatCard icon="chart" label="Saldo financeiro" value={formatMoney(income - expenses)} note={`${formatMoney(expenses)} em despesas`} tone="violet" />
      </section>
      <section className="quick-grid" aria-label="Acessos rápidos">
        <QuickAction icon="people" title="Cadastrar família" caption="Adicionar assistido" onClick={() => openFamilyForm()} />
        <QuickAction icon="calendar" title="Registrar visita" caption="Nova visita domiciliar" onClick={() => openVisitForm()} />
        <QuickAction icon="wallet" title="Financeiro" caption="Entradas e despesas" onClick={() => navigate("Financeiro")} />
        <QuickAction icon="chart" title="Relatórios" caption="Exportar informações" onClick={() => navigate("Relatórios")} />
      </section>
      <div className="home-columns">
        <section className="surface-card recent-card">
          <div className="section-heading"><div><span className="eyebrow">ACOMPANHAMENTO</span><h2>Visitas recentes</h2></div><Button variant="link" icon="arrow" onClick={() => navigate("Visitas")}>Ver todas</Button></div>
          {recentVisits.length ? <div className="recent-list">{recentVisits.map((visit) => {
            const family = getFamily(visit.familyId);
            return <button key={visit.id} type="button" className="recent-item" onClick={() => showVisitDetails(visit)}>
              <span className="date-tile"><strong>{visit.date.slice(8, 10)}</strong><small>{new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: "UTC" }).format(new Date(`${visit.date}T12:00:00Z`)).replace(".", "")}</small></span>
              <span className="recent-item__copy"><strong>{family?.name || "Família removida"}</strong><small>{visit.responsible} · {formatDate(visit.date)}</small></span>
              <StatusPill value={visit.status} /><Icon name="arrow" size={17} className="recent-item__arrow" />
            </button>;
          })}</div> : <EmptyState title="Nenhuma visita encontrada" description="Tente outro CPF ou registre uma nova visita." action={<Button onClick={() => openVisitForm()}>Registrar visita</Button>} />}
        </section>
        <aside className="side-stack">
          <section className="message-card"><div className="message-card__icon"><Icon name="info" /></div><div><span className="eyebrow">MENSAGEM DA CONFERÊNCIA</span><p>“{settings.message}”</p></div></section>
          <section className="surface-card finance-mini"><div className="section-heading"><div><span className="eyebrow">RESUMO</span><h2>Financeiro</h2></div><button className="circle-link" type="button" aria-label="Abrir financeiro" onClick={() => navigate("Financeiro")}><Icon name="arrow" size={17} /></button></div><FinanceLine label="Total arrecadado" amount={formatMoney(income)} /><FinanceLine label="Total despendido" amount={formatMoney(expenses)} /></section>
          <section className="quote-card"><span className="quote-card__symbol">“</span><p>Servir aos irmãos é encontrar Cristo neles.</p><span>Conferência São Lourenço</span></section>
        </aside>
      </div>
    </div>;
  }

  function renderFamilies() {
    return <div className="view">
      <PageHeading icon="people" title="Famílias em acompanhamento" description="Cadastre e acompanhe as famílias assistidas." action={<Button icon="plus" onClick={() => openFamilyForm()}>Nova família</Button>} />
      <section className="stat-grid stat-grid--compact">
        <StatCard icon="people" label="Famílias ativas" value={activeFamilies} />
        <StatCard icon="chart" label="Em renovação" value={renewalFamilies} tone="gold" />
        <StatCard icon="calendar" label="Aguardando visita" value={waitingFamilies} tone="teal" />
        <StatCard icon="people" label="Pessoas atendidas" value={peopleCount} tone="violet" />
      </section>
      <div className="filter-toolbar">
        <label className="search-field"><Icon name="search" /><input value={familySearch} onChange={(event) => { setFamilySearch(event.target.value); setFamilyPage(1); }} placeholder="Buscar por nome, CPF ou endereço..." /></label>
        <select aria-label="Filtrar por status" value={familyStatus} onChange={(event) => { setFamilyStatus(event.target.value); setFamilyPage(1); }}><option value="all">Todos os status</option>{["Ativa", "Em Renovação", "Aguardando Visita"].map((item) => <option key={item}>{item}</option>)}</select>
        <select aria-label="Filtrar por bairro" value={familyNeighborhood} onChange={(event) => { setFamilyNeighborhood(event.target.value); setFamilyPage(1); }}><option value="all">Todos os bairros</option>{neighborhoods.map((item) => <option key={item}>{item}</option>)}</select>
        <select aria-label="Ordenar famílias" value={familySort} onChange={(event) => setFamilySort(event.target.value)}><option value="recent">Mais recentes</option><option value="name">Nome</option></select>
      </div>
      {pageFamilies.length ? <div className="family-list">{pageFamilies.map((family) => <FamilyCard key={family.id} family={family}
        onDetails={() => showFamilyDetails(family)} onEdit={() => openFamilyForm(family)}
        onVisit={() => openVisitForm(null, family.id)} onMore={() => showFamilyActions(family)} />)}</div>
        : <EmptyState title="Nenhuma família encontrada" description="Ajuste os filtros ou cadastre uma família." action={<Button onClick={() => openFamilyForm()}>Cadastrar família</Button>} />}
      <div className="list-footer"><span>Exibindo {filteredFamilies.length ? (safeFamilyPage - 1) * 3 + 1 : 0}–{Math.min(safeFamilyPage * 3, filteredFamilies.length)} de {filteredFamilies.length} famílias</span><Pagination page={safeFamilyPage} pages={familyPages} onChange={setFamilyPage} /></div>
    </div>;
  }

  function renderVisits() {
    const visitedCount = new Set(visits.map((visit) => visit.familyId)).size;
    const cutoff = new Date();
    cutoff.setMonth(cutoff.getMonth() - 3);
    const pendingCount = families.filter((family) => {
      const latest = sortedByDate(visits.filter((visit) => visit.familyId === family.id))[0];
      return !latest || new Date(`${latest.date}T12:00:00`) < cutoff;
    }).length;
    return <div className="view">
      <PageHeading icon="calendar" title="Visitas" description="Histórico e registro das visitas domiciliares." action={<Button icon="plus" onClick={() => openVisitForm()}>Registrar visita</Button>} />
      <section className="stat-grid stat-grid--compact">
        <StatCard icon="calendar" label="Visitas realizadas" value={visits.length} />
        <StatCard icon="home" label="Famílias visitadas" value={visitedCount} tone="teal" />
        <StatCard icon="info" label="Em dia" value={Math.max(0, visitedCount - pendingCount)} note="Última visita em até 3 meses" tone="green" />
        <StatCard icon="calendar" label="Pendentes" value={pendingCount} note="Sem visita recente" tone="gold" />
      </section>
      <div className="filter-toolbar">
        <label className="search-field"><Icon name="search" /><input value={visitSearch} onChange={(event) => { setVisitSearch(event.target.value); setVisitPage(1); }} placeholder="Buscar por família, responsável ou endereço..." /></label>
        <select aria-label="Filtrar por data" value={visitDate} onChange={(event) => { setVisitDate(event.target.value); setVisitPage(1); }}><option value="all">Todas as datas</option><option value="recent">Últimos 30 dias</option><option value="older">Mais antigas</option></select>
        <select aria-label="Filtrar por família" value={visitFamily} onChange={(event) => { setVisitFamily(event.target.value); setVisitPage(1); }}><option value="all">Todas as famílias</option>{families.map((family) => <option key={family.id} value={family.id}>{family.name}</option>)}</select>
        <select aria-label="Filtrar por status" value={visitStatus} onChange={(event) => { setVisitStatus(event.target.value); setVisitPage(1); }}><option value="all">Todos os status</option><option>Regular</option><option>Atenção</option><option>Observação</option></select>
      </div>
      {pageVisits.length ? <div className="table-card"><div className="table-scroll"><table className="data-table"><thead><tr><th>Data</th><th>Família</th><th>Responsável</th><th>Observações</th><th>Status</th><th>Ações</th></tr></thead><tbody>
        {pageVisits.map((visit) => {
          const family = getFamily(visit.familyId);
          return <tr key={visit.id}><td className="no-wrap">{formatDate(visit.date)}</td><td><strong>{family?.name || "Família removida"}</strong><small>CPF: {family ? formatCpf(family.cpf) : "—"}</small></td><td>{visit.responsible}</td><td className="notes-cell">{visit.notes || "—"}</td><td><StatusPill value={visit.status} /></td>
            <td><div className="table-actions"><IconButton label="Ver visita" icon="eye" onClick={() => showVisitDetails(visit)} /><IconButton label="Editar visita" icon="edit" onClick={() => setDialog({ type: "visit-form", visit })} /><IconButton label="Mais opções" icon="more" onClick={() => showVisitActions(visit)} /></div></td></tr>;
        })}
      </tbody></table></div><div className="list-footer"><span>Exibindo {(safeVisitPage - 1) * 5 + 1}–{Math.min(safeVisitPage * 5, filteredVisits.length)} de {filteredVisits.length} visitas</span><Pagination page={safeVisitPage} pages={visitPages} onChange={setVisitPage} /></div></div>
        : <EmptyState title="Nenhuma visita encontrada" description="Tente mudar os filtros ou registre uma visita." action={<Button onClick={() => openVisitForm()}>Registrar visita</Button>} />}
    </div>;
  }

  function renderConferences() {
    const filteredMeetings = sortedByDate(meetings).filter((meeting) => [meeting.title, meeting.responsible, meeting.notes].join(" ").toLocaleLowerCase("pt-BR").includes(conferenceSearch.trim().toLocaleLowerCase("pt-BR")));
    return <div className="view">
      <PageHeading icon="church" title="Conferências" description="Reuniões e atividades da comunidade." action={<Button icon="plus" onClick={() => setDialog({ type: "meeting-form" })}>Nova reunião</Button>} />
      <section className="stat-grid stat-grid--compact stat-grid--two">
        <StatCard icon="church" label="Conferência" value="São Lourenço" note="Paróquia São Lourenço" />
        <StatCard icon="calendar" label="Reuniões registradas" value={meetings.length} note="Histórico mantido neste navegador" tone="teal" />
      </section>
      <div className="filter-toolbar filter-toolbar--single"><label className="search-field"><Icon name="search" /><input value={conferenceSearch} onChange={(event) => setConferenceSearch(event.target.value)} placeholder="Buscar reunião ou responsável..." /></label></div>
      {filteredMeetings.length ? <div className="table-card"><div className="table-scroll"><table className="data-table"><thead><tr><th>Data</th><th>Reunião / atividade</th><th>Responsável</th><th>Observações</th><th>Ações</th></tr></thead><tbody>
        {filteredMeetings.map((meeting) => <tr key={meeting.id}><td>{formatDate(meeting.date)}</td><td><strong>{meeting.title}</strong></td><td>{meeting.responsible}</td><td>{meeting.notes || "—"}</td><td><div className="table-actions"><IconButton label="Editar reunião" icon="edit" onClick={() => setDialog({ type: "meeting-form", meeting })} /><IconButton label="Excluir reunião" icon="trash" danger onClick={() => removeMeeting(meeting)} /></div></td></tr>)}
      </tbody></table></div></div> : <EmptyState title="Nenhuma reunião registrada" description="Registre as reuniões e atividades da Conferência para manter o histórico." action={<Button onClick={() => setDialog({ type: "meeting-form" })}>Nova reunião</Button>} />}
    </div>;
  }

  function renderFinance() {
    const query = financeSearch.trim().toLocaleLowerCase("pt-BR");
    const filteredTransactions = sortedByDate(transactions).filter((item) =>
      (financeType === "all" || item.type === financeType)
      && [item.description, item.category, item.type, item.invoiceNumber].join(" ").toLocaleLowerCase("pt-BR").includes(query));
    const conclusion = monthlyTransactions.length === 0 ? "Sem movimentações" : monthlyBalance > 0 ? "Superávit" : monthlyBalance < 0 ? "Déficit" : "Equilibrado";
    return <div className="view">
      <PageHeading icon="wallet" title="Financeiro" description="Arrecadação mensal, despesas e histórico da Conferência." action={canManageFinance && <Button icon="plus" onClick={() => setDialog({ type: "finance-form" })}>Novo lançamento</Button>} />
      {!canManageFinance && <p className="finance-readonly-note">Perfil Assistente: visualização somente. O perfil é demonstrativo e salvo neste navegador.</p>}
      <section className="finance-summary">
        <div className="finance-summary__header">
          <div><span className="eyebrow">FECHAMENTO MENSAL</span><h2>Resumo financeiro</h2><p>O cálculo considera os lançamentos do mês selecionado.</p></div>
          <Field label="Mês de referência"><input aria-label="Mês de referência" type="month" value={financeMonth} onChange={(event) => setFinanceMonth(event.target.value)} /></Field>
        </div>
        <section className="stat-grid stat-grid--compact stat-grid--three">
          <StatCard icon="arrow" label="Total arrecadado no mês" value={formatMoney(monthlyIncome)} tone="green" />
          <StatCard icon="wallet" label="Total de gastos no mês" value={formatMoney(monthlyExpenses)} tone="gold" />
          <StatCard icon="chart" label="Conclusão do mês" value={conclusion} note={monthlyTransactions.length ? formatMoney(Math.abs(monthlyBalance)) : "Nenhum lançamento no período"} tone={monthlyBalance < 0 ? "gold" : "blue"} />
        </section>
      </section>
      <section className="finance-breakdown surface-card">
        <div className="section-heading"><div><span className="eyebrow">ESPECIFICAÇÃO DE GASTOS</span><h2>Despesas por categoria</h2></div><strong>{formatMoney(monthlyExpenses)}</strong></div>
        {monthlyExpenseCategories.length ? <div className="expense-category-list">{monthlyExpenseCategories.map(([category, amount]) => {
          const percentage = monthlyExpenses ? Math.round((amount / monthlyExpenses) * 100) : 0;
          return <div className="expense-category" key={category}>
            <div className="expense-category__heading"><strong>{category}</strong><span>{formatMoney(amount)} <small>{percentage}%</small></span></div>
            <div className="expense-category__track"><span style={{ width: `${percentage}%` }} /></div>
          </div>;
        })}</div> : <p className="finance-empty">Não há gastos registrados neste mês.</p>}
      </section>
      <section className="stat-grid stat-grid--compact stat-grid--three">
        <StatCard icon="arrow" label="Entradas acumuladas" value={formatMoney(income)} tone="green" />
        <StatCard icon="wallet" label="Gastos acumulados" value={formatMoney(expenses)} tone="gold" />
        <StatCard icon="chart" label="Saldo acumulado" value={formatMoney(income - expenses)} tone="blue" />
      </section>
      <div className="section-heading finance-history-heading"><div><span className="eyebrow">HISTÓRICO COMPLETO</span><h2>Histórico de gastos e receitas</h2></div></div>
      <div className="filter-toolbar finance-filters">
        <label className="search-field"><Icon name="search" /><input value={financeSearch} onChange={(event) => setFinanceSearch(event.target.value)} placeholder="Buscar descrição, categoria ou nota fiscal..." /></label>
        <select aria-label="Filtrar movimentações" value={financeType} onChange={(event) => setFinanceType(event.target.value)}><option value="all">Todas as movimentações</option><option value="Despesa">Somente gastos</option><option value="Entrada">Somente receitas</option></select>
      </div>
      {filteredTransactions.length ? <div className="table-card"><div className="table-scroll"><table className="data-table"><thead><tr><th>Data</th><th>Descrição</th><th>Categoria</th><th>Tipo</th><th>Valor</th><th>Nota fiscal</th>{canManageFinance && <th>Ações</th>}</tr></thead><tbody>
        {filteredTransactions.map((transaction) => <tr key={transaction.id}><td>{formatDate(transaction.date)}</td><td><strong>{transaction.description}</strong></td><td>{transaction.category}</td><td><StatusPill value={transaction.type} /></td><td className="money-cell">{formatMoney(transaction.amount)}</td><td>{transaction.invoiceNumber || (transaction.invoiceFileName ? "Anexada" : "—")}{transaction.invoiceFileId && <button className="invoice-download" type="button" onClick={() => downloadInvoice(transaction)}>Baixar arquivo</button>}</td>{canManageFinance && <td><div className="table-actions"><IconButton label="Editar lançamento" icon="edit" onClick={() => setDialog({ type: "finance-form", transaction })} /><IconButton label="Excluir lançamento" icon="trash" danger onClick={() => removeTransaction(transaction)} /></div></td>}</tr>)}
      </tbody></table></div></div> : <EmptyState title="Nenhum lançamento encontrado" description="Ajuste os filtros para consultar o histórico financeiro." action={canManageFinance && <Button onClick={() => setDialog({ type: "finance-form" })}>Novo lançamento</Button>} />}
      {canManageFinance && <p className="demo-note"><Icon name="info" size={16} /> Os dois lançamentos iniciais são exemplos e podem ser editados ou removidos.</p>}
    </div>;
  }

  function renderReports() {
    return <div className="view">
      <PageHeading icon="chart" title="Relatórios" description="Exporte os dados cadastrados no painel." />
      <section className="report-grid">
        <ReportCard icon="people" title="Famílias assistidas" description="Nomes, contatos e situação de acompanhamento." onClick={() => exportReport("families")} />
        <ReportCard icon="calendar" title="Visitas domiciliares" description="Histórico, responsáveis e observações das visitas." onClick={() => exportReport("visits")} />
        <ReportCard icon="wallet" title="Resumo financeiro" description="Entradas, despesas e saldo registrados." onClick={() => exportReport("finance")} />
      </section>
      <section className="report-tip"><span className="report-tip__icon"><Icon name="info" /></span><div><strong>Seus dados, no seu dispositivo</strong><p>Os relatórios são gerados no formato CSV com os dados salvos neste navegador.</p></div></section>
    </div>;
  }

  function renderSettings() {
    return <div className="view">
      <PageHeading icon="settings" title="Configurações" description="Personalize o painel neste navegador." />
      <form className="settings-card" onSubmit={(event) => {
        event.preventDefault();
        const next = { message: settingsDraft.message.trim(), darkMode: settingsDraft.darkMode, financeRole: settingsDraft.financeRole || "admin" };
        saveSettings(next);
      }}>
        <div className="settings-card__heading"><span className="settings-card__icon"><Icon name="info" /></span><div><strong>Identidade da Conferência</strong><p>Esta mensagem aparece na página inicial.</p></div></div>
        <Field label="Mensagem da Conferência"><textarea value={settingsDraft.message} onChange={(event) => setSettingsDraft((current) => ({ ...current, message: event.target.value }))} rows="3" maxLength="180" /></Field>
        <Field label="Perfil de acesso financeiro"><select value={settingsDraft.financeRole || "admin"} onChange={(event) => setSettingsDraft((current) => ({ ...current, financeRole: event.target.value }))}><option value="admin">Administrador — pode editar</option><option value="assistant">Assistente — somente visualizar</option></select></Field>
        <label className="toggle-row"><span><strong>Modo escuro</strong><small>Reduz o brilho do painel.</small></span><input type="checkbox" checked={settingsDraft.darkMode} onChange={(event) => setSettingsDraft((current) => ({ ...current, darkMode: event.target.checked }))} /></label>
        <div className="form-actions"><Button type="submit">Salvar configurações</Button></div>
      </form>
      <section className="settings-note"><strong>Armazenamento e permissões</strong><p>Os dados e anexos de notas fiscais ficam neste navegador. O perfil Administrador/Assistente é apenas demonstrativo; sem login e servidor, ele não oferece segurança real nem sincronização entre dispositivos.</p></section>
    </div>;
  }

  const activeView = {
    "Início": renderHome,
    "Assistidos": renderFamilies,
    "Visitas": renderVisits,
    "Conferências": renderConferences,
    "Financeiro": renderFinance,
    "Relatórios": renderReports,
    "Configurações": renderSettings
  }[activePage] || renderHome;

  return <div className="app-shell">
    <header className="app-banner" aria-label="Conferência de São Vicente de Paulo, Paróquia São Lourenço" />
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar__brand"><span className="brand-mark">∞</span><div><strong>SSVP</strong><small>São Lourenço</small></div></div>
        <nav className="sidebar__nav" aria-label="Navegação principal">
          <span className="sidebar__label">MENU PRINCIPAL</span>
          {NAV_ITEMS.map((item) => <button key={item.id} className={`nav-item${activePage === item.id ? " is-active" : ""}`} type="button" onClick={() => navigate(item.id)} aria-current={activePage === item.id ? "page" : undefined}>
            <Icon name={item.icon} size={19} /><span>{item.label}</span>{item.id === "Visitas" && <span className="nav-item__count">{visits.length}</span>}
          </button>)}
          <span className="sidebar__label sidebar__label--bottom">CONTA</span>
          <button className="nav-item nav-item--logout" type="button" onClick={handleExit}><Icon name="close" size={19} /><span>Sair</span></button>
        </nav>
        <div className="sidebar__quote"><span>“</span><p>Caridade que transforma vidas.</p></div>
        <div className="sidebar__profile"><span className="profile-avatar">JP</span><div><strong>João Pedro</strong><small>Vicentino</small></div><span className="profile-dot" /></div>
      </aside>
      <main className="main-content">
        <div className="mobile-topbar"><div className="brand-mark">∞</div><span>Conferência São Lourenço</span><span className="profile-avatar">JP</span></div>
        <div className="content-wrap">{activeView()}</div>
      </main>
    </div>
    {notice && <div className="toast" role="status"><Icon name="info" size={17} />{notice}<button type="button" aria-label="Fechar aviso" onClick={() => setNotice("")}><Icon name="close" size={15} /></button></div>}
    {downloadMessage && <div className="toast toast--success" role="status"><Icon name="download" size={17} />{downloadMessage}<button type="button" aria-label="Fechar aviso" onClick={() => setDownloadMessage("")}><Icon name="close" size={15} /></button></div>}
    {dialogView()}
  </div>;

}

function Detail({ label, value }) {
  return <div className="detail-item"><dt>{label}</dt><dd>{value || "—"}</dd></div>;
}

function StatusPill({ value }) {
  const tone = value === "Atenção" || value === "Despesa" || value === "Em Renovação"
    ? "warning"
    : value === "Observação"
      ? "info"
      : "success";
  return <span className={`status-pill status-pill--${tone}`}><span />{value}</span>;
}

function QuickAction({ icon, title, caption, onClick }) {
  return <button className="quick-action" type="button" onClick={onClick}><span className="quick-action__icon"><Icon name={icon} size={20} /></span><span className="quick-action__text"><strong>{title}</strong><small>{caption}</small></span><Icon name="arrow" size={17} className="quick-action__arrow" /></button>;
}

function FamilyCard({ family, onDetails, onEdit, onVisit, onMore }) {
  return <article className="family-card">
    <img className="family-card__photo" src={family.avatar || "assets/family-silva.jpg"} alt={family.name} />
    <div className="family-card__main">
      <div className="family-card__title"><h2>{family.name}</h2><StatusPill value={family.status} /></div>
      <div className="family-card__meta"><span><Icon name="people" size={14} />CPF: {formatCpf(family.cpf)}</span><span><Icon name="home" size={14} />{family.address}</span><span><Icon name="info" size={14} />Membros: {family.members}</span></div>
    </div>
    <div className="family-card__dates"><span>ACOMPANHAMENTO<strong>{formatDate(family.startedAt)}</strong></span><span>PRÓXIMA REVISÃO<strong>{formatDate(family.reviewAt)}</strong></span></div>
    <div className="family-card__actions"><IconButton label="Ver detalhes" icon="eye" onClick={onDetails} /><IconButton label="Editar família" icon="edit" onClick={onEdit} /><IconButton label="Registrar visita" icon="calendar" onClick={onVisit} /><IconButton label="Mais opções" icon="more" onClick={onMore} /></div>
  </article>;
}

function FinanceLine({ label, amount }) {
  return <div className="finance-line"><span>{label}</span><strong>{amount}</strong></div>;
}

function ReportCard({ icon, title, description, onClick }) {
  return <article className="report-card"><span className="report-card__icon"><Icon name={icon} size={22} /></span><h2>{title}</h2><p>{description}</p><Button variant="soft" icon="download" onClick={onClick}>Baixar CSV</Button></article>;
}

export default App;
