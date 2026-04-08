import { BookOpen, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface FlipBookViewerProps {
  pages: string[];
  title?: string;
  onClose?: () => void;
  isModal?: boolean;
}

function useIsMobile() {
  const [mobile, setMobile] = useState(window.innerWidth < 700);
  useEffect(() => {
    const handler = () => setMobile(window.innerWidth < 700);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return mobile;
}

// Single page face component
function PageFace({
  src,
  alt,
  style,
}: {
  src: string;
  alt: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        borderRadius: 4,
        background: "#f8f4ef",
        boxShadow: "inset 0 0 12px rgba(0,0,0,0.12)",
        ...style,
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
    </div>
  );
}

export default function FlipBookViewer({
  pages,
  title,
  onClose,
  isModal,
}: FlipBookViewerProps) {
  const isMobile = useIsMobile();

  // Each "spread" is 2 pages on desktop (left + right), or 1 page on mobile
  const pagesPerSpread = isMobile ? 1 : 2;
  const totalSpreads = Math.ceil(pages.length / pagesPerSpread);

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<"forward" | "backward">(
    "forward",
  );
  const [pendingSpread, setPendingSpread] = useState<number | null>(null);
  const flipTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Current pages to display
  const leftPageIdx = spreadIndex * pagesPerSpread;
  const rightPageIdx = isMobile ? null : spreadIndex * 2 + 1;

  const leftPage = pages[leftPageIdx] ?? null;
  const rightPage =
    rightPageIdx !== null ? (pages[rightPageIdx] ?? null) : null;

  function goToSpread(target: number) {
    if (isFlipping || target < 0 || target >= totalSpreads) return;
    const dir = target > spreadIndex ? "forward" : "backward";
    setFlipDirection(dir);
    setPendingSpread(target);
    setIsFlipping(true);
    if (flipTimeout.current) clearTimeout(flipTimeout.current);
    flipTimeout.current = setTimeout(() => {
      setSpreadIndex(target);
      setIsFlipping(false);
      setPendingSpread(null);
    }, 600);
  }

  function goNext() {
    goToSpread(spreadIndex + 1);
  }

  function goPrev() {
    goToSpread(spreadIndex - 1);
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (flipTimeout.current) clearTimeout(flipTimeout.current);
    };
  }, []);

  // Page counter info
  const currentPageNum = spreadIndex * pagesPerSpread + 1;
  const endPageNum = Math.min(
    currentPageNum + pagesPerSpread - 1,
    pages.length,
  );

  if (pages.length === 0) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "64px 0",
          color: "#8a8a8a",
          gap: 12,
        }}
      >
        <BookOpen size={40} style={{ opacity: 0.35 }} />
        <p style={{ fontFamily: "'Jost', sans-serif", fontSize: 14 }}>
          No pages available.
        </p>
      </div>
    );
  }

  // Portrait page dimensions
  const pageW = isMobile ? 280 : 260;
  const pageH = Math.round((pageW * 14) / 9);

  // Flipping page
  const flipPage =
    flipDirection === "forward" ? (rightPage ?? leftPage) : leftPage;
  const flipPageAlt =
    flipDirection === "forward"
      ? `Page ${rightPageIdx !== null ? rightPageIdx + 1 : leftPageIdx + 1}`
      : `Page ${leftPageIdx + 1}`;

  // The flipping angle
  const flipAngle = flipDirection === "forward" ? -180 : 180;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
        userSelect: "none",
      }}
    >
      {/* Title */}
      {title && (
        <h3
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: "italic",
            fontSize: 22,
            fontWeight: 400,
            textAlign: "center",
            color: "rgba(255,255,255,0.95)",
            margin: 0,
            textShadow: "0 2px 12px rgba(0,0,0,0.4)",
          }}
        >
          {title}
        </h3>
      )}

      {/* Book viewer */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        {/* Prev button */}
        <button
          type="button"
          data-ocid="flipbook.pagination_prev"
          onClick={goPrev}
          disabled={spreadIndex === 0 || isFlipping}
          aria-label="Previous page"
          style={{
            position: "absolute",
            left: isMobile ? -44 : -56,
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "rgba(253,251,247,0.15)",
            border: "1px solid rgba(255,255,255,0.25)",
            backdropFilter: "blur(8px)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: spreadIndex === 0 || isFlipping ? "not-allowed" : "pointer",
            opacity: spreadIndex === 0 ? 0.3 : 1,
            transition: "opacity 0.2s, background 0.2s",
            zIndex: 10,
          }}
          onMouseEnter={(e) => {
            if (spreadIndex !== 0)
              (e.currentTarget as HTMLElement).style.background =
                "rgba(204,128,152,0.35)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background =
              "rgba(253,251,247,0.15)";
          }}
        >
          <ChevronLeft size={20} />
        </button>

        {/* Book container */}
        <div
          style={{
            perspective: "1200px",
            display: "flex",
            alignItems: "stretch",
            position: "relative",
          }}
        >
          {/* Left page (or single page on mobile) */}
          <div
            style={{
              width: pageW,
              height: pageH,
              position: "relative",
              boxShadow: isMobile
                ? "4px 0 24px rgba(0,0,0,0.35)"
                : "4px 0 16px rgba(0,0,0,0.25)",
              borderRadius: isMobile ? "6px 6px 6px 6px" : "6px 0 0 6px",
              overflow: "hidden",
            }}
          >
            {leftPage ? (
              <PageFace src={leftPage} alt={`Page ${leftPageIdx + 1}`} />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(160deg, #f0e8f8, #e8f0f8)",
                  borderRadius: 4,
                }}
              />
            )}
          </div>

          {/* Spine */}
          {!isMobile && (
            <div
              style={{
                width: 10,
                background:
                  "linear-gradient(to right, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.06) 40%, rgba(0,0,0,0.14) 100%)",
                zIndex: 3,
                flexShrink: 0,
                boxShadow:
                  "inset 2px 0 6px rgba(0,0,0,0.15), inset -2px 0 6px rgba(0,0,0,0.1)",
              }}
            />
          )}

          {/* Right page */}
          {!isMobile && (
            <div
              style={{
                width: pageW,
                height: pageH,
                position: "relative",
                boxShadow: "-4px 0 16px rgba(0,0,0,0.2)",
                borderRadius: "0 6px 6px 0",
                overflow: "hidden",
              }}
            >
              {rightPage ? (
                <PageFace src={rightPage} alt={`Page ${rightPageIdx! + 1}`} />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    background: "linear-gradient(160deg, #f8f4ef, #ede8f5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(0,0,0,0.15)",
                    fontSize: 48,
                    fontFamily: "'Playfair Display', serif",
                    fontStyle: "italic",
                    borderRadius: 4,
                  }}
                >
                  ✦
                </div>
              )}
            </div>
          )}

          {/* Flipping page overlay — CSS 3D page turn */}
          {isFlipping && pendingSpread !== null && (
            <div
              style={{
                position: "absolute",
                top: 0,
                width: pageW,
                height: pageH,
                // Flip from right side going forward, left side going backward
                left: !isMobile && flipDirection === "forward" ? pageW + 10 : 0,
                transformOrigin:
                  flipDirection === "forward" ? "left center" : "right center",
                animation: "pageTurn 0.6s ease-in-out forwards",
                zIndex: 5,
                borderRadius:
                  flipDirection === "forward" ? "0 6px 6px 0" : "6px 0 0 6px",
                overflow: "hidden",
                boxShadow:
                  flipDirection === "forward"
                    ? "-8px 0 24px rgba(0,0,0,0.35)"
                    : "8px 0 24px rgba(0,0,0,0.35)",
                backfaceVisibility: "hidden",
              }}
            >
              <style>{`
                @keyframes pageTurn {
                  0%   { transform: rotateY(0deg); }
                  100% { transform: rotateY(${flipAngle}deg); }
                }
              `}</style>
              {flipPage && (
                <PageFace
                  src={flipPage}
                  alt={flipPageAlt}
                  style={{
                    boxShadow: "none",
                    borderRadius: 0,
                  }}
                />
              )}
            </div>
          )}
        </div>

        {/* Next button */}
        <button
          type="button"
          data-ocid="flipbook.pagination_next"
          onClick={goNext}
          disabled={spreadIndex >= totalSpreads - 1 || isFlipping}
          aria-label="Next page"
          style={{
            position: "absolute",
            right: isMobile ? -44 : -56,
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "rgba(253,251,247,0.15)",
            border: "1px solid rgba(255,255,255,0.25)",
            backdropFilter: "blur(8px)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor:
              spreadIndex >= totalSpreads - 1 || isFlipping
                ? "not-allowed"
                : "pointer",
            opacity: spreadIndex >= totalSpreads - 1 ? 0.3 : 1,
            transition: "opacity 0.2s, background 0.2s",
            zIndex: 10,
          }}
          onMouseEnter={(e) => {
            if (spreadIndex < totalSpreads - 1)
              (e.currentTarget as HTMLElement).style.background =
                "rgba(204,128,152,0.35)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background =
              "rgba(253,251,247,0.15)";
          }}
        >
          <ChevronRight size={20} />
        </button>

        {/* Close button */}
        {isModal && onClose && (
          <button
            type="button"
            aria-label="Close flipbook"
            onClick={onClose}
            style={{
              position: "absolute",
              top: -48,
              right: -8,
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.3)",
              backdropFilter: "blur(8px)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "background 0.2s",
              zIndex: 20,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "rgba(204,128,152,0.4)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "rgba(255,255,255,0.15)";
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Page counter */}
      <div
        style={{
          background: "rgba(10,10,20,0.55)",
          backdropFilter: "blur(8px)",
          borderRadius: 50,
          padding: "5px 18px",
          fontFamily: "'Jost', sans-serif",
          fontSize: 12,
          color: "rgba(255,255,255,0.8)",
          letterSpacing: "0.06em",
        }}
      >
        {isMobile
          ? `${currentPageNum} / ${pages.length}`
          : `${currentPageNum}${endPageNum > currentPageNum ? `–${endPageNum}` : ""} / ${pages.length}`}
      </div>

      {/* Thumbnail strip */}
      <div
        style={{
          display: "flex",
          gap: 6,
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: isMobile ? pageW + 80 : pageW * 2 + 80,
        }}
      >
        {pages.map((src, idx) => {
          const thumbSpread = isMobile ? idx : Math.floor(idx / 2);
          const isActive = thumbSpread === spreadIndex;
          return (
            <button
              key={`thumb-pg-${src.slice(-16)}-${idx}`}
              type="button"
              onClick={() => goToSpread(thumbSpread)}
              aria-label={`Go to page ${idx + 1}`}
              style={{
                width: 40,
                height: 62,
                borderRadius: 5,
                overflow: "hidden",
                border: `2px solid ${isActive ? "#cc8098" : "rgba(255,255,255,0.2)"}`,
                padding: 0,
                cursor: "pointer",
                transition: "border-color 0.2s, transform 0.2s",
                transform: isActive ? "scale(1.1)" : "none",
                background: "#1e1e2e",
                flexShrink: 0,
              }}
            >
              <img
                src={src}
                alt={`Page ${idx + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
