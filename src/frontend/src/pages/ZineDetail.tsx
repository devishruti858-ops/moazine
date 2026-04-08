import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  Archive,
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Video,
} from "lucide-react";
import { motion } from "motion/react";
import FlipBookViewer from "../components/FlipBookViewer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import SocialLinkButton from "../components/SocialLinkButton";
import { useGetAllSocialLinks, useGetZine } from "../hooks/useQueries";

function getFileIcon(url: string) {
  const lower = url.toLowerCase();
  if (lower.endsWith(".zip") || lower.endsWith(".rar"))
    return <Archive size={18} />;
  if (lower.endsWith(".txt") || lower.endsWith(".pdf"))
    return <FileText size={18} />;
  if (
    lower.endsWith(".mp4") ||
    lower.endsWith(".mov") ||
    lower.endsWith(".avi") ||
    lower.endsWith(".webm")
  )
    return <Video size={18} />;
  if (lower.match(/\.(jpg|jpeg|png|gif|webp)$/)) return <ImageIcon size={18} />;
  return <Download size={18} />;
}

function getFileName(url: string) {
  try {
    const parts = url.split("/");
    return decodeURIComponent(parts[parts.length - 1] || "file");
  } catch {
    return "Download";
  }
}

export default function ZineDetail() {
  const { id } = useParams({ from: "/issues/$id" });
  const { data: zine, isLoading } = useGetZine(id);
  const { data: socialLinks = [] } = useGetAllSocialLinks();

  const pageUrls =
    zine?.pageImages
      ?.map((img) => img.getDirectURL?.() ?? "")
      .filter(Boolean) ?? [];
  const attachmentUrls =
    zine?.attachments?.map((a) => a.getDirectURL?.() ?? "").filter(Boolean) ??
    [];

  return (
    <div className="min-h-screen flex flex-col" style={{ paddingTop: 68 }}>
      <Header socialLinks={socialLinks} />

      <main
        style={{
          flex: 1,
          padding: "40px 24px 80px",
          maxWidth: 900,
          margin: "0 auto",
          width: "100%",
        }}
      >
        <Link
          to="/issues"
          data-ocid="zine.back.button"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontFamily: "'Jost', sans-serif",
            fontSize: 12,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#8a8a8a",
            textDecoration: "none",
            marginBottom: 36,
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.color = "#cc8098";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.color = "#8a8a8a";
          }}
        >
          <ArrowLeft size={16} /> Back to Issues
        </Link>

        {isLoading ? (
          <div
            data-ocid="zine.loading_state"
            style={{ display: "flex", flexDirection: "column", gap: 20 }}
          >
            <Skeleton className="h-8 w-1/2" />
            <Skeleton
              className="w-full"
              style={{ aspectRatio: "16/9", borderRadius: 18 }}
            />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : !zine ? (
          <div
            data-ocid="zine.error_state"
            style={{ textAlign: "center", padding: "80px 0" }}
          >
            <p style={{ fontSize: 52, marginBottom: 16 }}>🔍</p>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: "italic",
                fontSize: 28,
                fontWeight: 400,
                color: "#1e1e1e",
                marginBottom: 10,
              }}
            >
              Zine not found
            </h2>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 14,
                color: "#8a8a8a",
              }}
            >
              This issue may have been removed.
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ display: "flex", flexDirection: "column", gap: 40 }}
          >
            {/* Title */}
            <div style={{ textAlign: "center" }}>
              <p className="eyebrow" style={{ marginBottom: 12 }}>
                MoAzine
              </p>
              <h1
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "clamp(28px, 5vw, 52px)",
                  fontWeight: 400,
                  color: "#1e1e1e",
                  margin: "0 0 14px",
                }}
              >
                {zine.title}
              </h1>
              {zine.description && (
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 16,
                    color: "#5c5c5c",
                    maxWidth: 600,
                    margin: "0 auto",
                    lineHeight: 1.7,
                  }}
                >
                  {zine.description}
                </p>
              )}
            </div>

            {/* FlipBook */}
            <div
              style={{
                background: "rgba(10,10,20,0.55)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                borderRadius: 28,
                padding: "32px 28px",
                boxShadow: "0 40px 100px rgba(0,0,0,0.18)",
              }}
            >
              <FlipBookViewer pages={pageUrls} />
            </div>

            {/* Artist Links */}
            {zine.artistLinks.length > 0 && (
              <section>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #cc8098, #b8aed4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      color: "#fff",
                    }}
                  >
                    ✦
                  </div>
                  <h2
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontStyle: "italic",
                      fontSize: 20,
                      fontWeight: 400,
                      color: "#1e1e1e",
                      margin: 0,
                    }}
                  >
                    Featured Artists
                  </h2>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {zine.artistLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ocid="zine.artist.link"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "8px 16px",
                        borderRadius: 50,
                        background: "rgba(255,255,255,0.62)",
                        border: "1px solid rgba(190,170,210,0.35)",
                        fontFamily: "'Jost', sans-serif",
                        fontSize: 13,
                        color: "#5c5c5c",
                        textDecoration: "none",
                        transition: "background 0.2s, color 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background =
                          "rgba(204,128,152,0.1)";
                        (e.currentTarget as HTMLElement).style.color =
                          "#cc8098";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background =
                          "rgba(255,255,255,0.62)";
                        (e.currentTarget as HTMLElement).style.color =
                          "#5c5c5c";
                      }}
                    >
                      <ExternalLink size={13} style={{ opacity: 0.5 }} />@
                      {link.name}
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Social Links */}
            {zine.socialLinks.length > 0 && (
              <section>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #f5c842, #f0a050)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      color: "#fff",
                    }}
                  >
                    ★
                  </div>
                  <h2
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontStyle: "italic",
                      fontSize: 20,
                      fontWeight: 400,
                      color: "#1e1e1e",
                      margin: 0,
                    }}
                  >
                    Social
                  </h2>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {zine.socialLinks.map((link) => (
                    <SocialLinkButton
                      key={link.name}
                      name={link.name}
                      url={link.url}
                      variant="pill"
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Attachments */}
            {attachmentUrls.length > 0 && (
              <section>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "rgba(125,160,196,0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      color: "#7da0c4",
                    }}
                  >
                    ◆
                  </div>
                  <h2
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontStyle: "italic",
                      fontSize: 20,
                      fontWeight: 400,
                      color: "#1e1e1e",
                      margin: 0,
                    }}
                  >
                    Downloads
                  </h2>
                </div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 8 }}
                >
                  {attachmentUrls.map((url, i) => (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ocid={`zine.attachment.${i + 1}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "14px 16px",
                        background: "rgba(255,255,255,0.62)",
                        border: "1px solid rgba(255,255,255,0.88)",
                        borderRadius: 14,
                        backdropFilter: "blur(8px)",
                        textDecoration: "none",
                        transition: "background 0.2s, transform 0.2s",
                        color: "#5c5c5c",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background =
                          "rgba(125,160,196,0.12)";
                        (e.currentTarget as HTMLElement).style.transform =
                          "translateX(4px)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background =
                          "rgba(255,255,255,0.62)";
                        (e.currentTarget as HTMLElement).style.transform =
                          "none";
                      }}
                    >
                      <span
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 10,
                          background: "rgba(125,160,196,0.12)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#7da0c4",
                          flexShrink: 0,
                        }}
                      >
                        {getFileIcon(url)}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          fontSize: 14,
                          fontWeight: 400,
                          flex: 1,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {getFileName(url)}
                      </span>
                      <Download
                        size={16}
                        style={{ opacity: 0.4, flexShrink: 0 }}
                      />
                    </a>
                  ))}
                </div>
              </section>
            )}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
