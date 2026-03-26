export default function Header() {
  return (
    <header style={{ borderBottom: "1px solid #2a2a32", padding: "0 40px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 800, fontSize: 18 }}>
        Buyer<span style={{ color: "#e8ff47" }}>ForeSight</span>
      </div>
      <span style={{ fontSize: 11, color: "#6b6b80" }}>Live — JSONPlaceholder API</span>
    </header>
  );
}