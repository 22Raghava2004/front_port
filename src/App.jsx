import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Download,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Moon,
  Play,
  Sparkles,
  Sun,
  Terminal,
  X
} from "lucide-react";
import {
  ABOUT_DATA,
  DEVELOPER_PROJECTS_DATA,
  POSTS_DATA,
  PROJECTS_DATA,
  SITE_CONFIG,
  SKILLS_DATA,
  extractDriveFileId,
  getDriveDownloadUrl,
  getDriveEmbedUrl,
  getDriveThumbnailUrl
} from "./data/portfolioData.js";

const transition = { duration: 0.42, ease: [0.22, 1, 0.36, 1] };

function normalizePath(pathname) {
  if (!pathname) return "/";
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  if (cleaned === "/projects/creative") return "/projects";
  return cleaned;
}

function isCreativeProjectsRoute(pathname) {
  return normalizePath(pathname) === "/projects";
}

function isDeveloperProjectsRoute(pathname) {
  return normalizePath(pathname) === "/projects/developer";
}

function isProjectsRoute(pathname) {
  return isCreativeProjectsRoute(pathname) || isDeveloperProjectsRoute(pathname);
}

function isPlaceholderDriveUrl(url = "") {
  return url.includes("YOUR_DRIVE_FILE_ID");
}

function getProjectPreviewUrl(project) {
  const source = project.drive_video_url || project.media_url || "";
  if (!source || isPlaceholderDriveUrl(source)) return null;

  if (project.media_kind === "drive" || project.media_kind === "image") {
    const driveId = extractDriveFileId(source);
    if (driveId) return getDriveThumbnailUrl(source, "w1200");
  }
  return project.media_url || null;
}

function getSlidePlaybackUrl(slide) {
  const raw = slide.image_url || slide.media_url || slide.drive_video_url || "";
  if (!raw || isPlaceholderDriveUrl(raw)) return null;

  if (slide.media_kind === "drive") {
    return getDriveEmbedUrl(raw);
  }
  if (slide.media_kind === "image") {
    const driveId = extractDriveFileId(raw);
    return driveId ? getDriveThumbnailUrl(raw, "w1600") : raw;
  }
  return raw;
}

