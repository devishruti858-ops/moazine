import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import SocialLinkButton from "../components/SocialLinkButton";
import ZineCard from "../components/ZineCard";
import { useGetAllSocialLinks, useListZines } from "../hooks/useQueries";

const ORBIT_STARS = [
  { x: "12%", y: "22%", size: 14, color: "#f5c842", dur: 3.2, delay: 0 },
  { x: "82%", y: "14%", size: 10, color: "#cc8098", dur: 4.1, delay: 0.6 },
  { x: "72%", y: "76%", size: 12, color: "#7da0c4", dur: 3.7, delay: 1.2 },
  { x: "22%", y: "80%", size: 8, color: "#b8aed4", dur: 5.0, delay: 1.8 },
  { x: "90%", y: "50%", size: 9, color: "#a8e6c8", dur: 4.4, delay: 0.9 },
  { x: "8%", y: "60%", size: 7, color: "#f5c842", dur: 3.0, delay: 2.2 },
  { x: "55%", y: "8%", size: 11, color: "#cc8098", dur: 3.8, delay: 0.3 },
  { x: "40%", y: "90%", size: 9, color: "#8daa7a", dur: 4.6, delay: 1.5 },
];

export default function Home() {
  const { data: zines = [] } = useListZines();
  const { data: socialLinks = [] } = useGetAllSocialLinks();

  const latestZines = zines.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col" style={{ paddingTop: 68 }}>
      <Header socialLinks={socialLinks} />

      <main className="flex-1">
        {/* ── Hero ── */}
        <section
          style={{
            position: "relative",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* Orbiting rings */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
              overflow: "hidden",
            }}
          >
            {/* Ring 1 — 320px */}
            <div
              style={{
                position: "absolute",
                width: 320,
                height: 320,
                borderRadius: "50%",
                border: "1.5px dashed rgba(184,174,212,0.45)",
                top: "50%",
                left: "50%",
                animation: "orbit-spin 20s linear infinite",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#f5c842",
                  top: -4,
                  left: "calc(50% - 4px)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#cc8098",
                  bottom: -3,
                  left: "calc(30% - 3px)",
                }}
              />
            </div>

            {/* Ring 2 — 480px */}
            <div
              style={{
                position: "absolute",
                width: 480,
                height: 480,
                borderRadius: "50%",
                border: "1.5px dashed rgba(125,160,196,0.3)",
                top: "50%",
                left: "50%",
                animation: "orbit-spin-rev 30s linear infinite",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#7da0c4",
                  top: -4,
                  left: "calc(50% - 4px)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#a8e6c8",
                  bottom: "calc(15% - 3.5px)",
                  right: -3.5,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "#b8aed4",
                  top: "calc(50% - 2.5px)",
                  left: -2.5,
                }}
              />
            </div>

            {/* Ring 3 — 620px */}
            <div
              style={{
                position: "absolute",
                width: 620,
                height: 620,
                borderRadius: "50%",
                border: "1.5px dashed rgba(245,200,66,0.22)",
                top: "50%",
                left: "50%",
                animation: "orbit-spin 45s linear infinite",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#b8aed4",
                  top: -3.5,
                  left: "calc(50% - 3.5px)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#f5c842",
                  bottom: "calc(20% - 3px)",
                  left: -3,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "#cc8098",
                  top: "calc(25% - 2.5px)",
                  right: -2.5,
                }}
              />
            </div>
          </div>

          {/* Scattered stars */}
          {ORBIT_STARS.map((star, i) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: decorative stars
              key={i}
              aria-hidden="true"
              style={{
                position: "absolute",
                left: star.x,
                top: star.y,
                fontSize: star.size,
                color: star.color,
                animation: `twinkle ${star.dur}s ${star.delay}s ease-in-out infinite`,
                pointerEvents: "none",
                userSelect: "none",
                lineHeight: 1,
              }}
            >
              ✦
            </div>
          ))}

          {/* Hero content */}
          <div
            style={{
              position: "relative",
              zIndex: 2,
              textAlign: "center",
              padding: "0 24px",
              maxWidth: 640,
            }}
          >
            <motion.img
              src="/assets/generated/moazine-logo-transparent.png"
              alt="MoAzine"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              style={{
                width: "min(480px, 78vw)",
                height: "auto",
                margin: "0 auto 28px",
                display: "block",
                filter: "drop-shadow(0 6px 28px rgba(180,150,200,0.25))",
              }}
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <h1
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "clamp(28px, 5vw, 52px)",
                  fontWeight: 400,
                  color: "#5c5c5c",
                  margin: "0 0 32px",
                  lineHeight: 1.2,
                }}
              >
                Tomorrow × Together
              </h1>

              <div
                style={{
                  display: "flex",
                  gap: 12,
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <Link
                  to="/issues"
                  data-ocid="hero.primary_button"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "linear-gradient(135deg, #cc8098, #b8aed4)",
                    color: "#fff",
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    padding: "13px 28px",
                    borderRadius: 50,
                    textDecoration: "none",
                    transition: "opacity 0.2s, transform 0.2s",
                    boxShadow: "0 8px 24px rgba(204,128,152,0.3)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.opacity = "0.88";
                    (e.currentTarget as HTMLElement).style.transform =
                      "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.opacity = "1";
                    (e.currentTarget as HTMLElement).style.transform = "none";
                  }}
                >
                  Explore Issues ✦
                </Link>

                <Link
                  to="/about"
                  data-ocid="hero.secondary_button"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "rgba(255,255,255,0.55)",
                    border: "1px solid rgba(204,128,152,0.4)",
                    color: "#cc8098",
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    padding: "13px 28px",
                    borderRadius: 50,
                    textDecoration: "none",
                    backdropFilter: "blur(8px)",
                    transition: "background 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(204,128,152,0.08)";
                    (e.currentTarget as HTMLElement).style.transform =
                      "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(255,255,255,0.55)";
                    (e.currentTarget as HTMLElement).style.transform = "none";
                  }}
                >
                  About Us
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Latest Issues ── */}
        <section
          style={{ padding: "80px 24px", maxWidth: 1200, margin: "0 auto" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: "center", marginBottom: 48 }}
          >
            <p className="eyebrow" style={{ marginBottom: 10 }}>
              The Archive
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(30px, 4vw, 48px)",
                fontWeight: 400,
                color: "#1e1e1e",
                margin: "0 0 16px",
              }}
            >
              Latest{" "}
              <em style={{ fontStyle: "italic", color: "#cc8098" }}>Issues</em>
            </h2>
            <div className="gradient-rule" style={{ margin: "0 auto" }} />
          </motion.div>

          {latestZines.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                gap: 24,
              }}
            >
              {latestZines.map(([id, zine], i) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                >
                  <ZineCard id={id} zine={zine} index={i} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div
              data-ocid="zines.empty_state"
              style={{
                textAlign: "center",
                padding: "64px 24px",
                borderRadius: 24,
                background: "rgba(255,255,255,0.55)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.8)",
              }}
            >
              <p style={{ fontSize: 40, marginBottom: 12 }}>✦</p>
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: 20,
                  color: "#5c5c5c",
                }}
              >
                First issue coming soon!
              </p>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 14,
                  color: "#8a8a8a",
                  marginTop: 6,
                }}
              >
                Stay tuned for something beautiful.
              </p>
            </div>
          )}

          {latestZines.length > 0 && (
            <div style={{ textAlign: "center", marginTop: 36 }}>
              <Link
                to="/issues"
                data-ocid="home.view_all.button"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(255,255,255,0.55)",
                  border: "1px solid rgba(204,128,152,0.4)",
                  color: "#cc8098",
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  padding: "11px 24px",
                  borderRadius: 50,
                  textDecoration: "none",
                  backdropFilter: "blur(8px)",
                }}
              >
                View All Issues
              </Link>
            </div>
          )}
        </section>

        {/* ── Social Links ── */}
        {socialLinks.length > 0 && (
          <section
            style={{
              padding: "60px 24px",
              background: "rgba(255,255,255,0.25)",
              backdropFilter: "blur(8px)",
            }}
          >
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: 36 }}>
                <p className="eyebrow" style={{ marginBottom: 10 }}>
                  Follow Along
                </p>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "clamp(24px, 3vw, 36px)",
                    fontWeight: 400,
                    color: "#1e1e1e",
                    margin: 0,
                  }}
                >
                  Find Us <em style={{ color: "#cc8098" }}>Online</em>
                </h3>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
                  gap: 14,
                }}
              >
                {socialLinks.map((link) => (
                  <SocialLinkButton
                    key={link.name}
                    name={link.name}
                    url={link.url}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── About snippet ── */}
        <section
          style={{ padding: "80px 24px", maxWidth: 800, margin: "0 auto" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              background: "rgba(255,255,255,0.62)",
              border: "1px solid rgba(255,255,255,0.88)",
              borderRadius: 26,
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              padding: "48px 40px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: 32,
                color: "#cc8098",
                marginBottom: 16,
              }}
            >
              ✦
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(22px, 3vw, 32px)",
                fontWeight: 400,
                color: "#1e1e1e",
                marginBottom: 16,
              }}
            >
              A Space for Every Voice
            </h2>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 15,
                color: "#5c5c5c",
                lineHeight: 1.8,
                maxWidth: 520,
                margin: "0 auto 24px",
              }}
            >
              MoAzine is an independent publication created for artists,
              writers, and dreamers. We believe every story deserves to be told
              — beautifully, boldly, and honestly.
            </p>
            <Link
              to="/about"
              data-ocid="home.about.button"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                color: "#cc8098",
                fontFamily: "'Jost', sans-serif",
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "gap 0.2s",
              }}
            >
              Our Story →
            </Link>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
