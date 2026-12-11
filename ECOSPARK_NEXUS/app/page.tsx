"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  Activity, ArrowLeft, ArrowUpRight, BarChart3, Bell, BriefcaseBusiness, Building2, Check, CheckCircle2,
  ChevronDown, CircleHelp, CreditCard, Download, Eye, EyeOff, FileText, Filter, FolderKanban, Globe2,
  Home as HomeIcon, Info, KeyRound, Languages, LayoutDashboard, LogIn, LogOut, Mail, MapPin, Menu, Moon, Package, Phone,
  Plus, RefreshCw, Search, Send, Settings, ShieldCheck, Sparkles, Sun, Trash2, UserPlus, Users,
  Wallet, Wrench, X
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart as ReBarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis
} from "recharts";

type PublicPage = "Home" | "About" | "Help" | "Contact";

type Section =
  | "Overview"
  | "Human Resources"
  | "Finance"
  | "Projects"
  | "Inventory"
  | "Supplies & Gear"
  | "Customers"
  | "AI Intelligence"
  | "Analytics"
  | "3D Command Centre"
  | "Reports"
  | "Settings";

type Item = {
  id: string;
  name: string;
  detail: string;
  status: string;
  amount: number;
  created: string;
  category: string;
};

const nav = [
  { label: "Overview" as Section, icon: LayoutDashboard, group: "WORKSPACE" },
  { label: "Human Resources" as Section, icon: Users, group: "MANAGEMENT" },
  { label: "Finance" as Section, icon: Wallet, group: "MANAGEMENT" },
  { label: "Projects" as Section, icon: FolderKanban, group: "MANAGEMENT" },
  { label: "Inventory" as Section, icon: Package, group: "MANAGEMENT" },
  { label: "Supplies & Gear" as Section, icon: Wrench, group: "MANAGEMENT", subItem: true },
  { label: "Customers" as Section, icon: Building2, group: "MANAGEMENT" },
  { label: "AI Intelligence" as Section, icon: Sparkles, group: "INTELLIGENCE" },
  { label: "Analytics" as Section, icon: Activity, group: "INTELLIGENCE" },
  { label: "3D Command Centre" as Section, icon: Globe2, group: "INTELLIGENCE" },
  { label: "Reports" as Section, icon: Download, group: "SYSTEM" },
  { label: "Settings" as Section, icon: Settings, group: "SYSTEM" }
];

const featureGroups: Record<Section, string[]> = {
  Overview: ["Real-time overview", "Revenue analytics", "Expense analytics", "Profit and loss", "Employee statistics", "Project statistics", "Inventory overview", "Customer statistics", "Monthly performance charts", "Recent activities", "Notifications", "Customizable dashboard widgets"],
  "Human Resources": ["Employee registration", "Employee profiles", "Employee ID generation", "Departments", "Designations", "Attendance tracking", "Leave applications", "Leave approval workflow", "Performance reviews", "Payroll overview", "Salary history", "Document register", "Employee directory", "Employee search and filters", "Working-hours analytics", "Department reports"],
  Finance: ["Income records", "Expense records", "Budget planning", "Invoice register", "Payment tracking", "Financial reports", "Profit and loss report", "Cash-flow overview", "Tax record register", "Transaction history", "Recurring expenses", "Budget alerts", "Financial forecasting"],
  Projects: ["Project creation", "Project assignments", "Deadline tracking", "Task management", "Task priorities", "Progress tracking", "Kanban workflow", "Project timeline", "Team collaboration notes", "Project documents register", "Project budgets", "Project performance analytics", "Deadline reminders"],
  Inventory: ["Product registration", "Product categories", "Stock level tracking", "Low-stock alerts", "Stock movement history", "Supplier register", "Purchase orders", "QR label reference", "QR scan entry", "Inventory valuation", "Warehouse register", "Stock adjustments"],
  "Supplies & Gear": ["Visual equipment directory", "Real-time availability status", "Available vs In Use tracking", "Equipment search & filtering", "One-click check-out & return", "Lab store location view"],
  Customers: ["Customer registration", "Customer profiles", "Contact management", "Lead management", "Sales pipeline", "Interaction history", "Customer segmentation", "Customer feedback", "Customer analytics", "Follow-up reminders"],
  "AI Intelligence": ["Business assistant", "Natural-language workspace search", "Executive summaries", "Report drafting", "Sales trend insights", "Anomaly review", "Demand forecast notes", "Project risk review", "Business recommendations", "Notification suggestions"],
  Analytics: ["Interactive performance charts", "Monthly comparisons", "Annual comparisons", "Department analytics", "Financial forecast view", "Workforce productivity", "Inventory performance", "Customer growth"],
  "3D Command Centre": ["Enterprise command overview", "Department status map", "Live connection status", "Operations monitor"],
  Reports: ["Financial summary export", "Employee register export", "Inventory report export", "Project portfolio export", "Customer list export", "Activity log"],
  Settings: ["Workspace profile", "User access register", "Role and permission matrix", "Notification preferences", "Activity audit trail", "Data export", "Backup reminder", "Session overview", "Language preference", "Theme preference", "Global search", "Keyboard shortcut help", "Backup restore workflow", "API integration settings", "Data retention controls", "System health monitor"]
};

const descriptions: Record<Section, string> = {
  Overview: "Your business at a glance",
  "Human Resources": "People, teams and workforce operations",
  Finance: "Financial operations and performance",
  Projects: "Plan, coordinate and deliver work",
  Inventory: "Products, stock and supply operations",
  "Supplies & Gear": "Quickly see available lab equipment, search gear, and check In Use status",
  Customers: "Customer relationships and sales pipeline",
  "AI Intelligence": "Decision support using the data in this demo workspace",
  Analytics: "Understand performance across your organization",
  "3D Command Centre": "A command view of your connected enterprise",
  Reports: "Export and review workspace records",
  Settings: "Configure your local workspace"
};

const seed: Record<string, Item[]> = {
  Projects: [
    { id: "p1", name: "Aurora platform redesign", detail: "Product & Design · Due 18 Dec", status: "In progress", amount: 72, created: "2026-12-10", category: "Product" },
    { id: "p2", name: "Regional expansion", detail: "Business Development · Due 22 Dec", status: "On track", amount: 54, created: "2026-12-09", category: "Growth" },
    { id: "p3", name: "Inventory intelligence", detail: "Operations · Due 28 Dec", status: "Review", amount: 91, created: "2026-12-08", category: "Operations" },
    { id: "p4", name: "Customer portal", detail: "Engineering · Due 04 Jan", status: "In progress", amount: 38, created: "2026-12-07", category: "Technology" }
  ],
  "Human Resources": [
    { id: "e1", name: "Amaya Perera", detail: "Design · Product Designer", status: "Active", amount: 0, created: "2026-12-01", category: "Design" },
    { id: "e2", name: "Kavindu Silva", detail: "Engineering · Developer", status: "Active", amount: 0, created: "2026-11-25", category: "Engineering" },
    { id: "e3", name: "Nethmi Fernando", detail: "Finance · Analyst", status: "On leave", amount: 0, created: "2026-11-20", category: "Finance" }
  ],
  Finance: [
    { id: "f1", name: "Client subscription payment", detail: "Income · INV-2048", status: "Paid", amount: 185000, created: "2026-12-10", category: "Income" },
    { id: "f2", name: "Cloud infrastructure", detail: "Expense · Monthly service", status: "Paid", amount: 42000, created: "2026-12-08", category: "Expense" },
    { id: "f3", name: "Office supplies", detail: "Expense · Operations", status: "Pending", amount: 18500, created: "2026-12-06", category: "Expense" }
  ],
  Inventory: [
    { id: "i1", name: "Lab sensor kit", detail: "Research · Lab store", status: "Available", amount: 12, created: "2026-12-03", category: "Research" },
    { id: "i2", name: "Digital Microscope", detail: "Optical Lab · Bench 02", status: "In Use", amount: 3, created: "2026-12-04", category: "Lab Gear" },
    { id: "i3", name: "Laptop workstation", detail: "IT equipment · Main store", status: "Available", amount: 18, created: "2026-12-01", category: "Electronics" },
    { id: "i4", name: "Centrifuge Unit", detail: "Bio Lab · Room 104", status: "In Use", amount: 2, created: "2026-12-05", category: "Lab Gear" },
    { id: "i5", name: "Oscilloscope Pro", detail: "Electronics Lab · Rack A", status: "Available", amount: 5, created: "2026-12-06", category: "Electronics" },
    { id: "i6", name: "A4 paper boxes", detail: "Office supplies · Main store", status: "Low stock", amount: 4, created: "2026-12-02", category: "Supplies" }
  ],
  Customers: [
    { id: "c1", name: "Bluewave Solutions", detail: "hello@bluewave.example · Colombo", status: "Lead", amount: 0, created: "2026-12-04", category: "Technology" },
    { id: "c2", name: "Greenline Holdings", detail: "contact@greenline.example · Kandy", status: "Active", amount: 0, created: "2026-12-03", category: "Services" }
  ]
};

