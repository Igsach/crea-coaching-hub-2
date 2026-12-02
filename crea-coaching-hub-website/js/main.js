/* =========================================================
   CREA COACHING HUB — Core Interactivity & Page Controllers
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderSiteShell();
  initHeaderAndDrawer();
  initModals();
  initGlobalSearch();
  initNewsletter();
  initValidatedForms();
  initAccordions();
  initRevealAnimations();

  // Page-specific renderers (run only if target containers exist)
  initHomePage();
  initCoursesPage();
  initCourseDetailPage();
  initFacultyPage();
  initResultsPage();
  initTestimonialsPage();
  initResourcesPage();
  initNewsPage();
  initFaqPage();
});

/* ---------- Header Scroll & Mobile Drawer ---------- */
function initHeaderAndDrawer() {
  const header = document.getElementById("main-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }, { passive: true });
  }

  const drawer = document.getElementById("mobile-drawer");
  const openBtn = document.getElementById("open-mobile-menu");
  if (drawer && openBtn) {
    openBtn.addEventListener("click", () => {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
    });
    drawer.querySelectorAll("[data-close-drawer]").forEach(el => {
      el.addEventListener("click", () => {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
      });
    });
  }
}

/* ---------- Modals (Demo, Search, Article) ---------- */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeAllModals() {
  document.querySelectorAll(".modal.open").forEach(m => {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  });
  document.body.style.overflow = "";
}

function initModals() {
  document.addEventListener("click", (e) => {
    const demoBtn = e.target.closest("[data-open-demo]");
    if (demoBtn) {
      e.preventDefault();
      const drawer = document.getElementById("mobile-drawer");
      if (drawer) drawer.classList.remove("open");
      const presetCourse = demoBtn.getAttribute("data-course");
      if (presetCourse) {
        const select = document.getElementById("demo-course");
        if (select) select.value = presetCourse;
      }
      openModal("demo-modal");
    }

    if (e.target.closest("[data-close-modal]")) {
      closeAllModals();
    }
  });

  const searchBtn = document.getElementById("open-search-btn");
  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      openModal("search-modal");
      setTimeout(() => {
        const inp = document.getElementById("global-search-input");
        if (inp) inp.focus();
      }, 100);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });
}

/* ---------- Global Site Search ---------- */
function initGlobalSearch() {
  const input = document.getElementById("global-search-input");
  const resultsBox = document.getElementById("global-search-results");
  if (!input || !resultsBox) return;

  const renderResults = (query) => {
    const q = query.trim().toLowerCase();
    if (!q) {
      resultsBox.innerHTML = `<p style="font-size:0.88rem;color:var(--text-muted);">Popular searches: MHT-CET, JEE, NEET, UPSC, MPSC, Banking, SSC, Scholarship.</p>`;
      return;
    }

    const matches = [];
    COURSES_DATA.forEach(c => {
      if (c.title.toLowerCase().includes(q) || c.shortDesc.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)) {
        matches.push({ type: "Course", title: c.title, sub: `${c.category} • ${c.duration}`, url: `course-detail.html?id=${c.id}` });
      }
    });
    FACULTY_DATA.forEach(f => {
      if (f.name.toLowerCase().includes(q) || f.subject.toLowerCase().includes(q)) {
        matches.push({ type: "Faculty", title: f.name, sub: f.subject, url: "faculty.html" });
      }
    });
    NEWS_DATA.forEach(n => {
      if (n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q)) {
        matches.push({ type: "Article", title: n.title, sub: n.category, url: "news.html" });
      }
    });
    RESOURCES_DATA.forEach(r => {
      if (r.title.toLowerCase().includes(q) || r.exam.toLowerCase().includes(q)) {
        matches.push({ type: "Resource", title: r.title, sub: r.category, url: "resources.html" });
      }
    });

    if (matches.length === 0) {
      resultsBox.innerHTML = `<p style="font-size:0.9rem;color:var(--text-muted);">No matching courses, faculty, or articles found for "<strong>${escapeHtml(query)}</strong>".</p>`;
      return;
    }

    resultsBox.innerHTML = matches.slice(0, 8).map(m => `
      <a href="${m.url}" style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border:1px solid var(--border);border-radius:8px;background:var(--bg-light);">
        <div>
          <strong style="color:var(--navy);display:block;font-size:0.95rem;">${m.title}</strong>
          <span style="font-size:0.8rem;color:var(--text-muted);">${m.sub}</span>
        </div>
        <span class="course-cat-pill">${m.type}</span>
      </a>
    `).join("");
  };

  renderResults("");
  input.addEventListener("input", (e) => renderResults(e.target.value));
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

