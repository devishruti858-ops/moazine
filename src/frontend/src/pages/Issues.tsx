import { Skeleton } from "@/components/ui/skeleton";
import { AnimatePresence, motion } from "motion/react";
import { type ChangeEvent, type FormEvent, useRef, useState } from "react";
import FlipBookViewer from "../components/FlipBookViewer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ZineCard from "../components/ZineCard";
import { uploadBytesToStorage } from "../config";
import {
  useAddCommunityPost,
  useAddIssueBoardPost,
  useDeleteCommunityPost,
  useDeleteIssueBoardPost,
  useGetAllSocialLinks,
  useIsCallerAdmin,
  useListCommunityPosts,
  useListIssueBoardPosts,
  useListZines,
} from "../hooks/useQueries";
import type { Zine } from "../types";

// ── Helpers ───────────────────────────────────────────────────────────────────

const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4"];
const PLATFORMS = [
  { name: "Instagram", color: "#cc8098" },
  { name: "Twitter/X", color: "#7da0c4" },
  { name: "TikTok", color: "#2d2d3e" },
  { name: "Pinterest", color: "#c0392b" },
  { name: "YouTube", color: "#e74c3c" },
  { name: "Other", color: "#b8aed4" },
];
const MAX_IMAGES = 10;
const MAX_VIDEOS = 2;
const MAX_FILES = 10;
const MAX_SIZE_MB = 50;

function relativeTime(createdAt: bigint): string {
  const ms = Number(createdAt / 1_000_000n);
  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function isImageUrl(url: string) {
  return (
    /\.(jpe?g|png|gif|webp)(\?.*)?$/i.test(url) || url.startsWith("data:image/")
  );
}

function isVideoUrl(url: string) {
  return /\.(mp4|mov|webm)(\?.*)?$/i.test(url) || url.startsWith("data:video/");
}

// ── Card-style shared ─────────────────────────────────────────────────────────

const glassCard: React.CSSProperties = {
  background: "rgba(255,255,255,0.62)",
  border: "1px solid rgba(255,255,255,0.88)",
  borderRadius: 20,
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.7)",
  border: "1px solid rgba(190,170,210,0.35)",
  borderRadius: 12,
  padding: "10px 14px",
  fontFamily: "'Jost', sans-serif",
  fontSize: 13,
  color: "#1e1e1e",
  outline: "none",
  boxSizing: "border-box",
  lineHeight: 1.6,
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "'Jost', sans-serif",
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#5c5c5c",
  marginBottom: 6,
};

// ── Flipbook Modal ─────────────────────────────────────────────────────────────

function FlipbookModal({
  zine,
  onClose,
}: { zine: { id: string; data: Zine; index: number }; onClose: () => void }) {
  const pages: string[] = [];
  const coverUrl = zine.data.coverImage?.getDirectURL?.();
  if (coverUrl) pages.push(coverUrl);
  if (zine.data.pageImages?.length) {
    for (const pi of zine.data.pageImages) {
      const url = pi?.getDirectURL?.();
      if (url) pages.push(url);
    }
  }

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      aria-modal="true"
      aria-label="Flipbook viewer"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.84)",
        backdropFilter: "blur(6px)",
        zIndex: 1000,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
        overflowY: "auto",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <FlipBookViewer
        pages={pages}
        title={zine.data.title}
        onClose={onClose}
        isModal
      />
    </div>
  );
}

// ── Delete button (Issue Board) ────────────────────────────────────────────────

