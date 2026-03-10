"use client";

import React, { useEffect, useRef } from "react";

/* ─── FONT HELPER ─── */
const syne: React.CSSProperties = { fontFamily: "'Syne', sans-serif" };

/* ─── PHONE MOCKUP ─── */
function PhoneMockup({
  variant,
  size = "md",
}: {
  variant: "alert" | "monitor";
  size?: "sm" | "md";
}) {
  const widths: Record<string, string> = { sm: "144px", md: "176px" };
  return (
    <div
      style={{
        width: widths[size],
        background: "#1a1a1a",
        borderRadius: 36,
        padding: 10,
        boxShadow: "0 40px 80px rgba(0,0,0,.25), 0 8px 24px rgba(0,0,0,.15)",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          borderRadius: 28,
          overflow: "hidden",
          aspectRatio: "9/19",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 72,
            height: 26,
            background: "#1a1a1a",
            borderRadius: "0 0 16px 16px",
            zIndex: 10,
          }}
        />
        {variant === "alert" && <AlertScreen />}
        {variant === "monitor" && <MonitorScreen />}
      </div>
    </div>
  );
}

function AlertScreen() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        paddingTop: 36,
        background: "linear-gradient(180deg,#141a14,#1c2e1c)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 14px 10px",
        }}
      >
        <span
          style={{
            ...syne,
            fontSize: 10,
            fontWeight: 700,
            color: "white",
          }}
        >
          Emergency Alert
        </span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
          padding: "0 14px",
          flex: 1,
        }}
      >
        {[10, 22, 32, 18, 40, 28, 14, 36, 24, 10].map((h, i) => (
          <div
            key={i}
            className="animate-wave"
            style={{
              width: 4,
              height: h,
              borderRadius: 2,
              background: "linear-gradient(180deg,#A8C9C8,#4E8080)",
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>
      <div
        style={{
          margin: "0 10px 14px",
          background: "rgba(220,80,60,.15)",
          border: "1px solid rgba(220,80,60,.3)",
          borderRadius: 14,
          padding: "10px 12px",
        }}
      >
        <div
          style={{
            fontSize: 7,
            color: "#f87171",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            marginBottom: 4,
          }}
        >
          ⚠ Alert Detected
        </div>
        <div
          style={{ ...syne, fontSize: 10, fontWeight: 700, color: "#fca5a5" }}
        >
          Gunshot Sound
        </div>
        <div
          style={{ fontSize: 7, color: "rgba(252,165,165,.6)", marginTop: 2 }}
        >
          Confidence 94% · 2s ago
        </div>
      </div>
    </div>
  );
}

function MonitorScreen() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        paddingTop: 36,
        background: "linear-gradient(180deg,#141a14,#0f1e0f)",
      }}
    >
      <div style={{ padding: "0 14px 10px" }}>
        <div style={{ ...syne, fontSize: 10, color: "white", fontWeight: 700 }}>
          Monitoring
        </div>
        <div
          style={{ fontSize: 7, color: "#86efac", opacity: 0.7, marginTop: 2 }}
        >
          Listening in background…
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          margin: "8px 0 12px",
        }}
      >
        <div
          className="animate-ring"
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            border: "2px solid #7CA9A8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -6,
              borderRadius: "50%",
              border: "1px solid rgba(122,158,126,.25)",
            }}
          />
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#A8C9C8"
            strokeWidth="1.8"
          >
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="23" />
            <line x1="8" y1="23" x2="16" y2="23" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ─── SVG ICONS ─── */
const MicIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    style={{ width: "100%", height: "100%" }}
  >
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" y1="19" x2="12" y2="23" />
    <line x1="8" y1="23" x2="16" y2="23" />
  </svg>
);
const BellIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    style={{ width: "100%", height: "100%" }}
  >
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);
const ScreenIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    style={{ width: "100%", height: "100%" }}
  >
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);
const StarIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    style={{ width: "100%", height: "100%" }}
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
const PhoneIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    style={{ width: "100%", height: "100%" }}
  >
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);
const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    style={{ width: "100%", height: "100%" }}
  >
    <circle cx="11" cy="11" r="8" />
    <polyline points="21 21 16.65 16.65" />
  </svg>
);

/* ─── SECTION LABEL ─── */
function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <span
      style={{
        display: "block",
        fontSize: "0.78rem",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        color: light ? "#A8C9C8" : "#4E8080",
        marginBottom: 12,
      }}
    >
      {children}
    </span>
  );
}

/* ─── ICON WRAP ─── */
function IconWrap({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: 13,
        background: "linear-gradient(135deg,#D6E8E8,rgba(122,158,126,.15))",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#4E8080",
        flexShrink: 0,
        padding: 10,
      }}
    >
      {children}
    </div>
  );
}

