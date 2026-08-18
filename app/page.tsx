"use client";


import { useMemo, useState } from "react";
import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

// Multi-Year Sample Data
const yearlyDatabase: Record<string, Array<{ month: string; sales: number; purchases: number }>> = {
  "2026": [
    { month: "Jan", sales: 1200000, purchases: 950000 },
    { month: "Feb", sales: 1500000, purchases: 1100000 },
    { month: "Mar", sales: 1800000, purchases: 1950000 }, // Loss example
    { month: "Apr", sales: 2100000, purchases: 1650000 },
    { month: "May", sales: 2500000, purchases: 1900000 },
    { month: "Jun", sales: 2300000, purchases: 1850000 },
    { month: "Jul", sales: 2800000, purchases: 2100000 },
    { month: "Aug", sales: 1900000, purchases: 1500000 },
    { month: "Sep", sales: 0, purchases: 0 },
    { month: "Oct", sales: 0, purchases: 0 },
    { month: "Nov", sales: 0, purchases: 0 },
    { month: "Dec", sales: 0, purchases: 0 },
  ],
  "2025": [
    { month: "Jan", sales: 1000000, purchases: 800000 },
    { month: "Feb", sales: 1300000, purchases: 950000 },
    { month: "Mar", sales: 1600000, purchases: 1200000 },
    { month: "Apr", sales: 1800000, purchases: 1400000 },
    { month: "May", sales: 2200000, purchases: 1700000 },
    { month: "Jun", sales: 2000000, purchases: 1600000 },
    { month: "Jul", sales: 2400000, purchases: 1800000 },
    { month: "Aug", sales: 2100000, purchases: 1700000 },
    { month: "Sep", sales: 1900000, purchases: 1500000 },
    { month: "Oct", sales: 1700000, purchases: 1300000 },
    { month: "Nov", sales: 1800000, purchases: 1400000 },
    { month: "Dec", sales: 2000000, purchases: 1500000 },
  ],
  "2024": [
    { month: "Jan", sales: 800000, purchases: 650000 },
    { month: "Feb", sales: 950000, purchases: 750000 },
    { month: "Mar", sales: 1200000, purchases: 1000000 },
    { month: "Apr", sales: 1400000, purchases: 1100000 },
    { month: "May", sales: 1600000, purchases: 1300000 },
    { month: "Jun", sales: 1500000, purchases: 1200000 },
    { month: "Jul", sales: 1800000, purchases: 1400000 },
    { month: "Aug", sales: 1700000, purchases: 1350000 },
    { month: "Sep", sales: 1500000, purchases: 1200000 },
    { month: "Oct", sales: 1400000, purchases: 1100000 },
    { month: "Nov", sales: 1500000, purchases: 1200000 },
    { month: "Dec", sales: 1700000, purchases: 1300000 },
  ],
};

// Line-by-line Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const diff = data.sales - data.purchases;
    const profit = diff > 0 ? diff : 0;
    const loss = diff < 0 ? Math.abs(diff) : 0;

    return (
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "8px",
          padding: "12px 16px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
          fontSize: "13px",
          minWidth: "180px",
        }}
      >
        <p
          style={{
            fontWeight: "bold",
            borderBottom: "1px solid #f1f5f9",
            paddingBottom: "4px",
            marginBottom: "8px",
            color: "#1e293b",
          }}
        >
          {label} Overview
        </p>
        <p style={{ color: "#22c55e", margin: "4px 0", fontWeight: 600 }}>
          Total Sale: <span style={{ color: "#16a34a" }}>Rs {data.sales.toLocaleString()}</span>
        </p>
        <p style={{ color: "#0284c7", margin: "4px 0", fontWeight: 600 }}>
          Total Purchase: <span style={{ color: "#0369a1" }}>Rs {data.purchases.toLocaleString()}</span>
        </p>
        <p style={{ color: "#8cc63f", margin: "4px 0", fontWeight: 600 }}>
          Total Profit: <span style={{ color: "#65a30d" }}>Rs {profit.toLocaleString()}</span>
        </p>
        <p style={{ color: "#ef4444", margin: "4px 0", fontWeight: 600 }}>
          Total Loss: <span style={{ color: "#dc2626" }}>Rs {loss.toLocaleString()}</span>
        </p>
      </div>
    );
  }
  return null;
};

