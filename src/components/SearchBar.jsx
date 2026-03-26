export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search by name or email..."
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{ padding: "10px 14px", width: "100%", background: "#111", border: "1px solid #2a2a32", color: "#e8e8f0", borderRadius: 2 }}
    />
  );
}