/* ─── MAIN PAGE ─── */
export default function Page() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Nav scroll effect
    const handleScroll = () => {
      if (navRef.current) {
        navRef.current.style.boxShadow =
          window.scrollY > 20 ? "0 2px 24px rgba(46,79,49,.08)" : "none";
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Scroll reveal (pure CSS approach via IntersectionObserver — no GSAP dependency needed)
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    els.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      el.style.transition = "opacity 0.65s ease, transform 0.65s ease";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            setTimeout(
              () => {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
              },
              60 * (Array.from(els).indexOf(el) % 4),
            );
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12 },
    );

    els.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* ── NAV ── */}
      <nav
        ref={navRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 5%",
          background: "rgba(255,255,255,0.88)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(122,158,126,.15)",
          transition: "box-shadow 0.3s",
        }}
      >
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            ...syne,
            fontWeight: 700,
            fontSize: "1.1rem",
            color: "#1A2626",
          }}
        >
          <img
            src="/logo_emergencyalert.png"
            alt="Logo"
            style={{
              width: 34,
              height: 34,
              objectFit: "contain",
              borderRadius: 10,
            }}
          />
          Emergency Alert
        </a>
        <ul
          style={{
            display: "flex",
            alignItems: "center",
            gap: 32,
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
          className="hidden-mobile"
        >
          {[
            ["#preview", "Features"],
            ["#how", "How it works"],
            ["#download", "Download"],
          ].map(([h, l]) => (
            <li key={h}>
              <a
                href={h}
                style={{
                  fontSize: "0.88rem",
                  fontWeight: 500,
                  color: "#4D6363",
                  textDecoration: "none",
                }}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#download"
          style={{
            ...syne,
            background: "#2D5554",
            color: "white",
            padding: "10px 22px",
            borderRadius: 100,
            fontSize: "0.88rem",
            fontWeight: 600,
            textDecoration: "none",
          }}
          className="hidden-mobile"
        >
          Download App
        </a>
      </nav>

      {/* ── HERO ── */}
      <section
        id="hero"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "120px 5% 80px",
          textAlign: "center",
          background:
            "radial-gradient(ellipse 70% 50% at 50% -10%,rgba(168,197,172,.28) 0%,transparent 70%), radial-gradient(ellipse 40% 30% at 85% 60%,rgba(122,158,126,.12) 0%,transparent 60%), #fff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="reveal"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#D6E8E8",
            color: "#2D5554",
            padding: "6px 16px",
            borderRadius: 100,
            fontSize: "0.78rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 24,
          }}
        >
          <span
            className="animate-pulse-dot"
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#7CA9A8",
              display: "inline-block",
            }}
          />
          Sound Detection System
        </div>

        <h1
          className="reveal"
          style={{
            ...syne,
            fontSize: "clamp(2rem,6vw,5rem)",
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "#1A2626",
            maxWidth: 780,
            margin: "0 auto 20px",
          }}
        >
          Detect <span style={{ color: "#4E8080" }}>Emergencies</span>
          <br />
          in Real Time
        </h1>

        <p
          className="reveal"
          style={{
            fontSize: "clamp(1rem,1.8vw,1.15rem)",
            color: "#4D6363",
            maxWidth: 550,
            margin: "0 auto 36px",
            lineHeight: 1.7,
            fontWeight: 300,
          }}
        >
          Aplikasi ini membantu Anda mendeteksi bahaya di sekitar Anda. Lebih
          waspada di lingkungan Anda.
        </p>

        <div
          className="reveal"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            justifyContent: "center",
            marginBottom: 36,
          }}
        >
          {["Sirene", "Alarm Kebakaran", "Klakson Kendaraan", "Tembakan"].map(
            (s) => (
              <span
                key={s}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: "0.83rem",
                  fontWeight: 500,
                  color: "#4D6363",
                  background: "#EFF3F3",
                  padding: "7px 16px",
                  borderRadius: 100,
                  border: "1px solid #D9E2E2",
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "#7CA9A8",
                    display: "inline-block",
                  }}
                />
                {s}
              </span>
            ),
          )}
        </div>

        <div
          className="reveal"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 12,
            justifyContent: "center",
            marginBottom: 56,
          }}
        >
          <a
            href="#download"
            style={{
              ...syne,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "#2D5554",
              color: "white",
              padding: "14px 30px",
              borderRadius: 100,
              fontSize: "0.95rem",
              fontWeight: 600,
              textDecoration: "none",
              boxShadow: "0 4px 20px rgba(46,79,49,.28)",
            }}
          >
            Download App
          </a>
        </div>
      </section>

      {/* ── PREVIEW ── */}
      <section
        id="preview"
        style={{ background: "#F8FAF8", padding: "96px 5%" }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: 56,
            alignItems: "center",
          }}
        >
          <div
            className="reveal"
            style={{
              display: "flex",
              gap: 14,
              alignItems: "flex-end",
              justifyContent: "center",
            }}
          >
            <PhoneMockup variant="monitor" size="sm" />
            <PhoneMockup variant="alert" size="md" />
          </div>
          <div>
            <SectionLabel>App Preview</SectionLabel>
            <h2
              className="reveal"
              style={{
                ...syne,
                fontSize: "clamp(1.8rem,3.5vw,2.6rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-0.025em",
                color: "#1A2626",
                marginBottom: 14,
              }}
            >
              Everything happens
              <br />
              automatically
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                {
                  icon: <SearchIcon />,
                  title: "Real-Time Sound Detection",
                  desc: "AI menganalisis audio sekitar untuk mengidentifikasi suara darurat dalam hitungan milidetik.",
                },
                {
                  icon: <BellIcon />,
                  title: "Instant Emergency Alert",
                  desc: "Saat ada suara berbahaya, peringatan akan langsung muncul di perangkat Anda.",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="reveal"
                  style={{ display: "flex", gap: 14, alignItems: "flex-start" }}
                >
                  <IconWrap>{f.icon}</IconWrap>
                  <div>
                    <div
                      style={{
                        ...syne,
                        fontWeight: 700,
                        color: "#1A2626",
                        marginBottom: 5,
                      }}
                    >
                      {f.title}
                    </div>
                    <p
                      style={{
                        fontSize: "0.88rem",
                        color: "#4D6363",
                        lineHeight: 1.65,
                      }}
                    >
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        id="how"
        style={{
          padding: "96px 5%",
          background: "linear-gradient(160deg,#2D5554,#4E8080)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            className="reveal"
            style={{ textAlign: "center", marginBottom: 56 }}
          >
            <SectionLabel light>How It Works</SectionLabel>
            <h2
              style={{
                ...syne,
                fontSize: "clamp(1.8rem,3.5vw,2.6rem)",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                color: "white",
                marginBottom: 12,
              }}
            >
              Three steps to use
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 40,
              position: "relative",
            }}
          >
            {[
              {
                n: 1,
                icon: <PhoneIcon />,
                title: "Install the App",
                desc: "Unduh aplikasinya dan rasakan manfaatnya.",
              },
              {
                n: 2,
                icon: <MicIcon />,
                title: "System Listens",
                desc: "Klik tombol dan AI akan menganalisis suara di sekitar.",
              },
              {
                n: 3,
                icon: <BellIcon />,
                title: "Alerts Sent Instantly",
                desc: "Ketika suara berbahaya terdeteksi, maka sistem akan memunculkan notifikasi dan pop-up",
              },
            ].map((s) => (
              <div
                key={s.n}
                className="reveal"
                style={{ textAlign: "center", padding: "0 16px" }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    margin: "0 auto 10px",
                    color: "#A8C9C8",
                  }}
                >
                  {s.icon}
                </div>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,.2)",
                    background: "rgba(255,255,255,.07)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 22px",
                    ...syne,
                    fontSize: "1.5rem",
                    fontWeight: 800,
                    color: "white",
                    position: "relative",
                  }}
                >
                  {s.n}
                  <div
                    style={{
                      position: "absolute",
                      inset: -5,
                      borderRadius: "50%",
                      border: "1px solid rgba(168,197,172,.2)",
                    }}
                  />
                </div>
                <h3
                  style={{
                    ...syne,
                    fontWeight: 700,
                    color: "white",
                    marginBottom: 10,
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "rgba(255,255,255,.6)",
                    lineHeight: 1.65,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOWNLOAD ── */}
      <section
        id="download"
        style={{ background: "#F8FAF8", padding: "96px 5%" }}
      >
        <div
          style={{
            maxWidth: 640,
            margin: "0 auto",
            background: "white",
            borderRadius: 32,
            padding: "64px 5%",
            border: "1px solid #EFF3F3",
            boxShadow: "0 4px 40px rgba(122,158,126,.08)",
            textAlign: "center",
          }}
        >
          <SectionLabel>Get the App</SectionLabel>
          <h2
            className="reveal"
            style={{
              ...syne,
              fontSize: "clamp(1.8rem,3.5vw,2.3rem)",
              fontWeight: 800,
              letterSpacing: "-0.025em",
              color: "#1A2626",
              marginBottom: 12,
            }}
          >
            Download Emergency Alert App
          </h2>

          {/* QR Placeholder */}
          <div
            className="reveal"
            style={{ margin: "0 auto 20px", width: 172, height: 172 }}
          >
            <img
              src="/qr-code.png"
              alt="QR Code Download"
              style={{
                width: 172,
                height: 172,
                borderRadius: 16,
                display: "block",
              }}
            />
          </div>
          <p
            className="reveal"
            style={{ fontSize: "0.82rem", color: "#7A917A", marginBottom: 32 }}
          >
            Scan the QR code to download the app
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#2D5554", padding: "44px 5%" }}>
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img
              src="/logo_emergencyalert.png"
              alt="Logo"
              style={{
                width: 38,
                height: 38,
                objectFit: "contain",
                borderRadius: 10,
              }}
            />
            <div>
              <div style={{ ...syne, fontWeight: 700, color: "white" }}>
                Emergency Alert
              </div>
            </div>
          </div>
          <div
            style={{
              fontSize: "0.85rem",
              color: "rgba(255,255,255,.6)",
              textAlign: "right",
            }}
          >
            <div style={{ fontSize: "0.75rem", opacity: 0.4, marginTop: 4 }}>
              © 2025 Emergency Alert. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 640px) {
          .hidden-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