/* ---------- Newsletter Validation ---------- */
function initNewsletter() {
  const form = document.getElementById("footer-newsletter-form");
  if (!form) return;
  const emailInput = document.getElementById("newsletter-email");
  const feedback = document.getElementById("newsletter-feedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) {
      feedback.className = "form-alert error";
      feedback.textContent = "Please enter a valid email address to subscribe.";
      return;
    }
    feedback.className = "form-alert success";
    feedback.textContent = "Subscribed! You will receive exam alerts and study resources (demo confirmation).";
    emailInput.value = "";
  });
}

/* ---------- Generic Form Validation (Enquiry, Demo, Contact) ---------- */
function initValidatedForms() {
  document.querySelectorAll("form.validated-form").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;
      const fields = form.querySelectorAll("input[required], select[required], textarea[required]");
      const alertBox = form.querySelector(".form-alert");

      fields.forEach(field => {
        const errorSpan = field.parentElement.querySelector(".field-error");
        let fieldOk = true;
        const val = field.value.trim();

        if (!val) {
          fieldOk = false;
        } else if (field.type === "email") {
          fieldOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        } else if (field.type === "tel") {
          fieldOk = /^[6-9][0-9]{9}$/.test(val.replace(/[\s-]/g, ""));
        } else if (field.minLength > 0 && val.length < field.minLength) {
          fieldOk = false;
        }

        field.classList.toggle("is-invalid", !fieldOk);
        if (errorSpan) errorSpan.classList.toggle("visible", !fieldOk);
        if (!fieldOk) isValid = false;
      });

      if (!isValid) {
        if (alertBox) {
          alertBox.className = "form-alert error";
          alertBox.textContent = "Please review and correct the highlighted fields before submitting.";
        }
        return;
      }

      const type = form.getAttribute("data-form-type") || "enquiry";
      const nameVal = (form.querySelector("[name='name']") || {}).value || "Student";
      const courseVal = (form.querySelector("[name='course']") || {}).value || "your selected program";

      let msg = `Thank you, ${nameVal}! Your enquiry has been recorded. Our academic counsellor will contact you within 24 hours. (Note: This is a demonstration enquiry — no fee payment or admission confirmation has been processed.)`;
      if (type === "demo") {
        msg = `Demo request received for ${nameVal} (${courseVal}). Our team will share your complimentary demo class schedule via call/WhatsApp shortly.`;
      } else if (type === "contact") {
        msg = `Thank you, ${nameVal}. Your message has been received by the Crea Coaching Hub helpdesk. We will respond during counselling hours.`;
      }

      if (alertBox) {
        alertBox.className = "form-alert success";
        alertBox.textContent = msg;
      }
      form.reset();
    });
  });
}

/* ---------- Accordions ---------- */
function initAccordions(root = document) {
  root.querySelectorAll(".accordion-trigger").forEach(btn => {
    if (btn.dataset.bound === "true") return;
    btn.dataset.bound = "true";
    btn.addEventListener("click", () => {
      const item = btn.closest(".accordion-item");
      const content = item.querySelector(".accordion-content");
      const isOpen = item.classList.contains("open");

      // Close sibling items in same accordion
      const parent = item.parentElement;
      parent.querySelectorAll(".accordion-item.open").forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove("open");
          openItem.querySelector(".accordion-content").style.maxHeight = null;
          openItem.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
        }
      });

      item.classList.toggle("open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      content.style.maxHeight = !isOpen ? content.scrollHeight + "px" : null;
    });
  });
}

