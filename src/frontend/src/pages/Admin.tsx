import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Lock, LogIn, Plus, Trash2, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddSocialLink,
  useCreateZine,
  useDeleteSocialLink,
  useDeleteZine,
  useGetAboutPage,
  useGetAllSocialLinks,
  useIsCallerAdmin,
  useListZines,
  useUpdateAboutPage,
} from "../hooks/useQueries";
import type { ArtistLink, SocialLink } from "../types";

async function fileToExternalBlob(file: File): Promise<ExternalBlob> {
  const buffer = await file.arrayBuffer();
  return ExternalBlob.fromBytes(new Uint8Array(buffer));
}

interface LinkEntry {
  name: string;
  url: string;
}

/* —— Shared card style —— */
const cardStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.72)",
  border: "1px solid rgba(255,255,255,0.9)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  borderRadius: 24,
  padding: "32px 32px 36px",
};

/* —— Shared label style —— */
const labelStyle: React.CSSProperties = {
  fontFamily: "'Jost', sans-serif",
  fontSize: 10,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#8a8a8a",
  fontWeight: 500,
};

/* —— Fill button style —— */
const fillBtnStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #cc8098, #b8aed4)",
  color: "#fff",
  fontFamily: "'Jost', sans-serif",
  fontSize: 12,
  fontWeight: 500,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  borderRadius: 50,
  border: "none",
  padding: "11px 26px",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
};

