import { useState, useMemo } from "react";
import rawData from "../data/records.json";
import Sidebar from "../components/Sidebar";
import TeamLeaderboard from "../components/TeamLeaderboard";
import PipelinePanel from "../components/PipelinePanel";
import OutreachPanel from "../components/OutreachPanel";
import PerformanceReport from "../components/PerformanceReport";

const ALL_DATES   = [...new Set(rawData.map((r) => r.Date))].sort();
const ALL_TENANTS = [...new Set(rawData.map((r) => r.Tenant))].sort();
const LATEST      = ALL_DATES[ALL_DATES.length - 1];
const EARLIEST    = ALL_DATES[0];

function shiftDays(dateStr, days) {
  const d = new Date(dateStr + "T12:00:00");
  d.setDate(d.getDate() + days);
  const s = d.toISOString().slice(0, 10);
  return s < EARLIEST ? EARLIEST : s;
}
function monthStart(d) { return d.slice(0, 8) + "01"; }
function fmtDate(d) {
  const [y, m, day] = d.split("-");
  return ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][parseInt(m)-1]
    + " " + parseInt(day) + ", " + y;
}
function sumStats(rows) {
  const s = { Texts:0, Emails:0, Calls:0, "New Relationships":0, "Upgraded Relationships":0,
    "Offers Sent":0, "In Negotiation":0, Accepted:0, Acquired:0, "Daily Check In":0, "Time Spent":0 };
  rows.forEach((r) => Object.keys(s).forEach((k) => { s[k] += r[k] || 0; }));
  return s;
}

const PRESETS = {
  "Today":       [LATEST, LATEST],
  "This Week":   [shiftDays(LATEST, -7), LATEST],
  "This Month":  [monthStart(LATEST), LATEST],
  "All Time":    [EARLIEST, LATEST],
};

export default function MyStats() {
  const [tenant,       setTenant]       = useState("Dev Command");
  const [selectedUser, setSelectedUser] = useState("Josh Santos");
  const [preset,       setPreset]       = useState("All Time");
  const [showPresets,  setShowPresets]  = useState(false);

  const [start, end] = PRESETS[preset];

  const availableUsers = useMemo(() => {
    const base = tenant === "All" ? rawData : rawData.filter((r) => r.Tenant === tenant);
    return [...new Set(base.map((r) => r.User))].sort();
  }, [tenant]);

  const handleTenantChange = (t) => {
    setTenant(t);
    const users = t === "All"
      ? [...new Set(rawData.map((r) => r.User))].sort()
      : [...new Set(rawData.filter((r) => r.Tenant === t).map((r) => r.User))].sort();
    if (!users.includes(selectedUser)) setSelectedUser(users[0] || "All");
  };

  const filtered = useMemo(() =>
    rawData.filter((r) => {
      const inTenant = tenant === "All" || r.Tenant === tenant;
      return inTenant && r.Date >= start && r.Date <= end;
    }),
  [tenant, start, end]);

  const userStats = useMemo(() => {
    const rows = selectedUser === "All" ? filtered : filtered.filter((r) => r.User === selectedUser);
    return sumStats(rows);
  }, [filtered, selectedUser]);

  const displayUser = selectedUser === "All" ? "Team" : selectedUser;

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: "#f5f5f5" }}>
      <Sidebar
        tenant={tenant} tenants={ALL_TENANTS} onTenantChange={handleTenantChange}
        selectedUser={selectedUser} users={availableUsers} onUserChange={setSelectedUser}
      />

      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-2.5 flex items-center justify-between shrink-0">
          <h1 className="text-[15px] font-semibold text-gray-900">My Stats</h1>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <TopBtn>🔄 Refresh</TopBtn>
            <div className="relative">
              <TopBtn onClick={() => setShowPresets(!showPresets)}>{preset} ▾</TopBtn>
              {showPresets && (
                <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-1 min-w-[120px]">
                  {Object.keys(PRESETS).map((p) => (
                    <button key={p} onClick={() => { setPreset(p); setShowPresets(false); }}
                      className="w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 transition-colors"
                      style={{ color: preset === p ? "#f26522" : "#374151", fontWeight: preset === p ? 600 : 400 }}>
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <TopBtn>📅 {start === end ? fmtDate(start) : `${fmtDate(start)} – ${fmtDate(end)}`}</TopBtn>
            <TopBtn>🌐 Pacific Time (Los Angeles) — G…</TopBtn>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {/* Leaderboard */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-4 py-2.5 border-b border-gray-100 flex items-center gap-2">
              <span className="text-[16px]">🏆</span>
              <span className="text-[13px] font-semibold text-gray-800">Team Leaderboard</span>
              <span className="text-[10px] text-gray-300 cursor-help ml-0.5" title="Click a row to drill into a user">ⓘ</span>
            </div>
            <TeamLeaderboard
              data={filtered}
              selectedUser={selectedUser}
              onSelectUser={(u) => setSelectedUser(u === selectedUser ? "All" : u)}
            />
          </div>

          {/* Pipeline + Outreach */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg border border-gray-200 px-5 py-4">
              <PipelinePanel user={displayUser} stats={userStats} />
            </div>
            <div className="bg-white rounded-lg border border-gray-200 px-5 py-4">
              <OutreachPanel user={displayUser} stats={userStats} />
            </div>
          </div>

          {/* Performance Report */}
          <div className="bg-white rounded-lg border border-gray-200 px-6 py-5 mb-2">
            <PerformanceReport user={displayUser} stats={userStats} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TopBtn({ children, onClick }) {
  return (
    <button onClick={onClick}
      className="flex items-center gap-1 text-[12px] text-gray-600 border border-gray-200 rounded-md px-2.5 py-1.5 bg-white hover:bg-gray-50 transition-colors whitespace-nowrap">
      {children}
    </button>
  );
}