/* ---------- Scroll Reveal ---------- */
function initRevealAnimations() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("visible"));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* ---------- Shared Card Templates ---------- */
function courseCardHTML(c) {
  return `
    <article class="card reveal visible">
      <div class="course-card-header">
        <span class="course-cat-pill">${c.category}</span>
        <span class="course-mode">${c.mode}</span>
      </div>
      <div class="card-body">
        <h3 class="course-title"><a href="course-detail.html?id=${c.id}">${c.title}</a></h3>
        <p class="course-desc">${c.shortDesc}</p>
        <div class="course-meta">
          <div class="course-meta-item">
            <span>Duration</span>
            <strong>${c.duration}</strong>
          </div>
          <div class="course-meta-item">
            <span>Next Batch</span>
            <strong>${c.nextBatch}</strong>
          </div>
        </div>
        <div class="course-card-footer">
          <a href="course-detail.html?id=${c.id}" class="btn btn-navy btn-sm">View Details</a>
          <button type="button" class="btn btn-outline btn-sm" data-open-demo data-course="${c.title}">Free Demo</button>
        </div>
      </div>
    </article>
  `;
}

function facultyCardHTML(f) {
  return `
    <article class="card reveal visible">
      <div class="faculty-img-wrap">
        <img src="${f.image}" alt="${f.name}, ${f.subject}" loading="lazy">
      </div>
      <div class="card-body">
        <div class="faculty-subject">${f.subject}</div>
        <h3 style="font-size:1.15rem;margin-bottom:4px;">${f.name}</h3>
        <div class="faculty-qual">${f.qualification}</div>
        <div><span class="faculty-exp-badge">${f.experience}</span></div>
        <p style="font-size:0.9rem;color:var(--text-muted);">${f.bio}</p>
      </div>
    </article>
  `;
}

function topperCardHTML(t) {
  return `
    <article class="card topper-card reveal visible">
      <img src="${t.img}" alt="${t.name}" class="topper-avatar" loading="lazy">
      <div>
        <span class="topper-rank">${t.score}</span>
        <h3 style="font-size:1.08rem;margin-bottom:2px;">${t.name}</h3>
        <div class="topper-exam">${t.exam}</div>
        <p style="font-size:0.84rem;color:var(--navy);font-weight:600;margin-bottom:6px;">${t.college}</p>
        <p style="font-size:0.86rem;color:var(--text-muted);">"${t.quote}"</p>
      </div>
    </article>
  `;
}

function faqItemHTML(item, idx) {
  return `
    <div class="accordion-item">
      <button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="faq-panel-${idx}">
        <span>${item.q}</span>
        <span class="accordion-icon">+</span>
      </button>
      <div class="accordion-content" id="faq-panel-${idx}">
        <div class="accordion-body">${item.a}</div>
      </div>
    </div>
  `;
}

