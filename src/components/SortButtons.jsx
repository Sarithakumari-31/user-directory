export default function SortButtons({ sort, onSort }) {
  const btn = (key, label) => (
    <button
      onClick={() => onSort(key)}
      style={{
        background: sort.key === key ? "#e8ff47" : "#111",
        color:      sort.key === key ? "#000"    : "#6b6b80",
        border: "1px solid #2a2a32",
        padding: "10px 16px", cursor: "pointer",
        fontFamily: "monospace", fontSize: 11
      }}
    >
      {label} {sort.key === key ? (sort.dir === "asc" ? "↑" : "↓") : ""}
    </button>
  );

  return (
    <div style={{ display: "flex", gap: 1 }}>
      {btn("name",    "Name")}
      {btn("company", "Company")}
    </div>
  );
}