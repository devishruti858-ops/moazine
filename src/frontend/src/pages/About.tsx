import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useGetAboutPage, useGetAllSocialLinks } from "../hooks/useQueries";

const DEFAULT_ABOUT = `MOAzine is a fanmade-zine collective born from the love of Tomorrow X Together — and also a frustration at the increased use of ai to suppress human creativity. We want this to be a creative outlet for moas using their varied skill sets — from art, covers, photography and basic human skills.

We believe that every voice matters — whether you're a seasoned artist, a first-time writer, or someone who just wants to share something they love. Our pages are filled with illustrations, writing, photography, and everything in between.

Every issue is a love letter to creativity. We collaborate with artists from around the world, celebrating diversity in style, perspective, and medium.

Join us on this dreamy journey — submit your work, follow our socials, and be part of the MOAzine family.`;

const TAGS = [
  "illustration",
  "poetry",
  "photography",
  "identity",
  "nostalgia",
  "collage",
  "fashion",
  "music",
  "film",
  "nature",
  "queer art",
  "diaspora",
  "tenderness",
  "diy",
  "zine culture",
  "feminism",
  "youth",
  "community",
  "activism",
  "dreamscape",
  "analogue",
  "soft living",
  "editorial",
  "print",
  "colour theory",
];

const TEAM = [
  {
    name: "Moa",
    role: "Founder & Creative Director",
    bio: "The heart behind MoAzine. Dreamer, maker, and relentless collector of beautiful things.",
    initials: "M",
    color: "#f5e07a",
  },
  {
    name: "Editorial Team",
    role: "Writers & Editors",
    bio: "A rotating constellation of writers who shape the voice of each issue.",
    initials: "E",
    color: "#e8a0b8",
  },
  {
    name: "Visual Contributors",
    role: "Artists & Photographers",
    bio: "Global artists who lend their eye and hand to every spread.",
    initials: "V",
    color: "#c4aee0",
  },
  {
    name: "Community",
    role: "Readers & Submitters",
    bio: "You. The readers, zine-lovers, and dreamers who make this all worth it.",
    initials: "C",
    color: "#8db4d8",
  },
];

// All 12 moodboard tiles — individual photos in attachment order
const PHOTO_TILES = [
  "/assets/whatsapp_image_2026-03-31_at_11.38.16_am-019d4284-e205-77e4-b91f-bfa911528641.jpeg",
  "/assets/whatsapp_image_2026-03-31_at_11.37.43_am-019d4284-e256-711c-a793-4a9710e1e03d.jpeg",
  "/assets/whatsapp_image_2026-03-31_at_11.38.04_am-019d4284-e3d3-710d-bc32-d538e96df899.jpeg",
  "/assets/whatsapp_image_2026-03-31_at_11.44.26_am-019d428c-17cf-7693-b106-49617cace28d.jpeg",
  "/assets/whatsapp_image_2026-03-31_at_11.44.20_am-019d428c-18da-7218-b70e-8a7e74f8f336.jpeg",
  "/assets/whatsapp_image_2026-03-31_at_11.42.48_am-019d428c-1927-74ea-abf1-6697a7f08208.jpeg",
  "/assets/whatsapp_image_2026-03-31_at_11.43.29_am-019d428c-1a04-72e9-b58c-b0ee4a14aa98.jpeg",
  "/assets/whatsapp_image_2026-03-31_at_11.43.17_am-019d428c-19a6-72bb-b44c-beec7f6c071f.jpeg",
  "/assets/whatsapp_image_2026-03-31_at_11.44.14_am-019d428c-19bc-76ab-8921-5451bfb5423f.jpeg",
  "/assets/whatsapp_image_2026-03-31_at_11.43.47_am-019d428c-19e2-7779-bab6-1bf793624895.jpeg",
  "/assets/whatsapp_image_2026-03-31_at_1.34.09_am-019d4264-7cbd-74af-aad3-1cce4dddfd32.jpeg",
  "/assets/whatsapp_image_2026-03-31_at_1.34.09_am-019d4276-b82c-7216-894c-77cbb682d9e7.jpeg",
];

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e"];
const TAG_BG_CYCLE = [
  "rgba(245,200,66,0.15)",
  "rgba(204,128,152,0.15)",
  "rgba(125,160,196,0.15)",
  "rgba(168,230,200,0.18)",
  "rgba(184,174,212,0.15)",
];