function DeleteIssueBoardButton({ postId }: { postId: string }) {
  const [confirming, setConfirming] = useState(false);
  const del = useDeleteIssueBoardPost();

  if (confirming) {
    return (
      <div
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          display: "flex",
          gap: 5,
          alignItems: "center",
          background: "rgba(255,255,255,0.96)",
          border: "1px solid rgba(231,76,60,0.3)",
          borderRadius: 10,
          padding: "4px 7px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10,
            color: "#5c5c5c",
            fontWeight: 600,
          }}
        >
          Delete?
        </span>
        <button
          type="button"
          disabled={del.isPending}
          onClick={() =>
            del.mutate(postId, { onSuccess: () => setConfirming(false) })
          }
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10,
            fontWeight: 700,
            background: del.isPending ? "rgba(231,76,60,0.4)" : "#e74c3c",
            color: "#fff",
            border: "none",
            borderRadius: 7,
            padding: "3px 9px",
            cursor: del.isPending ? "not-allowed" : "pointer",
          }}
        >
          {del.isPending ? "…" : "Yes"}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10,
            fontWeight: 600,
            background: "transparent",
            color: "#8a8a8a",
            border: "1px solid rgba(190,170,210,0.35)",
            borderRadius: 7,
            padding: "3px 8px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-label="Delete post"
      onClick={() => setConfirming(true)}
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        width: 26,
        height: 26,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.85)",
        border: "1px solid rgba(190,170,210,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        fontSize: 12,
        color: "#8a8a8a",
        transition: "background 0.15s, color 0.15s",
        padding: 0,
        lineHeight: 1,
        zIndex: 2,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background =
          "rgba(231,76,60,0.12)";
        (e.currentTarget as HTMLElement).style.color = "#e74c3c";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background =
          "rgba(255,255,255,0.85)";
        (e.currentTarget as HTMLElement).style.color = "#8a8a8a";
      }}
    >
      ✕
    </button>
  );
}

// ── Delete button (Community) ─────────────────────────────────────────────────

function DeleteCommunityButton({ postId }: { postId: string }) {
  const [confirming, setConfirming] = useState(false);
  const del = useDeleteCommunityPost();

  if (confirming) {
    return (
      <div
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          display: "flex",
          gap: 5,
          alignItems: "center",
          background: "rgba(255,255,255,0.96)",
          border: "1px solid rgba(231,76,60,0.3)",
          borderRadius: 10,
          padding: "4px 7px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10,
            color: "#5c5c5c",
            fontWeight: 600,
          }}
        >
          Delete?
        </span>
        <button
          type="button"
          disabled={del.isPending}
          onClick={() =>
            del.mutate(postId, { onSuccess: () => setConfirming(false) })
          }
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10,
            fontWeight: 700,
            background: del.isPending ? "rgba(231,76,60,0.4)" : "#e74c3c",
            color: "#fff",
            border: "none",
            borderRadius: 7,
            padding: "3px 9px",
            cursor: del.isPending ? "not-allowed" : "pointer",
          }}
        >
          {del.isPending ? "…" : "Yes"}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10,
            fontWeight: 600,
            background: "transparent",
            color: "#8a8a8a",
            border: "1px solid rgba(190,170,210,0.35)",
            borderRadius: 7,
            padding: "3px 8px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-label="Delete community post"
      onClick={() => setConfirming(true)}
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        width: 26,
        height: 26,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.85)",
        border: "1px solid rgba(190,170,210,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        fontSize: 12,
        color: "#8a8a8a",
        transition: "background 0.15s, color 0.15s",
        padding: 0,
        lineHeight: 1,
        zIndex: 2,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background =
          "rgba(231,76,60,0.12)";
        (e.currentTarget as HTMLElement).style.color = "#e74c3c";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background =
          "rgba(255,255,255,0.85)";
        (e.currentTarget as HTMLElement).style.color = "#8a8a8a";
      }}
    >
      ✕
    </button>
  );
}

// ── Create Post Modal (Issue Board) ────────────────────────────────────────────

interface UploadedFile {
  file: File;
  previewUrl: string | null;
  kind: "image" | "video" | "text";
}

