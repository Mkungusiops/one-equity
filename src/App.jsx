import React, { useState } from "react";
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip
} from "recharts";

const personas = [
  { id: "personal", label: "Personal" },
  { id: "diaspora", label: "Diaspora" },
  { id: "business", label: "Business" }
];

const navTabs = [
  { id: "home", label: "Home", color: "bg-red-600" },
  { id: "pay", label: "Pay", color: "bg-red-800" },
  { id: "grow", label: "Grow", color: "bg-red-700" },
  { id: "market", label: "Market", color: "bg-red-700" },
  { id: "explore", label: "Explore", color: "bg-red-700" },
  { id: "myworld", label: "My World", color: "bg-red-700" },
  { id: "onboard", label: "Onboard", color: "bg-red-700" },
];

const transactionsByPersona = {
  personal: [
    { name: "Groceries", amount: -4200, currency: "KES" },
    { name: "Salary", amount: 90000, currency: "KES" },
    { name: "Transport", amount: -800, currency: "KES" },
    { name: "Airtime", amount: -500, currency: "KES" },
    { name: "Dining", amount: -2300, currency: "KES" },
    { name: "Subscription", amount: -1200, currency: "KES" },
    { name: "Refund", amount: 1800, currency: "KES" },
    { name: "Fuel", amount: -4500, currency: "KES" },
    { name: "Pharmacy", amount: -900, currency: "KES" },
    { name: "Interest", amount: 600, currency: "KES" },
  ],
  diaspora: [
    { name: "Remittance to Kenya", amount: -800, currency: "USD" },
    { name: "Rent Income", amount: 1200, currency: "USD" },
    { name: "Utilities", amount: -220, currency: "USD" },
    { name: "Flight Booking", amount: -640, currency: "USD" },
    { name: "Family Support", amount: -300, currency: "USD" },
    { name: "Insurance", amount: -180, currency: "USD" },
    { name: "Refund", amount: 95, currency: "USD" },
    { name: "Groceries", amount: -210, currency: "USD" },
    { name: "Savings Transfer", amount: -500, currency: "USD" },
    { name: "Interest", amount: 75, currency: "USD" },
  ],
  business: [
    { name: "Supplier \u2013 China", amount: -50000, currency: "JPY" },
    { name: "Client Payment", amount: 320000, currency: "KES" },
    { name: "Logistics", amount: -15000, currency: "KES" },
    { name: "Payroll", amount: -82000, currency: "KES" },
    { name: "Office Rent", amount: -45000, currency: "KES" },
    { name: "Cloud Services", amount: -12000, currency: "KES" },
    { name: "VAT Refund", amount: 28000, currency: "KES" },
    { name: "Marketing", amount: -22000, currency: "KES" },
    { name: "Fuel", amount: -9800, currency: "KES" },
    { name: "Interest", amount: 6400, currency: "KES" },
  ],
};

const spendIncomeData = [
  { month: "Jan", income: 95000, spend: 45000 },
  { month: "Feb", income: 100000, spend: 52000 },
  { month: "Mar", income: 100000, spend: 48000 },
  { month: "Apr", income: 110000, spend: 50000 },
];

const habitData = [
  { week: "W1", score: 65 },
  { week: "W2", score: 78 },
  { week: "W3", score: 82 },
  { week: "W4", score: 75 },
];

const walletsByPersona = {
  personal: [
    { code: "KES", balance: "320,000" },
    { code: "USD", balance: "2,450" },
    { code: "Stablecoin", balance: "1,100" },
  ],
  diaspora: [
    { code: "USD", balance: "6,200" },
    { code: "EUR", balance: "1,800" },
    { code: "CAD", balance: "3,100" },
    { code: "KES", balance: "140,000" },
    { code: "Stablecoin", balance: "2,600" },
  ],
  business: [
    { code: "KES", balance: "820,000" },
    { code: "USD", balance: "12,450" },
    { code: "JPY", balance: "380,000" },
    { code: "ZAR", balance: "95,000" },
    { code: "TZS", balance: "4,100,000" },
    { code: "Stablecoin", balance: "5,400" },
  ],
};

const categoriesByPersona = {
  personal: ["Food", "Transport", "Rent"],
  diaspora: ["Travel", "Family Support", "Utilities"],
  business: ["Suppliers", "Payroll", "Logistics"],
};

