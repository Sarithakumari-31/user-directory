export default function UserDetail({ user, onBack }) {
  return (
    <div>
      <button onClick={onBack} style={{ background: "none", border: "1px solid #2a2a32", color: "#6b6b80", padding: "10px 16px", cursor: "pointer", fontFamily: "monospace", marginBottom: 40 }}>
        ← Back
      </button>

      <h1 style={{ fontFamily: "sans-serif", fontSize: 40, fontWeight: 800, marginBottom: 4 }}>{user.name}</h1>
      <p style={{ color: "#6b6b80", marginBottom: 40 }}>@{user.username}</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 2 }}>
        <InfoCard title="Contact">
          <Field label="Email"   value={user.email} />
          <Field label="Phone"   value={user.phone} />
          <Field label="Website" value={user.website} />
        </InfoCard>

        <InfoCard title="Address">
          <Field label="Street"  value={`${user.address.street}, ${user.address.suite}`} />
          <Field label="City"    value={user.address.city} />
          <Field label="Zipcode" value={user.address.zipcode} />
        </InfoCard>

        <InfoCard title="Company">
          <Field label="Name"         value={user.company.name} />
          <Field label="Catch Phrase" value={user.company.catchPhrase} />
          <Field label="Business"     value={user.company.bs} />
        </InfoCard>
      </div>
    </div>
  );
}

function InfoCard({ title, children }) {
  return (
    <div style={{ background: "#111114", border: "1px solid #2a2a32", padding: 24 }}>
      <p style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#6b6b80", marginBottom: 16 }}>{title}</p>
      {children}
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <p style={{ fontSize: 10, color: "#3a3a48", marginBottom: 3 }}>{label}</p>
      <p style={{ fontSize: 14 }}>{value}</p>
    </div>
  );
}