function CreatePostModal({ onClose }: { onClose: () => void }) {
  const addPost = useAddIssueBoardPost();
  const [handle, setHandle] = useState("");
  const [message, setMessage] = useState("");
  const [uploads, setUploads] = useState<UploadedFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const imgRef = useRef<HTMLInputElement>(null);
  const vidRef = useRef<HTMLInputElement>(null);
  const txtRef = useRef<HTMLInputElement>(null);

  const images = uploads.filter((u) => u.kind === "image");
  const videos = uploads.filter((u) => u.kind === "video");
  const texts = uploads.filter((u) => u.kind === "text");

  function addFiles(files: FileList | null, kind: "image" | "video" | "text") {
    if (!files) return;
    const allowed =
      kind === "image" ? MAX_IMAGES : kind === "video" ? MAX_VIDEOS : MAX_FILES;
    const existing = uploads.filter((u) => u.kind === kind).length;
    const toAdd = Array.from(files).slice(0, allowed - existing);
    const newUploads: UploadedFile[] = toAdd
      .filter((f) => f.size <= MAX_SIZE_MB * 1024 * 1024)
      .map((f) => ({
        file: f,
        previewUrl: kind === "image" ? URL.createObjectURL(f) : null,
        kind,
      }));
    setUploads((prev) => [...prev, ...newUploads]);
  }

  function removeFile(idx: number) {
    const u = uploads[idx];
    if (u.previewUrl) URL.revokeObjectURL(u.previewUrl);
    setUploads((prev) => prev.filter((_, i) => i !== idx));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!message.trim()) {
      setError("Message is required.");
      return;
    }
    setError("");
    setUploading(true);
    setProgress(0);

    try {
      const total = uploads.length || 1;
      const mediaUrls: string[] = [];
      const fileUrls: string[] = [];

      for (let i = 0; i < uploads.length; i++) {
        const u = uploads[i];
        const bytes = new Uint8Array(await u.file.arrayBuffer());
        const url = await uploadBytesToStorage(bytes, (pct) =>
          setProgress(Math.round(((i + pct / 100) / total) * 100)),
        );
        if (u.kind === "text") fileUrls.push(url);
        else mediaUrls.push(url);
        setProgress(Math.round(((i + 1) / total) * 100));
      }

      await addPost.mutateAsync({
        socialHandle: handle.trim(),
        message: message.trim(),
        mediaUrls,
        fileUrls,
      });
      onClose();
    } catch (err) {
      console.error(err);
      setError("Failed to post. Please try again.");
      setUploading(false);
    }
  }

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      aria-modal="true"
      aria-label="Create post"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(6px)",
        zIndex: 900,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px 16px",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94 }}
        style={{
          ...glassCard,
          width: "100%",
          maxWidth: 520,
          padding: "28px 24px 32px",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: 20 }}>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "rgba(190,170,210,0.15)",
              border: "1px solid rgba(190,170,210,0.3)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              color: "#5c5c5c",
            }}
          >
            ✕
          </button>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#cc8098",
              margin: "0 0 6px",
            }}
          >
            Issue Board
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontSize: 22,
              fontWeight: 400,
              color: "#1e1e1e",
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Create a Post
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          {/* Handle */}
          <div>
            <label htmlFor="ib-handle" style={labelStyle}>
              Social Handle{" "}
              <span
                style={{
                  color: "#b8b8b8",
                  fontWeight: 400,
                  textTransform: "none",
                }}
              >
                (optional)
              </span>
            </label>
            <input
              id="ib-handle"
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@yourhandle"
              disabled={uploading}
              data-ocid="issueboard.handle.input"
              style={inputStyle}
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="ib-message" style={labelStyle}>
              Message{" "}
              <span style={{ color: "#e74c3c", fontWeight: 600 }}>*</span>
            </label>
            <textarea
              id="ib-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What's on your mind?"
              rows={4}
              disabled={uploading}
              data-ocid="issueboard.message.textarea"
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          {/* Upload buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {images.length < MAX_IMAGES && (
              <button
                type="button"
                onClick={() => imgRef.current?.click()}
                disabled={uploading}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  padding: "7px 14px",
                  borderRadius: 10,
                  border: "1px solid rgba(204,128,152,0.4)",
                  background: "rgba(204,128,152,0.08)",
                  color: "#cc8098",
                  cursor: "pointer",
                  transition: "background 0.18s",
                }}
              >
                + Images ({images.length}/{MAX_IMAGES})
              </button>
            )}
            {videos.length < MAX_VIDEOS && (
              <button
                type="button"
                onClick={() => vidRef.current?.click()}
                disabled={uploading}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  padding: "7px 14px",
                  borderRadius: 10,
                  border: "1px solid rgba(125,160,196,0.4)",
                  background: "rgba(125,160,196,0.08)",
                  color: "#7da0c4",
                  cursor: "pointer",
                }}
              >
                + Videos ({videos.length}/{MAX_VIDEOS})
              </button>
            )}
            {texts.length < MAX_FILES && (
              <button
                type="button"
                onClick={() => txtRef.current?.click()}
                disabled={uploading}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  padding: "7px 14px",
                  borderRadius: 10,
                  border: "1px solid rgba(184,174,212,0.4)",
                  background: "rgba(184,174,212,0.08)",
                  color: "#b8aed4",
                  cursor: "pointer",
                }}
              >
                + Text files ({texts.length}/{MAX_FILES})
              </button>
            )}
          </div>

          {/* Hidden inputs */}
          <input
            ref={imgRef}
            type="file"
            accept=".jpg,.jpeg,.png"
            multiple
            style={{ display: "none" }}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              addFiles(e.target.files, "image")
            }
          />
          <input
            ref={vidRef}
            type="file"
            accept=".mp4"
            multiple
            style={{ display: "none" }}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              addFiles(e.target.files, "video")
            }
          />
          <input
            ref={txtRef}
            type="file"
            accept=".txt"
            multiple
            style={{ display: "none" }}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              addFiles(e.target.files, "text")
            }
          />

          {/* Upload preview grid */}
          {uploads.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {uploads.map((u, i) => (
                <div
                  key={`upload-${u.file.name}-${i}`}
                  style={{
                    position: "relative",
                    borderRadius: 10,
                    overflow: "hidden",
                    width: 72,
                    height: 72,
                    background: "rgba(190,170,210,0.12)",
                    border: "1px solid rgba(190,170,210,0.2)",
                    flexShrink: 0,
                  }}
                >
                  {u.previewUrl ? (
                    <img
                      src={u.previewUrl}
                      alt={u.file.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "100%",
                        height: "100%",
                        fontSize: 24,
                      }}
                    >
                      {u.kind === "video" ? "🎬" : "📄"}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    aria-label="Remove"
                    style={{
                      position: "absolute",
                      top: 3,
                      right: 3,
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      background: "rgba(0,0,0,0.55)",
                      border: "none",
                      color: "#fff",
                      fontSize: 9,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: 0,
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Progress */}
          {uploading && (
            <div>
              <div
                style={{
                  background: "rgba(125,160,196,0.12)",
                  borderRadius: 50,
                  height: 6,
                  overflow: "hidden",
                }}
              >
                <div
                  data-ocid="issueboard.loading_state"
                  style={{
                    height: "100%",
                    borderRadius: 50,
                    background: "linear-gradient(90deg, #cc8098, #b8aed4)",
                    width: `${progress}%`,
                    transition: "width 0.25s",
                  }}
                />
              </div>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 10,
                  color: "#cc8098",
                  margin: "4px 0 0",
                  textAlign: "center",
                }}
              >
                {progress < 100 ? `Uploading… ${progress}%` : "Saving…"}
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 12,
                color: "#e74c3c",
                background: "rgba(231,76,60,0.06)",
                border: "1px solid rgba(231,76,60,0.2)",
                borderRadius: 10,
                padding: "8px 12px",
                margin: 0,
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={uploading || !message.trim()}
            data-ocid="issueboard.submit_button"
            style={{
              width: "100%",
              background:
                uploading || !message.trim()
                  ? "rgba(204,128,152,0.4)"
                  : "linear-gradient(135deg, #cc8098, #b8aed4)",
              color: "#fff",
              fontFamily: "'Jost', sans-serif",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              padding: "14px 24px",
              borderRadius: 12,
              border: "none",
              cursor: uploading || !message.trim() ? "not-allowed" : "pointer",
              boxShadow: "0 4px 18px rgba(204,128,152,0.25)",
              transition: "opacity 0.2s",
            }}
          >
            {uploading ? "Posting…" : "Post to Issue Board"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

// ── Community Post Modal ───────────────────────────────────────────────────────

function CreateCommunityModal({ onClose }: { onClose: () => void }) {
  const addPost = useAddCommunityPost();
  const [platform, setPlatform] = useState("Instagram");
  const [url, setUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [urlError, setUrlError] = useState("");
  const [done, setDone] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setUrlError("");
    if (!url.trim()) {
      setUrlError("Please enter a URL.");
      return;
    }
    try {
      new URL(url.trim());
    } catch {
      setUrlError("Please enter a valid URL.");
      return;
    }
    try {
      await addPost.mutateAsync({
        platform,
        url: url.trim(),
        caption: caption.trim(),
        mediaUrl: "",
      });
      setDone(true);
      setTimeout(onClose, 1800);
    } catch {
      setUrlError("Something went wrong. Please try again.");
    }
  }

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      aria-modal="true"
      aria-label="Create community post"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(6px)",
        zIndex: 900,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px 16px",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94 }}
        style={{
          ...glassCard,
          width: "100%",
          maxWidth: 480,
          padding: "28px 24px 32px",
          position: "relative",
        }}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: "rgba(190,170,210,0.15)",
            border: "1px solid rgba(190,170,210,0.3)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            color: "#5c5c5c",
          }}
        >
          ✕
        </button>
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#7da0c4",
            margin: "0 0 6px",
          }}
        >
          Community
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: "italic",
            fontSize: 22,
            fontWeight: 400,
            color: "#1e1e1e",
            margin: "0 0 20px",
          }}
        >
          New Community Post
        </h2>

        {done ? (
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 14,
              color: "#4a8a5a",
              textAlign: "center",
              padding: "24px 0",
            }}
          >
            ✓ Posted to community!
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            {/* Platform */}
            <div>
              <p style={{ ...labelStyle, marginBottom: 8 }}>Platform</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {PLATFORMS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setPlatform(p.name)}
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      padding: "5px 11px",
                      borderRadius: 50,
                      border:
                        platform === p.name
                          ? `1.5px solid ${p.color}`
                          : "1px solid rgba(190,170,210,0.35)",
                      background:
                        platform === p.name
                          ? `${p.color}1a`
                          : "rgba(255,255,255,0.5)",
                      color: platform === p.name ? p.color : "#8a8a8a",
                      cursor: "pointer",
                    }}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="comm-url" style={labelStyle}>
                Post URL
              </label>
              <input
                id="comm-url"
                type="url"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setUrlError("");
                }}
                placeholder="https://..."
                style={{
                  ...inputStyle,
                  borderColor: urlError ? "#e74c3c" : "rgba(190,170,210,0.35)",
                }}
              />
              {urlError && (
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 11,
                    color: "#e74c3c",
                    margin: "4px 0 0",
                  }}
                >
                  {urlError}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="comm-caption" style={labelStyle}>
                Caption
              </label>
              <textarea
                id="comm-caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Share what this means to you…"
                rows={3}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>
            <button
              type="submit"
              disabled={addPost.isPending}
              style={{
                width: "100%",
                background: addPost.isPending
                  ? "rgba(125,160,196,0.4)"
                  : "linear-gradient(135deg, #7da0c4, #b8aed4)",
                color: "#fff",
                fontFamily: "'Jost', sans-serif",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                padding: "12px 24px",
                borderRadius: 12,
                border: "none",
                cursor: addPost.isPending ? "not-allowed" : "pointer",
                boxShadow: "0 4px 18px rgba(125,160,196,0.25)",
              }}
            >
              {addPost.isPending ? "Posting…" : "Post"}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