/* ---------- Testimonial Slider Controller ---------- */
function mountTestimonialSlider(containerId) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;

  let current = 0;
  wrap.innerHTML = `
    <div class="slider-track">
      ${TESTIMONIALS_DATA.map((t, i) => `
        <div class="testimonial-slide ${i === 0 ? 'active' : ''}">
          <div style="color:var(--accent);font-size:1.25rem;margin-bottom:12px;">★★★★★</div>
          <p class="testimonial-quote">"${t.quote}"</p>
          <div class="testimonial-author">
            <img src="${t.img}" alt="${t.name}" loading="lazy">
            <div>
              <strong style="color:var(--navy);display:block;">${t.name}</strong>
              <span style="font-size:0.86rem;color:var(--royal);font-weight:600;">${t.role}</span>
            </div>
          </div>
        </div>
      `).join("")}
    </div>
    <div class="slider-controls">
      <div class="slider-dots">
        ${TESTIMONIALS_DATA.map((_, i) => `<button type="button" class="slider-dot ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Show testimonial ${i + 1}"></button>`).join("")}
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="icon-btn" id="${containerId}-prev" aria-label="Previous testimonial">&#8592;</button>
        <button type="button" class="icon-btn" id="${containerId}-next" aria-label="Next testimonial">&#8594;</button>
      </div>
    </div>
  `;

  const slides = wrap.querySelectorAll(".testimonial-slide");
  const dots = wrap.querySelectorAll(".slider-dot");

  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  };

  wrap.querySelector(`#${containerId}-prev`).addEventListener("click", () => goTo(current - 1));
  wrap.querySelector(`#${containerId}-next`).addEventListener("click", () => goTo(current + 1));
  dots.forEach(d => d.addEventListener("click", () => goTo(Number(d.dataset.slide))));

  let timer = setInterval(() => goTo(current + 1), 6500);
  wrap.addEventListener("mouseenter", () => clearInterval(timer));
  wrap.addEventListener("mouseleave", () => { timer = setInterval(() => goTo(current + 1), 6500); });
}

/* ---------- 1. Home Page ---------- */
function initHomePage() {
  const statsEl = document.getElementById("home-stats-grid");
  if (statsEl) {
    statsEl.innerHTML = STATS_DATA.map(s => `
      <div class="stat-item">
        <div class="stat-value">${s.value}<span>${s.suffix}</span></div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join("");
  }

  const coursesEl = document.getElementById("home-courses-grid");
  if (coursesEl) {
    coursesEl.innerHTML = COURSES_DATA.slice(0, 6).map(courseCardHTML).join("");
  }

  const facultyEl = document.getElementById("home-faculty-grid");
  if (facultyEl) {
    facultyEl.innerHTML = FACULTY_DATA.slice(0, 4).map(facultyCardHTML).join("");
  }

  const toppersEl = document.getElementById("home-toppers-grid");
  if (toppersEl) {
    toppersEl.innerHTML = TOPPERS_DATA.slice(0, 3).map(topperCardHTML).join("");
  }

  mountTestimonialSlider("home-testimonial-slider");

  const batchesBody = document.getElementById("home-batches-tbody");
  if (batchesBody) {
    const rows = COURSES_DATA.slice(0, 5).map(c => {
      const b = c.batches[0];
      const pillClass = b.status.includes("Filling") ? "status-filling" : "status-open";
      return `
        <tr>
          <td><strong>${c.shortTitle}</strong> — ${b.name}</td>
          <td>${b.start}</td>
          <td>${b.timing}</td>
          <td>${b.mode}</td>
          <td><span class="status-pill ${pillClass}">${b.status}</span></td>
          <td><a href="course-detail.html?id=${c.id}" class="btn btn-outline btn-sm">Details</a></td>
        </tr>
      `;
    });
    batchesBody.innerHTML = rows.join("");
  }

  const newsEl = document.getElementById("home-news-grid");
  if (newsEl) {
    newsEl.innerHTML = NEWS_DATA.slice(0, 3).map(n => `
      <article class="card">
        <img src="${n.img}" alt="${n.title}" style="aspect-ratio:16/10;object-fit:cover;" loading="lazy">
        <div class="card-body">
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">
            <span style="color:var(--royal);font-weight:700;">${n.category}</span>
            <span>${n.date}</span>
          </div>
          <h3 style="font-size:1.08rem;margin-bottom:10px;"><a href="news.html">${n.title}</a></h3>
          <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:14px;flex:1;">${n.excerpt}</p>
          <a href="news.html" style="font-weight:700;color:var(--royal);font-size:0.88rem;">Read Update &rarr;</a>
        </div>
      </article>
    `).join("");
  }

  const faqEl = document.getElementById("home-faq-accordion");
  if (faqEl) {
    faqEl.innerHTML = GENERAL_FAQS.slice(0, 5).map(faqItemHTML).join("");
    initAccordions(faqEl);
  }
}

/* ---------- 2. Courses Page ---------- */
function initCoursesPage() {
  const grid = document.getElementById("all-courses-grid");
  if (!grid) return;

  const searchInput = document.getElementById("course-search-input");
  const tabs = document.querySelectorAll("[data-course-cat]");
  let activeCat = "All";

  const render = () => {
    const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const filtered = COURSES_DATA.filter(c => {
      const catMatch = activeCat === "All" || c.category === activeCat;
      const qMatch = !q || c.title.toLowerCase().includes(q) || c.shortDesc.toLowerCase().includes(q) || c.eligibility.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px;background:var(--bg-light);border-radius:12px;"><h3>No matching courses found</h3><p style="color:var(--text-muted);margin-top:8px;">Try clearing your search or selecting "All Programs".</p></div>`;
      return;
    }
    grid.innerHTML = filtered.map(courseCardHTML).join("");
  };

  tabs.forEach(t => {
    t.addEventListener("click", () => {
      tabs.forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      activeCat = t.dataset.courseCat;
      render();
    });
  });

  if (searchInput) searchInput.addEventListener("input", render);
  render();
}