// Card component for feature items
function FeatureCard({ title, description, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-200 p-6 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] hover:border-blue-300 active:scale-[0.98]"
    >
      <h3 className="text-base font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

// Interactive Transaction Item
function TransactionItem({ name, amount, currency, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="flex justify-between text-sm py-2 px-2 -mx-2 rounded-lg cursor-pointer transition-all duration-150 hover:bg-gray-50 active:bg-gray-100"
    >
      <span className="text-gray-700">{name}</span>
      <span className={amount >= 0 ? "text-green-500 font-medium" : "text-red-500 font-medium"}>
        {amount >= 0 ? "+" : ""}{amount.toLocaleString()} {currency}
      </span>
    </div>
  );
}

// Interactive Wallet Item
function WalletItem({ code, balance, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="flex justify-between text-sm py-2 px-2 -mx-2 rounded-lg cursor-pointer transition-all duration-150 hover:bg-gray-50 active:bg-gray-100"
    >
      <span className="text-gray-700 font-medium">{code}</span>
      <span className="text-gray-800">{balance}</span>
    </div>
  );
}

// Custom Tooltip for Charts
function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
        <p className="text-sm font-medium text-gray-800 mb-1">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
}

// Home View
function HomeView({ persona }) {
  const transactions = transactionsByPersona[persona] || transactionsByPersona.personal;
  const wallets = walletsByPersona[persona] || walletsByPersona.personal;
  const categories = categoriesByPersona[persona] || categoriesByPersona.personal;
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [selectedWallet, setSelectedWallet] = useState(null);

  const handleTransactionClick = (tx) => {
    setSelectedTransaction(tx);
    alert(`Transaction: ${tx.name}\nAmount: ${tx.amount.toLocaleString()} ${tx.currency}`);
  };

  const handleWalletClick = (wallet) => {
    setSelectedWallet(wallet);
    alert(`Wallet: ${wallet.code}\nBalance: ${wallet.balance}`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Ask Equity AI */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:shadow-lg hover:border-blue-300">
        <h2 className="text-base font-semibold text-gray-800 mb-4">
          Ask Equity AI ({persona})
        </h2>
        <input
          type="text"
          placeholder="Ask Equity AI..."
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        />
      </div>

      {/* Last 10 Transactions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:shadow-lg hover:border-blue-300">
        <h2 className="text-base font-semibold text-gray-800 mb-4">
          Last 10 Transactions
        </h2>
        <div className="space-y-1">
          {transactions.map((tx, i) => (
            <TransactionItem 
              key={i} 
              {...tx} 
              onClick={() => handleTransactionClick(tx)}
            />
          ))}
        </div>
      </div>

      {/* Top Spending Categories */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:shadow-lg hover:border-blue-300">
        <h2 className="text-base font-semibold text-gray-800 mb-4">
          Top Spending Categories
        </h2>
        <ul className="space-y-2">
          {categories.map((cat, i) => (
            <li 
              key={i} 
              className="flex items-center text-sm text-gray-700 py-2 px-2 -mx-2 rounded-lg cursor-pointer transition-all duration-150 hover:bg-gray-50 active:bg-gray-100"
              onClick={() => alert(`Category: ${cat}`)}
            >
              <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
              {cat}
            </li>
          ))}
        </ul>
      </div>

      {/* Spend vs Income Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:shadow-lg hover:border-blue-300">
        <h2 className="text-base font-semibold text-gray-800 mb-4">
          Spend vs Income
        </h2>
        <ResponsiveContainer width="100%" height={150}>
          <LineChart data={spendIncomeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="linear"
              dataKey="income"
              name="Income"
              stroke="#3B82F6"
              strokeWidth={2}
              dot={{ fill: "white", stroke: "#3B82F6", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: "#3B82F6", stroke: "white", strokeWidth: 2 }}
            />
            <Line
              type="linear"
              dataKey="spend"
              name="Spend"
              stroke="#EF4444"
              strokeWidth={2}
              dot={{ fill: "white", stroke: "#EF4444", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: "#EF4444", stroke: "white", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Habit Score */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:shadow-lg hover:border-blue-300">
        <h2 className="text-base font-semibold text-gray-800 mb-4">
          Habit Score (78/100)
        </h2>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={habitData}>
            <XAxis dataKey="week" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
            <Tooltip 
              content={<CustomTooltip />}
              cursor={{ fill: 'rgba(20, 184, 166, 0.1)' }}
            />
            <Bar 
              dataKey="score" 
              name="Score"
              fill="#14B8A6" 
              radius={[4, 4, 0, 0]} 
              className="cursor-pointer"
            />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4">
          <p className="text-sm text-gray-600 mb-2">AI Confidence</p>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-teal-500 h-3 rounded-full transition-all duration-1000 ease-out"
              style={{ width: "78%" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Wallets */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:shadow-lg hover:border-blue-300">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Wallets</h2>
        <div className="space-y-1">
          {wallets.map((w, i) => (
            <WalletItem 
              key={i} 
              {...w} 
              onClick={() => handleWalletClick(w)}
            />
          ))}
        </div>
        <button className="mt-4 text-sm text-blue-500 hover:text-blue-700 hover:underline transition-colors duration-150 font-medium">
          + Create new wallet
        </button>
      </div>
    </div>
  );
}

// Pay View
function PayView() {
  const handleCardClick = (title) => {
    alert(`Opening ${title}...`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FeatureCard title="FX & Remittance" description="Live FX routing & remittance" onClick={() => handleCardClick("FX & Remittance")} />
      <FeatureCard title="Pay Suppliers" description="Local & international suppliers" onClick={() => handleCardClick("Pay Suppliers")} />
      <FeatureCard title="Receive Money" description="IBAN • QR • Request" onClick={() => handleCardClick("Receive Money")} />
      <FeatureCard title="Invoices" description="Upload & request payments" onClick={() => handleCardClick("Invoices")} />
    </div>
  );
}

// Grow View
function GrowView() {
  const handleCardClick = (title) => {
    alert(`Opening ${title}...`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FeatureCard title="Instant Credit" description="KES 250,000 approved" onClick={() => handleCardClick("Instant Credit")} />
      <FeatureCard title="Working Capital" description="AI-scored SME finance" onClick={() => handleCardClick("Working Capital")} />
      <FeatureCard title="Cards" description="Create virtual & physical cards" onClick={() => handleCardClick("Cards")} />
    </div>
  );
}

// Market View
function MarketView() {
  const handleCardClick = (title) => {
    alert(`Opening ${title}...`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FeatureCard title="Alipay Trade" description="Chinese suppliers" onClick={() => handleCardClick("Alipay Trade")} />
      <FeatureCard title="African SMEs" description="Discover verified SMEs" onClick={() => handleCardClick("African SMEs")} />
      <FeatureCard title="Ask Equity AI (Trade)" description="FX & trust routing" onClick={() => handleCardClick("Ask Equity AI (Trade)")} />
    </div>
  );
}

// Explore View
function ExploreView() {
  const handleCardClick = (title) => {
    alert(`Opening ${title}...`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FeatureCard title="Loyalty" description="Redeem points" onClick={() => handleCardClick("Loyalty")} />
      <FeatureCard title="Digital Services" description="eSIM & data" onClick={() => handleCardClick("Digital Services")} />
      <FeatureCard title="Partner Offers" description="Exclusive deals" onClick={() => handleCardClick("Partner Offers")} />
    </div>
  );
}

// My World View
function MyWorldView() {
  const handleCardClick = (title) => {
    alert(`Opening ${title}...`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FeatureCard title="Profile" description="Manage your account settings" onClick={() => handleCardClick("Profile")} />
      <FeatureCard title="Documents" description="KYC & verification status" onClick={() => handleCardClick("Documents")} />
      <FeatureCard title="Notifications" description="Alert preferences" onClick={() => handleCardClick("Notifications")} />
      <FeatureCard title="Security" description="2FA & biometrics" onClick={() => handleCardClick("Security")} />
    </div>
  );
}

// Onboard View
function OnboardView() {
  const handleCardClick = (title) => {
    alert(`Opening ${title}...`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FeatureCard title="Getting Started" description="Complete your profile setup" onClick={() => handleCardClick("Getting Started")} />
      <FeatureCard title="Verify Identity" description="Upload ID documents" onClick={() => handleCardClick("Verify Identity")} />
      <FeatureCard title="Link Accounts" description="Connect bank accounts" onClick={() => handleCardClick("Link Accounts")} />
      <FeatureCard title="Tutorials" description="Learn how to use One Equity" onClick={() => handleCardClick("Tutorials")} />
    </div>
  );
}

export default function App() {
  const [activePersona, setActivePersona] = useState("personal");
  const [activeTab, setActiveTab] = useState("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <HomeView persona={activePersona} />;
      case "pay":
        return <PayView />;
      case "grow":
        return <GrowView />;
      case "market":
        return <MarketView />;
      case "explore":
        return <ExploreView />;
      case "myworld":
        return <MyWorldView />;
      case "onboard":
        return <OnboardView />;
      default:
        return <HomeView persona={activePersona} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans flex flex-col">
      {/* Header with gradient */}
      <header
        className="text-white px-6 py-4 mx-4 mt-4 rounded-xl"
        style={{
          background: "linear-gradient(to right, #97315b, #3d2a54, #1e3a5f)",
        }}
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-300 mb-0.5">One Equity</p>
            <h1 className="text-base font-semibold">John Kamara • Nairobi, KE</h1>
            <p className="text-xs text-gray-300">IBAN: EQ23AFR000123 • Acc: 0012345678</p>
          </div>
          <div className="flex gap-2">
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setActivePersona(p.id);
                  setActiveTab("home");
                }}
                className={`px-4 py-2 rounded text-sm font-medium transition ${
                  activePersona === p.id
                    ? "bg-white text-red-500"
                    : "bg-gray-600/50 text-white hover:bg-gray-500/50"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6 flex-1 w-full">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 px-4 py-2">
        <div className="max-w-6xl mx-auto flex justify-between">
          {navTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? `${tab.color} text-white`
                  : "text-blue-900 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