export default function Admin() {
  const { login, identity, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsCallerAdmin();
  const { data: zines = [] } = useListZines();
  const { data: socialLinks = [] } = useGetAllSocialLinks();
  const { data: aboutText = "" } = useGetAboutPage();

  const createZine = useCreateZine();
  const deleteZine = useDeleteZine();
  const addSocialLink = useAddSocialLink();
  const deleteSocialLink = useDeleteSocialLink();
  const updateAbout = useUpdateAboutPage();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [pageFiles, setPageFiles] = useState<File[]>([]);
  const [attachFiles, setAttachFiles] = useState<File[]>([]);
  const [artistLinks, setArtistLinks] = useState<LinkEntry[]>([
    { name: "", url: "" },
  ]);
  const [zineSocialLinks, setZineSocialLinks] = useState<LinkEntry[]>([
    { name: "", url: "" },
  ]);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [newSocialName, setNewSocialName] = useState("");
  const [newSocialUrl, setNewSocialUrl] = useState("");

  const [aboutDraft, setAboutDraft] = useState("");
  const [aboutInitialized, setAboutInitialized] = useState(false);

  if (!aboutInitialized && aboutText) {
    setAboutDraft(aboutText);
    setAboutInitialized(true);
  }

  const handleCreateZine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coverFile) {
      toast.error("Please upload a cover image");
      return;
    }
    if (pageFiles.length === 0) {
      toast.error("Please upload at least one page image");
      return;
    }
    try {
      setUploadProgress(10);
      const [cover, ...pageBlobs] = await Promise.all([
        fileToExternalBlob(coverFile),
        ...pageFiles.map(fileToExternalBlob),
      ]);
      setUploadProgress(40);
      const attachBlobs = await Promise.all(
        attachFiles.map(fileToExternalBlob),
      );
      setUploadProgress(60);
      const validArtistLinks: ArtistLink[] = artistLinks.filter(
        (l) => l.name && l.url,
      );
      const validSocialLinks: SocialLink[] = zineSocialLinks.filter(
        (l) => l.name && l.url,
      );
      await createZine.mutateAsync({
        title,
        description,
        coverImage: cover,
        pageImages: pageBlobs,
        attachments: attachBlobs,
        artistLinks: validArtistLinks,
        socialLinks: validSocialLinks,
      });
      setUploadProgress(100);
      toast.success("Zine created successfully!");
      setTitle("");
      setDescription("");
      setCoverFile(null);
      setPageFiles([]);
      setAttachFiles([]);
      setArtistLinks([{ name: "", url: "" }]);
      setZineSocialLinks([{ name: "", url: "" }]);
      setTimeout(() => setUploadProgress(0), 1000);
    } catch (err) {
      toast.error(`Failed to create zine: ${err}`);
      setUploadProgress(0);
    }
  };

  const handleAddSocialLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSocialName || !newSocialUrl) {
      toast.error("Fill in both fields");
      return;
    }
    try {
      await addSocialLink.mutateAsync({
        name: newSocialName,
        url: newSocialUrl,
      });
      toast.success("Social link added");
      setNewSocialName("");
      setNewSocialUrl("");
    } catch (err) {
      toast.error(`Failed: ${err}`);
    }
  };

  const handleSaveAbout = async () => {
    try {
      await updateAbout.mutateAsync(aboutDraft);
      toast.success("About page updated");
    } catch (err) {
      toast.error(`Failed: ${err}`);
    }
  };

  /* —— Not logged in —— */
  if (!identity) {
    return (
      <div className="min-h-screen flex flex-col" style={{ paddingTop: 68 }}>
        <Header />
        <main
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              ...cardStyle,
              textAlign: "center",
              maxWidth: 380,
              width: "100%",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: "rgba(204,128,152,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
              }}
            >
              <Lock size={22} style={{ color: "#cc8098" }} />
            </div>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: "italic",
                fontSize: 26,
                fontWeight: 400,
                color: "#1e1e1e",
                marginBottom: 8,
              }}
            >
              Admin Area
            </h2>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 14,
                color: "#8a8a8a",
                marginBottom: 24,
              }}
            >
              Login to manage MoAzine content.
            </p>
            <Button
              data-ocid="admin.login.button"
              onClick={() => login()}
              disabled={isLoggingIn}
              style={{
                ...fillBtnStyle,
                width: "100%",
                justifyContent: "center",
              }}
            >
              {isLoggingIn ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogIn size={16} />
              )}
              {isLoggingIn ? "Logging in..." : "Login"}
            </Button>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  /* —— Checking admin —— */
  if (checkingAdmin) {
    return (
      <div className="min-h-screen flex flex-col" style={{ paddingTop: 68 }}>
        <Header />
        <main
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div data-ocid="admin.loading_state" style={{ textAlign: "center" }}>
            <Loader2
              className="h-10 w-10 animate-spin"
              style={{ color: "#cc8098", margin: "0 auto 12px" }}
            />
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 14,
                color: "#8a8a8a",
              }}
            >
              Checking permissions...
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  /* —— Not admin —— */
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col" style={{ paddingTop: 68 }}>
        <Header />
        <main
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
          }}
        >
          <div
            data-ocid="admin.error_state"
            style={{ ...cardStyle, textAlign: "center", maxWidth: 380 }}
          >
            <p style={{ fontSize: 44, marginBottom: 14 }}>🚫</p>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: "italic",
                fontSize: 26,
                fontWeight: 400,
                color: "#1e1e1e",
                marginBottom: 8,
              }}
            >
              Access Denied
            </h2>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 14,
                color: "#8a8a8a",
              }}
            >
              You don't have admin permissions.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  /* —— Dashboard —— */
  return (
    <div className="min-h-screen flex flex-col" style={{ paddingTop: 68 }}>
      <Header />

      <main
        style={{
          flex: 1,
          padding: "40px 24px 80px",
          maxWidth: 900,
          margin: "0 auto",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        <div>
          <p className="eyebrow" style={{ marginBottom: 8 }}>
            Control Panel
          </p>
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 400,
              color: "#1e1e1e",
              margin: 0,
            }}
          >
            Admin <em style={{ color: "#cc8098" }}>Dashboard</em>
          </h1>
        </div>

        {/* Create Zine */}
        <section style={cardStyle}>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontSize: 22,
              fontWeight: 400,
              color: "#1e1e1e",
              marginBottom: 24,
            }}
          >
            Create New <em style={{ color: "#cc8098" }}>Zine</em>
          </h2>
          <form
            onSubmit={handleCreateZine}
            style={{ display: "flex", flexDirection: "column", gap: 18 }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <Label htmlFor="title" style={labelStyle}>
                  Title
                </Label>
                <Input
                  id="title"
                  data-ocid="admin.zine.title.input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Issue title"
                  required
                  style={{
                    background: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(190,170,210,0.35)",
                    borderRadius: 12,
                  }}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <Label htmlFor="cover" style={labelStyle}>
                  Cover Image
                </Label>
                <Input
                  id="cover"
                  data-ocid="admin.zine.cover.input"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setCoverFile(e.target.files?.[0] ?? null)}
                  required
                  style={{
                    background: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(190,170,210,0.35)",
                    borderRadius: 12,
                  }}
                />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <Label htmlFor="description" style={labelStyle}>
                Description
              </Label>
              <Textarea
                id="description"
                data-ocid="admin.zine.description.textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe this issue..."
                rows={3}
                style={{
                  background: "rgba(255,255,255,0.75)",
                  border: "1px solid rgba(190,170,210,0.35)",
                  borderRadius: 12,
                }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <Label htmlFor="pages" style={labelStyle}>
                  Page Images (multiple)
                </Label>
                <Input
                  id="pages"
                  data-ocid="admin.zine.pages.input"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) =>
                    setPageFiles(Array.from(e.target.files ?? []))
                  }
                  style={{
                    background: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(190,170,210,0.35)",
                    borderRadius: 12,
                  }}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <Label htmlFor="attachments" style={labelStyle}>
                  Attachments (jpg, png, txt, zip, video)
                </Label>
                <Input
                  id="attachments"
                  data-ocid="admin.zine.attachments.input"
                  type="file"
                  accept=".jpg,.jpeg,.png,.txt,.zip,.mp4,.mov,.avi,.webm"
                  multiple
                  onChange={(e) =>
                    setAttachFiles(Array.from(e.target.files ?? []))
                  }
                  style={{
                    background: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(190,170,210,0.35)",
                    borderRadius: 12,
                  }}
                />
              </div>
            </div>

            {/* Artist Links */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Label style={labelStyle}>Artist Links</Label>
              {artistLinks.map((link, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: dynamic form rows
                <div key={i} style={{ display: "flex", gap: 8 }}>
                  <Input
                    placeholder="Name"
                    value={link.name}
                    data-ocid={`admin.artist.name.input.${i + 1}`}
                    onChange={(e) =>
                      setArtistLinks((prev) =>
                        prev.map((l, j) =>
                          j === i ? { ...l, name: e.target.value } : l,
                        ),
                      )
                    }
                    style={{
                      background: "rgba(255,255,255,0.75)",
                      border: "1px solid rgba(190,170,210,0.35)",
                      borderRadius: 12,
                    }}
                  />
                  <Input
                    placeholder="URL"
                    value={link.url}
                    data-ocid={`admin.artist.url.input.${i + 1}`}
                    onChange={(e) =>
                      setArtistLinks((prev) =>
                        prev.map((l, j) =>
                          j === i ? { ...l, url: e.target.value } : l,
                        ),
                      )
                    }
                    style={{
                      background: "rgba(255,255,255,0.75)",
                      border: "1px solid rgba(190,170,210,0.35)",
                      borderRadius: 12,
                    }}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    data-ocid={`admin.artist.delete_button.${i + 1}`}
                    onClick={() =>
                      setArtistLinks((prev) => prev.filter((_, j) => j !== i))
                    }
                    style={{ flexShrink: 0, borderRadius: "50%" }}
                  >
                    <X size={16} />
                  </Button>
                </div>
              ))}
              <button
                type="button"
                data-ocid="admin.artist.add.button"
                onClick={() =>
                  setArtistLinks((prev) => [...prev, { name: "", url: "" }])
                }
                style={{
                  ...fillBtnStyle,
                  background: "rgba(255,255,255,0.55)",
                  border: "1px solid rgba(204,128,152,0.4)",
                  color: "#cc8098",
                  width: "fit-content",
                  padding: "8px 18px",
                  fontSize: 11,
                }}
              >
                <Plus size={13} /> Add Artist
              </button>
            </div>

            {/* Zine Social Links */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Label style={labelStyle}>Zine Social Links</Label>
              {zineSocialLinks.map((link, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: dynamic form rows
                <div key={i} style={{ display: "flex", gap: 8 }}>
                  <Input
                    placeholder="Platform"
                    value={link.name}
                    data-ocid={`admin.zine.social.name.input.${i + 1}`}
                    onChange={(e) =>
                      setZineSocialLinks((prev) =>
                        prev.map((l, j) =>
                          j === i ? { ...l, name: e.target.value } : l,
                        ),
                      )
                    }
                    style={{
                      background: "rgba(255,255,255,0.75)",
                      border: "1px solid rgba(190,170,210,0.35)",
                      borderRadius: 12,
                    }}
                  />
                  <Input
                    placeholder="URL"
                    value={link.url}
                    data-ocid={`admin.zine.social.url.input.${i + 1}`}
                    onChange={(e) =>
                      setZineSocialLinks((prev) =>
                        prev.map((l, j) =>
                          j === i ? { ...l, url: e.target.value } : l,
                        ),
                      )
                    }
                    style={{
                      background: "rgba(255,255,255,0.75)",
                      border: "1px solid rgba(190,170,210,0.35)",
                      borderRadius: 12,
                    }}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    data-ocid={`admin.zine.social.delete_button.${i + 1}`}
                    onClick={() =>
                      setZineSocialLinks((prev) =>
                        prev.filter((_, j) => j !== i),
                      )
                    }
                    style={{ flexShrink: 0, borderRadius: "50%" }}
                  >
                    <X size={16} />
                  </Button>
                </div>
              ))}
              <button
                type="button"
                data-ocid="admin.zine.social.add.button"
                onClick={() =>
                  setZineSocialLinks((prev) => [...prev, { name: "", url: "" }])
                }
                style={{
                  ...fillBtnStyle,
                  background: "rgba(255,255,255,0.55)",
                  border: "1px solid rgba(204,128,152,0.4)",
                  color: "#cc8098",
                  width: "fit-content",
                  padding: "8px 18px",
                  fontSize: 11,
                }}
              >
                <Plus size={13} /> Add Social Link
              </button>
            </div>

            {uploadProgress > 0 && uploadProgress < 100 && (
              <div
                data-ocid="admin.upload.loading_state"
                style={{
                  height: 4,
                  background: "rgba(190,170,210,0.2)",
                  borderRadius: 50,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    background: "linear-gradient(to right, #cc8098, #b8aed4)",
                    borderRadius: 50,
                    transition: "width 0.3s",
                    width: `${uploadProgress}%`,
                  }}
                />
              </div>
            )}

            <div>
              <button
                type="submit"
                data-ocid="admin.zine.submit_button"
                disabled={createZine.isPending}
                style={{
                  ...fillBtnStyle,
                  opacity: createZine.isPending ? 0.7 : 1,
                }}
              >
                {createZine.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Plus size={16} />
                )}
                {createZine.isPending ? "Uploading..." : "Create Zine"}
              </button>
            </div>
          </form>
        </section>

        {/* Manage Zines */}
        <section style={cardStyle}>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontSize: 22,
              fontWeight: 400,
              color: "#1e1e1e",
              marginBottom: 20,
            }}
          >
            Manage <em style={{ color: "#cc8098" }}>Zines</em>
          </h2>
          {zines.length === 0 ? (
            <p
              data-ocid="admin.zines.empty_state"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 14,
                color: "#8a8a8a",
              }}
            >
              No zines yet.
            </p>
          ) : (
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                listStyle: "none",
                padding: 0,
                margin: 0,
              }}
            >
              {zines.map(([id, zine], i) => (
                <li
                  key={id}
                  data-ocid={`admin.zine.item.${i + 1}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                    padding: "12px 16px",
                    background: "rgba(190,170,210,0.08)",
                    borderRadius: 12,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 14,
                      fontWeight: 400,
                      color: "#1e1e1e",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {zine.title}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    data-ocid={`admin.zine.delete_button.${i + 1}`}
                    onClick={() => {
                      if (confirm(`Delete "${zine.title}"?`)) {
                        deleteZine.mutate(id, {
                          onSuccess: () => toast.success("Zine deleted"),
                          onError: () => toast.error("Failed to delete"),
                        });
                      }
                    }}
                    style={{
                      color: "#cc8098",
                      flexShrink: 0,
                      borderRadius: "50%",
                    }}
                  >
                    <Trash2 size={16} />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Site Social Links */}
        <section style={cardStyle}>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontSize: 22,
              fontWeight: 400,
              color: "#1e1e1e",
              marginBottom: 20,
            }}
          >
            Site <em style={{ color: "#cc8098" }}>Social Links</em>
          </h2>
          <form
            onSubmit={handleAddSocialLink}
            style={{
              display: "flex",
              gap: 10,
              marginBottom: 16,
              flexWrap: "wrap",
            }}
          >
            <Input
              placeholder="Platform name"
              value={newSocialName}
              data-ocid="admin.social.name.input"
              onChange={(e) => setNewSocialName(e.target.value)}
              style={{
                background: "rgba(255,255,255,0.75)",
                border: "1px solid rgba(190,170,210,0.35)",
                borderRadius: 12,
                maxWidth: 180,
              }}
            />
            <Input
              placeholder="URL"
              value={newSocialUrl}
              data-ocid="admin.social.url.input"
              onChange={(e) => setNewSocialUrl(e.target.value)}
              style={{
                background: "rgba(255,255,255,0.75)",
                border: "1px solid rgba(190,170,210,0.35)",
                borderRadius: 12,
                flex: 1,
                minWidth: 180,
              }}
            />
            <button
              type="submit"
              data-ocid="admin.social.add.button"
              disabled={addSocialLink.isPending}
              style={{ ...fillBtnStyle, padding: "10px 20px" }}
            >
              {addSocialLink.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus size={16} />
              )}
            </button>
          </form>
          {socialLinks.length === 0 ? (
            <p
              data-ocid="admin.social.empty_state"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 14,
                color: "#8a8a8a",
              }}
            >
              No social links yet.
            </p>
          ) : (
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                listStyle: "none",
                padding: 0,
                margin: 0,
              }}
            >
              {socialLinks.map((link, i) => (
                <li
                  key={link.name}
                  data-ocid={`admin.social.item.${i + 1}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                    padding: "12px 16px",
                    background: "rgba(190,170,210,0.08)",
                    borderRadius: 12,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <p
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: 14,
                        fontWeight: 500,
                        color: "#1e1e1e",
                        margin: 0,
                      }}
                    >
                      {link.name}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: 12,
                        color: "#8a8a8a",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        margin: 0,
                      }}
                    >
                      {link.url}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    data-ocid={`admin.social.delete_button.${i + 1}`}
                    onClick={() => {
                      deleteSocialLink.mutate(link.name, {
                        onSuccess: () => toast.success("Removed"),
                        onError: () => toast.error("Failed"),
                      });
                    }}
                    style={{
                      color: "#cc8098",
                      flexShrink: 0,
                      borderRadius: "50%",
                    }}
                  >
                    <Trash2 size={16} />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Edit About */}
        <section style={cardStyle}>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontSize: 22,
              fontWeight: 400,
              color: "#1e1e1e",
              marginBottom: 20,
            }}
          >
            Edit <em style={{ color: "#cc8098" }}>About Page</em>
          </h2>
          <Textarea
            data-ocid="admin.about.textarea"
            value={aboutDraft}
            onChange={(e) => setAboutDraft(e.target.value)}
            rows={8}
            placeholder="Write about MoAzine..."
            style={{
              background: "rgba(255,255,255,0.75)",
              border: "1px solid rgba(190,170,210,0.35)",
              borderRadius: 12,
              marginBottom: 16,
              width: "100%",
            }}
          />
          <button
            type="button"
            data-ocid="admin.about.save_button"
            onClick={handleSaveAbout}
            disabled={updateAbout.isPending}
            style={{
              ...fillBtnStyle,
              opacity: updateAbout.isPending ? 0.7 : 1,
            }}
          >
            {updateAbout.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : null}
            {updateAbout.isPending ? "Saving..." : "Save About Page"}
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
}