// ── Section heading ───────────────────────────────────────────────────────────

function SectionHeading({
  eyebrow,
  title,
  accent,
}: { eyebrow: string; title: string; accent: string }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 32 }}>
      <p className="eyebrow" style={{ marginBottom: 10 }}>
        {eyebrow}
      </p>
      <h2
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontStyle: "italic",
          fontSize: "clamp(24px, 3.5vw, 38px)",
          fontWeight: 400,
          color: "#1e1e1e",
          margin: "0 0 12px",
        }}
      >
        <em style={{ color: accent }}>{title}</em>
      </h2>
      <div className="gradient-rule" style={{ margin: "0 auto" }} />
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────

export default function Issues() {
  const { data: zines = [], isLoading } = useListZines();
  const { data: socialLinks = [] } = useGetAllSocialLinks();
  const { data: issueBoardPosts = [] } = useListIssueBoardPosts();
  const { data: communityPosts = [] } = useListCommunityPosts();
  const { data: isAdmin = false } = useIsCallerAdmin();

  const [activeFlipbook, setActiveFlipbook] = useState<{
    id: string;
    data: Zine;
    index: number;
  } | null>(null);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showCreateCommunity, setShowCreateCommunity] = useState(false);

  return (
    <div className="min-h-screen flex flex-col" style={{ paddingTop: 68 }}>
      <Header socialLinks={socialLinks} />

      <main
        style={{
          flex: 1,
          padding: "56px 24px 80px",
          maxWidth: 1200,
          margin: "0 auto",
          width: "100%",
        }}
      >
        {/* ── Page title ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 48, textAlign: "center" }}
        >
          <p className="eyebrow" style={{ marginBottom: 12 }}>
            The Collection
          </p>
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 400,
              color: "#1e1e1e",
              margin: "0 0 14px",
            }}
          >
            All <em style={{ color: "#cc8098" }}>Issues</em>
          </h1>
          <div className="gradient-rule" style={{ margin: "0 auto 14px" }} />
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 14,
              color: "#8a8a8a",
            }}
          >
            Browse every edition of MoAzine
          </p>
        </motion.div>

        {/* ── Section A: Zine flipbook tiles ── */}
        {isLoading ? (
          <div
            data-ocid="issues.loading_state"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: 20,
            }}
          >
            {SKELETON_KEYS.map((key) => (
              <div
                key={key}
                style={{
                  aspectRatio: "9/14",
                  borderRadius: 16,
                  overflow: "hidden",
                }}
              >
                <Skeleton className="w-full h-full" />
              </div>
            ))}
          </div>
        ) : (
          <>
            {zines.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                data-ocid="issues.empty_state"
                style={{
                  textAlign: "center",
                  marginBottom: 28,
                  padding: "18px 24px",
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.42)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.7)",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 14,
                    color: "#8a8a8a",
                    margin: 0,
                  }}
                >
                  📖 No zines yet — check back soon!
                </p>
              </motion.div>
            )}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
                gap: 20,
              }}
            >
              {zines.map(([id, zine], i) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.45 }}
                >
                  <ZineCard
                    id={id}
                    zine={zine}
                    index={i}
                    onClick={() =>
                      setActiveFlipbook({ id, data: zine, index: i })
                    }
                  />
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* ── Section B: Issue Board ── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          style={{ marginTop: 80 }}
        >
          <SectionHeading
            eyebrow="Issue Board"
            title="Share What's On Your Mind"
            accent="#cc8098"
          />

          {/* Create Post button */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 36,
            }}
          >
            <button
              type="button"
              data-ocid="issueboard.create_button"
              onClick={() => setShowCreatePost(true)}
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "13px 32px",
                borderRadius: 50,
                background: "linear-gradient(135deg, #cc8098, #b8aed4)",
                color: "#fff",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 6px 24px rgba(204,128,152,0.35)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 10px 32px rgba(204,128,152,0.45)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "none";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 6px 24px rgba(204,128,152,0.35)";
              }}
            >
              ✦ Create Post
            </button>
          </div>

          {/* Posts grid */}
          {issueBoardPosts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              data-ocid="issueboard.empty_state"
              style={{
                textAlign: "center",
                padding: "40px 24px",
                borderRadius: 16,
                background: "rgba(255,255,255,0.42)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.7)",
              }}
            >
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 14,
                  color: "#8a8a8a",
                  margin: 0,
                }}
              >
                No posts yet — be the first to share! ✦
              </p>
            </motion.div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: 18,
                alignItems: "start",
              }}
            >
              {issueBoardPosts.map(([id, post], i) => (
                <motion.article
                  key={id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.4 }}
                  data-ocid={`issueboard.post.item.${i + 1}`}
                  style={{
                    ...glassCard,
                    padding: "18px 18px 20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    position: "relative",
                  }}
                >
                  <DeleteIssueBoardButton postId={id} />

                  {/* Handle */}
                  {post.socialHandle && (
                    <p
                      style={{
                        fontFamily: "'Caveat', cursive",
                        fontSize: 16,
                        color: "#cc8098",
                        margin: 0,
                        fontWeight: 600,
                        paddingRight: 32,
                      }}
                    >
                      {post.socialHandle.startsWith("@")
                        ? post.socialHandle
                        : `@${post.socialHandle}`}
                    </p>
                  )}

                  {/* Message */}
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 13,
                      color: "#5c5c5c",
                      lineHeight: 1.65,
                      margin: 0,
                      flex: 1,
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {post.message}
                  </p>

                  {/* Media thumbnails */}
                  {post.mediaUrls.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {post.mediaUrls.slice(0, 4).map((url, mi) => (
                        <div
                          key={`media-${url.slice(-20)}-${mi}`}
                          style={{
                            width: 64,
                            height: 64,
                            borderRadius: 8,
                            overflow: "hidden",
                            background: "rgba(190,170,210,0.1)",
                            flexShrink: 0,
                          }}
                        >
                          {isImageUrl(url) ? (
                            <img
                              src={url}
                              alt={`Media ${mi + 1}`}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          ) : isVideoUrl(url) ? (
                            <div
                              style={{
                                width: "100%",
                                height: "100%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 24,
                              }}
                            >
                              🎬
                            </div>
                          ) : null}
                        </div>
                      ))}
                      {post.mediaUrls.length > 4 && (
                        <div
                          style={{
                            width: 64,
                            height: 64,
                            borderRadius: 8,
                            background: "rgba(204,128,152,0.1)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 12,
                            color: "#cc8098",
                            fontFamily: "'Jost', sans-serif",
                            fontWeight: 600,
                          }}
                        >
                          +{post.mediaUrls.length - 4}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Text file attachments */}
                  {post.fileUrls.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                      {post.fileUrls.map((url, fi) => (
                        <a
                          key={`file-${url}`}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            fontFamily: "'Jost', sans-serif",
                            fontSize: 10,
                            color: "#b8aed4",
                            background: "rgba(184,174,212,0.1)",
                            border: "1px solid rgba(184,174,212,0.25)",
                            borderRadius: 6,
                            padding: "3px 8px",
                            textDecoration: "none",
                          }}
                        >
                          📄 file {fi + 1}
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Date */}
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 10,
                      color: "#b8b8b8",
                      margin: 0,
                    }}
                  >
                    {relativeTime(post.createdAt)}
                  </p>
                </motion.article>
              ))}
            </div>
          )}
        </motion.section>

        {/* ── Section C: Community Posts ── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          style={{ marginTop: 80 }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginBottom: 32,
            }}
          >
            <SectionHeading
              eyebrow="Community"
              title="From the Community"
              accent="#7da0c4"
            />
            {isAdmin && (
              <button
                type="button"
                data-ocid="community.create_button"
                onClick={() => setShowCreateCommunity(true)}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: "11px 28px",
                  borderRadius: 50,
                  background: "linear-gradient(135deg, #7da0c4, #b8aed4)",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 4px 18px rgba(125,160,196,0.3)",
                  marginTop: -8,
                }}
              >
                + New Community Post
              </button>
            )}
          </div>

          {communityPosts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              data-ocid="community.posts.empty_state"
              style={{
                textAlign: "center",
                padding: "32px 24px",
                borderRadius: 16,
                background: "rgba(255,255,255,0.42)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.7)",
              }}
            >
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 14,
                  color: "#8a8a8a",
                  margin: 0,
                }}
              >
                No community posts yet.
              </p>
            </motion.div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                gap: 18,
                alignItems: "start",
              }}
            >
              {communityPosts.map(([id, post], i) => {
                const platformColor =
                  PLATFORMS.find((p) => p.name === post.platform)?.color ??
                  "#b8aed4";
                return (
                  <motion.article
                    key={id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.4 }}
                    data-ocid={`community.post.item.${i + 1}`}
                    style={{
                      ...glassCard,
                      padding: "18px 18px 20px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      position: "relative",
                    }}
                  >
                    {isAdmin && <DeleteCommunityButton postId={id} />}

                    {/* Platform badge */}
                    <div style={{ paddingRight: isAdmin ? 32 : 0 }}>
                      <span
                        style={{
                          display: "inline-block",
                          background: `${platformColor}18`,
                          color: platformColor,
                          border: `1px solid ${platformColor}40`,
                          borderRadius: 50,
                          padding: "3px 11px",
                          fontSize: 10,
                          fontFamily: "'Jost', sans-serif",
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                        }}
                      >
                        {post.platform}
                      </span>
                    </div>

                    {/* Media */}
                    {post.mediaUrl &&
                      (isImageUrl(post.mediaUrl) ? (
                        <img
                          src={post.mediaUrl}
                          alt={post.caption || "Media"}
                          style={{
                            width: "100%",
                            maxHeight: 140,
                            objectFit: "cover",
                            borderRadius: 10,
                            display: "block",
                          }}
                        />
                      ) : isVideoUrl(post.mediaUrl) ? (
                        <video
                          src={post.mediaUrl}
                          controls
                          style={{
                            width: "100%",
                            maxHeight: 140,
                            borderRadius: 10,
                            display: "block",
                          }}
                        >
                          <track kind="captions" />
                        </video>
                      ) : null)}

                    {/* Caption */}
                    {post.caption && (
                      <p
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          fontSize: 13,
                          color: "#5c5c5c",
                          lineHeight: 1.65,
                          margin: 0,
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          flex: 1,
                        }}
                      >
                        {post.caption}
                      </p>
                    )}

                    {/* Footer */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        marginTop: "auto",
                        paddingTop: 4,
                      }}
                    >
                      {post.url ? (
                        <a
                          href={post.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontFamily: "'Jost', sans-serif",
                            fontSize: 11,
                            fontWeight: 600,
                            color: "#cc8098",
                            textDecoration: "none",
                            letterSpacing: "0.06em",
                          }}
                        >
                          View Post
                        </a>
                      ) : (
                        <span />
                      )}
                      <span
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          fontSize: 10,
                          color: "#b8b8b8",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {relativeTime(post.createdAt)}
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </motion.section>
      </main>

      <Footer />

      {/* Flipbook modal */}
      <AnimatePresence>
        {activeFlipbook && (
          <FlipbookModal
            zine={activeFlipbook}
            onClose={() => setActiveFlipbook(null)}
          />
        )}
      </AnimatePresence>

      {/* Create Issue Board Post modal */}
      <AnimatePresence>
        {showCreatePost && (
          <CreatePostModal onClose={() => setShowCreatePost(false)} />
        )}
      </AnimatePresence>

      {/* Create Community Post modal (admin only) */}
      <AnimatePresence>
        {showCreateCommunity && isAdmin && (
          <CreateCommunityModal onClose={() => setShowCreateCommunity(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