const chartData = [
  { month: "Jan", income: 32, expense: 20 },
  { month: "Feb", income: 42, expense: 25 },
  { month: "Mar", income: 38, expense: 23 },
  { month: "Apr", income: 55, expense: 31 },
  { month: "May", income: 49, expense: 29 },
  { month: "Jun", income: 68, expense: 35 },
  { month: "Jul", income: 61, expense: 32 },
  { month: "Aug", income: 76, expense: 40 },
  { month: "Sep", income: 70, expense: 38 },
  { month: "Oct", income: 88, expense: 45 },
  { month: "Nov", income: 82, expense: 42 },
  { month: "Dec", income: 96, expense: 48 }
];

const aboutFeatures = [
  { icon: Package, title: "Lab Equipment & Inventory", desc: "Register lab sensor kits, workstations, consumables, and track real-time stock levels with low-stock alerts." },
  { icon: FolderKanban, title: "Research & Lab Projects", desc: "Coordinate lab initiatives, assign teams, monitor milestones, and track completion progress." },
  { icon: Users, title: "Lab Staff & HR", desc: "Manage researchers, technicians, roles, attendance tracking, and department directories." },
  { icon: Wallet, title: "Procurement & Finance", desc: "Track lab equipment purchases, budgets, recurring expenses, and export financial summaries." },
  { icon: Building2, title: "Suppliers & Clients", desc: "Maintain equipment supplier registers, partner organizations, and lab service requests." },
  { icon: Globe2, title: "AI & Command Centre", desc: "Query low-stock lab items or project status with Nexus Assistant and monitor connected operations." }
];

const helpItems = [
  { q: "How do I open the Lab Management Dashboard?", a: "Click the Sign In button in the top navigation bar or hero section to jump directly into the ECOSPARK NEXUS Dashboard." },
  { q: "How do I add lab equipment or inventory items?", a: "Open the Inventory module in the dashboard, click Add record, and enter the item name, lab store location, stock status, and quantity." },
  { q: "Where are my lab and workspace records saved?", a: "All records you add across Inventory, Projects, HR, Finance, and Customers save automatically in your browser storage." },
  { q: "How do I export lab inventory or finance reports?", a: "Click Export CSV in any module toolbar or open the Reports module to download module-specific spreadsheets." }
];

const money = (n: number) =>
  new Intl.NumberFormat("en-LK", { style: "currency", currency: "LKR", maximumFractionDigits: 0 }).format(n);

