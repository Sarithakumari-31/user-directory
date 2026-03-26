import { useState, useMemo } from "react";
import { useUsers }    from "./hooks/useUsers";
import Header          from "./components/Header";
import SearchBar       from "./components/SearchBar";
import SortButtons     from "./components/SortButtons";
import UserTable       from "./components/UserTable";
import UserDetail      from "./components/UserDetail";

export default function App() {
  const { users, loading } = useUsers();
  const [search,   setSearch]   = useState("");
  const [sort,     setSort]     = useState({ key: null, dir: "asc" });
  const [selected, setSelected] = useState(null);

  const handleSort = (key) => {
    setSort(s =>
      s.key === key
        ? { key, dir: s.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );
  };

  // useMemo so filtering/sorting only re-runs when dependencies change
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return users
      .filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
      .sort((a, b) => {
        if (!sort.key) return 0;
        const va = sort.key === "name" ? a.name : a.company.name;
        const vb = sort.key === "name" ? b.name : b.company.name;
        return sort.dir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
      });
  }, [users, search, sort]);

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0b", color: "#e8e8f0" }}>
      <Header />
      <main style={{ maxWidth: 1400, margin: "0 auto", padding: 40 }}>
        {selected ? (
          <UserDetail user={selected} onBack={() => setSelected(null)} />
        ) : (
          <>
            <h1 style={{ fontFamily: "sans-serif", fontSize: 48, fontWeight: 800, marginBottom: 8 }}>
              User Directory
            </h1>
            <p style={{ color: "#6b6b80", marginBottom: 32 }}>Click a row to view full details</p>

            <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 240 }}>
                <SearchBar value={search} onChange={setSearch} />
              </div>
              <SortButtons sort={sort} onSort={handleSort} />
              <div style={{ padding: "10px 14px", background: "#111", border: "1px solid #2a2a32", fontSize: 11, color: "#6b6b80" }}>
                {filtered.length} / {users.length} users
              </div>
            </div>

            <div style={{ border: "1px solid #2a2a32", background: "#111114" }}>
              <UserTable users={filtered} loading={loading} onSelect={setSelected} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}