export default function Sidebar({ tenant, onTenantChange, selectedUser, onUserChange, users, tenants }) {
  return (
    <div style={{ width: 168, minWidth: 168 }} className="bg-white border-r border-gray-200 flex flex-col h-screen overflow-y-auto text-[13px]">

      {/* Logo */}
      <div className="px-4 py-4 border-b border-gray-100 flex items-center gap-2.5">
        <FlipIQLogo />
        <span className="font-bold text-[18px] tracking-tight text-gray-900">
          Flip<span style={{ color: "#f26522" }}>iQ</span>
        </span>
      </div>

      {/* Filters */}
      <div className="px-3 py-2 space-y-1.5 border-b border-gray-100">
        <FilterSelect label="Tenant" value={tenant} onChange={onTenantChange}>
          <option value="All">All Tenants</option>
          {tenants.map((t) => <option key={t} value={t}>{t}</option>)}
        </FilterSelect>
        <FilterSelect label="User" value={selectedUser || "All"} onChange={onUserChange}>
          <option value="All">All Users</option>
          {users.map((u) => <option key={u} value={u}>{u}</option>)}
        </FilterSelect>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 pt-1 pb-4">
        <NavSection label="Today's Plan">
          <NavItem icon="◉" label="iQ" />
          <NavItem icon="⊟" label="Deal Review" badge="1 / 340" />
          <NavItem icon="✆" label="Daily Outreach" badge="0 / 12" />
        </NavSection>

        <NavSection label="Pipeline">
          <NavItem icon="📁" label="My Deals" />
        </NavSection>

        <NavSection label="Find Deals">
          <NavItem icon="⚡" label="MLS Hot Deals" />
          <NavItem icon="🔍" label="MLS Search" />
          <NavItem icon="👤" label="Agent Search" />
          <NavItem icon="" label="↳ Campaigns" indent />
        </NavSection>

        <NavSection label="Tools">
          <NavItem icon="📊" label="My Stats" active />
          <NavItem icon="📈" label="DispoPro" />
          <NavItem icon="" label="↳ Add Property +" indent />
        </NavSection>
      </nav>
    </div>
  );
}

function FilterSelect({ label, value, onChange, children }) {
  return (
    <div>
      <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-0.5 w-full text-[11px] border border-gray-200 rounded px-1.5 py-1 bg-white text-gray-700 outline-none focus:ring-1 focus:ring-orange-400 truncate"
      >
        {children}
      </select>
    </div>
  );
}

function NavSection({ label, children }) {
  return (
    <div className="mt-2">
      <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest px-2 py-1">{label}</p>
      {children}
    </div>
  );
}

function NavItem({ icon, label, badge, active, indent }) {
  return (
    <div
      className={`flex items-center justify-between rounded-md px-2 py-1.5 cursor-pointer transition-colors mb-0.5
        ${active ? "text-white font-medium" : "text-gray-600 hover:bg-gray-100"}
        ${indent ? "pl-5" : ""}`}
      style={active ? { backgroundColor: "#f26522" } : {}}
    >
      <div className="flex items-center gap-2 min-w-0">
        {icon && <span className="text-[12px] shrink-0">{icon}</span>}
        <span className="text-[12px] truncate">{label}</span>
      </div>
      {badge && (
        <span className={`text-[10px] shrink-0 ml-1 ${active ? "text-orange-100" : "text-gray-400"}`}>{badge}</span>
      )}
    </div>
  );
}

function FlipIQLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 60 60" fill="none">
      <path d="M30 6 C30 6 10 18 10 35 C10 44 18 52 30 54 C42 52 50 44 50 35 C50 18 30 6 30 6Z" fill="#f26522" opacity="0.15" />
      <path d="M30 10 C30 10 13 21 13 36 C13 44 20 51 30 53 C40 51 47 44 47 36 C47 21 30 10 30 10Z" stroke="#f26522" strokeWidth="2" fill="none" />
      <circle cx="30" cy="30" r="7" fill="#f26522" opacity="0.3" />
      <circle cx="30" cy="30" r="4" fill="#f26522" />
      <line x1="30" y1="20" x2="30" y2="26" stroke="#f26522" strokeWidth="2" />
    </svg>
  );
}
