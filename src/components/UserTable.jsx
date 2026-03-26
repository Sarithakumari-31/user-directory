export default function UserTable({ users, loading, onSelect }) {
  if (loading) return <p style={{ color: "#6b6b80", padding: 40 }}>Loading...</p>;

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ background: "#18181d", borderBottom: "1px solid #2a2a32" }}>
          {["#", "Name", "Email", "Phone", "Company"].map(h => (
            <th key={h} style={{ textAlign: "left", padding: "14px 20px", fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#6b6b80" }}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr><td colSpan={5} style={{ padding: 60, textAlign: "center", color: "#6b6b80" }}>No users found.</td></tr>
        ) : (
          users.map((user, i) => (
            <tr
              key={user.id}
              onClick={() => onSelect(user)}
              style={{ borderBottom: "1px solid #2a2a32", cursor: "pointer" }}
              onMouseEnter={e => e.currentTarget.style.background = "#1c1c22"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <td style={{ padding: "16px 20px", color: "#3a3a48", fontSize: 11 }}>{i + 1}</td>
              <td style={{ padding: "16px 20px" }}>{user.name}</td>
              <td style={{ padding: "16px 20px", color: "#47ffe8" }}>{user.email}</td>
              <td style={{ padding: "16px 20px", color: "#6b6b80" }}>{user.phone}</td>
              <td style={{ padding: "16px 20px" }}>
                <span style={{ background: "#18181d", border: "1px solid #2a2a32", padding: "3px 10px", borderRadius: 20, fontSize: 11, color: "#6b6b80" }}>
                  {user.company.name}
                </span>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}