/* ---------- 3. Individual Course Detail Page ---------- */
function initCourseDetailPage() {
  const container = document.getElementById("course-detail-mount");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const courseId = params.get("id") || "mht-cet";
  const course = COURSES_DATA.find(c => c.id === courseId) || COURSES_DATA[0];

  document.title = `${course.title} Coaching | Crea Coaching Hub`;
  const bannerTitle = document.getElementById("cd-title");
  const bannerSub = document.getElementById("cd-subtitle");
  const bannerCat = document.getElementById("cd-category");
  if (bannerTitle) bannerTitle.textContent = course.title;
  if (bannerSub) bannerSub.textContent = course.shortDesc;
  if (bannerCat) bannerCat.textContent = `${course.category} • ${course.mode}`;

  // Course Switcher Pills
  const switcher = document.getElementById("course-switcher");
  if (switcher) {
    switcher.innerHTML = COURSES_DATA.map(c => `
      <a href="course-detail.html?id=${c.id}" class="filter-tab ${c.id === course.id ? 'active' : ''}">${c.shortTitle}</a>
    `).join("");
  }

  const assignedFaculty = FACULTY_DATA.filter(f => course.facultyIds.includes(f.id));

  container.innerHTML = `
    <div class="course-detail-layout">
      <div>
        <!-- Overview -->
        <div class="card" style="padding:30px;margin-bottom:28px;">
          <span class="eyebrow">Program Overview</span>
          <h2 style="font-size:1.55rem;margin-bottom:14px;">About ${course.title}</h2>
          <p style="color:var(--text-muted);margin-bottom:20px;">${course.overview}</p>
          <div class="grid-3" style="gap:16px;">
            <div style="background:var(--bg-light);padding:16px;border-radius:10px;">
              <span style="font-size:0.78rem;color:var(--text-muted);display:block;">Duration</span>
              <strong style="color:var(--navy);">${course.duration}</strong>
            </div>
            <div style="background:var(--bg-light);padding:16px;border-radius:10px;">
              <span style="font-size:0.78rem;color:var(--text-muted);display:block;">Learning Mode</span>
              <strong style="color:var(--navy);">${course.mode}</strong>
            </div>
            <div style="background:var(--bg-light);padding:16px;border-radius:10px;">
              <span style="font-size:0.78rem;color:var(--text-muted);display:block;">Next Batch Starts</span>
              <strong style="color:var(--navy);">${course.nextBatch}</strong>
            </div>
          </div>
          <div style="margin-top:20px;padding-top:18px;border-top:1px solid var(--border);">
            <h4 style="margin-bottom:6px;">Eligibility Criteria</h4>
            <p style="font-size:0.94rem;color:var(--text-muted);">${course.eligibility}</p>
          </div>
        </div>

        <!-- Complete Syllabus -->
        <div style="margin-bottom:32px;">
          <h2 style="font-size:1.5rem;margin-bottom:16px;">Complete Syllabus Breakdown</h2>
          <div class="accordion" id="cd-syllabus-acc">
            ${course.syllabus.map((s, i) => `
              <div class="accordion-item ${i === 0 ? 'open' : ''}">
                <button type="button" class="accordion-trigger" aria-expanded="${i === 0 ? 'true' : 'false'}">
                  <span>${s.module}</span>
                  <span class="accordion-icon">+</span>
                </button>
                <div class="accordion-content" style="${i === 0 ? 'max-height:300px;' : ''}">
                  <div class="accordion-body">${s.topics}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Learning Methodology & Benefits -->
        <div class="grid-2" style="margin-bottom:32px;">
          <div class="card" style="padding:26px;">
            <h3 style="font-size:1.2rem;margin-bottom:14px;">Learning Methodology</h3>
            <ul class="info-list">
              ${course.methodology.map(m => `<li><span class="check-dot">✓</span><span>${m}</span></li>`).join("")}
            </ul>
          </div>
          <div class="card" style="padding:26px;background:var(--bg-light);">
            <h3 style="font-size:1.2rem;margin-bottom:14px;">Key Course Benefits</h3>
            <ul class="info-list">
              ${course.benefits.map(b => `<li><span class="check-dot">★</span><span>${b}</span></li>`).join("")}
            </ul>
          </div>
        </div>

        <!-- Batch Schedules -->
        <div style="margin-bottom:32px;">
          <h2 style="font-size:1.5rem;margin-bottom:16px;">Upcoming Batch Schedules</h2>
          <div class="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Batch Name</th>
                  <th>Start Date</th>
                  <th>Timing</th>
                  <th>Mode</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${course.batches.map(b => `
                  <tr>
                    <td><strong>${b.name}</strong></td>
                    <td>${b.start}</td>
                    <td>${b.timing}</td>
                    <td>${b.mode}</td>
                    <td><span class="status-pill ${b.status.includes('Filling') ? 'status-filling' : 'status-open'}">${b.status}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Course Faculty -->
        <div style="margin-bottom:32px;">
          <h2 style="font-size:1.5rem;margin-bottom:16px;">Lead Faculty for ${course.shortTitle}</h2>
          <div class="grid-2">
            ${assignedFaculty.map(facultyCardHTML).join("")}
          </div>
        </div>

        <!-- Course FAQs -->
        <div>
          <h2 style="font-size:1.5rem;margin-bottom:16px;">Course Frequently Asked Questions</h2>
          <div class="accordion" id="cd-faq-acc">
            ${course.faqs.map((item, idx) => faqItemHTML(item, `cd-${idx}`)).join("")}
          </div>
        </div>
      </div>

      <!-- Sticky Admission Enquiry Sidebar -->
      <aside class="sticky-sidebar">
        <div class="card" style="padding:26px;border-top:4px solid var(--accent);">
          <h3 style="font-size:1.25rem;margin-bottom:6px;">Admission Enquiry</h3>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:18px;">Get detailed fee structure, scholarship test dates, and counselling for <strong>${course.title}</strong>.</p>
          <form class="validated-form" data-form-type="enquiry" novalidate>
            <div class="form-group">
              <label for="cd-name">Student Name *</label>
              <input type="text" id="cd-name" name="name" class="form-control" required minlength="3" placeholder="Enter full name">
              <span class="field-error">Please enter your full name.</span>
            </div>
            <div class="form-group">
              <label for="cd-phone">Mobile Number *</label>
              <input type="tel" id="cd-phone" name="phone" class="form-control" required pattern="[6-9][0-9]{9}" placeholder="10-digit mobile number">
              <span class="field-error">Enter a valid 10-digit Indian mobile number.</span>
            </div>
            <div class="form-group">
              <label for="cd-email">Email Address *</label>
              <input type="email" id="cd-email" name="email" class="form-control" required placeholder="student@example.com">
              <span class="field-error">Enter a valid email address.</span>
            </div>
            <div class="form-group">
              <label for="cd-course">Selected Program</label>
              <input type="text" id="cd-course" name="course" class="form-control" value="${course.title}" readonly>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">Submit Admission Enquiry</button>
            <div class="form-alert" role="status"></div>
          </form>
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:16px;padding-top:16px;border-top:1px solid var(--border);">
            <button type="button" class="btn btn-accent btn-sm" data-open-demo data-course="${course.title}">Book a Free Demo Class</button>
            <a href="${SITE_CONFIG.brochurePath}" download class="btn btn-outline btn-sm">Download Sample Brochure (PDF)</a>
            <a href="${getWhatsAppLink(`Hello Crea Coaching Hub, I am interested in the ${course.title} batch.`)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="background:#16A34A;color:#fff;">WhatsApp Counsellor</a>
          </div>
        </div>
      </aside>
    </div>
  `;

  initAccordions(container);
  initValidatedForms();
}

/* ---------- 4. Faculty Page ---------- */
function initFacultyPage() {
  const grid = document.getElementById("faculty-directory-grid");
  if (!grid) return;
  const tabs = document.querySelectorAll("[data-fac-dept]");

  const render = (dept) => {
    const list = dept === "All" ? FACULTY_DATA : FACULTY_DATA.filter(f => f.department === dept);
    grid.innerHTML = list.map(facultyCardHTML).join("");
  };

  tabs.forEach(t => {
    t.addEventListener("click", () => {
      tabs.forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      render(t.dataset.facDept);
    });
  });
  render("All");
}

/* ---------- 5. Results Page ---------- */
function initResultsPage() {
  const grid = document.getElementById("results-toppers-grid");
  if (!grid) return;

  const yearTabs = document.querySelectorAll("[data-res-year]");
  let activeYear = "All";

  const render = () => {
    const list = activeYear === "All" ? TOPPERS_DATA : TOPPERS_DATA.filter(t => t.year === activeYear);
    grid.innerHTML = list.map(topperCardHTML).join("");
  };

  yearTabs.forEach(t => {
    t.addEventListener("click", () => {
      yearTabs.forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      activeYear = t.dataset.resYear;
      render();
    });
  });
  render();

  const tbody = document.getElementById("yearwise-results-tbody");
  if (tbody) {
    tbody.innerHTML = YEARWISE_RESULTS.map(r => `
      <tr>
        <td><strong>${r.year}</strong></td>
        <td>${r.mhtcet}</td>
        <td>${r.jee}</td>
        <td>${r.neet}</td>
        <td>${r.civil}</td>
        <td>${r.bankingSsc}</td>
      </tr>
    `).join("");
  }
}

/* ---------- 6. Testimonials Page ---------- */
function initTestimonialsPage() {
  mountTestimonialSlider("page-testimonial-slider");
  const grid = document.getElementById("testimonials-grid");
  if (!grid) return;

  const tabs = document.querySelectorAll("[data-test-cat]");
  const render = (cat) => {
    const list = cat === "All" ? TESTIMONIALS_DATA : TESTIMONIALS_DATA.filter(t => t.category === cat);
    grid.innerHTML = list.map(t => `
      <article class="card" style="padding:26px;">
        <div style="color:var(--accent);margin-bottom:10px;">★★★★★</div>
        <p style="font-size:0.95rem;color:var(--text);margin-bottom:20px;flex:1;">"${t.quote}"</p>
        <div class="testimonial-author">
          <img src="${t.img}" alt="${t.name}" loading="lazy">
          <div>
            <strong style="color:var(--navy);display:block;font-size:0.95rem;">${t.name}</strong>
            <span style="font-size:0.82rem;color:var(--royal);font-weight:600;">${t.role}</span>
          </div>
        </div>
      </article>
    `).join("");
  };

  tabs.forEach(t => {
    t.addEventListener("click", () => {
      tabs.forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      render(t.dataset.testCat);
    });
  });
  render("All");
}

/* ---------- 7. Study Resources Page ---------- */
function initResourcesPage() {
  const grid = document.getElementById("resources-grid");
  if (!grid) return;

  const tabs = document.querySelectorAll("[data-res-cat]");
  const render = (cat) => {
    const list = cat === "All" ? RESOURCES_DATA : RESOURCES_DATA.filter(r => r.category === cat);
    grid.innerHTML = list.map(r => `
      <article class="card" style="padding:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <span class="course-cat-pill">${r.category}</span>
          <span style="font-size:0.78rem;font-weight:700;color:var(--navy);">${r.exam}</span>
        </div>
        <h3 style="font-size:1.1rem;margin-bottom:8px;">${r.title}</h3>
        <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:18px;flex:1;">${r.desc}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:14px;border-top:1px solid var(--border);">
          <span style="font-size:0.8rem;color:var(--text-muted);">${r.format}</span>
          <a href="${r.link}" download class="btn btn-navy btn-sm">Download PDF</a>
        </div>
      </article>
    `).join("");
  };

  tabs.forEach(t => {
    t.addEventListener("click", () => {
      tabs.forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      render(t.dataset.resCat);
    });
  });
  render("All");
}

/* ---------- 8. Latest News & Updates Page ---------- */
function initNewsPage() {
  const grid = document.getElementById("news-grid");
  if (!grid) return;

  const tabs = document.querySelectorAll("[data-news-cat]");
  const render = (cat) => {
    const list = cat === "All" ? NEWS_DATA : NEWS_DATA.filter(n => n.category === cat);
    grid.innerHTML = list.map(n => `
      <article class="card">
        <img src="${n.img}" alt="${n.title}" style="aspect-ratio:16/10;object-fit:cover;" loading="lazy">
        <div class="card-body">
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">
            <span style="color:var(--royal);font-weight:700;">${n.category}</span>
            <span>${n.date} • ${n.readTime}</span>
          </div>
          <h3 style="font-size:1.12rem;margin-bottom:10px;">${n.title}</h3>
          <p style="font-size:0.92rem;color:var(--text-muted);margin-bottom:18px;flex:1;">${n.excerpt}</p>
          <button type="button" class="btn btn-outline btn-sm" data-read-article="${n.id}">Read Full Article</button>
        </div>
      </article>
    `).join("");
  };

  tabs.forEach(t => {
    t.addEventListener("click", () => {
      tabs.forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      render(t.dataset.newsCat);
    });
  });
  render("All");

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-read-article]");
    if (!btn) return;
    const article = NEWS_DATA.find(n => n.id === btn.dataset.readArticle);
    if (!article) return;
    document.getElementById("article-modal-cat").textContent = `${article.category} • ${article.date}`;
    document.getElementById("article-modal-title").textContent = article.title;
    document.getElementById("article-modal-body").textContent = article.content;
    openModal("article-modal");
  });
}

/* ---------- 9. FAQ Page ---------- */
function initFaqPage() {
  const container = document.getElementById("faq-page-accordion");
  if (!container) return;

  const tabs = document.querySelectorAll("[data-faq-cat]");
  const search = document.getElementById("faq-search-input");
  let activeCat = "All";

  const render = () => {
    const q = (search ? search.value : "").trim().toLowerCase();
    const list = GENERAL_FAQS.filter(item => {
      const cOk = activeCat === "All" || item.category === activeCat;
      const qOk = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return cOk && qOk;
    });
    if (list.length === 0) {
      container.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:32px;">No matching questions found.</p>`;
      return;
    }
    container.innerHTML = list.map((item, i) => faqItemHTML(item, `page-${i}`)).join("");
    initAccordions(container);
  };

  tabs.forEach(t => {
    t.addEventListener("click", () => {
      tabs.forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      activeCat = t.dataset.faqCat;
      render();
    });
  });
  if (search) search.addEventListener("input", render);
  render();
}