export default function Home() {
  const [view, setView] = useState<"home" | "login" | "signup" | "dashboard">("home");
  const [publicPage, setPublicPage] = useState<PublicPage>("Home");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState("");
  const [section, setSection] = useState<Section>("Overview");
  const [data, setData] = useState<Record<string, Item[]>>(seed);
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [modal, setModal] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [notice, setNotice] = useState("");

  const [accountName, setAccountName] = useState("Workspace Admin");
  const [accountId, setAccountId] = useState("ADM-001");
  const [workspaceTitle] = useState("Enterprise Nexus");
  const [signupName, setSignupName] = useState("");
  const [signupId, setSignupId] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [signupError, setSignupError] = useState("");
  const [registeredUser, setRegisteredUser] = useState<{ name: string; id: string; email: string; password: string } | null>(null);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSent, setContactSent] = useState(false);

  const [name, setName] = useState("");
  const [detail, setDetail] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("Active");
  const [amount, setAmount] = useState("0");
  const [filter, setFilter] = useState("All");
  const [gearFilter, setGearFilter] = useState<"All" | "Available" | "In Use">("All");
  const [assistantQuestion, setAssistantQuestion] = useState("");
  const [assistantAnswer, setAssistantAnswer] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ecospark-nexus-data");
      if (saved) setData({ ...seed, ...JSON.parse(saved) });
      const theme = localStorage.getItem("ecospark-nexus-theme");
      if (theme) setDark(theme === "dark");
    } catch { }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("ecospark-nexus-data", JSON.stringify(data));
    } catch { }
  }, [data]);

  useEffect(() => {
    localStorage.setItem("ecospark-nexus-theme", dark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const current = section === "Supplies & Gear" ? data.Inventory || [] : data[section] || [];
  const visible = current.filter(
    (x) =>
      `${x.name} ${x.detail} ${x.category} ${x.status}`.toLowerCase().includes(query.toLowerCase()) &&
      (filter === "All" || x.status === filter)
  );
  const gearItems = data.Inventory || [];
  const getGearAvailability = (item: Item): "Available" | "In Use" => {
    const s = item.status.toLowerCase();
    if (s === "in use" || item.amount <= 0) return "In Use";
    return "Available";
  };
  const visibleGear = gearItems.filter((item) => {
    const matchesSearch = `${item.name} ${item.detail} ${item.category} ${item.status}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const availability = getGearAvailability(item);
    return matchesSearch && (gearFilter === "All" || availability === gearFilter);
  });
  const availableGearCount = gearItems.filter((item) => getGearAvailability(item) === "Available").length;
  const inUseGearCount = gearItems.filter((item) => getGearAvailability(item) === "In Use").length;
  const lowStockGearCount = gearItems.filter(
    (item) => item.status.toLowerCase().includes("low") || (item.amount > 0 && item.amount <= 5)
  ).length;
  const totalFeatures = Object.values(featureGroups).flat().length;
  const allRecords = Object.values(data).flat();
  const income = data.Finance?.filter((x) => x.category === "Income").reduce((s, x) => s + x.amount, 0) || 185000;
  const expenses = data.Finance?.filter((x) => x.category === "Expense").reduce((s, x) => s + x.amount, 0) || 60500;

  function notify(s: string) {
    setNotice(s);
    window.setTimeout(() => setNotice(""), 3500);
  }

  function openDashboard(welcomeText = "Signed in to ECOSPARK NEXUS workspace.") {
    setMobileNav(false);
    setView("dashboard");
    setSection("Overview");
    window.scrollTo({ top: 0, behavior: "smooth" });
    notify(welcomeText);
  }

  function navigatePublic(page: PublicPage) {
    setPublicPage(page);
    setMobileNav(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openLoginPage() {
    setMobileNav(false);
    setLoginError("");
    setView("login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openSignupPage() {
    setMobileNav(false);
    setSignupError("");
    setView("signup");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function signOut() {
    setMobileSidebar(false);
    setLoginPassword("");
    setLoginError("");
    setView("login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function autoFillLogin() {
    setLoginEmail("admin@gmail.com");
    setLoginPassword("admin@12345");
    setLoginError("");
  }

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    const email = loginEmail.trim().toLowerCase();
    if (email === "admin@gmail.com" && loginPassword === "admin@12345") {
      setAccountName("Workspace Admin");
      setAccountId("ADM-001");
      setLoginError("");
      openDashboard("Signed in as admin@gmail.com.");
      return;
    }
    if (registeredUser && email === registeredUser.email.toLowerCase() && loginPassword === registeredUser.password) {
      setAccountName(registeredUser.name);
      setAccountId(registeredUser.id);
      setLoginError("");
      openDashboard(`Signed in as ${registeredUser.name} (${registeredUser.id}).`);
      return;
    }
    setLoginError("Invalid Gmail or password. Use Auto-fill Demo to fill admin@gmail.com.");
  }

  function handleSignUp(e: FormEvent) {
    e.preventDefault();
    if (!signupName.trim() || !signupId.trim() || !signupEmail.trim() || !signupPassword.trim()) {
      setSignupError("Please fill in your Name, ID, Gmail, and Password.");
      return;
    }
    const newUser = {
      name: signupName.trim(),
      id: signupId.trim(),
      email: signupEmail.trim().toLowerCase(),
      password: signupPassword
    };
    setRegisteredUser(newUser);
    setAccountName(newUser.name);
    setAccountId(newUser.id);
    setLoginEmail(newUser.email);
    setSignupName("");
    setSignupId("");
    setSignupEmail("");
    setSignupPassword("");
    setSignupError("");
    openDashboard(`Account created! Welcome, ${newUser.name} (${newUser.id}).`);
  }

  function handleContactSubmit(e: FormEvent) {
    e.preventDefault();
    setContactSent(true);
    setContactName("");
    setContactEmail("");
    setContactMessage("");
    window.setTimeout(() => setContactSent(false), 5000);
  }

  function create() {
    if (!name.trim()) {
      notify("Please enter a name for this record.");
      return;
    }
    const targetModule = section === "Supplies & Gear" ? "Inventory" : section;
    const item: Item = {
      id: crypto.randomUUID(),
      name: name.trim(),
      detail: detail.trim() || "Added to workspace",
      status,
      amount: Number(amount) || 0,
      created: new Date().toISOString().slice(0, 10),
      category: category || targetModule
    };
    setData((p) => ({ ...p, [targetModule]: [item, ...(p[targetModule] || [])] }));
    setName("");
    setDetail("");
    setCategory("");
    setAmount("0");
    setModal(false);
    notify(`${targetModule} record created and saved in this browser.`);
  }

  function remove(id: string) {
    const targetModule = section === "Supplies & Gear" ? "Inventory" : section;
    setData((p) => ({ ...p, [targetModule]: (p[targetModule] || []).filter((x) => x.id !== id) }));
    notify("Record deleted from this browser workspace.");
  }

  function changeStatus(id: string) {
    const targetModule = section === "Supplies & Gear" ? "Inventory" : section;
    setData((p) => ({
      ...p,
      [targetModule]: (p[targetModule] || []).map((x) => {
        if (x.id !== id) return x;
        if (targetModule === "Inventory") {
          const next = getGearAvailability(x) === "In Use" ? "Available" : "In Use";
          return { ...x, status: next };
        }
        return { ...x, status: x.status === "Completed" ? "Active" : "Completed" };
      })
    }));
  }

  function toggleGearAvailability(item: Item) {
    const nextStatus = getGearAvailability(item) === "In Use" ? "Available" : "In Use";
    setData((p) => ({
      ...p,
      Inventory: (p.Inventory || []).map((x) => (x.id === item.id ? { ...x, status: nextStatus } : x))
    }));
    notify(`${item.name} is now marked as ${nextStatus}.`);
  }

  function exportCsv(rows = allRecords, filename = "ecospark-workspace.csv") {
    const cols = ["module", "name", "detail", "status", "amount", "created", "category"];
    const csv = [
      cols.join(","),
      ...rows.map((r) =>
        [
          Object.entries(data).find(([, arr]) => arr.some((x) => x.id === r.id))?.[0] || section,
          r.name,
          r.detail,
          r.status,
          r.amount,
          r.created,
          r.category
        ]
          .map((v) => `"${String(v ?? "").replaceAll('"', '""')}"`)
          .join(",")
      )
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
    notify("CSV export generated.");
  }

  function askAssistant() {
    const q = assistantQuestion.toLowerCase();
    let a = "I can summarize the sample records currently saved in this browser. Add real records to improve these insights.";
    if (q.includes("stock") || q.includes("inventory")) {
      const low = (data.Inventory || []).filter((x) => x.status.toLowerCase().includes("low"));
      a = `There are ${low.length} low-stock item(s): ${low.map((x) => x.name).join(", ") || "none recorded"}. Review reorder quantities before purchasing.`;
    } else if (q.includes("project")) {
      const ps = data.Projects || [];
      a = `You have ${ps.length} project records. ${ps.filter((x) => x.status === "Completed").length} are marked completed. Highest progress: ${[...ps].sort((a, b) => b.amount - a.amount)[0]?.name || "No project data"}.`;
    } else if (q.includes("finance") || q.includes("profit") || q.includes("revenue")) {
      a = `Recorded demo income: ${money(income)}; recorded expenses: ${money(expenses)}; difference: ${money(income - expenses)}. This is based only on Finance records saved in this browser.`;
    } else if (q.includes("employee") || q.includes("hr")) {
      a = `There are ${(data["Human Resources"] || []).length} employee records in this workspace.`;
    } else {
      a = `Workspace contains ${allRecords.length} records across ${Object.keys(data).length} modules. ${totalFeatures} feature areas are mapped in the platform. Try asking about projects, stock, finance or employees.`;
    }
    setAssistantAnswer(a);
  }

  const initials = accountName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("") || "AD";

  if (view === "home") {
    return (
      <div className={dark ? "landing-shell dark" : "landing-shell"}>
        <header className={publicPage === "Home" ? "landing-nav overlay-nav" : "landing-nav"}>
          <button className="landing-brand" onClick={() => navigatePublic("Home")}>
            <div className="brand-mark">
              <span>e</span>
              <i />
            </div>
            <div>
              <strong>ECOSPARK</strong>
              <small>N E X U S</small>
            </div>
          </button>

          <nav className="landing-links" aria-label="Primary navigation">
            {(
              [
                { page: "Home" as PublicPage, icon: HomeIcon },
                { page: "About" as PublicPage, icon: Info },
                { page: "Help" as PublicPage, icon: CircleHelp },
                { page: "Contact" as PublicPage, icon: Mail }
              ]
            ).map(({ page, icon: NavIcon }) => (
              <button
                key={page}
                className={publicPage === page ? "active-link" : ""}
                onClick={() => navigatePublic(page)}
              >
                <NavIcon size={18} />
                <span>{page}</span>
              </button>
            ))}
          </nav>

          <div className="landing-actions">
            <button className="icon-button" onClick={() => setDark(!dark)} title="Toggle Light / Dark Mode">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="btn-3d-secondary" onClick={() => openLoginPage()}>
              <LogIn size={15} /> Sign In
            </button>
            <button className="btn-3d-primary" onClick={() => openSignupPage()}>
              <UserPlus size={15} /> Sign Up
            </button>
            <button
              className="icon-button mobile-menu-btn"
              onClick={() => setMobileNav(!mobileNav)}
              aria-label="Toggle navigation menu"
            >
              {mobileNav ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </header>

        {mobileNav && (
          <nav className="mobile-drawer">
            {(["Home", "About", "Help", "Contact"] as PublicPage[]).map((page) => (
              <button
                key={page}
                className={publicPage === page ? "active-link" : ""}
                onClick={() => navigatePublic(page)}
              >
                {page}
              </button>
            ))}
            <div className="mobile-drawer-actions">
              <button className="btn-3d-secondary" onClick={() => openLoginPage()}>
                <LogIn size={15} /> Sign In
              </button>
              <button className="btn-3d-primary" onClick={() => openSignupPage()}>
                <UserPlus size={15} /> Sign Up
              </button>
            </div>
          </nav>
        )}

        {publicPage === "Home" && (
          <>
            <section id="home" className="hero-section">
              <div className="hero-scrim" />
              <div className="hero-inner">
                <div className="hero-copy">
                  <div className="hero-badge">
                    <span className="live-dot" /> SMART LAB &amp; RESOURCE MANAGEMENT
                  </div>
                  <h1>
                    Intelligent <span className="hero-highlight">Lab Equipment</span> &amp; Operations Hub.
                  </h1>
                  <p>
                    Track lab sensor kits, equipment inventory, low-stock alerts, research projects, lab staff, and
                    procurement budgets in one connected workspace.
                  </p>
                  <div className="hero-cta-row">
                    <button className="btn-3d-primary hero-btn-lg" onClick={() => openLoginPage()}>
                      Sign In to Dashboard <ArrowUpRight size={17} />
                    </button>
                    <button className="btn-3d-secondary hero-btn-lg" onClick={() => openSignupPage()}>
                      Create Account
                    </button>
                  </div>
                  <div className="hero-trust">
                    <span><CheckCircle2 size={15} /> Lab Stock &amp; QR Tracking</span>
                    <span><CheckCircle2 size={15} /> {totalFeatures}+ Mapped Capabilities</span>
                    <span><CheckCircle2 size={15} /> Light &amp; Dark Modes</span>
                  </div>
                </div>

                <div className="hero-floating-card">
                  <small>NEXUS LAB COMMAND</small>
                  <strong>Live Lab &amp; Stock Sync</strong>
                  <p>Monitor lab stores, low-stock alerts, research milestones, and equipment usage from one dashboard.</p>
                </div>
              </div>
            </section>
          </>
        )}

        {publicPage === "About" && (
          <section id="about" className="landing-section">
            <div className="section-head">
              <div className="eyebrow">
                <span className="live-dot" /> ABOUT ECOSPARK NEXUS
              </div>
              <h2>Everything your lab &amp; operations team needs in one place.</h2>
              <p>
                Built to replace scattered lab logs and spreadsheets with a unified equipment, inventory, project, and
                team management system.
              </p>
            </div>
            <div className="about-grid">
              {aboutFeatures.map((feat) => {
                const Icon = feat.icon;
                return (
                  <article className="about-card" key={feat.title}>
                    <div className="about-icon">
                      <Icon size={20} />
                    </div>
                    <h3>{feat.title}</h3>
                    <p>{feat.desc}</p>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {publicPage === "Help" && (
          <section id="help" className="landing-section">
            <div className="section-head">
              <div className="eyebrow">
                <span className="live-dot" /> HELP &amp; GUIDE
              </div>
              <h2>Quick answers to get started right away.</h2>
              <p>Jump straight into the dashboard or check how local records, themes, and CSV exports work.</p>
            </div>
            <div className="help-grid">
              {helpItems.map((item) => (
                <article className="help-card" key={item.q}>
                  <h3>
                    <CircleHelp size={17} /> {item.q}
                  </h3>
                  <p>{item.a}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {publicPage === "Contact" && (
          <section id="contact" className="landing-section">
            <div className="section-head">
              <div className="eyebrow">
                <span className="live-dot" /> CONTACT US
              </div>
              <h2>Have questions or want a tailored enterprise rollout?</h2>
              <p>Reach out to the ECOSPARK NEXUS team or sign in immediately to test the workspace live.</p>
            </div>

            <div className="contact-grid">
              <div className="contact-info-card">
                <div>
                  <div className="eyebrow" style={{ color: "#bbf7d0" }}>DIRECT SUPPORT</div>
                  <h3>Let&apos;s build a smarter green workspace.</h3>
                  <p>Our team supports onboarding, custom ERP integrations, and sustainable operations telemetry.</p>
                </div>
                <div className="contact-details">
                  <div className="contact-detail-row">
                    <span><Mail size={16} /></span>
                    <div>support@ecosparknexus.io</div>
                  </div>
                  <div className="contact-detail-row">
                    <span><Phone size={16} /></span>
                    <div>+94 11 245 8900</div>
                  </div>
                  <div className="contact-detail-row">
                    <span><MapPin size={16} /></span>
                    <div>Lotus Green Tech Hub, Colombo 03</div>
                  </div>
                </div>
              </div>

              <form className="contact-form-card" onSubmit={handleContactSubmit}>
                <div className="form-two">
                  <div>
                    <label className="field-label">Your name</label>
                    <input
                      className="modal-input"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Amaya Perera"
                      required
                    />
                  </div>
                  <div>
                    <label className="field-label">Email address</label>
                    <input
                      className="modal-input"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="amaya@company.com"
                      required
                    />
                  </div>
                </div>
                <label className="field-label spaced-label">Message</label>
                <textarea
                  className="contact-textarea"
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Tell us about your team or workspace needs..."
                  required
                />
                {contactSent && (
                  <div className="notice" style={{ marginTop: "14px", marginBottom: 0 }}>
                    <ShieldCheck size={16} /> Message received! Our team will respond shortly.
                  </div>
                )}
                <div className="modal-actions">
                  <button type="submit" className="primary-button">
                    <Send size={15} /> Send Message
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}

        {publicPage !== "Home" && (
          <footer className="landing-footer">
            <span>© 2026 ECOSPARK NEXUS · Lab &amp; Resource Management System</span>
            <div className="landing-footer-links">
              {(["Home", "About", "Help", "Contact"] as PublicPage[]).map((page) => (
                <button key={page} onClick={() => navigatePublic(page)}>
                  {page}
                </button>
              ))}
              <button onClick={() => openLoginPage()}>Sign In</button>
            </div>
          </footer>
        )}
      </div>
    );
  }

  if (view === "login") {
    return (
      <div className={dark ? "login-page dark" : "login-page"}>
        <div className="login-visual">
          <div className="login-visual-brand">
            <div className="brand-mark">
              <span>e</span>
              <i />
            </div>
            <div>
              <strong>ECOSPARK</strong>
              <small>N E X U S</small>
            </div>
          </div>

          <div className="login-visual-card">
            <span>LAB &amp; RESOURCE COMMAND</span>
            <h3>Welcome back to your workspace.</h3>
            <p>
              Sign in with your work Gmail to access lab equipment registers, stock alerts, research projects, and
              real-time analytics.
            </p>
          </div>
        </div>

        <div className="login-panel">
          <div className="login-topbar">
            <button className="secondary-button" onClick={() => setView("home")}>
              <ArrowLeft size={15} /> Back to Home
            </button>
            <button className="icon-button" onClick={() => setDark(!dark)} title="Toggle Light / Dark Mode">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <div className="login-form-wrap">
            <form className="login-form" onSubmit={handleLogin}>
              <div className="eyebrow" style={{ marginBottom: "10px" }}>
                <span className="live-dot" /> ECOSPARK NEXUS PORTAL
              </div>
              <h1>Login to your account</h1>
              <p className="login-sub">
                Don&apos;t have an account?{" "}
                <button type="button" onClick={() => openSignupPage()}>
                  Sign up
                </button>
              </p>

              <label className="field-label">Work Gmail</label>
              <input
                className="login-input"
                type="email"
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  setLoginError("");
                }}
                placeholder="admin@gmail.com"
                required
                autoFocus
              />

              <label className="field-label spaced-label">Password</label>
              <div className="password-wrap">
                <input
                  className="login-input"
                  type={showPassword ? "text" : "password"}
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    setLoginError("");
                  }}
                  placeholder="••••••••••"
                  required
                />
                <button
                  type="button"
                  className="password-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <div className="login-row">
                <label className="remember-check">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <button type="button" className="autofill-btn" onClick={autoFillLogin}>
                  <KeyRound size={13} /> Auto-fill Admin
                </button>
              </div>

              {loginError && <div className="login-error">{loginError}</div>}

              <button type="submit" className="btn-3d-primary login-submit">
                Sign In <ArrowUpRight size={17} />
              </button>

              <div className="login-demo-hint">
                <div>
                  Demo: <b>admin@gmail.com</b> · <b>admin@12345</b>
                </div>
                <button type="button" className="text-link" onClick={autoFillLogin}>
                  Fill now
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (view === "signup") {
    return (
      <div className={dark ? "login-page dark" : "login-page"}>
        <div className="login-visual">
          <div className="login-visual-brand">
            <div className="brand-mark">
              <span>e</span>
              <i />
            </div>
            <div>
              <strong>ECOSPARK</strong>
              <small>N E X U S</small>
            </div>
          </div>

          <div className="login-visual-card">
            <span>CREATE LAB ACCOUNT</span>
            <h3>Join ECOSPARK NEXUS Lab Portal.</h3>
            <p>
              Register with your name, lab ID, and work Gmail to start managing equipment, stock alerts, and research
              operations right away.
            </p>
          </div>
        </div>

        <div className="login-panel">
          <div className="login-topbar">
            <button className="secondary-button" onClick={() => setView("home")}>
              <ArrowLeft size={15} /> Back to Home
            </button>
            <button className="icon-button" onClick={() => setDark(!dark)} title="Toggle Light / Dark Mode">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <div className="login-form-wrap">
            <form className="login-form" onSubmit={handleSignUp}>
              <div className="eyebrow" style={{ marginBottom: "10px" }}>
                <span className="live-dot" /> ECOSPARK NEXUS PORTAL
              </div>
              <h1>Create your account</h1>
              <p className="login-sub">
                Already have an account?{" "}
                <button type="button" onClick={() => openLoginPage()}>
                  Sign in
                </button>
              </p>

              <div className="form-two">
                <div>
                  <label className="field-label">Full Name</label>
                  <input
                    className="login-input"
                    value={signupName}
                    onChange={(e) => {
                      setSignupName(e.target.value);
                      setSignupError("");
                    }}
                    placeholder="Kavindu Silva"
                    required
                    autoFocus
                  />
                </div>
                <div>
                  <label className="field-label">Lab / Staff ID</label>
                  <input
                    className="login-input"
                    value={signupId}
                    onChange={(e) => {
                      setSignupId(e.target.value);
                      setSignupError("");
                    }}
                    placeholder="LAB-2045"
                    required
                  />
                </div>
              </div>

              <label className="field-label spaced-label">Work Gmail</label>
              <input
                className="login-input"
                type="email"
                value={signupEmail}
                onChange={(e) => {
                  setSignupEmail(e.target.value);
                  setSignupError("");
                }}
                placeholder="name@gmail.com"
                required
              />

              <label className="field-label spaced-label">Password</label>
              <div className="password-wrap">
                <input
                  className="login-input"
                  type={showSignupPassword ? "text" : "password"}
                  value={signupPassword}
                  onChange={(e) => {
                    setSignupPassword(e.target.value);
                    setSignupError("");
                  }}
                  placeholder="••••••••••"
                  required
                />
                <button
                  type="button"
                  className="password-eye"
                  onClick={() => setShowSignupPassword(!showSignupPassword)}
                  aria-label={showSignupPassword ? "Hide password" : "Show password"}
                >
                  {showSignupPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {signupError && <div className="login-error" style={{ marginTop: "14px" }}>{signupError}</div>}

              <button type="submit" className="btn-3d-primary login-submit" style={{ marginTop: "22px" }}>
                Sign Up &amp; Open Dashboard <ArrowUpRight size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className={dark ? "app-shell dark" : "app-shell"}>
      {mobileSidebar && <div className="sidebar-backdrop" onClick={() => setMobileSidebar(false)} />}
      <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileSidebar ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <span>e</span>
            <i />
          </div>
          {(!collapsed || mobileSidebar) && (
            <div>
              <strong>ECOSPARK</strong>
              <small>N E X U S</small>
            </div>
          )}
          <button className="icon-button sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
            <Menu size={17} />
          </button>
          <button
            className="icon-button mobile-close-sidebar"
            onClick={() => setMobileSidebar(false)}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>
        {(!collapsed || mobileSidebar) && (
          <div className="workspace-switch">
            <div className="workspace-avatar">EN</div>
            <div>
              <b>{workspaceTitle}</b>
              <small>Local workspace · Admin</small>
            </div>
            <ChevronDown size={15} />
          </div>
        )}
        <nav className="side-nav">
          {["WORKSPACE", "MANAGEMENT", "INTELLIGENCE", "SYSTEM"].map((group) => (
            <div key={group}>
              {(!collapsed || mobileSidebar) && <p className="nav-label">{group}</p>}
              {nav
                .filter((n) => n.group === group)
                .map((n) => {
                  const I = n.icon;
                  return (
                    <button
                      key={n.label}
                      className={`${section === n.label ? "nav-item active" : "nav-item"}${"subItem" in n && n.subItem ? " sub-item" : ""}`}
                      onClick={() => {
                        setSection(n.label);
                        setQuery("");
                        setFilter("All");
                        setGearFilter("All");
                        if (n.label === "Supplies & Gear" || n.label === "Inventory") {
                          setStatus("Available");
                        } else {
                          setStatus("Active");
                        }
                        setMobileSidebar(false);
                      }}
                      title={n.label}
                    >
                      <I size={18} />
                      {(!collapsed || mobileSidebar) && <span>{n.label}</span>}
                    </button>
                  );
                })}
            </div>
          ))}
        </nav>
        {(!collapsed || mobileSidebar) && (
          <div className="sidebar-bottom">
            <div className="upgrade-card">
              <div className="upgrade-icon">
                <Sparkles size={17} />
              </div>
              <b>{totalFeatures} feature areas mapped</b>
              <p>Explore the connected modules in your Nexus workspace.</p>
              <button
                onClick={() => {
                  setSection("AI Intelligence");
                  setMobileSidebar(false);
                }}
              >
                Explore AI <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="profile-row">
              <div className="profile-avatar">{initials}</div>
              <div>
                <b>{accountName}</b>
                <small>ID: {accountId}</small>
              </div>
              <Settings size={16} />
            </div>
            <button className="nav-item sidebar-signout" onClick={signOut} title="Sign Out">
              <LogOut size={17} />
              <span>Sign Out</span>
            </button>
          </div>
        )}
        {collapsed && !mobileSidebar && (
          <div className="sidebar-bottom">
            <button className="nav-item sidebar-signout" onClick={signOut} title="Sign Out">
              <LogOut size={18} />
            </button>
          </div>
        )}
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button mobile-sidebar-btn"
              onClick={() => setMobileSidebar(true)}
              aria-label="Open workspace menu"
            >
              <Menu size={19} />
            </button>
            <div className="breadcrumb">
              <span>Workspace</span>
              <b>/</b>
              <strong>{section}</strong>
            </div>
          </div>
          <div className="top-actions">
            <label className="search-box">
              <Search size={16} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search this module..." />
              <kbd>⌘ K</kbd>
            </label>
            <button
              className="secondary-button home-btn-top"
              onClick={() => {
                setView("home");
                setMobileSidebar(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              title="Back to Home Page"
            >
              <HomeIcon size={15} /> <span>Home</span>
            </button>
            <button
              className="icon-button language"
              onClick={() => setLanguage(language === "EN" ? "SI" : language === "SI" ? "TA" : "EN")}
            >
              <Languages size={17} />
              <span>{language}</span>
            </button>
            <button className="icon-button" onClick={() => setDark(!dark)} title="Theme">
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button className="icon-button notification" onClick={() => notify("You are all caught up.")}>
              <Bell size={17} />
            </button>
            <div className="top-avatar">{initials}</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">
                <span className="live-dot" /> ECOSPARK NEXUS · ENTERPRISE WORKSPACE
              </div>
              <h1>
                {section === "Overview" ? `Good afternoon, ${accountName.split(" ")[0]}` : section}
                <span className="heading-period">.</span>
              </h1>
              <p>{descriptions[section]}</p>
            </div>
            <div className="welcome-actions">
              <button
                className="secondary-button"
                onClick={() =>
                  exportCsv(
                    section === "Overview" ? allRecords : current,
                    `${section.toLowerCase().replaceAll(" ", "-")}.csv`
                  )
                }
              >
                <Download size={16} /> Export CSV
              </button>
              {!["AI Intelligence", "Analytics", "3D Command Centre", "Reports", "Settings"].includes(section) && (
                <button className="primary-button" onClick={() => setModal(true)}>
                  <Plus size={17} /> Create new
                </button>
              )}
            </div>
          </div>

          {notice && (
            <div className="notice">
              <ShieldCheck size={16} />
              {notice}
              <button onClick={() => setNotice("")}>
                <X size={15} />
              </button>
            </div>
          )}

          {section === "Overview" ? (
            <>
              <div className="metric-grid">
                {[
                  { label: "Workspace records", value: String(allRecords.length), change: "Across all modules", icon: FileText, tint: "green" },
                  { label: "Recorded income", value: money(income), change: "Finance module", icon: Wallet, tint: "blue" },
                  { label: "Recorded expenses", value: money(expenses), change: "Finance module", icon: CreditCard, tint: "violet" },
                  { label: "Mapped capabilities", value: String(totalFeatures), change: "Across 11 modules", icon: BriefcaseBusiness, tint: "orange" }
                ].map((m) => {
                  const I = m.icon;
                  return (
                    <article className="metric-card" key={m.label}>
                      <div className="metric-top">
                        <span>{m.label}</span>
                        <div className={`metric-icon ${m.tint}`}>
                          <I size={18} />
                        </div>
                      </div>
                      <div className="metric-value">{m.value}</div>
                      <div className="metric-foot">
                        <span className="trend positive">
                          <ArrowUpRight size={14} /> Live
                        </span>
                        <span>{m.change}</span>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="dashboard-grid">
                <article className="panel revenue-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Financial performance</h2>
                      <p>Illustrative monthly trend · demo data</p>
                    </div>
                    <span className="select-button">
                      2026 <ChevronDown size={14} />
                    </span>
                  </div>
                  <div className="chart-legend">
                    <span>
                      <i className="legend-green" /> Revenue
                    </span>
                    <span>
                      <i className="legend-blue" /> Expenses
                    </span>
                  </div>
                  <div className="chart-wrap">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                        <defs>
                          <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={dark ? "#10b981" : "#059669"} stopOpacity={0.26} />
                            <stop offset="100%" stopColor={dark ? "#10b981" : "#059669"} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--line)" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} />
                        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--line)", background: "var(--panel)", color: "var(--text)" }} />
                        <Area type="monotone" dataKey="income" stroke={dark ? "#10b981" : "#059669"} strokeWidth={2.5} fill="url(#revFill)" />
                        <Area type="monotone" dataKey="expense" stroke={dark ? "#2dd4bf" : "#0d9488"} strokeWidth={2.5} fill="transparent" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </article>

                <article className="panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Supplies &amp; Gear status</h2>
                      <p>{availableGearCount} Available · {inUseGearCount} In Use</p>
                    </div>
                    <Wrench size={17} />
                  </div>
                  <div className="pulse-gear-list">
                    {gearItems.length === 0 ? (
                      <div className="empty-state">No supplies or gear recorded yet.</div>
                    ) : (
                      gearItems.map((item) => {
                        const availability = getGearAvailability(item);
                        const isAvailable = availability === "Available";
                        return (
                          <div className="activity-item pulse-gear-item" key={item.id}>
                            <div className={`activity-icon ${isAvailable ? "green" : "orange"}`}>
                              {isAvailable ? <Check size={16} /> : <Wrench size={15} />}
                            </div>
                            <div className="pulse-gear-info">
                              <b>{item.name}</b>
                              <p>{item.detail}</p>
                              <small>Qty: {item.amount}</small>
                            </div>
                            <button
                              type="button"
                              className={`gear-status-badge pulse-gear-badge ${isAvailable ? "available" : "in-use"}`}
                              onClick={() => toggleGearAvailability(item)}
                              title="Click to toggle Available / In Use"
                            >
                              <i />
                              {availability}
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>
                  <button className="text-link" onClick={() => setSection("Supplies & Gear")}>
                    Open Supplies &amp; Gear <ArrowUpRight size={14} />
                  </button>
                </article>
              </div>

              <article className="panel projects-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Recent workspace records</h2>
                    <p>Latest items across your modules</p>
                  </div>
                  <button className="text-link" onClick={() => setSection("Projects")}>
                    Open projects <ArrowUpRight size={14} />
                  </button>
                </div>
                <RecordTable rows={allRecords.slice(0, 7)} onDelete={() => { }} onStatus={() => { }} showModule data={data} />
              </article>

              <div className="bottom-grid">
                <article className="panel quick-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Quick access</h2>
                      <p>Jump into your daily workflow</p>
                    </div>
                  </div>
                  <div className="quick-links">
                    {[
                      { label: "Add employee", icon: Users, section: "Human Resources" as Section },
                      { label: "Add transaction", icon: CreditCard, section: "Finance" as Section },
                      { label: "New project", icon: FolderKanban, section: "Projects" as Section },
                      { label: "Add product", icon: Package, section: "Inventory" as Section }
                    ].map((q) => {
                      const I = q.icon;
                      return (
                        <button
                          key={q.label}
                          onClick={() => {
                            setSection(q.section);
                            setModal(true);
                          }}
                        >
                          <span>
                            <I size={18} />
                          </span>
                          {q.label}
                          <ArrowUpRight size={14} />
                        </button>
                      );
                    })}
                  </div>
                </article>

                <article className="insight-card">
                  <div className="insight-orb">
                    <Sparkles size={22} />
                  </div>
                  <div>
                    <span>NEXUS INTELLIGENCE</span>
                    <h2>Make smarter moves with workspace insights.</h2>
                    <p>Ask questions about records saved in this demo.</p>
                    <button onClick={() => setSection("AI Intelligence")}>
                      Open assistant <ArrowUpRight size={14} />
                    </button>
                  </div>
                </article>
              </div>
            </>
          ) : section === "AI Intelligence" ? (
            <div className="module-page">
              <ModuleBanner section={section} />
              <div className="panel assistant-panel">
                <div className="panel-heading">
                  <div>
                    <h2>
                      <Sparkles size={18} /> Nexus workspace assistant
                    </h2>
                    <p>Rule-based insights from records stored in this browser. No external AI service is connected.</p>
                  </div>
                </div>
                <div className="assistant-suggestions">
                  {["Summarize finance", "Check inventory stock", "Review projects", "How many employees?"].map((s) => (
                    <button key={s} onClick={() => setAssistantQuestion(s)}>
                      {s}
                    </button>
                  ))}
                </div>
                <label className="field-label">Ask about your workspace</label>
                <div className="assistant-input">
                  <input
                    className="modal-input"
                    value={assistantQuestion}
                    onChange={(e) => setAssistantQuestion(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && askAssistant()}
                    placeholder="e.g. Give me a finance summary"
                  />
                  <button className="primary-button" onClick={askAssistant}>
                    Ask <ArrowUpRight size={15} />
                  </button>
                </div>
                {assistantAnswer && (
                  <div className="assistant-answer">
                    <Sparkles size={18} />
                    <p>{assistantAnswer}</p>
                  </div>
                )}
              </div>
              <FeatureGrid section={section} />
            </div>
          ) : section === "Analytics" ? (
            <div className="module-page">
              <ModuleBanner section={section} />
              <div className="metric-grid">
                {[
                  { label: "Total records", value: allRecords.length },
                  { label: "Projects", value: (data.Projects || []).length },
                  { label: "Employees", value: (data["Human Resources"] || []).length },
                  { label: "Customers", value: (data.Customers || []).length }
                ].map((x) => (
                  <article className="metric-card" key={x.label}>
                    <div className="metric-top">
                      <span>{x.label}</span>
                      <BarChart3 size={18} />
                    </div>
                    <div className="metric-value">{x.value}</div>
                    <div className="metric-foot">
                      <span>Live local count</span>
                    </div>
                  </article>
                ))}
              </div>
              <article className="panel revenue-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Records by module</h2>
                    <p>Current saved workspace records</p>
                  </div>
                </div>
                <div className="chart-wrap">
                  <ResponsiveContainer width="100%" height="100%">
                    <ReBarChart
                      data={Object.entries(data).map(([module, rows]) => ({
                        module: module.replace("Human Resources", "HR").replace("Customers", "CRM"),
                        records: rows.length
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--line)" />
                      <XAxis dataKey="module" tick={{ fontSize: 10, fill: "var(--muted)" }} />
                      <YAxis tick={{ fontSize: 10, fill: "var(--muted)" }} />
                      <Tooltip
                        contentStyle={{ borderRadius: 12, border: "1px solid var(--line)", background: "var(--panel)", color: "var(--text)" }}
                        cursor={{ fill: "var(--green-tint)" }}
                      />
                      <Bar dataKey="records" fill={dark ? "#10b981" : "#059669"} radius={[5, 5, 0, 0]} />
                    </ReBarChart>
                  </ResponsiveContainer>
                </div>
              </article>
              <FeatureGrid section={section} />
            </div>
          ) : section === "Reports" ? (
            <div className="module-page">
              <ModuleBanner section={section} />
              <div className="module-grid">
                {Object.entries(data).map(([module, rows]) => (
                  <article className="module-tile" key={module}>
                    <div className="tile-icon">
                      <FileText size={19} />
                    </div>
                    <div>
                      <h3>{module} report</h3>
                      <p>{rows.length} record(s) · Export as CSV spreadsheet.</p>
                    </div>
                    <button
                      className="text-link"
                      onClick={() => exportCsv(rows, `${module.toLowerCase().replaceAll(" ", "-")}-report.csv`)}
                    >
                      Export <Download size={14} />
                    </button>
                  </article>
                ))}
              </div>
              <div className="module-note">
                <ShieldCheck size={18} />
                <div>
                  <b>Data export</b>
                  <p>CSV exports contain the records stored in this browser. PDF generation and scheduled reporting are not connected in this build.</p>
                </div>
              </div>
              <FeatureGrid section={section} />
            </div>
          ) : section === "Settings" ? (
            <div className="module-page">
              <ModuleBanner section={section} />
              <div className="panel settings-panel">
                <h2>Workspace preferences</h2>
                <div className="setting-row">
                  <div>
                    <b>Appearance</b>
                    <p>Switch between light and dark interface.</p>
                  </div>
                  <button className="secondary-button" onClick={() => setDark(!dark)}>
                    {dark ? <Sun size={16} /> : <Moon size={16} />} {dark ? "Light mode" : "Dark mode"}
                  </button>
                </div>
                <div className="setting-row">
                  <div>
                    <b>Language selector</b>
                    <p>Current interface language preference.</p>
                  </div>
                  <button
                    className="secondary-button"
                    onClick={() => setLanguage(language === "EN" ? "SI" : language === "SI" ? "TA" : "EN")}
                  >
                    {language} · Change
                  </button>
                </div>
                <div className="setting-row">
                  <div>
                    <b>Reset demo workspace</b>
                    <p>Restore sample data and clear locally added records.</p>
                  </div>
                  <button
                    className="secondary-button danger-button"
                    onClick={() => {
                      setData(seed);
                      localStorage.setItem("ecospark-nexus-data", JSON.stringify(seed));
                      notify("Demo records restored.");
                    }}
                  >
                    <RefreshCw size={15} /> Reset data
                  </button>
                </div>
                <div className="setting-row">
                  <div>
                    <b>Data storage</b>
                    <p>Records are saved in this browser only. They are not synced to other devices.</p>
                  </div>
                  <ShieldCheck size={20} />
                </div>
              </div>
              <FeatureGrid section={section} />
            </div>
          ) : section === "Supplies & Gear" ? (
            <div className="module-page">
              <ModuleBanner section={section} />

              <div className="metric-grid">
                <article className="metric-card">
                  <div className="metric-top">
                    <span>Total equipment</span>
                    <div className="metric-icon green"><Package size={18} /></div>
                  </div>
                  <div className="metric-value">{gearItems.length}</div>
                  <div className="metric-foot"><span>Synced with Inventory</span></div>
                </article>
                <article className="metric-card">
                  <div className="metric-top">
                    <span>Available now</span>
                    <div className="metric-icon blue"><CheckCircle2 size={18} /></div>
                  </div>
                  <div className="metric-value">{availableGearCount}</div>
                  <div className="metric-foot"><span className="trend positive">Ready for use</span></div>
                </article>
                <article className="metric-card">
                  <div className="metric-top">
                    <span>Currently In Use</span>
                    <div className="metric-icon orange"><Wrench size={18} /></div>
                  </div>
                  <div className="metric-value">{inUseGearCount}</div>
                  <div className="metric-foot"><span className="trend negative">Checked out</span></div>
                </article>
                <article className="metric-card">
                  <div className="metric-top">
                    <span>Low stock alerts</span>
                    <div className="metric-icon violet"><Activity size={18} /></div>
                  </div>
                  <div className="metric-value">{lowStockGearCount}</div>
                  <div className="metric-foot"><span>5 or fewer units</span></div>
                </article>
              </div>

              <div className="panel gear-toolbar-panel">
                <div className="gear-toolbar">
                  <label className="gear-search">
                    <Search size={16} />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search equipment, supplies, or lab location..."
                    />
                    {query && (
                      <button type="button" className="icon-button" onClick={() => setQuery("")} aria-label="Clear search">
                        <X size={15} />
                      </button>
                    )}
                  </label>
                  <div className="gear-filter-pills">
                    {(["All", "Available", "In Use"] as const).map((tab) => (
                      <button
                        key={tab}
                        className={gearFilter === tab ? "gear-pill active" : "gear-pill"}
                        onClick={() => setGearFilter(tab)}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <button
                    className="primary-button"
                    onClick={() => {
                      setStatus("Available");
                      setModal(true);
                    }}
                  >
                    <Plus size={16} /> Add gear
                  </button>
                </div>
              </div>

              {visibleGear.length === 0 ? (
                <div className="panel empty-state">
                  No matching supplies or gear found. Try clearing your search or add new equipment to Inventory.
                </div>
              ) : (
                <div className="gear-grid">
                  {visibleGear.map((item) => {
                    const availability = getGearAvailability(item);
                    const isAvailable = availability === "Available";
                    const isLowStock = item.status.toLowerCase().includes("low") || (item.amount > 0 && item.amount <= 5);
                    return (
                      <article className={`gear-card ${isAvailable ? "is-available" : "is-in-use"}`} key={item.id}>
                        <div className="gear-card-top">
                          <span className="gear-category">{item.category || "Equipment"}</span>
                          <span className={`gear-status-badge ${isAvailable ? "available" : "in-use"}`}>
                            <i />
                            {availability}
                          </span>
                        </div>
                        <h3>{item.name}</h3>
                        <p>{item.detail}</p>
                        <div className="gear-meta">
                          <span>Qty: <b>{item.amount}</b></span>
                          {isLowStock && <span className="gear-low-tag">Low stock</span>}
                        </div>
                        <div className="gear-card-actions">
                          <button
                            className={isAvailable ? "secondary-button gear-toggle-btn" : "primary-button gear-toggle-btn"}
                            onClick={() => toggleGearAvailability(item)}
                          >
                            {isAvailable ? "Mark In Use" : "Mark Available"}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              <FeatureGrid section={section} />
            </div>
          ) : section === "3D Command Centre" ? (
            <div className="module-page">
              <ModuleBanner section={section} />
              <div className="command-stage">
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="orbit-core">
                  <Globe2 size={45} />
                  <b>NEXUS</b>
                  <small>COMMAND CENTRE</small>
                </div>
                {["HR", "FINANCE", "PROJECTS", "STOCK", "CRM"].map((x, i) => (
                  <div className={`orbit-node node-${i}`} key={x}>
                    {x}
                    <small>CONNECTED</small>
                  </div>
                ))}
              </div>
              <div className="module-note">
                <Globe2 size={18} />
                <div>
                  <b>Interactive command visual</b>
                  <p>This is a stylized 2D command-centre visualization, not a live 3D environment or real-time integration.</p>
                </div>
              </div>
              <FeatureGrid section={section} />
            </div>
          ) : (
            <div className="module-page">
              <ModuleBanner section={section} />
              <div className="module-toolbar">
                <div>
                  <h2>{section} records</h2>
                  <p>{current.length} record(s) · changes save automatically in this browser.</p>
                </div>
                <button className="primary-button" onClick={() => setModal(true)}>
                  <Plus size={16} /> Add record
                </button>
              </div>
              <div className="record-controls">
                <input
                  className="modal-input mobile-search-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search ${section.toLowerCase()}...`}
                />
                <div className="filter-label">
                  <Filter size={15} />
                  <span>Filter status</span>
                </div>
                <select className="modal-input filter-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option>All</option>
                  {Array.from(new Set(current.map((x) => x.status))).map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <button
                  className="secondary-button"
                  onClick={() => exportCsv(current, `${section.toLowerCase().replaceAll(" ", "-")}.csv`)}
                >
                  <Download size={15} /> Export
                </button>
              </div>
              <article className="panel projects-panel">
                <RecordTable rows={visible} onDelete={remove} onStatus={changeStatus} />
                {visible.length === 0 && (
                  <div className="empty-state">No records match this view. Add a record to get started.</div>
                )}
              </article>
              <FeatureGrid section={section} />
            </div>
          )}

          <footer className="footer">
            <span>© 2026 ECOSPARK NEXUS</span>
            <span>INTELLIGENCE · INTEGRATION · INNOVATION</span>
            <span>
              <CircleHelp size={13} /> Help centre
            </span>
          </footer>
        </div>
      </section>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="eyebrow">WORKSPACE ACTION</span>
                <h2>Add {section} record</h2>
              </div>
              <button className="icon-button" onClick={() => setModal(false)}>
                <X size={18} />
              </button>
            </div>
            <p>This record will be saved locally in this browser.</p>
            <label className="field-label">Name / title *</label>
            <input
              className="modal-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter a name or title"
              autoFocus
            />
            <label className="field-label spaced-label">Description</label>
            <input
              className="modal-input"
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="Team, due date, contact or notes"
            />
            <div className="form-two">
              <div>
                <label className="field-label spaced-label">Category</label>
                <input
                  className="modal-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Category"
                />
              </div>
              <div>
                <label className="field-label spaced-label">Status</label>
                <select className="modal-input" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option>Available</option>
                  <option>In Use</option>
                  <option>Low stock</option>
                  <option>Active</option>
                  <option>In progress</option>
                  <option>On track</option>
                  <option>Pending</option>
                  <option>Review</option>
                  <option>Completed</option>
                  <option>Lead</option>
                  <option>Paid</option>
                  <option>On leave</option>
                </select>
              </div>
            </div>
            <label className="field-label spaced-label">Amount / quantity (optional)</label>
            <input
              className="modal-input"
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <div className="modal-actions">
              <button className="secondary-button" onClick={() => setModal(false)}>
                Cancel
              </button>
              <button className="primary-button" onClick={create}>
                Save record <Check size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function ModuleBanner({ section }: { section: Section }) {
  return (
    <div className="module-banner">
      <div className="banner-icon">
        <CommandIcon section={section} />
      </div>
      <div>
        <span className="eyebrow">ECOSPARK NEXUS MODULE</span>
        <h2>{section}</h2>
        <p>{descriptions[section]}</p>
      </div>
    </div>
  );
}

function CommandIcon({ section }: { section: Section }) {
  const I = nav.find((n) => n.label === section)?.icon || Activity;
  return <I size={23} />;
}

function FeatureGrid({ section }: { section: Section }) {
  return (
    <div className="feature-section">
      <div className="panel-heading">
        <div>
          <h2>Module capability map</h2>
          <p>{featureGroups[section].length} capabilities planned for this module</p>
        </div>
      </div>
      <div className="feature-grid">
        {featureGroups[section].map((f, i) => (
          <div className="feature-chip" key={f}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {f}
          </div>
        ))}
      </div>
    </div>
  );
}

function RecordTable({
  rows,
  onDelete,
  onStatus,
  showModule = false,
  data
}: {
  rows: Item[];
  onDelete: (id: string) => void;
  onStatus: (id: string) => void;
  showModule?: boolean;
  data?: Record<string, Item[]>;
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {showModule && <th>MODULE</th>}
            <th>NAME</th>
            <th>DETAILS</th>
            <th>STATUS</th>
            <th>AMOUNT / QTY</th>
            <th>CREATED</th>
            {!showModule && <th>ACTIONS</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              {showModule && (
                <td className="muted-cell" data-label="Module">
                  {Object.entries(data || {}).find(([, arr]) => arr.some((x) => x.id === r.id))?.[0]}
                </td>
              )}
              <td data-label="Name">
                <div className="project-name">
                  <span className="project-dot" />
                  <b>{r.name}</b>
                </div>
              </td>
              <td className="muted-cell" data-label="Details">{r.detail}</td>
              <td data-label="Status">
                <span
                  className={`status ${r.status.toLowerCase().includes("pending") ||
                    r.status.toLowerCase().includes("review") ||
                    r.status.toLowerCase().includes("low") ||
                    r.status.toLowerCase() === "in use"
                    ? "review"
                    : r.status === "Completed"
                      ? "new"
                      : "progress"
                    }`}
                >
                  {r.status}
                </span>
              </td>
              <td data-label="Amount">{r.amount ? r.amount.toLocaleString("en-LK") : "—"}</td>
              <td className="muted-cell" data-label="Created">{r.created}</td>
              {!showModule && (
                <td data-label="Actions">
                  <div className="row-actions">
                    <button title="Toggle completion" onClick={() => onStatus(r.id)}>
                      <Check size={15} />
                    </button>
                    <button title="Delete record" onClick={() => onDelete(r.id)}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
