export default function Hero() {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "72px 120px 64px",
        gap: "20px",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "11px",
          fontWeight: 600,
          color: "#C5A882",
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          lineHeight: "14px",
        }}
      >
        Our People
      </span>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-dm-serif), serif",
            fontSize: "80px",
            fontWeight: 400,
            color: "#1C1917",
            lineHeight: "88px",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Meet the
          <br />
          team.
        </h1>

        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "16px",
            fontWeight: 300,
            color: "#78716C",
            lineHeight: "26px",
            maxWidth: "320px",
            textAlign: "right",
            margin: 0,
          }}
        >
          We&apos;re a small, focused group of designers and strategists who
          believe great work comes from genuine collaboration.
        </p>
      </div>

      <div
        style={{
          width: "100%",
          height: "1px",
          backgroundColor: "#C5A882",
          marginTop: "8px",
          flexShrink: 0,
        }}
      />
    </section>
  );
}
