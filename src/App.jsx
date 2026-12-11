import React, { useEffect, useMemo, useState } from "react";

import basement from "./images/Basement_Floor_Plan.png";
import floor1 from "./images/First_Floor_Floor_Plan.png";
import floor2 from "./images/Second_Floor_Floor_Plan.png";

import exterior1 from "./images/Per 01(1).png";
import exterior2 from "./images/Per 02(1).png";
import exterior3 from "./images/Per 03(1).png";
import exterior4 from "./images/Per 04(1).png";
import exterior5 from "./images/Per 05(1).png";
import exterior6 from "./images/Per 01(2).png";
import exterior7 from "./images/Per 02(2).png";
import exterior8 from "./images/Per 03(2).png";
import exterior9 from "./images/Per 04(2).png";
import exterior10 from "./images/Per 05(2).png";
import event1 from "./images/Event 01(1).png";
import event2 from "./images/Event 02(1).png";
import event3 from "./images/Event 01(2).png";
import event4 from "./images/Event 02(2).png";
import lobby1 from "./images/Lobby 01(1).png";
import lobby2 from "./images/Lobby 02(1).png";
import lobby3 from "./images/Lobby 03(1).png";
import lobby4 from "./images/Lobby 01(2).png";
import lobby5 from "./images/Lobby 02(2).png";
import lobby6 from "./images/Lobby 03(2).png";
import classroom1 from "./images/Class 01(1).png";
import classroom2 from "./images/Class 02(1).png";
import classroom3 from "./images/Class 03(1).png";
import classroom4 from "./images/Class 04(1).png";

import overview from "./images/Overview.jpg";
import projectTimeline from "./images/Project_Timeline.png";

const DONATE_URL =
  "https://us.mohid.co/pa/pittsburgh/map/masjid/online/donation/37";

