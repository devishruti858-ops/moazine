import { Link, useRouterState } from "@tanstack/react-router";
import { ExternalLink, Instagram, Twitter, Youtube } from "lucide-react";
import type { SocialLink } from "../types";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Issues", to: "/issues" },
  { label: "About", to: "/about" },
];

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

const ICON_MAP: Record<string, React.ReactNode> = {
  instagram: <Instagram size={15} />,
  twitter: <Twitter size={15} />,
  x: <Twitter size={15} />,
  tiktok: <TikTokIcon size={15} />,
  pinterest: <PinterestIcon size={15} />,
  youtube: <Youtube size={15} />,
};

const DEFAULT_SOCIAL_LINKS = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/moazine304/?utm_source=ig_web_button_share_sheet",
  },
  { name: "Twitter", url: "https://x.com/MOAZINE304?s=20" },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@moazine304?_r=1&_t=ZN-957vdTA3kLW",
  },
  { name: "Pinterest", url: "https://pin.it/ukQzMJ74d" },
  { name: "YouTube", url: "https://www.youtube.com/@moaincrisis" },
];

function getSocialIcon(name: string) {
  return ICON_MAP[name.toLowerCase()] ?? <ExternalLink size={15} />;
}

interface HeaderProps {
  socialLinks?: SocialLink[];
}

export default function Header({ socialLinks = [] }: HeaderProps) {
  const links = socialLinks.length > 0 ? socialLinks : DEFAULT_SOCIAL_LINKS;
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: 68,
        background: "rgba(253,251,247,0.72)",
        backdropFilter: "blur(18px) saturate(160%)",
        WebkitBackdropFilter: "blur(18px) saturate(160%)",
        borderBottom: "1px solid rgba(255,255,255,0.55)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {/* Nav Links */}
        <nav
          aria-label="Main navigation"
          style={{ display: "flex", alignItems: "center", gap: 4 }}
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              currentPath === link.to ||
              (link.to !== "/" && currentPath.startsWith(link.to));
            return (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 11,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: isActive ? "#cc8098" : "#5c5c5c",
                  background: isActive
                    ? "rgba(204,128,152,0.12)"
                    : "transparent",
                  padding: "6px 14px",
                  borderRadius: 50,
                  textDecoration: "none",
                  transition: "color 0.2s, background 0.2s",
                  fontWeight: 400,
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(204,128,152,0.08)";
                    (e.currentTarget as HTMLElement).style.color = "#cc8098";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.background =
                      "transparent";
                    (e.currentTarget as HTMLElement).style.color = "#5c5c5c";
                  }
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Logo + blinking dot */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexShrink: 0,
          }}
        >
          <img
            src="/assets/generated/moazine-logo-transparent.png"
            alt="MoAzine"
            style={{
              height: 42,
              width: "auto",
              objectFit: "contain",
              transition: "transform 0.25s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform =
                "rotate(-2deg) scale(1.04)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "none";
            }}
          />
          <span className="blink-dot" />
        </Link>

        {/* Social Icons */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {links.slice(0, 5).map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="nav.social.link"
              aria-label={link.name}
              style={{
                width: 32,
                height: 32,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.55)",
                border: "1px solid rgba(190,170,210,0.25)",
                color: "#5c5c5c",
                transition: "background 0.2s, color 0.2s, transform 0.2s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background =
                  "rgba(204,128,152,0.15)";
                (e.currentTarget as HTMLElement).style.color = "#cc8098";
                (e.currentTarget as HTMLElement).style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background =
                  "rgba(255,255,255,0.55)";
                (e.currentTarget as HTMLElement).style.color = "#5c5c5c";
                (e.currentTarget as HTMLElement).style.transform = "none";
              }}
            >
              {getSocialIcon(link.name)}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
