/**
 * Static frontend-only data for Raghava's Creative Portfolio.
 *
 * HOW TO ADD A PROJECT WITH GOOGLE DRIVE:
 * 1. Upload your video or image to Google Drive.
 * 2. Set Share access to "Anyone with the link" (Viewer).
 * 3. Paste the Drive link into `drive_url` (or `media_url`).
 *    - For Drive videos: set `media_kind: "drive"`
 *    - For Drive images: set `media_kind: "image"` (the helper turns it into a direct image URL)
 *    - For direct MP4/WebM files: set `media_kind: "video"`
 * 4. Set `featured: true` to include the project in the Home page carousel (up to 5 recommended).
 *    All projects automatically appear on the `/projects` page.
 */

export function extractDriveFileId(url = "") {
  if (!url) return null;
  const trimmed = url.trim();
  const pathMatch = trimmed.match(/\/file\/d\/([^/?#]+)/);
  if (pathMatch?.[1]) return pathMatch[1];
  const queryMatch = trimmed.match(/[?&]id=([^&#]+)/);
  if (queryMatch?.[1]) return queryMatch[1];
  if (/^[a-zA-Z0-9_-]{20,}$/.test(trimmed)) return trimmed;
  return null;
}

export function getDriveEmbedUrl(url = "") {
  const id = extractDriveFileId(url);
  return id ? `https://drive.google.com/file/d/${id}/preview` : url;
}

export function getDriveThumbnailUrl(url = "", size = "w1200") {
  const id = extractDriveFileId(url);
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=${size}` : url;
}

export function getDriveDownloadUrl(url = "") {
  const id = extractDriveFileId(url);
  return id ? `https://drive.google.com/uc?export=download&id=${id}` : url;
}

export const SITE_CONFIG = {
  site_title: "Raghava",
  tagline: "Animator. Designer.",
  kicker: "CREATIVE PORTFOLIO / 2026",
  hero_description: "A creative space for motion, art and digital experiences.",
  hero_tags: ["2D Animation", "Visual Design", "Motion"],
  location: "INDIA",
  contact_email: "raghavangowda2004@gmail.com",
  resume_url:
    "https://drive.google.com/file/d/1sgHGwCHn26PB4Q1v3V5-dxiFu8ykiAse/view?usp=drivesdk",
  instagram_url: "",
  linkedin_url: "https://www.linkedin.com/in/raghava-n-b68791223/",
  github_url: "https://github.com/22Raghava2004"
};

export const ABOUT_DATA = {
  heading: "A little about me.",
  introduction: "Hi, I am Raghava — software developer with creative ideology.",
  description:
    "I enjoy turning ideas into thoughtful digital experiences.",
  profile_image_url: "/images/about-5.png",
  expressions: [
    { src: "/images/about-5.png", label: "Waving Hello" },
    { src: "/images/about-2.png", label: "Thumbs Up" },
    { src: "/images/about-4.png", label: "Confident" },
    { src: "/images/about-3.png", label: "Surprised" },
    { src: "/images/about-1.png", label: "Focused" }
  ]
};

export const SKILLS_DATA = [
  {
    id: 1,
    name: "2D Animator",
    detail: "Frame-by-frame character animation, acting beats, lip-sync, and expressive motion timing."
  },
  {
    id: 2,
    name: "Graphic Designer",
    detail: "Visual identity, typography, posters, styleframes, and creative layout systems."
  },
  {
    id: 3,
    name: "Python Fullstack Developer",
    detail: "Python backends, REST APIs, databases, and responsive modern web frontends."
  }
];

export const PROJECTS_DATA = [
  {
    id: "project-01",
    title: "Vishvaroopam",
    description:
      "A devotional digital art and visual storytelling tribute inspired by Lord Vishnu's infinite Vishvaroopam — the cosmic, all-encompassing form symbolizing divine harmony, preservation, and boundless radiance. Crafted with dramatic lighting, sacred iconography, and vibrant depth to convey reverence and awe.",
    year: "2026",
    featured: true,
    media_kind: "drive",
    media_aspect_ratio: "16:9",
    modal_aspect_ratio: "9:16",
    drive_video_url:
      "https://drive.google.com/file/d/1DlyH_G4rsuOKSn6l7TMO7IVbgSWwwVcA/view?usp=drive_link",
    media_url:
      "https://drive.google.com/file/d/1DlyH_G4rsuOKSn6l7TMO7IVbgSWwwVcA/preview",
    project_url:
      "https://drive.google.com/file/d/1DlyH_G4rsuOKSn6l7TMO7IVbgSWwwVcA/view?usp=drive_link",
    tags: ["Digital Art", "Vishnu", "Visual Storytelling", "2D Art"],
    gallery_images: []
  },
  {
    id: "project-02",
    title: "Narasimha",
    description:
      "Bringing imagination to life through digital art! Sharing one of my recent digital illustrations. This artwork was an opportunity to experiment with character design, dynamic composition, vibrant colours, and visual storytelling. I particularly enjoyed working with bold colour contrasts, dramatic expressions, and sketch-based detailing to bring the scene to life. For me, digital art is more than just drawing characters. It's about communicating emotions, creating an atmosphere, and telling a story through visuals. Every artwork is another opportunity to experiment, learn, and improve my creative skills. Still learning, still experimenting, and looking forward to creating more!",
    year: "2026",
    featured: true,
    media_kind: "drive",
    media_aspect_ratio: "16:9",
    modal_aspect_ratio: "9:16",
    drive_video_url:
      "https://drive.google.com/file/d/1lyBzq7pQwiTiBV_m9WwCVQg1ixh9jKgB/view?usp=drive_link",
    media_url:
      "https://drive.google.com/file/d/1lyBzq7pQwiTiBV_m9WwCVQg1ixh9jKgB/preview",
    project_url:
      "https://drive.google.com/file/d/1lyBzq7pQwiTiBV_m9WwCVQg1ixh9jKgB/view?usp=drive_link",
    tags: ["Digital Art", "Character Design", "2D Art", "Krita"],
    gallery_images: [
      {
        id: "project-02-2",
        media_kind: "drive",
        drive_video_url:
          "https://drive.google.com/file/d/19wIbUxWkGiUTlVUSF8L0hbuirLThUVs-/view?usp=drive_link",
        media_url:
          "https://drive.google.com/file/d/19wIbUxWkGiUTlVUSF8L0hbuirLThUVs-/preview"
      }
    ]
  },
  {
    id: "project-03",
    title: "Karnataka Rajyotsava",
    description:
      "Created as a heartfelt visual tribute for Karnataka Rajyotsava, this piece celebrates the timeless spirit, rich heritage, and vibrant cultural identity of Namma Nadu. Inspired by the iconic yellow and red colors of the Kannada flag—symbolizing peace, prosperity, and courage—the artwork blends traditional roots with modern visual storytelling. From the beauty of our language to the warmth of our land, every detail is crafted to honor the pride of being a Kannadiga and the legacy that continues to inspire generations. ಸಿರಿಗನ್ನಡಂ ಗೆಲ್ಗೆ! 💛❤️",
    year: "2026",
    featured: true,
    media_kind: "drive",
    media_aspect_ratio: "16:9",
    modal_aspect_ratio: "9:16",
    drive_video_url:
      "https://drive.google.com/file/d/16FqoADIntwTBFL3EsWjmH15WytCfVU1D/view?usp=drive_link",
    media_url:
      "https://drive.google.com/file/d/16FqoADIntwTBFL3EsWjmH15WytCfVU1D/preview",
    project_url:
      "https://drive.google.com/file/d/16FqoADIntwTBFL3EsWjmH15WytCfVU1D/view?usp=drive_link",
    tags: ["Karnataka Rajyotsava", "Cultural Art", "Visual Storytelling"],
    gallery_images: []
  },
  {
    id: "project-04",
    title: "2D Animation — Character Motion Study",
    description:
      "Frame-by-frame 2D character animation exploring expressive acting beats, fluid weight shift, and clean silhouette readability.",
    year: "2026",
    featured: true,
    media_kind: "drive",
    media_aspect_ratio: "16:9",
    modal_aspect_ratio: "9:16",
    drive_video_url:
      "https://drive.google.com/file/d/1BQ5z8DWIGfmlTUr-XotjqJn4Vzmw2Zuv/view?usp=drive_link",
    media_url:
      "https://drive.google.com/file/d/1BQ5z8DWIGfmlTUr-XotjqJn4Vzmw2Zuv/preview",
    project_url:
      "https://drive.google.com/file/d/1BQ5z8DWIGfmlTUr-XotjqJn4Vzmw2Zuv/view?usp=drive_link",
    tags: ["2D Animation", "Character Motion"],
    gallery_images: []
  },
  {
    id: "project-05",
    title: "2D Animation — Dynamic Action & Timing",
    description:
      "Hand-drawn 2D animation sequence focusing on snappy timing, smear frames, and energetic motion flow.",
    year: "2025",
    featured: true,
    media_kind: "drive",
    media_aspect_ratio: "16:9",
    modal_aspect_ratio: "9:16",
    drive_video_url:
      "https://drive.google.com/file/d/1dTtrWf4aVKaErn1WmzOsQbw9tPaBWVN6/view?usp=drive_link",
    media_url:
      "https://drive.google.com/file/d/1dTtrWf4aVKaErn1WmzOsQbw9tPaBWVN6/preview",
    project_url:
      "https://drive.google.com/file/d/1dTtrWf4aVKaErn1WmzOsQbw9tPaBWVN6/view?usp=drive_link",
    tags: ["2D Animation", "Keyframes"],
    gallery_images: []
  },
  {
    id: "project-06",
    title: "2D Animation — Cel Loop & FX Study",
    description:
      "Experimental 2D animation loop combining hand-drawn FX motion, rhythmic pacing, and expressive linework.",
    year: "2025",
    featured: false,
    media_kind: "drive",
    media_aspect_ratio: "16:9",
    modal_aspect_ratio: "9:16",
    drive_video_url:
      "https://drive.google.com/file/d/13q4tuNn20jxfOlS-kxQWs8A7Y4KO9yoy/view?usp=drive_link",
    media_url:
      "https://drive.google.com/file/d/13q4tuNn20jxfOlS-kxQWs8A7Y4KO9yoy/preview",
    project_url:
      "https://drive.google.com/file/d/13q4tuNn20jxfOlS-kxQWs8A7Y4KO9yoy/view?usp=drive_link",
    tags: ["2D Animation", "2D FX"],
    gallery_images: []
  },
  {
    id: "project-07",
    title: "2D Animation — Visual Storytelling Piece",
    description:
      "Short 2D animated scene crafted with atmospheric staging, smooth transitions, and mood-driven lighting.",
    year: "2025",
    featured: false,
    media_kind: "drive",
    media_aspect_ratio: "16:9",
    modal_aspect_ratio: "9:16",
    drive_video_url:
      "https://drive.google.com/file/d/1wyoT8bKUXquPN86LEgSZNzQkvpL_tG-g/view?usp=drive_link",
    media_url:
      "https://drive.google.com/file/d/1wyoT8bKUXquPN86LEgSZNzQkvpL_tG-g/preview",
    project_url:
      "https://drive.google.com/file/d/1wyoT8bKUXquPN86LEgSZNzQkvpL_tG-g/view?usp=drive_link",
    tags: ["2D Animation", "Storytelling"],
    gallery_images: []
  }
];

export const DEVELOPER_PROJECTS_DATA = [
  {
    id: "django-projs",
    repo: "django_projs",
    title: "Django Fullstack Projects",
    description:
      "Collection of Python & Django web applications featuring backend routing, ORM models, templates, and REST workflows.",
    command: "python manage.py runserver",
    github_url: "https://github.com/22Raghava2004/django_projs",
    tags: ["Python", "Django", "Fullstack"]
  },
  {
    id: "ai-integration-llms",
    repo: "ai_intergation_llms",
    title: "AI Integration & LLMs",
    description:
      "Python experiments and integrations connecting Large Language Models, prompt pipelines, and intelligent assistant workflows.",
    command: "python run_llm_pipeline.py",
    github_url: "https://github.com/22Raghava2004/ai_intergation_llms",
    tags: ["Python", "LLMs", "AI"]
  },
  {
    id: "analytics",
    repo: "analytics",
    title: "Python Data Analytics",
    description:
      "Data analysis notebooks and scripts for cleaning datasets, uncovering insights, and building visual metrics.",
    command: "python analyze_metrics.py",
    github_url: "https://github.com/22Raghava2004/analytics",
    tags: ["Python", "Analytics", "Data"]
  },
  {
    id: "automation-in-selenium",
    repo: "automation-in-selenium",
    title: "Selenium Web Automation",
    description:
      "Automated browser testing and repetitive web-task scripts powered by Python and Selenium WebDriver.",
    command: "python automate_browser.py",
    github_url: "https://github.com/22Raghava2004/automation-in-selenium",
    tags: ["Python", "Selenium", "Automation"]
  }
];

export const POSTS_DATA = [
  {
    id: "post-1",
    published_on: "MARCH 2026",
    title: "Designing quiet pacing in short animations",
    body:
      "Holding a frame half a second longer than feels comfortable often gives an animated moment room to breathe. Here are a few timing notes from my latest short film animatic.",
    cover_image_url: "",
    media_aspect_ratio: "16:9"
  },
  {
    id: "post-2",
    published_on: "FEBRUARY 2026",
    title: "Color scripts before clean linework",
    body:
      "Blocking scenes with three-value thumbnails first keeps lighting mood consistent across shots before spending hours on final cel clean-up.",
    cover_image_url: "",
    media_aspect_ratio: "16:9"
  },
  {
    id: "post-3",
    published_on: "JANUARY 2026",
    title: "2026 Creative Reel is now live",
    body:
      "Compiled my favorite character beats, title designs, and personal motion experiments from the past year. Watch the full breakdown inside the Work archive.",
    cover_image_url: "",
    media_aspect_ratio: "16:9"
  }
];
