import type { Zine } from "../types";

interface ZineCardProps {
  id: string;
  zine: Zine;
  index?: number;
  onClick?: () => void;
}

const COVER_GRADIENTS = [
  "linear-gradient(170deg, #f5c842 0%, #f0a050 45%, #e8908a 100%)",
  "linear-gradient(170deg, #7da0c4 0%, #9a8ec8 50%, #cc8098 100%)",
  "linear-gradient(170deg, #c8d8e8 0%, #b8aed4 50%, #e0d4f0 100%)",
  "linear-gradient(170deg, #a8e6c8 0%, #7da0c4 45%, #b8aed4 100%)",
];

const ISSUE_LABELS = [
  "Golden Hour",
  "Blue Hour",
  "Blank in the Meantime",
  "New Issue",
];

export default function ZineCard({
  id: _id,
  zine,
  index = 0,
  onClick,
}: ZineCardProps) {
  const coverUrl = zine.coverImage?.getDirectURL?.();
  const gradient = COVER_GRADIENTS[index % COVER_GRADIENTS.length];
  const issueLabel = ISSUE_LABELS[index % ISSUE_LABELS.length];

  return (
    <button
      type="button"
      data-ocid={`zine.item.${index + 1}`}
      onClick={onClick}
      aria-label={`Open ${zine.title || "zine"} flipbook`}
      style={{
        cursor: "pointer",
        position: "relative",
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: "0 8px 32px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.1)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        aspectRatio: "9 / 14",
        background: coverUrl ? "transparent" : gradient,
        padding: 0,
        border: "none",
        width: "100%",
        display: "block",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 16px 48px rgba(0,0,0,0.28), 0 4px 16px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "scale(1)";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 8px 32px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.1)";
      }}
    >
      {/* Cover image or gradient fill */}
      {coverUrl ? (
        <img
          src={coverUrl}
          alt={zine.title}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: gradient,
          }}
        />
      )}

      {/* Grain texture overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
          pointerEvents: "none",
        }}
      />

      {/* Issue number badge — top left */}
      <div
        style={{
          position: "absolute",
          top: 12,
          left: 12,
          background: "rgba(253,251,247,0.88)",
          backdropFilter: "blur(8px)",
          borderRadius: 50,
          padding: "3px 12px",
          fontSize: 10,
          fontFamily: "'Jost', sans-serif",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#5c5c5c",
          fontWeight: 600,
          zIndex: 2,
        }}
      >
        Issue #{index + 1}
      </div>

      {/* Bottom gradient overlay + title */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.38) 55%, transparent 100%)",
          padding: "48px 16px 16px",
          zIndex: 2,
        }}
      >
        <p
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: "italic",
            fontSize: 18,
            fontWeight: 400,
            color: "rgba(255,255,255,0.97)",
            margin: "0 0 6px",
            lineHeight: 1.25,
            textShadow: "0 1px 8px rgba(0,0,0,0.4)",
          }}
        >
          {zine.title || issueLabel}
        </p>
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.65)",
            margin: 0,
          }}
        >
          Click to open ✦
        </p>
      </div>
    </button>
  );
}