function Header({ active, setActive, isProjectPage, onNavigate, dayMode, setDayMode }) {
  const sectionLinks = ["Home", "Work", "Skills", "Posts", "About", "Contact"];

  function navigateSection(label) {
    setActive(label);
    document.getElementById(label.toLowerCase())?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  return (
    <header className="site-header">
      <div className="header-top">
        <a
          className="wordmark"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setActive("Home");
            onNavigate("/");
          }}
        >
          {SITE_CONFIG.site_title.toUpperCase()}
          <span>.</span>
        </a>

        <div className="header-controls">
          <div className="page-links" aria-label="Primary pages">
            <a
              href="/"
              className={!isProjectPage ? "page-pill active" : "page-pill"}
              onClick={(e) => {
                e.preventDefault();
                setActive("Home");
                onNavigate("/");
              }}
            >
              {!isProjectPage && (
                <motion.span
                  layoutId="page-pill-indicator"
                  className="pill-indicator"
                  transition={transition}
                />
              )}
              <span className="pill-label">Portfolio</span>
            </a>
            <a
              href="/projects"
              className={isProjectPage ? "page-pill active" : "page-pill"}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/projects");
              }}
            >
              {isProjectPage && (
                <motion.span
                  layoutId="page-pill-indicator"
                  className="pill-indicator"
                  transition={transition}
                />
              )}
              <span className="pill-label">All Projects</span>
            </a>
          </div>

          <button
            type="button"
            className="vision-icon-button"
            onClick={() => setDayMode((prev) => !prev)}
            aria-label={dayMode ? "Switch to night mode" : "Switch to day mode"}
            title={dayMode ? "Switch to Night vision" : "Switch to Day vision"}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dayMode ? "sun" : "moon"}
                className="vision-icon-glyph"
                initial={{ rotate: -70, scale: 0.55, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 70, scale: 0.55, opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                {dayMode ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {!isProjectPage && (
        <div className="nav-wrap">
          <nav className="section-nav" aria-label="Portfolio sections">
            {sectionLinks.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => navigateSection(link)}
                className={active === link ? "nav-button active" : "nav-button"}
              >
                {active === link && (
                  <motion.span
                    layoutId="nav-pill-indicator"
                    className="pill-indicator"
                    transition={transition}
                  />
                )}
                <span className="pill-label">{link}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function HeroResumePreview() {
  const [thumbFailed, setThumbFailed] = useState(false);
  const resumeUrl = SITE_CONFIG.resume_url;
  if (!resumeUrl) return null;

  const resumeDownloadUrl = getDriveDownloadUrl(resumeUrl);
  const resumeEmbedUrl = getDriveEmbedUrl(resumeUrl);
  const resumeThumbUrl = getDriveThumbnailUrl(resumeUrl, "w1400");

  return (
    <div className="hero-resume-preview">
      <div className="hero-resume-bar">
        <span className="hero-resume-label">
          <FileText size={15} /> RESUME · PDF PREVIEW
        </span>
        <div className="hero-resume-actions">
          <a
            className="hero-resume-view"
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            View full <ArrowUpRight size={14} />
          </a>
          <a
            className="hero-resume-button"
            href={resumeDownloadUrl}
            target="_blank"
            rel="noreferrer"
            download="Raghava_Resume.pdf"
          >
            <Download size={15} /> Download Resume
          </a>
        </div>
      </div>

      <a
        href={resumeUrl}
        target="_blank"
        rel="noreferrer"
        className="hero-resume-sheet"
        aria-label="Open full resume PDF in new tab"
      >
        {!thumbFailed ? (
          <img
            className="hero-resume-image"
            src={resumeThumbUrl}
            alt="Raghava Resume preview"
            onError={() => setThumbFailed(true)}
          />
        ) : (
          <iframe
            className="hero-resume-iframe"
            src={resumeEmbedUrl}
            title="Raghava Resume preview"
          />
        )}
        <div className="hero-resume-fade" aria-hidden="true">
          <span>Click preview to open full resume</span>
        </div>
      </a>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <motion.div
        className="hero-card"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
      >
        <div className="hero-kicker">{SITE_CONFIG.kicker}</div>
        <HeroResumePreview />
        <p className="hero-description">{SITE_CONFIG.hero_description}</p>
        <div className="hero-tags">
          {SITE_CONFIG.hero_tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <button
          type="button"
          className="scroll-cue"
          onClick={() =>
            document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })
          }
          aria-label="Scroll to work"
        >
          <ArrowDown size={22} />
        </button>
      </motion.div>
    </section>
  );
}

function ProjectMediaPreview({ project, onOpen, className = "" }) {
  const isVideo = project.media_kind === "drive" || project.media_kind === "video";
  const previewUrl = getProjectPreviewUrl(project);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project.id, previewUrl]);

  return (
    <button
      type="button"
      className={`project-media-open ${className}`}
      onClick={() => onOpen(project)}
      aria-label={`${isVideo ? "Play" : "View"} ${project.title} in details`}
    >
      {project.media_kind === "video" && previewUrl ? (
        <video src={previewUrl} muted playsInline preload="metadata" />
      ) : previewUrl && !imgFailed ? (
        <img
          src={previewUrl}
          alt={`${project.title} preview`}
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="media-placeholder">
          <Sparkles size={26} />
          <span>{project.media_kind === "drive" ? "Google Drive Video" : "Creative Project"}</span>
        </div>
      )}
      <span className="project-media-play">
        {isVideo && <Play size={16} fill="currentColor" />}
        {isVideo ? "Play in details" : "View details"}
      </span>
    </button>
  );
}

function ProjectCard({ project, index, onOpen }) {
  const mediaAspectClass = project.media_aspect_ratio === "9:16" ? "portrait" : "landscape";

  return (
    <motion.article
      className="project-card"
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...transition, delay: Math.min(index * 0.04, 0.24) }}
    >
      <div className={`project-media ${mediaAspectClass}`}>
        <ProjectMediaPreview project={project} onOpen={onOpen} />
      </div>
      <div className="project-info">
        <div className="project-info-copy">
          <h3>{project.title}</h3>
          {project.description && (
            <p className="project-card-description">{project.description}</p>
          )}
          {project.tags?.length > 0 && (
            <div className="project-card-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}
        </div>
        {project.year && <span className="project-year">{project.year}</span>}
      </div>
    </motion.article>
  );
}

function HomeProjectCarousel({ projects, onOpen }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => setCurrentIndex(0), [projects]);
  if (!projects.length) return null;

  const project = projects[currentIndex] || projects[0];
  const isPortrait =
    (project.home_aspect_ratio || project.modal_aspect_ratio || project.media_aspect_ratio) ===
    "9:16";
  const goTo = (index) => setCurrentIndex((index + projects.length) % projects.length);
  const mediaLabel =
    project.media_kind === "drive"
      ? "GOOGLE DRIVE VIDEO"
      : project.media_kind === "video"
        ? "VIDEO"
        : "IMAGE";

  return (
    <div className="home-project-carousel">
      <div className="home-project-media-panel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.id}
            className={`home-project-stage ${isPortrait ? "portrait" : "landscape"}`}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.24 }}
          >
            <div className="home-project-frame">
              <ProjectMediaPreview
                project={project}
                onOpen={onOpen}
                className="home-project-open"
              />
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="home-project-controls">
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => goTo(currentIndex - 1)}
            aria-label="Previous project"
          >
            ←
          </button>
          <span>
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => goTo(currentIndex + 1)}
            aria-label="Next project"
          >
            →
          </button>
        </div>
      </div>
      <div className="home-project-details">
        <div>
          <p className="eyebrow">CREATIVE · {mediaLabel}</p>
          <h3>{project.title}</h3>
          <p className="home-project-description">
            {project.description || "Explore this selected project."}
          </p>
        </div>
        <div className="home-project-details-bottom">
          <span>{project.year || ""}</span>
        </div>
        <div className="home-project-dots" aria-label="Choose project">
          {projects.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={index === currentIndex ? "active" : ""}
              aria-label={`Show project ${index + 1}: ${item.title}`}
              aria-current={index === currentIndex ? "true" : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectDetailCarousel({ project }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const primaryMedia = project.drive_video_url || project.media_url;
  const slides = [
    ...(primaryMedia
      ? [
          {
            id: "cover",
            media_url: primaryMedia,
            drive_video_url: project.drive_video_url,
            media_kind: project.media_kind
          }
        ]
      : []),
    ...(project.gallery_images || []).map((image, idx) => ({
      id: image.id || `gallery-${idx}`,
      ...image,
      media_kind: image.media_kind || "image"
    }))
  ];

  useEffect(() => setCurrentIndex(0), [project.id]);
  if (!slides.length) return null;

  const slide = slides[currentIndex] || slides[0];
  const popupAspect = project.modal_aspect_ratio || project.media_aspect_ratio;
  const isPortrait = popupAspect === "9:16";
  const goTo = (index) => setCurrentIndex((index + slides.length) % slides.length);
  const playbackUrl = getSlidePlaybackUrl(slide);

  return (
    <div className="project-detail-carousel">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={slide.id}
          className={`project-modal-media ${isPortrait ? "portrait" : "landscape"}`}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.24 }}
        >
          {!playbackUrl ? (
            <div className="media-placeholder modal-placeholder">
              <Sparkles size={28} />
              <p>
                Replace <code>YOUR_DRIVE_FILE_ID</code> in{" "}
                <code>src/data/portfolioData.js</code> with your Google Drive share
                link to play this video here.
              </p>
            </div>
          ) : slide.media_kind === "drive" ? (
            <iframe
              src={playbackUrl}
              title={`${project.title} video`}
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          ) : slide.media_kind === "video" ? (
            <video src={playbackUrl} controls autoPlay muted loop playsInline />
          ) : (
            <img
              src={playbackUrl}
              alt={`${project.title} image ${currentIndex + 1}`}
              loading={currentIndex === 0 ? "eager" : "lazy"}
            />
          )}
        </motion.div>
      </AnimatePresence>
      {slides.length > 1 && (
        <div className="project-detail-carousel-controls">
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => goTo(currentIndex - 1)}
            aria-label="Previous project slide"
          >
            ←
          </button>
          <span>
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => goTo(currentIndex + 1)}
            aria-label="Next project slide"
          >
            →
          </button>
          <div className="project-detail-carousel-dots" aria-label="Choose project slide">
            {slides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={index === currentIndex ? "active" : ""}
                aria-label={`Show slide ${index + 1}`}
                aria-current={index === currentIndex ? "true" : undefined}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function DeveloperProjectCard({ project, index }) {
  return (
    <motion.article
      className="dev-project-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...transition, delay: Math.min(index * 0.05, 0.24) }}
    >
      <div className="dev-card-terminal">
        <div className="cmd-window-bar">
          <div className="cmd-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="cmd-title">cmd.exe — {project.repo}</span>
        </div>
        <div className="dev-card-command">
          <span className="cmd-prompt">C:\RAGHAVA&gt;</span> {project.command}
        </div>
      </div>

      <div className="dev-card-body">
        <div className="dev-card-head">
          <span className="eyebrow">PYTHON REPOSITORY</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>

        <div className="dev-card-footer">
          <div className="project-card-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <a
            className="dev-github-link"
            href={project.github_url}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={15} /> View on GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function DeveloperCmdTeaser({ onOpenDeveloper }) {
  return (
    <div className="dev-cmd-section">
      <a
        href="/projects/developer"
        className="dev-cmd-card"
        onClick={(e) => {
          e.preventDefault();
          onOpenDeveloper();
        }}
        aria-label="Open Python and Developer projects"
      >
        <div className="cmd-window-bar">
          <div className="cmd-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="cmd-title">
            <Terminal size={13} /> C:\PORTFOLIO\PYTHON_PROJECTS — cmd.exe
          </span>
          <span className="cmd-badge">PYTHON · AI · FULLSTACK</span>
        </div>

        <div className="cmd-screen">
          <p className="cmd-line">
            <span className="cmd-prompt">C:\RAGHAVA&gt;</span>{" "}
            <span className="cmd-command">python projects.py --list</span>
          </p>
          <div className="cmd-output">
            {DEVELOPER_PROJECTS_DATA.map((item, idx) => (
              <div className="cmd-repo-row" key={item.id}>
                <span className="cmd-index">[{String(idx + 1).padStart(2, "0")}]</span>
                <span className="cmd-repo-name">{item.repo}</span>
                <span className="cmd-repo-tags">{item.tags.join(" · ")}</span>
              </div>
            ))}
          </div>
          <p className="cmd-line cmd-cursor-line">
            <span className="cmd-prompt">C:\RAGHAVA&gt;</span>{" "}
            <span className="cmd-cta">
              Open developer projects <span className="cmd-cursor">_</span>
            </span>
          </p>
        </div>

        <div className="cmd-card-footer">
          <span>{DEVELOPER_PROJECTS_DATA.length} Python &amp; Developer repositories</span>
          <span className="cmd-action-pill">
            View developer projects <ArrowUpRight size={16} />
          </span>
        </div>
      </a>
    </div>
  );
}

function AboutAvatar({ expressions, fallbackUrl }) {
  const items = expressions?.length
    ? expressions
    : fallbackUrl
      ? [{ src: fallbackUrl, label: "Profile" }]
      : [];
  const [index, setIndex] = useState(0);

  if (!items.length) return null;

  const current = items[index] || items[0];
  const nextExpression = () => setIndex((prev) => (prev + 1) % items.length);

  return (
    <div className="about-avatar-stage">
      <button
        type="button"
        className="about-avatar-button"
        onClick={nextExpression}
        aria-label={`Raghava expression: ${current.label}. Click for next expression.`}
        title="Click to switch expression"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={current.src}
            className="about-profile-image"
            src={current.src}
            alt={`Raghava — ${current.label}`}
            initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.88, rotate: 4 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
      </button>
      {items.length > 1 && (
        <div className="about-avatar-meta">
          <span className="about-avatar-caption">{current.label} · click to switch</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const isCreativePage = isCreativeProjectsRoute(path);
  const isDeveloperPage = isDeveloperProjectsRoute(path);
  const isProjectPage = isProjectsRoute(path);
  const [active, setActive] = useState("Home");
  const [dayMode, setDayMode] = useState(() => {
    try {
      return window.localStorage.getItem("raghava-vision-theme") !== "night";
    } catch {
      return true;
    }
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const theme = dayMode ? "day" : "night";
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("raghava-vision-theme", theme);
    } catch {
      // Ignore storage errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", dayMode ? "#f3ecff" : "#08080d");
    }
  }, [dayMode]);

  const featuredProjects = useMemo(() => {
    const featured = PROJECTS_DATA.filter((item) => item.featured !== false);
    return (featured.length ? featured : PROJECTS_DATA).slice(0, 5);
  }, []);

  function navigateTo(nextPath) {
    const normalized = normalizePath(nextPath);
    if (normalizePath(window.location.pathname) !== normalized) {
      window.history.pushState({}, "", normalized);
    }
    setPath(normalized);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  useEffect(() => {
    const syncPath = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", syncPath);
    return () => window.removeEventListener("popstate", syncPath);
  }, []);

  useEffect(() => {
    if (isProjectPage) return;
    const sections = ["home", "work", "skills", "posts", "about", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id[0].toUpperCase() + entry.target.id.slice(1));
          }
        });
      },
      { threshold: 0.2, rootMargin: "-10% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [isProjectPage]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        setSelectedPost(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const aboutImageUrl = ABOUT_DATA.profile_image_url
    ? extractDriveFileId(ABOUT_DATA.profile_image_url)
      ? getDriveThumbnailUrl(ABOUT_DATA.profile_image_url, "w800")
      : ABOUT_DATA.profile_image_url
    : "";

  return (
    <div className={`portfolio-page creative ${dayMode ? "day-mode" : "night-mode"}`}>
      <div className="portfolio-shell">
        <Header
          active={active}
          setActive={setActive}
          isProjectPage={isProjectPage}
          onNavigate={navigateTo}
          dayMode={dayMode}
          setDayMode={setDayMode}
        />

        <main>
          <AnimatePresence mode="wait" initial={false}>
            {isDeveloperPage ? (
              <motion.section
                key="developer-projects-page"
                className="content-section projects-page-section"
                id="work"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={transition}
              >
                <div className="projects-page-topbar">
                  <div className="projects-topbar-links">
                    <a
                      href="/"
                      className="back-portfolio-link"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo("/");
                      }}
                    >
                      <ArrowLeft size={16} /> Back to full portfolio
                    </a>
                    <a
                      href="/projects"
                      className="back-portfolio-link"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo("/projects");
                      }}
                    >
                      Creative projects <ArrowUpRight size={15} />
                    </a>
                  </div>
                  <span className="projects-count">
                    {DEVELOPER_PROJECTS_DATA.length} Python Projects
                  </span>
                </div>

                <div className="section-title">
                  <span className="eyebrow">DEVELOPER PORTFOLIO / PYTHON &amp; AI</span>
                  <h1>
                    Python &amp; Developer
                    <br />
                    <span>projects.</span>
                  </h1>
                  <p className="projects-page-intro">
                    Fullstack Django apps, LLM integrations, Python analytics, and
                    Selenium browser automation repositories on GitHub.
                  </p>
                </div>

                <div className="dev-project-grid">
                  {DEVELOPER_PROJECTS_DATA.map((project, index) => (
                    <DeveloperProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                    />
                  ))}
                </div>
              </motion.section>
            ) : isCreativePage ? (
              <motion.section
                key="projects-page"
                className="content-section projects-page-section"
                id="work"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={transition}
              >
              <div className="projects-page-topbar">
                <div className="projects-topbar-links">
                  <a
                    href="/"
                    className="back-portfolio-link"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("/");
                    }}
                  >
                    <ArrowLeft size={16} /> Back to full portfolio
                  </a>
                  <a
                    href="/projects/developer"
                    className="back-portfolio-link"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("/projects/developer");
                    }}
                  >
                    Developer projects <ArrowUpRight size={15} />
                  </a>
                </div>
                <span className="projects-count">
                  {PROJECTS_DATA.length}{" "}
                  {PROJECTS_DATA.length === 1 ? "Project" : "Projects"}
                </span>
              </div>

              <div className="section-title">
                <span className="eyebrow">CREATIVE PORTFOLIO / ALL PROJECTS</span>
                <h1>
                  Creative
                  <br />
                  <span>projects.</span>
                </h1>
                <p className="projects-page-intro">
                  Browse the complete creative collection. Click any card to stream
                  the Google Drive video or inspect frames in full detail.
                </p>
              </div>

              {!PROJECTS_DATA.length && (
                <p className="empty-state">No projects published yet.</p>
              )}

              <motion.div layout className="project-grid">
                <AnimatePresence mode="popLayout">
                  {PROJECTS_DATA.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                      onOpen={setSelectedProject}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </motion.section>
          ) : (
            <motion.div
              key="home-page"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={transition}
            >
              <Hero />

              <section className="content-section" id="work">
                <div className="section-title">
                  <span className="eyebrow">01 / SELECTED WORK</span>
                  <h2>
                    Selected
                    <br />
                    <span>creative work.</span>
                  </h2>
                </div>
                {!featuredProjects.length && (
                  <p className="empty-state">Projects will appear here soon.</p>
                )}
                <HomeProjectCarousel
                  projects={featuredProjects}
                  onOpen={setSelectedProject}
                />
                {PROJECTS_DATA.length > 0 && (
                  <a
                    className="view-all-projects"
                    href="/projects"
                    onClick={(event) => {
                      event.preventDefault();
                      navigateTo("/projects");
                    }}
                  >
                    View all creative projects ({PROJECTS_DATA.length}){" "}
                    <ArrowUpRight size={17} />
                  </a>
                )}

                <DeveloperCmdTeaser
                  onOpenDeveloper={() => navigateTo("/projects/developer")}
                />
              </section>

              <section className="content-section skills-section" id="skills">
                <div className="section-title">
                  <span className="eyebrow">02 / CREATIVE TOOLKIT</span>
                  <h2>
                    Skills in
                    <br />
                    <span>motion.</span>
                  </h2>
                </div>
                <div className="skill-list">
                  {SKILLS_DATA.map((skill, i) => (
                    <motion.div
                      className="skill-item"
                      key={skill.id || skill.name}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ ...transition, delay: i * 0.035 }}
                    >
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <strong>{skill.name}</strong>
                      {skill.detail && <p>{skill.detail}</p>}
                    </motion.div>
                  ))}
                </div>
              </section>

              <section className="content-section" id="posts">
                <div className="section-title">
                  <span className="eyebrow">03 / JOURNAL</span>
                  <h2>
                    Posts &amp;
                    <br />
                    <span>updates.</span>
                  </h2>
                </div>
                <div className="posts-grid">
                  {POSTS_DATA.map((post, i) => (
                    <motion.article
                      className="post-card"
                      key={post.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedPost(post)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedPost(post);
                        }
                      }}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ ...transition, delay: i * 0.04 }}
                    >
                      {post.cover_image_url && (
                        <img
                          src={
                            extractDriveFileId(post.cover_image_url)
                              ? getDriveThumbnailUrl(post.cover_image_url, "w1000")
                              : post.cover_image_url
                          }
                          alt={post.title}
                          loading="lazy"
                        />
                      )}
                      <div className="eyebrow">{post.published_on || "UPDATE"}</div>
                      <h3>{post.title}</h3>
                      <p>{post.body}</p>
                    </motion.article>
                  ))}
                </div>
              </section>

              <section className="content-section about-section" id="about">
                <span className="eyebrow">04 / ABOUT</span>
                <div
                  className={`about-content ${
                    ABOUT_DATA.expressions?.length || aboutImageUrl ? "has-profile-image" : ""
                  }`}
                >
                  <div className="about-copy">
                    <h2>{ABOUT_DATA.heading}</h2>
                    <p>{ABOUT_DATA.introduction}</p>
                    <p>{ABOUT_DATA.description}</p>
                  </div>
                  <AboutAvatar
                    expressions={ABOUT_DATA.expressions}
                    fallbackUrl={aboutImageUrl}
                  />
                </div>
              </section>

              <section className="contact-section" id="contact">
                <span className="eyebrow">05 / CONTACT</span>
                <h2>
                  Have an idea?
                  <br />
                  <span>Let&apos;s build it.</span>
                </h2>
                {SITE_CONFIG.contact_email && (
                  <div className="contact-actions">
                    <a className="contact-link" href={`mailto:${SITE_CONFIG.contact_email}`}>
                      Get in touch <ArrowUpRight size={18} />
                    </a>
                  </div>
                )}
                {(SITE_CONFIG.linkedin_url || SITE_CONFIG.github_url || SITE_CONFIG.instagram_url) && (
                  <div className="contact-social-links">
                    {SITE_CONFIG.linkedin_url && (
                      <a
                        href={SITE_CONFIG.linkedin_url}
                        aria-label="LinkedIn"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Linkedin />
                      </a>
                    )}
                    {SITE_CONFIG.github_url && (
                      <a
                        href={SITE_CONFIG.github_url}
                        aria-label="GitHub"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github />
                      </a>
                    )}
                    {SITE_CONFIG.instagram_url && (
                      <a
                        href={SITE_CONFIG.instagram_url}
                        aria-label="Instagram"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Instagram />
                      </a>
                    )}
                  </div>
                )}
                <div className="footer-line">
                  <span>{SITE_CONFIG.location}</span>
                  <span>
                    © {new Date().getFullYear()} {SITE_CONFIG.site_title}
                  </span>
                </div>
              </section>
            </motion.div>
          )}
          </AnimatePresence>
        </main>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className={`project-modal ${
                (selectedProject.modal_aspect_ratio || selectedProject.media_aspect_ratio) === "9:16"
                  ? "is-portrait"
                  : ""
              }`}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Close project"
                onClick={() => setSelectedProject(null)}
              >
                <X />
              </button>
              <ProjectDetailCarousel project={selectedProject} />
              <div className="project-modal-meta">
                {selectedProject.year && <span className="eyebrow">{selectedProject.year}</span>}
                <h2>{selectedProject.title}</h2>
                <p>{selectedProject.description}</p>
                {(selectedProject.project_url || selectedProject.drive_video_url) &&
                  !isPlaceholderDriveUrl(
                    selectedProject.project_url || selectedProject.drive_video_url
                  ) && (
                    <a
                      href={selectedProject.project_url || selectedProject.drive_video_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open in Google Drive <ArrowUpRight size={16} />
                    </a>
                  )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedPost && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
          >
            <motion.article
              className="project-modal post-modal"
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedPost(null)}
                aria-label="Close post"
              >
                <X />
              </button>
              {selectedPost.cover_image_url && (
                <div
                  className={`post-modal-media ${
                    selectedPost.media_aspect_ratio === "9:16" ? "portrait" : "landscape"
                  }`}
                >
                  <img
                    className="post-modal-cover"
                    src={
                      extractDriveFileId(selectedPost.cover_image_url)
                        ? getDriveThumbnailUrl(selectedPost.cover_image_url, "w1400")
                        : selectedPost.cover_image_url
                    }
                    alt={selectedPost.title}
                  />
                </div>
              )}
              <div className="eyebrow">{selectedPost.published_on || "UPDATE"}</div>
              <h2>{selectedPost.title}</h2>
              <p className="post-modal-body">{selectedPost.body}</p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