const SUGGESTIONS_EMAIL = "map.expansion@mapitt.org";
const SUGGESTIONS_SUBJECT = "MAP Expansion Website Suggestion";

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  SUGGESTIONS_EMAIL
)}&su=${encodeURIComponent(SUGGESTIONS_SUBJECT)}`;

export default function App() {
  const [videoErrors, setVideoErrors] = useState({});
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightingFilter, setLightingFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null); // { src, alt, label } | null

  const galleryItems = useMemo(
    () => [
      { id: 6, tag: "Exterior", label: "Exterior View 6", lighting: "Day", img: exterior6 },
      { id: 7, tag: "Exterior", label: "Exterior View 7", lighting: "Day", img: exterior7 },
      { id: 8, tag: "Exterior", label: "Exterior View 8", lighting: "Day", img: exterior8 },
      { id: 9, tag: "Exterior", label: "Exterior View 9", lighting: "Day", img: exterior9 },
      { id: 10, tag: "Exterior", label: "Exterior View 10", lighting: "Day", img: exterior10 },
      { id: 1, tag: "Exterior", label: "Exterior View 1", lighting: "Night", img: exterior1 },
      { id: 2, tag: "Exterior", label: "Exterior View 2", lighting: "Night", img: exterior2 },
      { id: 3, tag: "Exterior", label: "Exterior View 3", lighting: "Night", img: exterior3 },
      { id: 4, tag: "Exterior", label: "Exterior View 4", lighting: "Night", img: exterior4 },
      { id: 5, tag: "Exterior", label: "Exterior View 5", lighting: "Night", img: exterior5 },
      { id: 11, tag: "Interior", label: "Event Space View 1", lighting: "Day", img: event1 },
      { id: 12, tag: "Interior", label: "Event Space View 2", lighting: "Day", img: event2 },
      { id: 13, tag: "Interior", label: "Event Space View 3", lighting: "Night", img: event3 },
      { id: 14, tag: "Interior", label: "Event Space View 4", lighting: "Night", img: event4 },
      { id: 15, tag: "Interior", label: "Lobby View 1", lighting: "Day", img: lobby1 },
      { id: 16, tag: "Interior", label: "Lobby View 2", lighting: "Day", img: lobby2 },
      { id: 17, tag: "Interior", label: "Lobby View 3", lighting: "Day", img: lobby3 },
      { id: 18, tag: "Interior", label: "Lobby View 4", lighting: "Night", img: lobby4 },
      { id: 19, tag: "Interior", label: "Lobby View 5", lighting: "Night", img: lobby5 },
      { id: 20, tag: "Interior", label: "Lobby View 6", lighting: "Night", img: lobby6 },
      { id: 24, tag: "Interior", label: "Classroom View 1", lighting: "Day", img: classroom1 },
      { id: 25, tag: "Interior", label: "Classroom View 2", lighting: "Day", img: classroom2 },
      { id: 26, tag: "Interior", label: "Classroom View 3", lighting: "Day", img: classroom3 },
      { id: 27, tag: "Interior", label: "Classroom View 4", lighting: "Day", img: classroom4 },

      { id: 28, tag: "Plans", label: "Basement Level", img: basement },
      { id: 29, tag: "Plans", label: "First Floor", img: floor1 },
      { id: 30, tag: "Plans", label: "Second Floor", img: floor2 },
      { id: 31, tag: "Plans", label: "Overview", img: overview },
    ],
    []
  );

  const filters = ["All", "Exterior", "Interior", "Plans"];

  const showLightingFilter = activeFilter === "Exterior" || activeFilter === "Interior";
  const filteredItems = galleryItems.filter((item) =>
    (activeFilter === "All" || item.tag === activeFilter) &&
    (!showLightingFilter || lightingFilter === "All" || item.lighting === lightingFilter)
  );
  // In All, show all daytime photos, then all nighttime photos, then plans.
  // Stable sorting preserves the existing order within each lighting group.
  const lightingOrder = { Day: 0, Night: 1 };
  const filtered = activeFilter === "All"
    ? [...filteredItems].sort((a, b) =>
        (lightingOrder[a.lighting] ?? 2) - (lightingOrder[b.lighting] ?? 2)
      )
    : filteredItems;

  // Close lightbox with ESC
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  // QR code image that points to DONATE_URL
  const qrSrc = useMemo(() => {
    const encoded = encodeURIComponent(DONATE_URL);
    return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encoded}`;
  }, []);

  return (
    <div className="min-h-screen bg-[#070A12] text-white">
      {/* background glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_10%_10%,rgba(255,255,255,0.08),transparent_60%),radial-gradient(800px_500px_at_90%_20%,rgba(255,255,255,0.06),transparent_55%)]" />
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-white/10 backdrop-blur bg-[#070A12]/70">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center gap-4">
          <div className="min-w-0">
            <p className="font-semibold text-lg leading-tight truncate">
              Muslim Association of Greater Pittsburgh
            </p>
            <p className="text-sm text-white/70 font-medium">
              Community Center Expansion Project
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Light gray secondary */}
            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl border border-gray-300 bg-gray-200 text-gray-900 text-sm font-medium hover:bg-gray-300 transition"
            >
              Email Suggestions
            </a>

            {/* Green primary */}
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition"
            >
              Donate Now
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-14 md:pt-16 grid md:grid-cols-2 gap-12 items-center">
        {/* left */}
        <div>
          <div className="flex gap-2 flex-wrap">
            <span className="text-xs bg-white/10 border border-white/20 px-3 py-1 rounded-full text-white/80">
              Recreation
            </span>
            <span className="text-xs bg-white/10 border border-white/20 px-3 py-1 rounded-full text-white/80">
              Education
            </span>
            <span className="text-xs bg-white/10 border border-white/20 px-3 py-1 rounded-full text-white/80">
              Community
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-semibold mt-5 leading-tight">
            Honoring the Past.
            <br />
            Building the Future…
          </h1>

          <p className="text-white/70 mt-4 text-lg leading-relaxed">
            Explore the design drawings, exterior and interior renderings for our community
            center expansion — and share suggestions with us as we move forward.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mt-6">
            <a
              href="#gallery"
              className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-medium shadow-lg hover:bg-emerald-700 transition text-center"
            >
              View Drawings
            </a>

            <a
              href="#tour"
              className="px-6 py-3 rounded-2xl border border-gray-300 bg-gray-200 text-gray-900 shadow-lg hover:bg-gray-300 transition text-center"
            >
              Watch Virtual Tours
            </a>

            <a
              href="#roadmap"
              className="px-6 py-3 rounded-2xl border border-gray-300 bg-gray-200 text-gray-900 hover:bg-gray-300 transition text-center"
            >
              Project Timeline
            </a>

            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition text-center"
            >
              Send a Suggestion
            </a>

            <a
              href={DONATE_URL}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition text-center"
            >
              Donate Now
            </a>
          </div>
        </div>

        {/* right hero images: left tall + two stacked on right */}
        <div className="grid gap-1 md:grid-cols-2">
          <div className="md:row-span-2">
            <ImageTile
              src={exterior8}
              alt="Exterior View 8"
              tall
              onClick={() =>
                setLightbox({
                  src: exterior8,
                  alt: "Exterior View 8",
                  label: "Exterior View 8",
                })
              }
            />
          </div>

          <ImageTile
            src={event1}
            alt="Event Space View 1"
            onClick={() =>
              setLightbox({
                src: event1,
                alt: "Event Space View 1",
                label: "Event Space View 1",
              })
            }
          />
          <div className="-mt-2">
            <ImageTile
              src={classroom4}
              alt="Classroom View 4"
              onClick={() =>
                setLightbox({
                  src: classroom4,
                  alt: "Classroom View 4",
                  label: "Classroom View 4",
                })
              }
            />
          </div>
        </div>
      </section>

      {/* ANNOUNCEMENTS — NEWEST FIRST */}
      <section id="announcements" aria-labelledby="announcements-heading" className="relative max-w-6xl mx-auto px-6 pt-16">
        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-900/15 px-5 py-4">
          <h2 id="announcements-heading" className="text-2xl md:text-3xl font-semibold mb-4">Project Announcements</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-white/75">
            <li><time dateTime="2026-12-11" className="font-semibold text-emerald-300">December 11, 2026</time> — General Body Meeting to review final plans.</li>
            <li><time dateTime="2026-12" className="font-semibold text-emerald-300">December 2026</time> — Building permit application submitted.</li>
            <li><time dateTime="2026-11-16" className="font-semibold text-emerald-300">November 16, 2026</time> — Planning Meeting approved the project.</li>
            <li><time dateTime="2026-11" className="font-semibold text-emerald-300">November 2026</time> — Builder selection process started.</li>
            <li><time dateTime="2026-05" className="font-semibold text-emerald-300">May 2026</time> — Zoning clearances received for building variances.</li>
          </ul>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="max-w-6xl mx-auto px-6 pt-20">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs tracking-widest uppercase text-white/60">
            Design
          </p>
          <h2 className="text-3xl font-semibold mt-2">Explore the vision</h2>
          <p className="text-white/70 mt-3">
            Browse the exterior and interior renderings and floor plans. (Click any image to
            enlarge.)
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-2 mt-8 flex-wrap">
          {filters.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={activeFilter === t}
              onClick={() => { setActiveFilter(t); setLightingFilter("All"); }}
              className={`px-4 py-2 rounded-2xl border border-gray-300 text-sm transition ${
                activeFilter === t
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-200 text-gray-900 hover:bg-gray-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {showLightingFilter && (
          <div className="flex justify-center gap-2 mt-4 flex-wrap" role="group" aria-label={`${activeFilter} day and night filter`}>
            {["All", "Day", "Night"].map((lighting) => (
              <button
                key={lighting}
                type="button"
                aria-pressed={lightingFilter === lighting}
                onClick={() => setLightingFilter(lighting)}
                className={`px-4 py-2 rounded-full border text-sm transition ${
                  lightingFilter === lighting
                    ? "border-emerald-500 bg-emerald-600 text-white"
                    : "border-gray-300 bg-gray-200 text-gray-900 hover:bg-gray-300"
                }`}
              >
                {lighting === "All" ? "All Views" : lighting}
              </button>
            ))}
          </div>
        )}

        {/* Explore cards: medium gray background */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-gray-300 bg-gray-400 p-4 shadow-sm"
            >
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: item.img,
                    alt: item.label,
                    label: item.label,
                  })
                }
                className="block w-full text-left"
                aria-label={`Open ${item.label} larger`}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className={`h-48 w-full rounded-2xl border border-gray-300 hover:opacity-95 transition ${item.tag === "Plans" ? "object-contain bg-white" : "object-cover"}`}
                  loading="lazy"
                />
              </button>

              <div className="flex justify-between mt-3 text-sm text-black">
                <span>{item.label}</span>
                <span className="text-gray-700">{item.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VIRTUAL TOUR VIDEOS */}
      <section id="tour" className="relative max-w-6xl mx-auto px-6 py-20 scroll-mt-32" aria-labelledby="tour-heading">
        <div className="text-center">
          <p className="text-xs tracking-widest uppercase text-white/60">Virtual Tour</p>
          <h2 id="tour-heading" className="text-3xl font-semibold mt-2">Walk through the future center</h2>
          <p className="text-white/70 mt-3 mb-8">Explore the exterior and interior of our future community center.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {["Exterior", "Interior"].map((name) => (
            <article key={name} className="rounded-3xl overflow-hidden border border-gray-300 bg-gray-500/25 backdrop-blur-sm">
              <video
                controls
                playsInline
                preload="metadata"
                aria-label={`${name} virtual tour`}
                className="w-full aspect-video bg-black"
                onError={() => setVideoErrors((previous) => ({ ...previous, [name]: true }))}
              >
                <source src={`${import.meta.env.BASE_URL}videos/${name}.mp4`} type="video/mp4" onError={() => setVideoErrors((previous) => ({ ...previous, [name]: true }))} />
                Your browser does not support embedded video. Use the link below to open it.
              </video>
              <div className="px-5 py-4">
                <h3 className="font-semibold">{name} Tour</h3>
                {videoErrors[name] && <p className="mt-2 text-sm text-white/70">Video unavailable. Please check back soon.</p>}
                <a href={`${import.meta.env.BASE_URL}videos/${name}.mp4`} target="_blank" rel="noreferrer" className="inline-block mt-2 text-sm text-emerald-300 underline hover:text-emerald-200">Open {name.toLowerCase()} video</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECT TIMELINE — ILLUSTRATIVE SCHEDULE */}
      <section id="roadmap" className="relative max-w-6xl mx-auto px-6 pt-16 scroll-mt-32" aria-labelledby="roadmap-heading">
        <div className="rounded-3xl border border-emerald-400/40 bg-emerald-900/10 p-5 md:p-8">
          <div className="text-center mb-6">
            <p className="text-xs tracking-widest uppercase text-emerald-300">The journey ahead</p>
            <h2 id="roadmap-heading" className="text-3xl font-semibold mt-2">Project Timeline</h2>
            <p className="text-white/70 mt-3">An illustrative path from completed drawings in December 2026 to target build completion in October 2027.</p>
            <p className="text-sm text-emerald-200 mt-2">Sample schedule only — dates and phases are not confirmed.</p>
          </div>
          <button type="button" className="block w-full" aria-label="Enlarge sample project timeline" onClick={() => setLightbox({ src: projectTimeline, alt: "Illustrative project timeline from December 2026 to October 2027, not an approved schedule", label: "Project Timeline — Sample Schedule" })}>
            <img src={projectTimeline} alt="Sample timeline: December 2026 drawings complete; January 2027 builder selected; February site preparation; March–May foundation and structure; June–July building systems; August–September interior finishes; September–October inspections and final details; October 2027 target build completion. Dates are illustrative, not confirmed." width="1800" height="1180" className="w-full h-auto rounded-2xl border border-white/10 hover:opacity-95 transition" loading="lazy" />
          </button>
          <p className="text-center text-xs text-white/60 mt-3">Select the timeline to enlarge it.</p>
        </div>
      </section>

      {/* SUPPORT / DONATE + QR */}
      <section id="support" className="max-w-6xl mx-auto px-6 pb-20">
        <div className="rounded-3xl border border-gray-300 bg-gray-500/25 backdrop-blur-sm p-6 md:p-8">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <p className="text-xs tracking-widest uppercase text-white/70">
                Support the project
              </p>
              <h3 className="text-2xl md:text-3xl font-semibold mt-2">
                Help build what comes next
              </h3>
              <p className="text-white/75 mt-3 leading-relaxed">
                Your support helps move this expansion forward. Donate online,
                or scan the QR code to give from your phone.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={DONATE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition text-center"
                >
                  Donate Now
                </a>

                <a
                  href={GMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-2xl border border-gray-300 bg-gray-200 text-gray-900 hover:bg-gray-300 transition text-center"
                >
                  Email Suggestions
                </a>
              </div>

              <p className="mt-4 text-xs text-white/60">
                Or donate using this link:{" "}
                <span className="text-white/80 break-all">{DONATE_URL}</span>
              </p>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-3xl border border-gray-300 bg-white/5 p-5 flex items-center gap-5">
                <img
                  src={qrSrc}
                  alt="QR code to donate"
                  className="h-[140px] w-[140px] rounded-2xl border border-gray-300 bg-white"
                />
                <div>
                  <p className="font-semibold">Scan to donate</p>
                  <p className="text-sm text-white/75 mt-1">
                    Open your phone camera and point it at the QR code.
                  </p>
                  <a
                    href={DONATE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-3 text-sm underline text-white/80 hover:text-white"
                  >
                    Open donation page
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 text-center">
            <p className="text-xs text-white/50">
              © {new Date().getFullYear()} Muslim Association of Greater
              Pittsburgh
            </p>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightbox ? (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-white/80">{lightbox.label}</p>
              <button
                type="button"
                className="px-3 py-1 rounded-lg border border-gray-300 bg-gray-200 text-gray-900 hover:bg-gray-300 text-sm transition"
                onClick={() => setLightbox(null)}
              >
                Close
              </button>
            </div>

            <div className="rounded-3xl overflow-hidden border border-gray-300 bg-white">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full max-h-[80vh] object-contain bg-white"
              />
            </div>

            <p className="mt-3 text-xs text-white/50">
              Tip: press <span className="text-white/70">Esc</span> to close.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ImageTile({ src, alt, tall = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-full"
      aria-label={`Open ${alt} larger`}
    >
      <img
        src={src}
        alt={alt}
        className={[
          tall ? "h-80" : "h-40",
          "w-full object-cover rounded-3xl border border-gray-300 hover:opacity-95 transition",
        ].join(" ")}
        loading="lazy"
      />
    </button>
  );
}