export function FinancialOverviewChart() {
  const [selectedYear, setSelectedYear] = useState<string>("2026");

  // Calculate chart data dynamically with Profit / Loss values
  const currentData = (yearlyDatabase[selectedYear] || []).map((item) => {
    const diff = item.sales - item.purchases;
    return {
      ...item,
      profit: diff > 0 ? diff : 0,
      loss: diff < 0 ? Math.abs(diff) : 0,
    };
  });

  return (
    <div
      style={{
        background: "#ffffff",
        padding: "1.5rem",
        borderRadius: "12px",
        border: "1px solid #e2e8f0",
        marginTop: "1.5rem",
      }}
    >
      {/* Header with Year Filter Dropdown */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      >
        <h3
          style={{
            color: "#475569",
            fontSize: "15px",
            fontWeight: "600",
            margin: 0,
          }}
        >
          SALES, PURCHASES & PROFIT ANALYSIS
        </h3>

        {/* Filter Dropdown */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <label style={{ fontSize: "13px", color: "#64748b", fontWeight: "500" }}>
            Filter Year:
          </label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              border: "1px solid #cbd5e1",
              fontSize: "13px",
              outline: "none",
              cursor: "pointer",
              background: "#f8fafc",
              fontWeight: "600",
            }}
          >
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
          </select>
        </div>
      </div>

      {/* Chart */}
      <div style={{ width: "100%", height: "350px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={currentData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 12 }} />
            <YAxis
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickFormatter={(val) =>
                val >= 1000000
                  ? `${(val / 1000000).toFixed(1)}M`
                  : val >= 1000
                  ? `${(val / 1000).toFixed(0)}k`
                  : val
              }
            />

            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="bottom" height={36} />

            <Bar dataKey="sales" name="Total Sales" fill="#8cc63f" barSize={14} radius={[3, 3, 0, 0]} />
            <Bar dataKey="purchases" name="Total Purchases" fill="#0088cc" barSize={14} radius={[3, 3, 0, 0]} />
            <Line type="monotone" dataKey="profit" name="Net Profit" stroke="#ff9900" strokeWidth={2.5} dot={{ fill: "#ff9900", r: 4 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
type Customer = { id: string; name: string; mobile: string; balance: number; status: "active" | "inactive"; };
type Plant = { id: string; name: string; mobile: string; opening: number; status: "active" | "inactive"; };
type Rate = { id: string; company: string; party: string; r11: number; r45: number; updated: string; };
type Sale = { id: string; date: string; customer: string; q11: number; q45: number; amount: number; payment: number; method: string; enteredBy: string; };
// type Payment = { id: string; customer: string; date: string; amount: number; method: string; account: string; enteredBy: string; };
type Purchase = { id: string; plant: string; date: string; q11: number; q45: number; amount: number; payment: number; };
type Toast = { id: number; text: string; kind?: "success" | "error" };
// Is puraani line ko delete kar dein:
// type Payment = { id: string; customer: string; date: string; amount... }

export interface Payment {
  id: string;
  date: string;
  amount: number;
  method?: string;
  customer?: string;
  plant?: string;
  account?: string;
  enteredBy?:string; // 👈 Yeh line add karein
}

const money = (n: number) => `Rs ${Math.round(n).toLocaleString("en-PK")}`;
const kg = (q11: number, q45: number) => q11 * 11.8 + q45 * 45.4;

const initialCustomers: Customer[] = [
  { id:"CUS-001", name:"Bilal LPG Traders", mobile:"0333-4455667", balance:2980000, status:"active" },
  { id:"CUS-002", name:"fatima", mobile:"03212678450", balance:48000, status:"active" },
  { id:"CUS-003", name:"fatima", mobile:"03212678450", balance:90254, status:"active" },
  { id:"CUS-004", name:"Fatima Traders", mobile:"0300-1234567", balance:1100000, status:"active" },
  { id:"CUS-005", name:"Mr. Flawar", mobile:"0301-9988776", balance:329300, status:"active" },
  { id:"CUS-006", name:"Tahir Shah", mobile:"0343-2496052", balance:1789453, status:"active" },
  { id:"CUS-007", name:"Test", mobile:"03332430274", balance:1000, status:"active" },
];

const initialPlants: Plant[] = [
  { id:"PL-001", name:"Pakistan State Oil", mobile:"0305-2512117", opening:554133, status:"active" },
  { id:"PL-002", name:"Bouch Plant Pvt Ltd", mobile:"0332-2150249", opening:8782667, status:"active" },
  { id:"PL-003", name:"Bouch Plant Private Limited", mobile:"0332-2150250", opening:0, status:"active" },
  { id:"PL-004", name:"Sadiq and Sons", mobile:"0312-2884122", opening:509940, status:"active" },
  { id:"PL-005", name:"Yasir Raza LPG Plant", mobile:"0321-9293218", opening:1996061, status:"active" },
];

const initialRates: Rate[] = [
  {id:"R-001", company:"Fatima", party:"Manager", r11:3000, r45:11542.92, updated:"Aug 16, 3:34 AM"},
  {id:"R-002", company:"Bouch Plant Pvt Ltd", party:"Gulf", r11:2000, r45:1923.73, updated:"Aug 16, 9:20 PM"},
  {id:"R-003", company:"Bouch Plant Pvt Ltd", party:"Power", r11:500, r45:1923.73, updated:"Aug 16, 6:15 PM"},
  {id:"R-004", company:"example", party:"demo", r11:1500, r45:5731.19, updated:"Aug 16, 6:15 PM"},
  {id:"R-005", company:"Emirates", party:"rate", r11:2100, r45:8796.66, updated:"Aug 11, 8:27 PM"},
  {id:"R-006", company:"PSO", party:"", r11:2986, r45:11488.51, updated:"Aug 10, 10:27 AM"},
];

const initialSales: Sale[] = [
  {id:"SALE-000001", date:"Aug 15, 3:00 PM", customer:"Bilal LPG Traders", q11:0, q45:8, amount:36936, payment:0, method:"Cash", enteredBy:"fatima"},
  {id:"SALE-000002", date:"Aug 15, 3:00 PM", customer:"Bilal LPG Traders", q11:0, q45:8, amount:64637, payment:0, method:"Cash", enteredBy:"fatima"},
  {id:"SALE-000003", date:"Aug 15, 3:00 PM", customer:"Mr. Flawar", q11:9, q45:0, amount:18000, payment:0, method:"Cash", enteredBy:"fatima"},
  {id:"SALE-000004", date:"Aug 15, 11:21 PM", customer:"Tahir Shah", q11:5, q45:0, amount:4000, payment:0, method:"Cash", enteredBy:"fatima"},
  {id:"SALE-000005", date:"Aug 15, 11:23 PM", customer:"Tahir Shah", q11:2, q45:0, amount:1600, payment:0, method:"Cash", enteredBy:"fatima"},
];

const initialPayments: Payment[] = [
  {id:"PAY-000001", customer:"Bilal LPG Traders", date:"Aug 16, 3:37 AM", amount:292, method:"Cash", account:"PSO", enteredBy:"fatima"},
];

const initialPurchases: Purchase[] = [
  {id:"PUR-000001", plant:"Pakistan State Oil", date:"Jun 01", q11:48, q45:4185, amount:58606935, payment:56190026},
  {id:"PUR-000002", plant:"Bouch Plant Pvt Ltd", date:"Jun 02", q11:12, q45:388, amount:6478244, payment:6934323},
  {id:"PUR-000003", plant:"Bouch Plant Private Limited", date:"Jun 03", q11:0, q45:203, amount:3236366, payment:3236367},
];

export default function Home() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState<"CEO" | "Staff">("Staff");
  const [user, setUser] = useState("fatima");
  const [view, setView] = useState("dashboard");
  const [customers, setCustomers] = useState(initialCustomers);
  const [plants, setPlants] = useState(initialPlants);
  const [rates, setRates] = useState(initialRates);
  const [sales, setSales] = useState(initialSales);
  const [payments, setPayments] = useState(initialPayments);
  const [purchases, setPurchases] = useState(initialPurchases);
  const [selectedCustomer, setSelectedCustomer] = useState("CUS-001");
  const [customerSearch, setCustomerSearch] = useState("");
  const [plantSearch, setPlantSearch] = useState("");
  const [rateSearch, setRateSearch] = useState("");
  const [month, setMonth] = useState("08");
  const [year, setYear] = useState("2026");
  const [modal, setModal] = useState<"customer" | "payment" | "plant" | "purchase" | "rate" | "sale" | "plantPayment" | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = (text: string, kind: "success"|"error" = "success") => {
    const id = Date.now();
    setToasts(t => [...t, {id, text, kind}]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2600);
  };

  const nav = (v: string) => { setView(v); setModal(null); };

  if (!loggedIn) {
    return <Login role={role} setRole={setRole} user={user} setUser={setUser} onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div className="app">
      <Sidebar view={view} nav={nav} user={user} onLogout={() => setLoggedIn(false)} />
      <main className="main">
        <div className="topline">Rates & Customers, live from Postgres. <span>ERP</span></div>
        {view === "dashboard" && <Dashboard customers={customers} sales={sales} rates={rates} />}
        {view === "rates-new" && <RateEntry rates={rates} setRates={setRates} onToast={toast} openModal={() => setModal("rate")} />}
        {view === "rates" && <RateDashboard rates={rates} search={rateSearch} setSearch={setRateSearch} />}
        {view === "sale" && <NewSale customers={customers} setCustomers={setCustomers} sales={sales} setSales={setSales} payments={payments} setPayments={setPayments} rates={rates} onToast={toast} openModal={setModal} />}
        {view === "ledger" && <CustomerLedger customers={customers} selected={selectedCustomer} setSelected={setSelectedCustomer} search={customerSearch} setSearch={setCustomerSearch} sales={sales} payments={payments} />}
        {view === "customers" && <Customers customers={customers} setCustomers={setCustomers} onToast={toast} openModal={() => setModal("customer")} />}
        {view === "purchases" && <Purchases plants={plants} setPlants={setPlants} purchases={purchases} setPurchases={setPurchases} onToast={toast} openModal={setModal} search={plantSearch} setSearch={setPlantSearch} />}
        {view === "plant-ledger" && <PlantLedger plants={plants} purchases={purchases} />}
        {view === "cash" && <CashBank payments={payments} purchases={purchases} />}
        {view === "expenses" && <Expenses onToast={toast} />}
        {modal === "plant" && <PlantModal onClose={() => setModal(null)} onSave={(p) => {setPlants(x => [...x,p]); setModal(null); toast("Plant added successfully");}} />}
        {modal === "customer" && <CustomerModal onClose={() => setModal(null)} onSave={(c) => {setCustomers(x => [...x,c]); setModal(null); toast("Customer added successfully");}} />}
        {modal === "rate" && <RateModal onClose={() => setModal(null)} onSave={(r) => {setRates(x => [r,...x]); setModal(null); toast("Rate entry saved");}} />}
        {modal === "purchase" && <PurchaseModal plants={plants} onClose={() => setModal(null)} onSave={(p) => {setPurchases(x => [p,...x]); setModal(null); toast("Purchase saved and plant ledger updated");}} />}
   {modal === "plantPayment" && (

  <PlantPaymentModal 
    plants={plants} 
    onClose={() => setModal(null)} 
    onSave={(p) => {
      setPayments(prev => [p, ...prev]); 
      setModal(null); 
      toast("Plant payment saved");
    }} 
  />
)}
      </main>
      <div className="toasts">{toasts.map(t => <div key={t.id} className={`toast ${t.kind}`}>{t.text}</div>)}</div>
    </div>
  );
}

function Login({role,setRole,user,setUser,onLogin}:{role:"CEO"|"Staff";setRole:(x:"CEO"|"Staff")=>void;user:string;setUser:(x:string)=>void;onLogin:()=>void}) {
  return <div className="login-shell">
    <div className="login-card">
      <img src="/dowa-logo.png" className="login-logo" />
      <h1>DOWA GAS AGENCY</h1><p>RATE & CUSTOMER MODULE</p>
      <div className="role-row"><button className={role==="CEO"?"selected":""} onClick={()=>setRole("CEO")}>CEO</button><button className={role==="Staff"?"selected":""} onClick={()=>setRole("Staff")}>Staff</button></div>
      <input value={user} onChange={e=>setUser(e.target.value)} placeholder="Your name (for audit trail)" />
      <button className="primary full" onClick={onLogin}>Continue</button>
      <small>Both roles have full access in this prototype; the role is recorded for workflow testing.</small>
    </div>
  </div>
}

function Sidebar({view,nav,user,onLogout}:{view:string;nav:(v:string)=>void;user:string;onLogout:()=>void}) {
  const items = [["dashboard","Dashboard"],["rates-new","New Rate Entry"],["rates","Rate Dashboard"],["sale","New Sale"],["ledger","Customer Ledger"],["customers","Customers"],["purchases","Purchases"],["plant-ledger","Plant Ledger"],["cash","Cash & Bank"],["expenses","Expenses"]];
  return <aside className="sidebar">
    <div className="brand"><img src="/dowa-logo.png"/><div><b>DOWA GAS</b><small>AGENCY · KHI</small></div></div>
    <nav>{items.map(([id,label])=><button key={id} className={view===id?"active":""} onClick={()=>nav(id)}><span className="dot">◦</span>{label}</button>)}</nav>
    <div className="staff"><b>{user || "Staff"}</b><small>Staff</small><button onClick={onLogout}>↪</button></div>
  </aside>
}

function Header({eyebrow,title,desc,actions}:{eyebrow:string;title:string;desc?:string;actions?:React.ReactNode}) {
  return <div className="page-head"><div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{desc&&<p>{desc}</p>}</div><div>{actions}</div></div>
}

function Stat({label,value,accent=false}:{label:string;value:string;accent?:boolean}) { return <div className="stat"><span>{label}</span><strong className={accent?"green":""}>{value}</strong></div> }

function Dashboard({customers,sales,rates}:{customers:Customer[];sales:Sale[];rates:Rate[]}) {
  const qty = sales.reduce((s,x)=>s+x.q11+x.q45,0);
  const total = sales.reduce((s,x)=>s+x.amount,0);
  return <><Header eyebrow="DASHBOARD" title="Rates, sales, and customer balances, live" desc="Prototype dashboard with local mock state." />
    <div className="stats-grid"><Stat label="ACTIVE CUSTOMERS" value={String(customers.filter(x=>x.status==="active").length)}/><Stat label="SALES TODAY" value={String(sales.length)}/><Stat label="LATEST 11.8 KG RATE" value={money(rates[0]?.r11||0)+"/cyl"}/><Stat label="CYLINDERS SOLD" value={String(qty)}/><Stat label="SALES VALUE" value={money(total)}/><Stat label="PAYMENTS" value={money(sales.reduce((s,x)=>s+x.payment,0))} accent/></div>
    <div className="two-col"><Panel title="Latest customer balances">{customers.slice(0,7).map(c=><div className="list-row" key={c.id}><span>{c.name}</span><b>{money(c.balance)}</b></div>)}</Panel><Panel title="Latest rates">{rates.slice(0,6).map(r=><div className="list-row" key={r.id}><span>{r.company} · {r.party}</span><b>{money(r.r11)}</b></div>)}</Panel></div>
    <FinancialOverviewChart />
  </>
}

function RateEntry({
  rates,
  setRates,
  onToast,
  openModal,
}: {
  rates: Rate[];
  setRates: React.Dispatch<React.SetStateAction<Rate[]>>;
  onToast: (x: string) => void;
  openModal: () => void;
}) {
  // Clean Initial State (No hardcoded values)
  const [company, setCompany] = useState("");
  const [party, setParty] = useState("");
  const [r11, setR11] = useState("");
  const [r45, setR45] = useState("");

  const save = () => {
    if (!company || !party || !r11) {
      onToast("Please complete the rate fields");
      return;
    }
    setRates((x) => [
      {
        id: "R-" + Date.now(),
        company,
        party,
        r11: +r11,
        r45: +r45,
        updated: "Just now",
      },
      ...x,
    ]);
    onToast("Rate entry saved");
    
    // Clear form after saving
    setCompany("");
    setParty("");
    setR11("");
    setR45("");
  };

  return (
    <>
      <Header
        eyebrow="NEW RATE ENTRY"
        title="Log the current rate"
        desc="One entry per company · changes get an audit trail, even multiple times a day."
      />

      <div className="two-col">
        {/* Left Form Panel */}
        <Panel title="New rate">
          <Field label="Company">
            <input
              placeholder="Enter company name..."
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </Field>
          <Field label="Party">
            <input
              placeholder="Enter party name..."
              value={party}
              onChange={(e) => setParty(e.target.value)}
            />
          </Field>
          <div className="form-grid">
            <Field label="Rate — 11.8 KG">
              <input
                type="number"
                placeholder="0"
                value={r11}
                onChange={(e) => setR11(e.target.value)}
              />
            </Field>
            <Field label="Rate — 45.4 KG">
              <input
                type="number"
                placeholder="0"
                value={r45}
                onChange={(e) => setR45(e.target.value)}
              />
            </Field>
          </div>
          <button className="primary full" onClick={save}>
            Save Rate Entry
          </button>
        </Panel>

        {/* Right Table Panel with Headers */}
        <Panel title="Today's entries">
          {/* 💥 Table Header Row */}
          <div
            className="table-row"
            style={{
              fontWeight: "700",
              color: "#0f172a",
              borderBottom: "2px solid #e2e8f0",
              paddingBottom: "8px",
              marginBottom: "8px",
              fontSize: "13px",
            }}
          >
            <span>Company</span>
            <span>Party</span>
            <span>11.8 KG Rate</span>
            <span>45.4 KG Rate</span>
          </div>

          {/* Table Data Rows */}
          {rates.slice(0, 8).map((r) => (
            <div className="table-row" key={r.id} style={{ color: "#0f172a" }}>
              <span style={{ fontWeight: "600" }}>{r.company}</span>
              <span>{r.party}</span>
              <span>{money(r.r11)}</span>
              <span>{money(r.r45)}</span>
            </div>
          ))}
        </Panel>
      </div>
    </>
  );
}

function RateDashboard({rates,search,setSearch}:{rates:Rate[];search:string;setSearch:(x:string)=>void}) {
  const filtered=rates.filter(r=>(r.company+" "+r.party).toLowerCase().includes(search.toLowerCase()));
  
  // Explicit 5-column grid layout style matching the table rows
  const tableGridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1.5fr",
    alignItems: "center",
    gap: "1rem",
    padding: "0.75rem 1rem",
  };

  return (
    <>
      <Header 
        eyebrow="RATE DASHBOARD" 
        title="What's the rate right now?" 
        desc="Latest applied rate per Company · Party, plus the full timestamped history underneath." 
        actions={<button className="primary">Share on WhatsApp</button>}
      />
      
      <Panel title="Latest rates">
        <div className="rate-cards">
          {filtered.map(r=>(
            <div className="rate-card" key={r.id}>
              <b>{r.company}</b>
              <small>{r.party}</small>
              <div><strong>{money(r.r11)}</strong><span>/ 11.8 KG</span></div>
              <div><strong>{money(r.r45)}</strong><span>/ 45.4 KG</span></div>
              <em>Updated {r.updated}</em>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Rate history log">
        <div className="toolbar">
          <select><option>All companies</option></select>
          <input placeholder="Search company or party" value={search} onChange={e=>setSearch(e.target.value)}/>
        </div>

        {/* Fixed Horizontal Header Row */}
        <div className="table-head" style={{ ...tableGridStyle, fontWeight: "600", fontSize: "0.85rem", opacity: 0.7, borderBottom: "1px solid #eee" }}>
          <span>Customer name</span>
          <span>Party</span>
          <span>11.8 kg</span>
          <span>45.4 kg</span>
          <span>Date</span>
        </div>

        {/* Matching Table Content Rows */}
        {filtered.map(r=>(
          <div className="table-row" style={tableGridStyle} key={r.id}>
            <span>{r.company}</span>
            <span>{r.party || "—"}</span>
            <span>{money(r.r11)}</span>
            <span>{money(r.r45)}</span>
            <span>{r.updated}</span>
          </div>
        ))}
      </Panel>
    </>
  );
}

function NewSale({customers,setCustomers,sales,setSales,payments,setPayments,rates,onToast,openModal}:{customers:Customer[];setCustomers:React.Dispatch<React.SetStateAction<Customer[]>>;sales:Sale[];setSales:React.Dispatch<React.SetStateAction<Sale[]>>;payments:Payment[];setPayments:React.Dispatch<React.SetStateAction<Payment[]>>;rates:Rate[];onToast:(x:string)=>void;openModal:(x:"plant"|"customer"|"sale"|"purchase"|"payment"|"rate")=>void}) {
  const [customer,setCustomer]=useState(customers[0].name),[q11,setQ11]=useState(""),[q45,setQ45]=useState(""),[r11,setR11]=useState(String(rates[0]?.r11||0)),[r45,setR45]=useState(String(rates[0]?.r45||0)),[payment,setPayment]=useState(""),[method,setMethod]=useState("Cash");
  const total=(+q11||0)*(+r11||0)+(+q45||0)*(+r45||0);
  const c=customers.find(x=>x.name===customer);
  const save=()=>{if((+q11||0)+(+q45||0)<=0){onToast("Enter quantity for at least one cylinder size");return;} if(total<=0){onToast("Enter valid rates");return;} const s:Sale={id:"SALE-"+String(sales.length+1).padStart(6,"0"),date:"Aug 17, 4:41 PM",customer,q11:+q11||0,q45:+q45||0,amount:total,payment:+payment||0,method,enteredBy:"fatima"}; setSales(x=>[s,...x]); setCustomers(x=>x.map(z=>z.name===customer?{...z,balance:z.balance+total-(+payment||0)}:z)); onToast("Sale saved and customer ledger updated"); setQ11("");setQ45("");setPayment("");};

  // Grid style to keep 5 columns strictly inline in a single horizontal row
  const salesGridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1.5fr 2fr 1fr 1fr 1.5fr",
    alignItems: "center",
    gap: "0.75rem",
    padding: "0.75rem 1rem",
  };

  return <><Header eyebrow="NEW SALE" title="Record a sale" desc="One entry can cover both cylinder sizes and an optional payment — everything posts to the customer ledger automatically."/><div className="two-col"><Panel title="Sale entry">
    <div className="form-grid three"><Field label="Date"><input type="date" defaultValue="2026-08-17"/></Field><Field label="Gate Pass (optional)"><input placeholder="GP-0001"/></Field><Field label="Vehicle No."><input placeholder="KW-7517"/></Field></div>
    <Field label="Customer"><select value={customer} onChange={e=>setCustomer(e.target.value)}>{customers.map(c=><option key={c.id}>{c.name}</option>)}</select></Field>
    <div className="cyl-grid"><div><h4>11.8 KG</h4><Field label="Qty"><input type="number" value={q11} onChange={e=>setQ11(e.target.value)}/></Field><Field label="Rate / cylinder"><input type="number" value={r11} onChange={e=>setR11(e.target.value)}/></Field><div className="sub">{money((+q11||0)*(+r11||0))}</div></div><div><h4>45.4 KG</h4><Field label="Qty"><input type="number" value={q45} onChange={e=>setQ45(e.target.value)}/></Field><Field label="Rate / cylinder"><input type="number" value={r45} onChange={e=>setR45(e.target.value)}/></Field><div className="sub">{money((+q45||0)*(+r45||0))}</div></div></div>
    <div className="total"><span>TOTAL SALE AMOUNT</span><b>{money(total)}</b></div>
    <div className="section-title">Record a payment now</div>
    <div className="form-grid three"><Field label="Method"><select value={method} onChange={e=>setMethod(e.target.value)}><option>Cash</option><option>Bank Transfer</option><option>Cheque</option></select></Field><Field label="Pay to account"><select><option>PSO</option><option>Main Cash</option><option>HBL</option></select></Field><Field label="Amount"><input type="number" value={payment} onChange={e=>setPayment(e.target.value)}/></Field></div>
    <div className="balance-preview">Current balance <b>{money(c?.balance||0)}</b> → after this entry <strong>{money((c?.balance||0)+total-(+payment||0))}</strong></div>
    <button className="primary full" onClick={save}>Save Sale</button>
  </Panel>
  
  <Panel title="Recent sales">
    {/* Fixed Horizontal Table Header */}
    <div className="table-head" style={{ ...salesGridStyle, fontWeight: "600", fontSize: "0.85rem", opacity: 0.7, borderBottom: "1px solid #eee" }}>
      <span>ID</span>
      <span>Customer</span>
      <span>11.8 KG</span>
      <span>45.4 KG</span>
      <span>Amount</span>
    </div>
    
    {/* Matching Horizontal Data Rows */}
    {sales.slice(0,8).map(s=>(
      <div className="table-row" style={salesGridStyle} key={s.id}>
        <span>{s.id}</span>
        <span>{s.customer}</span>
        <span>{s.q11||"—"}</span>
        <span>{s.q45||"—"}</span>
        <span>{money(s.amount)}</span>
      </div>
    ))}
  </Panel></div></>
}

function CustomerLedger({customers,selected,setSelected,search,setSearch,sales,payments}:{customers:Customer[];selected:string;setSelected:(x:string)=>void;search:string;setSearch:(x:string)=>void;sales:Sale[];payments:Payment[]}) {
  const list=customers.filter(c=>(c.name+" "+c.mobile).toLowerCase().includes(search.toLowerCase()));
  const c=customers.find(x=>x.id===selected)||list[0]||customers[0];
  const csales=sales.filter(s=>s.customer===c.name), cp=payments.filter(p=>p.customer===c.name);
  const opening=c.balance-csales.reduce((a,s)=>a+s.amount,0)+cp.reduce((a,p)=>a+p.amount,0);
  let balance=opening; const rows=[{id:"OPEN",date:"Opening balance",desc:"Opening balance",sale:0,payment:0,balance}];
  [...csales.map(s=>({date:s.date,id:s.id,desc:`${s.q11?`${s.q11} × 11.8 KG`:``}${s.q11&&s.q45?" + ":""}${s.q45?`${s.q45} × 45.4 KG`:``}`,sale:s.amount,payment:0})),...cp.map(p=>({date:p.date,id:p.id,desc:`Payment · ${p.method}`,sale:0,payment:p.amount}))].sort((a,b)=>a.date.localeCompare(b.date)).forEach(r=>{balance+=r.sale-r.payment;rows.push({...r,balance})});

  // Explicit 6-column grid for header and row layout
  const ledgerGridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1.2fr 1.2fr 2fr 1fr 1fr 1.2fr",
    alignItems: "center",
    gap: "0.75rem",
    padding: "0.75rem 1rem",
  };

  return <><Header eyebrow="CUSTOMER LEDGER" title="Monthly statement, running balance" desc="Opening balance is derived from the ledger. Select a customer and month to see exactly how the balance moved."/><div className="ledger-layout"><div className="customer-list"><label>Customers</label><input placeholder="Search" value={search} onChange={e=>setSearch(e.target.value)}/>{list.map(x=><button key={x.id} className={x.id===c.id?"selected":""} onClick={()=>setSelected(x.id)}><b>{x.name}</b><small>{x.mobile}</small><strong>{money(x.balance)}</strong></button>)}</div><div><Panel title={`${c.name} · ${c.mobile}`}><div className="stats-grid four"><Stat label="OPENING BALANCE" value={money(opening)}/><Stat label="TOTAL SALES" value={money(csales.reduce((a,s)=>a+s.amount,0))}/><Stat label="TOTAL PAYMENTS" value={money(cp.reduce((a,p)=>a+p.amount,0))} accent/><Stat label="CLOSING BALANCE" value={money(c.balance)}/></div><div className="stats-grid four"><Stat label="11.8 KG SOLD" value={String(csales.reduce((a,s)=>a+s.q11,0))}/><Stat label="45.4 KG SOLD" value={String(csales.reduce((a,s)=>a+s.q45,0))}/><Stat label="TOTAL KG" value={kg(csales.reduce((a,s)=>a+s.q11,0),csales.reduce((a,s)=>a+s.q45,0)).toFixed(2)}/><Stat label="TRANSACTIONS" value={String(csales.length+cp.length)}/></div></Panel><Panel title="Daily running balance"><div className="table-head" style={{...ledgerGridStyle, fontWeight: "600", fontSize: "0.85rem", opacity: 0.7, borderBottom: "1px solid #eee"}}><span>DATE</span><span>ID</span><span>DESCRIPTION</span><span>SALE</span><span>PAYMENT</span><span>BALANCE</span></div>{rows.map((r,idx)=><div className="table-row ledger-row" style={ledgerGridStyle} key={r.id||idx}><span>{r.date}</span><span>{r.id}</span><span>{r.desc}</span><span>{r.sale?money(r.sale):"—"}</span><span>{r.payment?money(r.payment):"—"}</span><b>{money(r.balance)}</b></div>)}</Panel></div></div></>
}
function Customers({customers,setCustomers,onToast,openModal}:{customers:Customer[];setCustomers:React.Dispatch<React.SetStateAction<Customer[]>>;onToast:(x:string)=>void;openModal:()=>void}) {
  // 6-column grid layout with dedicated width for combined actions
  const customerGridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr 2fr 1.5fr 1.5fr 1fr 2.5fr",
    alignItems: "center",
    gap: "0.75rem",
    padding: "0.75rem 1rem",
  };

  return (
    <>
      <Header 
        eyebrow="CUSTOMERS" 
        title="Add and manage customer accounts" 
        desc="Balances follow the same ledger-driven rules: add charges, record payments, and review the running account." 
        actions={<button className="primary" onClick={openModal}>+ Add Customer</button>}
      />
      <Panel title={`Existing customers (${customers.length})`}>
        <div className="toolbar">
          <input placeholder="Name, mobile, shop or ID"/>
        </div>

        {/* Single ACTIONS column header */}
        <div 
          className="table-head" 
          style={{
            ...customerGridStyle, 
            fontWeight: "600", 
            fontSize: "0.85rem", 
            opacity: 0.7, 
            borderBottom: "1px solid #eee"
          }}
        >
          <span>ID</span>
          <span>NAME</span>
          <span>MOBILE</span>
          <span>BALANCE</span>
          <span>STATUS</span>
          <span>ACTIONS</span>
        </div>

        {/* Table Rows */}
        {customers.map(c => (
          <div className="table-row" style={customerGridStyle} key={c.id}>
            <span>{c.id}</span>
            <b>{c.name}</b>
            <span>{c.mobile}</span>
            <strong>{money(c.balance)}</strong>
            <span><span className="pill">{c.status}</span></span>
            
            {/* Combined Action Buttons aligned neatly to the left */}
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", justifyContent: "flex-start" }}>
              <button className="link" style={{ textAlign: "left", padding: 0 }} onClick={() => onToast(`Opened ${c.name}`)}>
                Add charge
              </button>
              <button className="link" style={{ textAlign: "left", padding: 0 }} onClick={() => onToast(`Payment workflow for ${c.name}`)}>
                Record payment →
              </button>
            </div>
          </div>
        ))}
      </Panel>
    </>
  );
} 

function Purchases({
  plants,
  setPlants,
  purchases,
  setPurchases,
  onToast,
  openModal,
  search,
  setSearch,
}: {
  plants: Plant[];
  setPlants: React.Dispatch<React.SetStateAction<Plant[]>>;
  purchases: Purchase[];
  setPurchases: React.Dispatch<React.SetStateAction<Purchase[]>>;
  onToast: (x: string) => void;
  openModal: (x: any) => void;
  search: string;
  setSearch: (x: string) => void;
}) {
  const rows = plants
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .map((p) => {
      const ps = purchases.filter((x) => x.plant === p.name);
      const pur = ps.reduce((a, x) => a + x.amount, 0),
        pay = ps.reduce((a, x) => a + x.payment, 0),
        q11 = ps.reduce((a, x) => a + x.q11, 0),
        q45 = ps.reduce((a, x) => a + x.q45, 0);
      return {
        ...p,
        pur,
        pay,
        q11,
        q45,
        balance: p.opening + pur - pay,
        totalKg: kg(q11, q45),
      };
    });

  const totals = rows.reduce(
    (a, r) => ({
      opening: a.opening + r.opening,
      pur: a.pur + r.pur,
      pay: a.pay + r.pay,
      q11: a.q11 + r.q11,
      q45: a.q45 + r.q45,
      balance: a.balance + r.balance,
      kg: a.kg + r.totalKg,
    }),
    { opening: 0, pur: 0, pay: 0, q11: 0, q45: 0, balance: 0, kg: 0 }
  );

  // Explicit 10-column grid layout style
  const purchaseGridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "0.4fr 2fr 1.2fr 1.2fr 0.8fr 0.8fr 1fr 1.2fr 1.2fr 1.2fr",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.75rem 1rem",
  };

  return (
    <>
    <Header
  eyebrow="PURCHASES"
  title="Plants, purchases & payables"
  desc="Static purchase ledger prototype with plant master, purchase entries and payment flows."
  actions={
    <div className="action-row">
      <button className="primary" onClick={() => openModal("plant")}>
        + Add Plant
      </button>
      <button className="secondary" onClick={() => openModal("purchase")}>
        + New Purchase
      </button>
      <button className="secondary" onClick={() => openModal("plantPayment")}>
        + Plant Payment
      </button>
    </div>
  }
/>
        
      
      
      <div className="stats-grid four">
        <Stat label="OPENING PAYABLE" value={money(totals.opening)} />
        <Stat label="TOTAL PURCHASES" value={money(totals.pur)} />
        <Stat label="TOTAL PAYMENTS" value={money(totals.pay)} accent />
        <Stat label="CURRENT PAYABLE" value={money(totals.balance)} />
      </div>

      <Panel title="Plant summary">
        <div className="toolbar">
          <input
            placeholder="Search plant"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select>
            <option>August</option>
            <option>June</option>
          </select>
          <select>
            <option>2026</option>
          </select>
        </div>

        {/* Header Row */}
        <div
          className="table-head"
          style={{
            ...purchaseGridStyle,
            fontWeight: "600",
            fontSize: "0.85rem",
            opacity: 0.7,
            borderBottom: "1px solid #eee",
          }}
        >
          <span>#</span>
          <span>PLANT / COMPANY</span>
          <span>MOBILE</span>
          <span>OPENING</span>
          <span>11.8 KG</span>
          <span>45.4 KG</span>
          <span>TOTAL KG</span>
          <span>PURCHASES</span>
          <span>PAYMENTS</span>
          <span>CLOSING</span>
        </div>

        {/* Data Rows */}
        {rows.map((r, i) => (
          <div className="table-row purchase-row" style={purchaseGridStyle} key={r.id}>
            <span>{i + 1}</span>
            <b>{r.name}</b>
            <span>{r.mobile}</span>
            <span>{money(r.opening)}</span>
            <span>{r.q11}</span>
            <span>{r.q45}</span>
            <span>{r.totalKg.toFixed(0)}</span>
            <span>{money(r.pur)}</span>
            <span>{money(r.pay)}</span>
            <strong>{money(r.balance)}</strong>
          </div>
        ))}

        {/* Footer Totals Row */}
        <div
          className="grand-total"
          style={{
            ...purchaseGridStyle,
            background: "#1e3a8a",
            color: "#fff",
            borderRadius: "4px",
            marginTop: "0.5rem",
          }}
        >
          <span style={{ gridColumn: "span 4", fontWeight: "bold" }}>Totals</span>
          <b>{totals.q11}</b>
          <b>{totals.q45}</b>
          <b>{totals.kg.toFixed(0)} KG</b>
          <b>{money(totals.pur)}</b>
          <b>{money(totals.pay)}</b>
          <strong>{money(totals.balance)}</strong>
        </div>
      </Panel>
    </>
  );
}

function PlantLedger({plants,purchases}:{plants:Plant[];purchases:Purchase[]}) {
  const [id,setId]=useState(plants[0].id); const p=plants.find(x=>x.id===id)||plants[0]; const ps=purchases.filter(x=>x.plant===p.name); let bal=p.opening;
  const rows=[{id:"OPEN",desc:"Opening balance",purchase:0,payment:0,balance:bal}]; ps.forEach(x=>{bal+=x.amount-x.payment;rows.push({id:x.id,desc:`Purchase · ${x.q11} × 11.8 KG · ${x.q45} × 45.4 KG`,purchase:x.amount,payment:x.payment,balance:bal})});
  return <><Header eyebrow="PLANT LEDGER" title="Supplier statement, running payable" desc="Click a plant to inspect purchases, payments and the balance carried forward."/><div className="ledger-layout"><div className="customer-list"><label>Plants</label>{plants.map(x=><button className={x.id===id?"selected":""} onClick={()=>setId(x.id)} key={x.id}><b>{x.name}</b><small>{x.mobile}</small><strong>{money(x.opening)}</strong></button>)}</div><div><Panel title={`${p.name} · ${p.mobile}`}><div className="stats-grid four"><Stat label="OPENING" value={money(p.opening)}/><Stat label="PURCHASES" value={money(ps.reduce((a,x)=>a+x.amount,0))}/><Stat label="PAYMENTS" value={money(ps.reduce((a,x)=>a+x.payment,0))} accent/><Stat label="PAYABLE" value={money(bal)}/></div></Panel><Panel title="Running ledger"><div className="table-head"><span>ID</span><span>Description</span><span>Purchase</span><span>Payment</span><span>Balance</span></div>{rows.map(r=><div className="table-row" key={r.id}><span>{r.id}</span><span>{r.desc}</span><span>{r.purchase?money(r.purchase):"—"}</span><span>{r.payment?money(r.payment):"—"}</span><strong>{money(r.balance)}</strong></div>)}</Panel></div></div></>
}

function CashBank({payments,purchases}:{payments:Payment[];purchases:Purchase[]}) {
  const inTotal=payments.reduce((a,p)=>a+p.amount,0), outTotal=purchases.reduce((a,p)=>a+p.payment,0);
  return <><Header eyebrow="CASH & BANK" title="Money in and money out" desc="Payments are separated from expenses and linked to the account used."/><div className="stats-grid four"><Stat label="CUSTOMER PAYMENTS IN" value={money(inTotal)} accent/><Stat label="PLANT PAYMENTS OUT" value={money(outTotal)}/><Stat label="NET MOVEMENT" value={money(inTotal-outTotal)}/><Stat label="EXPENSES" value={money(0)}/></div><Panel title="Accounts"><div className="table-row"><b>Main Cash</b><span>Cash</span><strong>{money(350000)}</strong></div><div className="table-row"><b>PSO</b><span>Bank</span><strong>{money(1200000)}</strong></div><div className="table-row"><b>HBL</b><span>Bank</span><strong>{money(820000)}</strong></div></Panel></>
}

function Expenses({onToast}:{onToast:(x:string)=>void}) {
  const [items,setItems]=useState([{id:1,cat:"Fuel",amount:25000,account:"Main Cash",note:"Vehicle fuel"}]);
  const [cat,setCat]=useState("Home Expense"),[amount,setAmount]=useState(""),[account,setAccount]=useState("Main Cash"),[note,setNote]=useState("");
  const add=()=>{if(!amount){onToast("Enter an expense amount","error");return;}setItems(x=>[{id:Date.now(),cat,amount:+amount,account,note},...x]);setAmount("");setNote("");onToast("Expense saved");};
  return <><Header eyebrow="EXPENSES" title="Record and review expenses" desc="Expense categories are separate from customer and plant ledgers."/><div className="two-col"><Panel title="New expense"><Field label="Category"><select value={cat} onChange={e=>setCat(e.target.value)}><option>Home Expense</option><option>Fuel</option><option>Salary</option><option>Rent</option><option>Electricity</option><option>Vehicle Repair</option><option>Office Expense</option><option>Miscellaneous</option></select></Field><Field label="Amount"><input type="number" value={amount} onChange={e=>setAmount(e.target.value)}/></Field><Field label="Paid from"><select value={account} onChange={e=>setAccount(e.target.value)}><option>Main Cash</option><option>PSO</option><option>HBL</option></select></Field><Field label="Description"><input value={note} onChange={e=>setNote(e.target.value)} placeholder="Type any description"/></Field><button className="primary full" onClick={add}>Save Expense</button></Panel><Panel title="Saved expenses">{items.map(x=><div className="table-row" key={x.id}><span>{x.cat}</span><span>{x.account}</span><span>{x.note}</span><strong>{money(x.amount)}</strong></div>)}</Panel></div></>
}


function Field({label,children}:{label:string;children:React.ReactNode}){return <label className="field"><span>{label}</span>{children}</label>}
function Panel({title,children}:{title:string;children:React.ReactNode}){return <section className="panel"><div className="panel-title">{title}</div>{children}</section>}

function Modal({title,onClose,children}:{title:string;onClose:()=>void;children:React.ReactNode}){
  return <div className="modal-backdrop"><div className="modal"><div className="modal-head"><h3>{title}</h3><button onClick={onClose}>✕</button></div><div className="modal-body">{children}</div></div></div>;
}

function PlantModal({onClose,onSave}:{onClose:()=>void;onSave:(p:Plant)=>void}) {
  const [name,setName]=useState(""),[mobile,setMobile]=useState(""),[opening,setOpening]=useState("0");
  return <Modal title="Add New Plant" onClose={onClose}><Field label="Plant / Party Name"><input autoFocus value={name} onChange={e=>setName(e.target.value)}/></Field><Field label="Mobile"><input value={mobile} onChange={e=>setMobile(e.target.value)}/></Field><Field label="Opening Balance"><input type="number" value={opening} onChange={e=>setOpening(e.target.value)}/></Field><button className="primary full" onClick={()=>name&&onSave({id:"PL-"+Date.now(),name,mobile,opening:+opening||0,status:"active"})}>Save Plant</button></Modal>
}
function CustomerModal({onClose,onSave}:{onClose:()=>void;onSave:(c:Customer)=>void}) {
  const [name,setName]=useState(""),[mobile,setMobile]=useState(""),[opening,setOpening]=useState("0");
  return <Modal title="Add New Customer" onClose={onClose}><Field label="Customer Name"><input autoFocus value={name} onChange={e=>setName(e.target.value)}/></Field><Field label="Mobile"><input value={mobile} onChange={e=>setMobile(e.target.value)}/></Field><Field label="Opening Balance"><input type="number" value={opening} onChange={e=>setOpening(e.target.value)}/></Field><button className="primary full" onClick={()=>name&&onSave({id:"CUS-"+Date.now(),name,mobile,balance:+opening||0,status:"active"})}>Add Customer</button></Modal>
}
function RateModal({onClose,onSave}:{onClose:()=>void;onSave:(r:Rate)=>void}){
  const[c,setC]=useState(""),[p,setP]=useState(""),[r11,set11]=useState(""),[r45,set45]=useState("");
  return <Modal title="Quick Rate Entry" onClose={onClose}><Field label="Company"><input value={c} onChange={e=>setC(e.target.value)}/></Field><Field label="Party"><input value={p} onChange={e=>setP(e.target.value)}/></Field><div className="form-grid"><Field label="11.8 KG"><input type="number" value={r11} onChange={e=>set11(e.target.value)}/></Field><Field label="45.4 KG"><input type="number" value={r45} onChange={e=>set45(e.target.value)}/></Field></div><button className="primary full" onClick={()=>c&&onSave({id:"R-"+Date.now(),company:c,party:p,r11:+r11||0,r45:+r45||0,updated:"Just now"})}>Save Rate</button></Modal>;
}

function PurchaseModal({
  plants,
  onClose,
  onSave
}: {
  plants: Plant[];
  onClose: () => void;
  onSave: (p: Purchase) => void;
}) {
  const [plant, setPlant] = useState(plants[0]?.name || "");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [q11, setQ11] = useState(0);
  const [q45, setQ45] = useState(0);
  const [amount, setAmount] = useState(0);

  return (
    <Modal title="Add New Purchase" onClose={onClose}>
      <Field label="Plant / Party Name">
        <select value={plant} onChange={e => setPlant(e.target.value)}>
          {plants.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
        </select>
      </Field>
      <Field label="Date">
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      </Field>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <Field label="11.8 KG QTY">
          <input type="number" min="0" value={q11} onChange={e => setQ11(+e.target.value)} />
        </Field>
        <Field label="45.4 KG QTY">
          <input type="number" min="0" value={q45} onChange={e => setQ45(+e.target.value)} />
        </Field>
      </div>
      <Field label="Total Amount">
        <input type="number" min="0" value={amount} onChange={e => setAmount(+e.target.value)} />
      </Field>
      <button 
        className="primary full" 
        onClick={() => {
          if (plant) {
            onSave({ id: "PUR-" + Date.now(), plant, date, q11, q45, amount, payment: 0 });
            onClose();
          }
        }}
      >
        Save Purchase
      </button>
    </Modal>
  );
}
function PlantPaymentModal({
  plants,
  onClose,
  onSave
}: {
  plants: Plant[];
  onClose: () => void;
  onSave: (p: Payment) => void;
}) {
  const [plant, setPlant] = useState(plants[0]?.name || "");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [amount, setAmount] = useState(0);
  const [method, setMethod] = useState("Bank Transfer");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plant || amount <= 0) return;

    onSave({
      id: "PAY-" + Math.floor(1000 + Math.random() * 9000),
      plant,
      date,
      amount: Number(amount),
      method
    });
    onClose();
  };

  return (
    <Modal title="Record Plant Payment" onClose={onClose}>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <Field label="Plant / Party Name">
          <select 
            value={plant} 
            onChange={e => setPlant(e.target.value)} 
            required
          >
            {plants.map(p => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Date">
          <input 
            type="date" 
            value={date} 
            onChange={e => setDate(e.target.value)} 
            required 
          />
        </Field>

        <Field label="Payment Method">
          <select value={method} onChange={e => setMethod(e.target.value)}>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Cash">Cash</option>
            <option value="Cheque">Cheque</option>
            <option value="Online">Online</option>
          </select>
        </Field>

        <Field label="Amount Paid">
          <input 
            type="number" 
            min="1" 
            value={amount} 
            onChange={e => setAmount(Number(e.target.value))} 
            required 
          />
        </Field>

        <button type="submit" className="primary full">
          Save Payment
        </button>
      </form>
    </Modal>
  );
}