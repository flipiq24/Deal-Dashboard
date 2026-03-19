import { useMemo, useState } from "react";

const COLS = [
  { key: "Texts",                  label: "Texts",   group: "comm" },
  { key: "Emails",                 label: "Emails",  group: "comm" },
  { key: "Calls",                  label: "Calls",   group: "comm" },
  { key: "New Relationships",      label: "New",     group: "rel"  },
  { key: "Upgraded Relationships", label: "Upgr.",   group: "rel"  },
  { key: "openedDeals",            label: "New",     group: "deal" },
  { key: "reopenDeals",            label: "Reopen",  group: "deal" },
  { key: "rnRatio",                label: "R/N",     group: "deal", ratio: true },
  { key: "Offers Sent",            label: "Offers",  group: "deal" },
  { key: "In Negotiation",         label: "Negot.",  group: "deal" },
  { key: "Accepted",               label: "Accept.", group: "deal" },
  { key: "Acquired",               label: "Acq.",    group: "deal" },
];

export default function TeamLeaderboard({ data, selectedUser, onSelectUser }) {
  const [sortKey, setSortKey] = useState("Offers Sent");
  const [sortDir, setSortDir] = useState("desc");

  const rows = useMemo(() => {
    const byUser = {};
    data.forEach((r) => {
      if (!byUser[r.User]) {
        byUser[r.User] = {
          name: r.User,
          tenant: r.Tenant,
          Texts: 0, Emails: 0, Calls: 0,
          "New Relationships": 0, "Upgraded Relationships": 0,
          "Offers Sent": 0, "In Negotiation": 0,
          Accepted: 0, Acquired: 0,
          "Daily Check In": 0, "Time Spent": 0,
          openedDeals: 0, reopenDeals: 0,
        };
      }
      const u = byUser[r.User];
      u.Texts                    += r.Texts                    || 0;
      u.Emails                   += r.Emails                   || 0;
      u.Calls                    += r.Calls                    || 0;
      u["New Relationships"]     += r["New Relationships"]     || 0;
      u["Upgraded Relationships"]+= r["Upgraded Relationships"]|| 0;
      u["Offers Sent"]           += r["Offers Sent"]           || 0;
      u["In Negotiation"]        += r["In Negotiation"]        || 0;
      u.Accepted                 += r.Accepted                 || 0;
      u.Acquired                 += r.Acquired                 || 0;
      u["Daily Check In"]        += r["Daily Check In"]        || 0;
      u["Time Spent"]            += r["Time Spent"]            || 0;
      // treat Offers as "opened deals" proxy, In Negotiation as "reopen"
      u.openedDeals              += r["Offers Sent"]           || 0;
      u.reopenDeals              += r["In Negotiation"]        || 0;
    });

    return Object.values(byUser)
      .map((u) => ({
        ...u,
        rnRatio: u.openedDeals > 0 ? (u.reopenDeals / u.openedDeals).toFixed(2) : "0",
      }))
      .sort((a, b) => {
        // selected user always first
        if (a.name === selectedUser) return -1;
        if (b.name === selectedUser) return 1;
        const va = parseFloat(a[sortKey]) || 0;
        const vb = parseFloat(b[sortKey]) || 0;
        return sortDir === "desc" ? vb - va : va - vb;
      });
  }, [data, sortKey, sortDir, selectedUser]);

  const fmtTime = (s) => {
    if (!s) return "0m";
    const m = Math.round(s / 60);
    return m < 60 ? `${m}m` : `${Math.floor(m / 60)}h ${m % 60}m`;
  };

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === "desc" ? "asc" : "desc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[12px] border-collapse">
        <thead>
          {/* Group row */}
          <tr>
            <th className="pb-0 pt-2 px-3 text-left text-[11px] text-gray-400 font-medium" rowSpan={2} style={{verticalAlign:"bottom"}}>Name</th>
            <th colSpan={3} className="py-1 px-2 text-center text-[11px] font-semibold" style={{ color: "#f26522" }}>COMMUNICATION</th>
            <th colSpan={2} className="py-1 px-2 text-center text-[11px] font-semibold text-green-600">RELATIONSHIPS</th>
            <th colSpan={6} className="py-1 px-2 text-center text-[11px] font-semibold" style={{ color: "#f26522" }}>DEAL PROGRESS</th>
            <th className="py-1 px-2 text-center text-[11px] text-gray-400 font-medium" rowSpan={2} style={{verticalAlign:"bottom"}}>Time</th>
          </tr>
          {/* Column headers */}
          <tr className="border-b border-gray-200 bg-gray-50/80">
            {COLS.map((c) => (
              <th
                key={c.key}
                onClick={() => !c.ratio && handleSort(c.key)}
                className={`py-1.5 px-2 text-center font-medium whitespace-nowrap select-none
                  ${c.ratio ? "cursor-default text-gray-400" : "cursor-pointer hover:bg-gray-100"}
                  ${sortKey === c.key ? "text-gray-900" : "text-gray-500"}
                  text-[11px]`}
              >
                {c.label}
                {sortKey === c.key && !c.ratio && (
                  <span className="ml-0.5">{sortDir === "desc" ? "↓" : "↑"}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const isMe = row.name === selectedUser;
            return (
              <tr
                key={row.name}
                onClick={() => onSelectUser(row.name)}
                className={`border-b border-gray-100 cursor-pointer transition-colors
                  ${isMe ? "bg-amber-50 hover:bg-amber-100" : i % 2 === 0 ? "bg-white hover:bg-orange-50" : "bg-gray-50/40 hover:bg-orange-50"}`}
              >
                <td className="px-3 py-2 font-medium text-gray-800 whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13px]">🛡</span>
                    <span className={isMe ? "text-[#f26522] font-semibold" : "text-gray-800"}>
                      {row.name}{isMe ? " (You)" : ""}
                    </span>
                  </div>
                </td>

                {/* Comm */}
                <Td val={row.Texts}  />
                <Td val={row.Emails} />
                <Td val={row.Calls}  />

                {/* Rel */}
                <Td val={row["New Relationships"]}      green />
                <Td val={row["Upgraded Relationships"]} green />

                {/* Deal */}
                <Td val={row.openedDeals}    />
                <Td val={row.reopenDeals}    />
                <td className="px-2 py-2 text-center text-gray-600">{row.rnRatio}</td>
                <Td val={row["Offers Sent"]}    />
                <Td val={row["In Negotiation"]} />
                <Td val={row.Accepted}          />
                <Td val={row.Acquired} highlight />

                <td className="px-2 py-2 text-center text-gray-500 text-[11px] whitespace-nowrap">
                  {fmtTime(row["Time Spent"])}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Td({ val, green, highlight }) {
  const cls =
    highlight && val > 0 ? "text-green-600 font-semibold" :
    green     && val > 0 ? "text-green-500" :
    val > 0              ? "text-gray-700"  :
                           "text-gray-300";
  return (
    <td className={`px-2 py-2 text-center text-[12px] ${cls}`}>
      {val ?? 0}
    </td>
  );
}