export default function About() {
  const { data: aboutText, isLoading } = useGetAboutPage();
  const { data: socialLinks = [] } = useGetAllSocialLinks();

  const text = aboutText || DEFAULT_ABOUT;
  const paragraphs = text.split("\n\n");

  return (
    <div className="min-h-screen flex flex-col" style={{ paddingTop: 68 }}>
      <Header socialLinks={socialLinks} />

      <main className="flex-1">
        {/* Hero */}
        <section style={{ padding: "72px 24px 48px", textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/assets/generated/moazine-logo-transparent.png"
              alt="MoAzine"
              style={{
                height: 72,
                width: "auto",
                margin: "0 auto 24px",
                display: "block",
                objectFit: "contain",
              }}
            />
            <p className="eyebrow" style={{ marginBottom: 12 }}>
              Who We Are
            </p>
            <h1
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(32px, 5vw, 56px)",
                fontWeight: 400,
                color: "#1e1e1e",
                margin: "0 0 12px",
              }}
            >
              About <em style={{ color: "#cc8098" }}>MoAzine</em>
            </h1>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 16,
                color: "#8a8a8a",
                maxWidth: 400,
                margin: "0 auto",
              }}
            >
              A dreamy space for art, words, and wonder.
            </p>
          </motion.div>
        </section>

        {/* Split layout */}
        <section
          style={{
            padding: "20px 24px 60px",
            maxWidth: 1200,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 40,
              alignItems: "start",
            }}
          >
            {/* Left: editorial text */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                background: "rgba(255,255,255,0.62)",
                border: "1px solid rgba(255,255,255,0.88)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                borderRadius: 24,
                padding: "36px 36px 40px",
              }}
            >
              <p className="eyebrow" style={{ marginBottom: 14 }}>
                Our Story
              </p>
              {isLoading ? (
                <div
                  data-ocid="about.loading_state"
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  {SKELETON_KEYS.map((key) => (
                    <Skeleton key={key} className="h-4 w-full" />
                  ))}
                </div>
              ) : (
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 18 }}
                >
                  {paragraphs.map((para) => (
                    <p
                      key={para.slice(0, 40)}
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontStyle: "italic",
                        fontSize: 15,
                        lineHeight: 1.85,
                        color: "#5c5c5c",
                        margin: 0,
                      }}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              )}
              <p
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: 28,
                  color: "rgba(204,128,152,0.3)",
                  marginTop: 28,
                  lineHeight: 1,
                }}
              >
                ✦
              </p>
            </motion.div>

            {/* Right: moodboard — 3-col × 4-row display grid */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ position: "sticky", top: 88 }}
            >
              <p className="eyebrow" style={{ marginBottom: 16 }}>
                Moodboard
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gridTemplateRows: "repeat(4, 90px)",
                  gap: 8,
                }}
              >
                {PHOTO_TILES.map((src, i) => (
                  <motion.div
                    key={src}
                    initial={{ opacity: 0, scale: 0.88 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.04 * i, duration: 0.35 }}
                    whileHover={{ scale: 1.06, zIndex: 2 }}
                    style={{
                      backgroundImage: `url("${src}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center center",
                      backgroundRepeat: "no-repeat",
                      borderRadius: 12,
                      border: "1px solid rgba(255,255,255,0.6)",
                      boxShadow: "0 2px 12px rgba(100,80,140,0.10)",
                      position: "relative",
                      overflow: "hidden",
                      cursor: "default",
                      transition: "transform 0.25s ease, box-shadow 0.25s ease",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Tag Cloud */}
        <section
          style={{
            padding: "60px 24px",
            maxWidth: 900,
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow" style={{ marginBottom: 12 }}>
              Themes
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(24px, 3.5vw, 40px)",
                fontWeight: 400,
                color: "#1e1e1e",
                marginBottom: 32,
              }}
            >
              What lives in <em style={{ color: "#cc8098" }}>these pages</em>
            </h2>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                justifyContent: "center",
              }}
            >
              {TAGS.map((tag, i) => {
                const sizes = [13, 15, 17, 13, 15];
                const size = sizes[i % sizes.length];
                return (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.025 * i, duration: 0.3 }}
                    style={{
                      fontSize: size,
                      background: "rgba(255,255,255,0.65)",
                      border: "1px solid rgba(190,170,210,0.35)",
                      borderRadius: 50,
                      padding: "6px 16px",
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 400,
                      color: "#5c5c5c",
                      cursor: "default",
                      transition: "transform 0.2s, background 0.2s",
                      backdropFilter: "blur(6px)",
                    }}
                    whileHover={{
                      scale: 1.06,
                      backgroundColor: TAG_BG_CYCLE[i % TAG_BG_CYCLE.length],
                    }}
                  >
                    #{tag}
                  </motion.span>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* Team */}
        <section
          style={{
            padding: "60px 24px 80px",
            maxWidth: 1100,
            margin: "0 auto",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: "center", marginBottom: 40 }}
          >
            <p className="eyebrow" style={{ marginBottom: 12 }}>
              The People
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(24px, 3.5vw, 40px)",
                fontWeight: 400,
                color: "#1e1e1e",
                margin: 0,
              }}
            >
              Behind every <em style={{ color: "#cc8098" }}>issue</em>
            </h2>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 20,
            }}
          >
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.45 }}
                style={{
                  background: "rgba(255,255,255,0.62)",
                  border: "1px solid rgba(255,255,255,0.88)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  borderRadius: 22,
                  padding: "28px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  transition: "transform 0.28s ease, box-shadow 0.28s ease",
                }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 16px 40px rgba(100,80,140,0.12)",
                }}
              >
                {/* Avatar */}
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: member.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: 600,
                    color: "rgba(30,30,30,0.6)",
                  }}
                >
                  {member.initials}
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontStyle: "italic",
                      fontSize: 18,
                      fontWeight: 400,
                      color: "#1e1e1e",
                      margin: "0 0 4px",
                    }}
                  >
                    {member.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 10,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#cc8098",
                      fontWeight: 500,
                      margin: "0 0 10px",
                    }}
                  >
                    {member.role}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 13,
                      color: "#5c5c5c",
                      lineHeight: 1.65,
                      margin: 0,
                    }}
                  >
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "20px 24px 80px" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              background: "rgba(255,255,255,0.62)",
              border: "1px solid rgba(255,255,255,0.88)",
              backdropFilter: "blur(12px)",
              borderRadius: 26,
              maxWidth: 560,
              margin: "0 auto",
              padding: "48px 36px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: 36,
                color: "#cc8098",
                marginBottom: 12,
              }}
            >
              ✦
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(20px, 2.8vw, 28px)",
                fontWeight: 400,
                color: "#1e1e1e",
                marginBottom: 12,
              }}
            >
              Want to be in the next issue?
            </h2>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 14,
                color: "#8a8a8a",
                marginBottom: 24,
                lineHeight: 1.7,
              }}
            >
              We welcome submissions from artists, writers, photographers, and
              anyone with something to say.
            </p>
            <a
              href="https://www.instagram.com/moazine304/?utm_source=ig_web_button_share_sheet"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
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
              }}
            >
              Reach out on Instagram
            </a>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
