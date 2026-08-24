const TOOL_ICONS = {
  "InDesign":      ["Id", "#49021F", "#FF3366"],
  "Photoshop":     ["Ps", "#001E36", "#31A8FF"],
  "Illustrator":   ["Ai", "#330000", "#FF9A00"],
  "After Effects": ["Ae", "#00005B", "#9999FF"],
  "Premiere Pro":  ["Pr", "#0D0221", "#EA77FF"],
  "WordPress":     ["W",  "#21759B", "#FFFFFF"],
  "Python":        ["Py", "#2B5B84", "#FFD43B"],
  "JSX Script":    ["JS", "#F7DF1E", "#111111"],
  "AI-Assisted":   ["AI", "#5B3EBD", "#FFFFFF"],
  "Google Apps Script": ["GA", "#4285F4", "#FFFFFF"],
};

function ticoHtml(tool) {
  const [label, bg, fg] = TOOL_ICONS[tool] || [tool.slice(0, 2).toUpperCase(), "#333333", "#FFFFFF"];
  return `<span class="tico" style="background:${bg};color:${fg};">${label}</span>`;
}
function toolsRowHtml(tools) {
  if (!tools || !tools.length) return "";
  return '<span class="tools-row">' + tools.map(t =>
    `<span class="tool-chip">${ticoHtml(t)}<span>${t}</span></span>`
  ).join("") + '</span>';
}
function esc(s) {
  const d = document.createElement("div");
  d.textContent = s || "";
  return d.innerHTML;
}

let GALLERIES = {};

async function init() {
  let data;
  try {
    const res = await fetch("content/projects.json");
    data = await res.json();
  } catch (err) {
    document.getElementById("featured-list").innerHTML =
      '<p style="color:var(--ink-soft)">Could not load project data (content/projects.json). If you\'re viewing this file directly from disk, run a local server instead — see README.md.</p>';
    return;
  }

  renderProfile(data.profile);
  buildGalleries(data.projects);
  renderFeatured(data.projects.filter(p => p.featured));
  renderImageGrid(data.projects.filter(p => !p.featured && p.category !== "video"));
  renderVideoGrid(data.projects.filter(p => !p.featured && p.category === "video"));
  setupReveal();
  setupFilters();
  setupMobileNav();
  setupLightbox();
}

function setupMobileNav() {
  try {
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      toggle.classList.toggle("open");
      links.classList.toggle("nav-active");
    });

    document.querySelectorAll("#nav-links a").forEach(a => {
      a.addEventListener("click", () => {
        toggle.classList.remove("open");
        links.classList.remove("nav-active");
      });
    });

    document.addEventListener("click", (e) => {
      if (!links.contains(e.target) && !toggle.contains(e.target)) {
        toggle.classList.remove("open");
        links.classList.remove("nav-active");
      }
    });
  } catch (err) {}
}

function renderProfile(profile) {
  if (!profile) return;
  const photo = document.getElementById("profile-photo");
  if (photo && profile.photo) photo.src = profile.photo;

  const behanceLink = document.getElementById("behance-link");
  if (behanceLink && profile.behance) behanceLink.href = profile.behance;

  const c1 = document.getElementById("contact-links-1");
  const c2 = document.getElementById("contact-links-2");
  if (c1) c1.innerHTML = `
    <a href="tel:${esc(profile.phone).replace(/\s/g,'')}"><span class="lbl">Phone</span>${esc(profile.phone)}</a>
    <a href="mailto:${esc(profile.email)}"><span class="lbl">Email</span>${esc(profile.email)}</a>
    <a href="${esc(profile.behance)}" target="_blank" rel="noopener"><span class="lbl">Portfolio</span>behance.net/sijocp</a>
  `;
  if (c2) c2.innerHTML = `
    <a href="#"><span class="lbl">Based In</span>${esc(profile.location)}</a>
    <a href="#"><span class="lbl">Status</span>${esc(profile.status)}</a>
  `;
}

function buildGalleries(projects) {
  projects.forEach(p => {
    if (p.video) {
      GALLERIES[p.slug] = { type: "video", title: p.title, file: p.video.file, youtube_id: p.video.youtube_id };
    } else {
      GALLERIES[p.slug] = { type: "image", title: p.title, images: p.gallery && p.gallery.length ? p.gallery : [p.cover] };
    }
  });
}

