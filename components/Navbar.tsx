const navLinks = [
  { label: "Work", active: false },
  { label: "About", active: true },
  { label: "Journal", active: false },
  { label: "Contact", active: false },
];

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 120px",
        height: "72px",
        borderBottom: "1px solid #EAE5DC",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-dm-serif), serif",
          fontSize: "20px",
          color: "#1C1917",
          letterSpacing: "-0.02em",
          lineHeight: "24px",
        }}
      >
        Studio
      </span>
      <div style={{ display: "flex", gap: "36px" }}>
        {navLinks.map(({ label, active }) => (
          <a
            key={label}
            href="#"
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "14px",
              fontWeight: active ? 500 : 400,
              color: active ? "#1C1917" : "#78716C",
              lineHeight: "18px",
              textDecoration: "none",
            }}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
