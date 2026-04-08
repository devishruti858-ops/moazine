import {
  ExternalLink,
  Facebook,
  Globe,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";

const PinterestIcon = ({ size = 22 }: { size?: number }) => (
  <svg
    role="img"
    aria-label="Pinterest"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
);

const TikTokIcon = ({ size = 22 }: { size?: number }) => (
  <svg
    role="img"
    aria-label="TikTok"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
  </svg>
);

const PLATFORM_CONFIG: Record<
  string,
  { color: string; bg: string; gradient: string }
> = {
  instagram: {
    color: "#E1306C",
    bg: "rgba(225,48,108,0.08)",
    gradient:
      "linear-gradient(135deg, rgba(240,148,51,0.15), rgba(225,48,108,0.15))",
  },
  twitter: {
    color: "#1DA1F2",
    bg: "rgba(29,161,242,0.08)",
    gradient:
      "linear-gradient(135deg, rgba(29,161,242,0.15), rgba(13,139,217,0.15))",
  },
  x: {
    color: "#1e1e1e",
    bg: "rgba(30,30,30,0.06)",
    gradient: "linear-gradient(135deg, rgba(30,30,30,0.1), rgba(60,60,60,0.1))",
  },
  tiktok: {
    color: "#010101",
    bg: "rgba(105,201,208,0.12)",
    gradient:
      "linear-gradient(135deg, rgba(105,201,208,0.15), rgba(238,29,82,0.12))",
  },
  pinterest: {
    color: "#E60023",
    bg: "rgba(230,0,35,0.08)",
    gradient:
      "linear-gradient(135deg, rgba(230,0,35,0.15), rgba(173,8,27,0.12))",
  },
  youtube: {
    color: "#FF0000",
    bg: "rgba(255,0,0,0.08)",
    gradient: "linear-gradient(135deg, rgba(255,0,0,0.14), rgba(204,0,0,0.12))",
  },
  newsletter: {
    color: "#f5c842",
    bg: "rgba(245,200,66,0.12)",
    gradient:
      "linear-gradient(135deg, rgba(245,200,66,0.18), rgba(240,160,80,0.15))",
  },
};

const ICON_MAP: Record<string, (size: number) => React.ReactNode> = {
  instagram: (s) => <Instagram size={s} />,
  twitter: (s) => <Twitter size={s} />,
  x: (s) => <Twitter size={s} />,
  tiktok: (s) => <TikTokIcon size={s} />,
  youtube: (s) => <Youtube size={s} />,
  pinterest: (s) => <PinterestIcon size={s} />,
  facebook: (s) => <Facebook size={s} />,
  website: (s) => <Globe size={s} />,
};

interface SocialLinkButtonProps {
  name: string;
  url: string;
  variant?: "card" | "pill";
  className?: string;
}

export default function SocialLinkButton({
  name,
  url,
  variant = "card",
  className = "",
}: SocialLinkButtonProps) {
  const key = name.toLowerCase();
  const config = PLATFORM_CONFIG[key] ?? {
    color: "#b8aed4",
    bg: "rgba(184,174,212,0.12)",
    gradient:
      "linear-gradient(135deg, rgba(184,174,212,0.18), rgba(125,160,196,0.15))",
  };
  const icon = ICON_MAP[key]?.(22) ?? <ExternalLink size={22} />;

  if (variant === "pill") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="social.link"
        className={className}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 18px",
          borderRadius: 50,
          background: "rgba(255,255,255,0.55)",
          border: "1px solid rgba(190,170,210,0.35)",
          color: config.color,
          fontFamily: "'Jost', sans-serif",
          fontSize: 13,
          fontWeight: 500,
          textDecoration: "none",
          transition: "all 0.2s",
        }}
      >
        {ICON_MAP[key]?.(14) ?? <ExternalLink size={14} />}
        {name}
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid="social.link"
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        padding: "28px 20px 24px",
        borderRadius: 22,
        background: "rgba(255,255,255,0.62)",
        border: "1px solid rgba(255,255,255,0.88)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        textDecoration: "none",
        transition:
          "transform 0.28s ease, box-shadow 0.28s ease, background 0.28s ease",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "translateY(-6px)";
        el.style.boxShadow = "0 16px 40px rgba(100,80,140,0.14)";
        el.style.background = config.gradient;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "none";
        el.style.boxShadow = "none";
        el.style.background = "rgba(255,255,255,0.62)";
      }}
    >
      {/* Icon circle */}
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: config.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: config.color,
        }}
      >
        {icon}
      </div>
      {/* Label */}
      <span
        style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 13,
          fontWeight: 500,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#5c5c5c",
        }}
      >
        {name}
      </span>
    </a>
  );
}
