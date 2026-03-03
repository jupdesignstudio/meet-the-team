import Image from "next/image";

interface TeamCardProps {
  name: string;
  role: string;
  photo?: string;
}

export default function TeamCard({ name, role, photo }: TeamCardProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "279px",
        flexShrink: 0,
      }}
    >
      {/* Photo */}
      <div
        style={{
          width: "279px",
          height: "320px",
          borderRadius: "4px",
          overflow: "hidden",
          backgroundColor: "#E8E2D9",
          flexShrink: 0,
          position: "relative",
        }}
      >
        {photo && (
          <Image
            src={photo}
            alt={`Photo of ${name}`}
            fill
            style={{ objectFit: "cover" }}
            sizes="279px"
          />
        )}
      </div>

      {/* Info */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          paddingTop: "16px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-dm-serif), serif",
            fontSize: "20px",
            color: "#1C1917",
            letterSpacing: "-0.01em",
            lineHeight: "24px",
          }}
        >
          {name}
        </span>
        <span
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "13px",
            color: "#78716C",
            letterSpacing: "0.04em",
            lineHeight: "16px",
          }}
        >
          {role}
        </span>
      </div>
    </div>
  );
}
