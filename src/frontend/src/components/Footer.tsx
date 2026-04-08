import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Youtube } from "lucide-react";

const PinterestIcon = ({ size = 16 }: { size?: number }) => (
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

const TikTokIcon = ({ size = 16 }: { size?: number }) => (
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

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const socials = [
    {
      icon: <Instagram size={16} />,
      href: "https://www.instagram.com/moazine304/?utm_source=ig_web_button_share_sheet",
      label: "Instagram",
    },
    {
      icon: <Twitter size={16} />,
      href: "https://x.com/MOAZINE304?s=20",
      label: "Twitter / X",
    },
    {
      icon: <TikTokIcon size={16} />,
      href: "https://www.tiktok.com/@moazine304?_r=1&_t=ZN-957vdTA3kLW",
      label: "TikTok",
    },
    {
      icon: <PinterestIcon size={16} />,
      href: "https://pin.it/ukQzMJ74d",
      label: "Pinterest",
    },
    {
      icon: <Youtube size={16} />,
      href: "https://www.youtube.com/@moaincrisis",
      label: "YouTube",
    },
  ];

  return (
    <footer
      style={{
        textAlign: "center",
        padding: "50px 40px 40px",
        borderTop: "1px solid rgba(190,170,210,0.2)",
        marginTop: 80,
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ display: "inline-block", marginBottom: 16 }}>
        <img
          src="/assets/generated/moazine-logo-transparent.png"
          alt="MoAzine"
          style={{ height: 48, width: "auto", objectFit: "contain" }}
        />
      </Link>

      {/* Tagline */}
      <p
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontStyle: "italic",
          fontSize: 18,
          color: "#5c5c5c",
          marginBottom: 8,
        }}
      >
        Tomorrow × Together
      </p>

      {/* Nav links */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 24,
          marginBottom: 20,
        }}
      >
        {[
          ["Home", "/"],
          ["Issues", "/issues"],
          ["About", "/about"],
        ].map(([label, path]) => (
          <Link
            key={path}
            to={path}
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#8a8a8a",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Social icons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 10,
          marginBottom: 28,
        }}
      >
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            style={{
              width: 36,
              height: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.55)",
              border: "1px solid rgba(190,170,210,0.3)",
              color: "#8a8a8a",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#cc8098";
              (e.currentTarget as HTMLElement).style.background =
                "rgba(204,128,152,0.1)";
              (e.currentTarget as HTMLElement).style.borderColor =
                "rgba(204,128,152,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#8a8a8a";
              (e.currentTarget as HTMLElement).style.background =
                "rgba(255,255,255,0.55)";
              (e.currentTarget as HTMLElement).style.borderColor =
                "rgba(190,170,210,0.3)";
            }}
          >
            {s.icon}
          </a>
        ))}
      </div>

      {/* Divider */}
      <div
        style={{
          width: 48,
          height: 2,
          background: "linear-gradient(to right, #f5c842, #cc8098)",
          borderRadius: 2,
          margin: "0 auto 20px",
        }}
      />

      {/* Copyright */}
      <p
        style={{
          fontSize: 12,
          color: "#8a8a8a",
          letterSpacing: "0.08em",
          lineHeight: 1.9,
        }}
      >
        © {year}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#cc8098", textDecoration: "none" }}
        >
          Built with ♥ using caffeine.ai
        </a>
      </p>
    </footer>
  );
}