function renderFeatured(items) {
  const el = document.getElementById("featured-list");
  el.innerHTML = items.map((p, i) => {
    const num = String(i + 1).padStart(2, "0");
    const g = p.gallery && p.gallery.length ? p.gallery : [p.cover];
    const imgs = g.slice(0, 2);
    const imgsHtml = imgs.map((src, idx) =>
      `<img class="feature-img feature-img-${idx}" src="${esc(src)}" alt="${esc(p.title)}">`
    ).join("");
    const statsHtml = (p.stats || []).map(s =>
      `<div class="fstat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`
    ).join("");
    const pageCount = g.length;
    return `
      <div class="feature">
        <div class="feature-media" data-gallery="${p.slug}" tabindex="0" role="button" aria-label="View all ${pageCount} pages of ${esc(p.title)}">
          <span class="feature-number">${num}</span>
          ${imgsHtml}
        </div>
        <div class="feature-text">
          <span class="tag">${esc(p.tag)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          ${toolsRowHtml(p.tools)}
          <div class="feature-stats">${statsHtml}</div>
          ${pageCount > 1 ? `<span class="feature-hint">&#9654; View all ${pageCount} pages</span>` : ""}
        </div>
      </div>`;
  }).join("");
}

function catLabel(cat) {
  return { flyers: "Flyer", branding: "Branding", digital: "Digital" }[cat] || cat;
}

function renderImageGrid(items) {
  const el = document.getElementById("grid");
  el.innerHTML = items.map(p => {
    const g = p.gallery && p.gallery.length ? p.gallery : [p.cover];
    const badge = g.length > 1
      ? `<span class="dur-badge">${g.length} pages &middot; view all</span>`
      : `<span class="dur-badge view-badge">View full size</span>`;
    return `
      <article class="card" data-cat="${p.category}" data-gallery="${p.slug}" tabindex="0" role="button" aria-label="View ${esc(p.title)}">
        <div class="card-img">${badge}<img src="${esc(p.cover)}" alt="${esc(p.title)}"></div>
        <div class="card-body">
          <span class="card-tag">${catLabel(p.category)}</span>
          <h3>${esc(p.title)}</h3>
          <span class="card-meta">${esc(p.tag)}</span>
          ${toolsRowHtml(p.tools)}
        </div>
      </article>`;
  }).join("");
}

function renderVideoGrid(items) {
  const el = document.getElementById("video-grid");
  el.innerHTML = items.map(p => {
    const isPlayable = p.video && (p.video.file || p.video.youtube_id);
    const badgeText = p.video && p.video.duration ? `${p.video.duration} &middot; play` : "View full size";
    return `
      <article class="card${isPlayable ? " video-card" : ""}" data-gallery="${p.slug}" tabindex="0" role="button" aria-label="${isPlayable ? "Play" : "View"} ${esc(p.title)}">
        <div class="card-img ${isPlayable ? "video-box" : ""}">
          ${isPlayable ? '<span class="play-overlay">&#9658;</span>' : ""}
          <span class="dur-badge${isPlayable ? "" : " view-badge"}">${badgeText}</span>
          <img src="${esc(p.cover)}" alt="${esc(p.title)}">
        </div>
        <div class="card-body">
          <span class="card-tag">${isPlayable ? "Video" : "Video Still"}</span>
          <h3>${esc(p.title)}</h3>
          <span class="card-meta">${esc(p.tag)}</span>
          ${toolsRowHtml(p.tools)}
        </div>
      </article>`;
  }).join("");
}

function setupReveal() {
  document.body.classList.add("js-ready");
  const revealTargets = document.querySelectorAll(".reveal, .feature, .card");
  setTimeout(() => revealTargets.forEach(el => el.classList.add("in-view")), 900);
  try {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            observer.unobserve(e.target);
          }
        });
      }, { threshold: 0.12 });
      revealTargets.forEach(el => observer.observe(el));
    } else {
      revealTargets.forEach(el => el.classList.add("in-view"));
    }
  } catch (err) {
    revealTargets.forEach(el => el.classList.add("in-view"));
  }
}

function setupFilters() {
  try {
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const f = btn.dataset.filter;
        document.querySelectorAll("#grid .card").forEach(c => {
          const show = (f === "all" || c.dataset.cat === f);
          c.classList.toggle("hide", !show);
          if (show) c.classList.add("in-view");
        });
      });
    });
  } catch (err) {}
}

function setupLightbox() {
  try {
    let currentKey = null;
    let currentIndex = 0;

    const lb = document.getElementById("lightbox");
    const lbContent = document.getElementById("lb-content");
    const lbTitle = document.getElementById("lb-title");
    const lbCount = document.getElementById("lb-count");
    const lbThumbs = document.getElementById("lb-thumbs");
    const lbPrevBtn = document.getElementById("lb-prev");
    const lbNextBtn = document.getElementById("lb-next");

    function renderLightbox() {
      const g = GALLERIES[currentKey];
      if (!g) return;
      lbTitle.textContent = g.title;

      if (g.type === "video") {
        if (g.youtube_id) {
          lbContent.innerHTML = `<iframe src="https://www.youtube.com/embed/${g.youtube_id}?autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        } else if (g.file) {
          lbContent.innerHTML = `<video controls autoplay playsinline><source src="${g.file}"></video>`;
        } else {
          lbContent.innerHTML = `<p style="color:#9aa0ae;">Video not yet added.</p>`;
        }
        lbCount.textContent = "";
        lbPrevBtn.style.display = "none";
        lbNextBtn.style.display = "none";
        lbThumbs.style.display = "none";
        lbThumbs.innerHTML = "";
      } else {
        const imgs = g.images;
        lbContent.innerHTML = `<img src="${imgs[currentIndex]}" alt="${g.title}">`;
        lbCount.textContent = (currentIndex + 1) + " / " + imgs.length;
        const multi = imgs.length > 1;
        lbPrevBtn.style.display = multi ? "" : "none";
        lbNextBtn.style.display = multi ? "" : "none";
        if (multi) {
          lbThumbs.style.display = "flex";
          lbThumbs.innerHTML = imgs.map((src, i) =>
            `<img class="lb-thumb${i === currentIndex ? " active" : ""}" data-i="${i}" src="${src}">`
          ).join("");
          const activeThumb = lbThumbs.querySelector(".active");
          if (activeThumb) activeThumb.scrollIntoView({ inline: "center", block: "nearest" });
        } else {
          lbThumbs.style.display = "none";
          lbThumbs.innerHTML = "";
        }
      }
    }

    function openLightbox(key) {
      if (!GALLERIES[key]) return;
      currentKey = key;
      currentIndex = 0;
      renderLightbox();
      lb.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lb.classList.remove("active");
      document.body.style.overflow = "";
      const v = lbContent.querySelector("video");
      if (v) v.pause();
      lbContent.innerHTML = "";
    }

    function lbNext() {
      const g = GALLERIES[currentKey];
      if (!g || g.type === "video") return;
      currentIndex = (currentIndex + 1) % g.images.length;
      renderLightbox();
    }
    function lbPrev() {
      const g = GALLERIES[currentKey];
      if (!g || g.type === "video") return;
      currentIndex = (currentIndex - 1 + g.images.length) % g.images.length;
      renderLightbox();
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-gallery]");
      if (trigger) openLightbox(trigger.dataset.gallery);
    });
    document.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.closest("[data-gallery]")) {
        e.preventDefault();
        openLightbox(e.target.closest("[data-gallery]").dataset.gallery);
      }
    });

    let touchStartX = 0;
    let touchEndX = 0;

    lbContent.addEventListener("touchstart", (e) => {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
      }
    }, { passive: true });

    lbContent.addEventListener("touchend", (e) => {
      if (e.changedTouches && e.changedTouches.length === 1) {
        touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) lbNext();
          else lbPrev();
        }
      }
    }, { passive: true });

    document.getElementById("lb-close").addEventListener("click", closeLightbox);
    lbPrevBtn.addEventListener("click", lbPrev);
    lbNextBtn.addEventListener("click", lbNext);
    lbThumbs.addEventListener("click", (e) => {
      const t = e.target.closest(".lb-thumb");
      if (t) { currentIndex = parseInt(t.dataset.i, 10); renderLightbox(); }
    });
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("active")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") lbNext();
      if (e.key === "ArrowLeft") lbPrev();
    });
  } catch (err) {}
}

init();
