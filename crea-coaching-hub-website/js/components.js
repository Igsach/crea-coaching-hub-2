/* =========================================================
   CREA COACHING HUB — Reusable UI Components
   Renders Header, Mobile Drawer, Footer, Modals & WhatsApp CTA
   ========================================================= */

function getWhatsAppLink(customMessage) {
  const msg = encodeURIComponent(
    customMessage || "Hello Crea Coaching Hub, I would like to enquire about courses and upcoming batches."
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;
}

function getCurrentPage() {
  const path = window.location.pathname.split("/").pop();
  return path || "index.html";
}

function renderSiteShell() {
  const page = getCurrentPage();
  const isActive = (target) => (page === target ? "active" : "");

  const headerTarget = document.getElementById("site-header-mount");
  if (headerTarget) {
    headerTarget.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar-inner">
          <div class="top-bar-highlight">
            <span class="badge-gold">Admissions 2026–27</span>
            <span>New MHT-CET, JEE, NEET, UPSC &amp; Banking Batches Starting Soon</span>
          </div>
          <div class="top-bar-links">
            <a href="tel:${SITE_CONFIG.whatsappNumber}">${SITE_CONFIG.displayPhone}</a>
            <a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a>
            <a href="${SITE_CONFIG.brochurePath}" download>Download Brochure</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="main-header">
        <div class="container nav-wrapper">
          <a href="index.html" class="brand-logo" aria-label="Crea Coaching Hub Home">
            <div class="logo-mark">CC</div>
            <div class="logo-text">
              <span class="logo-title">Crea Coaching Hub</span>
              <span class="logo-sub">Academic Excellence Institute</span>
            </div>
          </a>

          <nav aria-label="Primary Navigation">
            <ul class="nav-links">
              <li><a href="index.html" class="nav-link ${isActive('index.html')}">Home</a></li>
              <li><a href="about.html" class="nav-link ${isActive('about.html')}">About Us</a></li>
              <li>
                <a href="courses.html" class="nav-link ${isActive('courses.html') || isActive('course-detail.html') ? 'active' : ''}">Courses ▾</a>
                <div class="nav-dropdown">
                  <a href="courses.html">All Flagship Courses</a>
                  ${COURSES_DATA.map(c => `<a href="course-detail.html?id=${c.id}">${c.title}</a>`).join("")}
                </div>
              </li>
              <li><a href="faculty.html" class="nav-link ${isActive('faculty.html')}">Faculty</a></li>
              <li><a href="results.html" class="nav-link ${isActive('results.html')}">Results</a></li>
              <li>
                <a href="resources.html" class="nav-link ${['resources.html','testimonials.html','news.html','faq.html'].includes(page) ? 'active' : ''}">More ▾</a>
                <div class="nav-dropdown">
                  <a href="testimonials.html">Student Testimonials</a>
                  <a href="resources.html">Study Resources</a>
                  <a href="news.html">Latest News &amp; Updates</a>
                  <a href="faq.html">Frequently Asked Questions</a>
                  <a href="contact.html">Contact Us</a>
                </div>
              </li>
            </ul>
          </nav>

          <div class="nav-actions">
            <button type="button" class="icon-btn" id="open-search-btn" aria-label="Search courses and resources" title="Search">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </button>
            <button type="button" class="btn btn-outline btn-sm btn-demo-nav" data-open-demo>Free Demo</button>
            <a href="admissions.html" class="btn btn-primary btn-sm">Admissions</a>
            <button type="button" class="icon-btn mobile-menu-btn" id="open-mobile-menu" aria-label="Open navigation menu">
              <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Navigation Drawer -->
      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="mobile-drawer-backdrop" data-close-drawer></div>
        <div class="mobile-drawer-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="color:var(--navy);font-size:1.1rem;">Crea Coaching Hub</strong>
            <button type="button" class="modal-close" data-close-drawer aria-label="Close menu">&times;</button>
          </div>
          <nav class="mobile-nav-list">
            <a href="index.html" class="${isActive('index.html')}">Home</a>
            <a href="about.html" class="${isActive('about.html')}">About Us</a>
            <a href="courses.html" class="${isActive('courses.html')}">Courses</a>
            <a href="faculty.html" class="${isActive('faculty.html')}">Our Faculty</a>
            <a href="results.html" class="${isActive('results.html')}">Results &amp; Achievements</a>
            <a href="testimonials.html" class="${isActive('testimonials.html')}">Student Testimonials</a>
            <a href="resources.html" class="${isActive('resources.html')}">Study Resources</a>
            <a href="news.html" class="${isActive('news.html')}">Latest News &amp; Updates</a>
            <a href="admissions.html" class="${isActive('admissions.html')}">Admissions</a>
            <a href="faq.html" class="${isActive('faq.html')}">FAQ</a>
            <a href="contact.html" class="${isActive('contact.html')}">Contact Us</a>
          </nav>
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:auto;">
            <button type="button" class="btn btn-accent" data-open-demo>Book a Free Demo Class</button>
            <a href="${SITE_CONFIG.brochurePath}" download class="btn btn-outline">Download Sample Brochure</a>
          </div>
        </div>
      </div>
    `;
  }

  const footerTarget = document.getElementById("site-footer-mount");
  if (footerTarget) {
    footerTarget.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div class="brand-logo" style="margin-bottom:16px;">
                <div class="logo-mark">CC</div>
                <div class="logo-text">
                  <span class="logo-title" style="color:#fff;">Crea Coaching Hub</span>
                  <span class="logo-sub" style="color:#94A3B8;">Your Ambition. Our Guidance.</span>
                </div>
              </div>
              <p style="font-size:0.9rem;margin-bottom:16px;">
                A premier competitive examination coaching institute committed to academic rigor, transparent mentorship, and consistent selections across MHT-CET, JEE, NEET, UPSC, MPSC, Banking, and SSC.
              </p>
              <p style="font-size:0.85rem;color:#94A3B8;">${SITE_CONFIG.address}</p>
            </div>

            <div class="footer-col">
              <h4>Flagship Courses</h4>
              <ul class="footer-links">
                ${COURSES_DATA.map(c => `<li><a href="course-detail.html?id=${c.id}">${c.title}</a></li>`).join("")}
              </ul>
            </div>

            <div class="footer-col">
              <h4>Institute</h4>
              <ul class="footer-links">
                <li><a href="about.html">About Us</a></li>
                <li><a href="faculty.html">Our Faculty</a></li>
                <li><a href="results.html">Results &amp; Achievements</a></li>
                <li><a href="testimonials.html">Student Testimonials</a></li>
                <li><a href="resources.html">Study Resources</a></li>
                <li><a href="news.html">News &amp; Updates</a></li>
                <li><a href="admissions.html">Admissions</a></li>
                <li><a href="faq.html">FAQ</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Exam Alerts &amp; Newsletter</h4>
              <p style="font-size:0.88rem;">Receive free syllabus updates, scholarship test dates, and strategy articles directly in your inbox.</p>
              <form id="footer-newsletter-form" class="newsletter-form" novalidate>
                <input type="email" id="newsletter-email" placeholder="Enter your email address" required aria-label="Email address for newsletter">
                <button type="submit" class="btn btn-accent btn-sm">Subscribe</button>
              </form>
              <div id="newsletter-feedback" class="form-alert" style="margin-top:10px;padding:8px 12px;font-size:0.82rem;"></div>
              <div style="margin-top:18px;font-size:0.86rem;">
                <div><strong>Counselling Desk:</strong> ${SITE_CONFIG.displayPhone}</div>
                <div style="margin-top:4px;"><strong>Email:</strong> ${SITE_CONFIG.email}</div>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 Crea Coaching Hub. Demonstration Educational Website Portfolio Project.</span>
            <div style="display:flex;gap:18px;">
              <a href="${SITE_CONFIG.brochurePath}" download>Sample Brochure (PDF)</a>
              <a href="${getWhatsAppLink()}" target="_blank" rel="noopener noreferrer">WhatsApp Desk</a>
              <a href="contact.html">Campus Map</a>
            </div>
          </div>
        </div>
      </footer>

      <!-- Floating WhatsApp Enquiry Button -->
      <a href="${getWhatsAppLink()}" target="_blank" rel="noopener noreferrer" class="whatsapp-float" aria-label="Enquire on WhatsApp">
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.47 0 .12 5.35.12 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.29-1.65a11.89 11.89 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.45-8.42zm-8.48 18.33h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.88 9.88 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.85 9.85 0 0 1 2.9 7c0 5.46-4.44 9.89-9.91 9.89zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>
        <span>WhatsApp Enquiry</span>
      </a>

      <!-- Global Demo Class Modal -->
      <div class="modal" id="demo-modal" aria-hidden="true" role="dialog" aria-labelledby="demo-modal-title">
        <div class="modal-backdrop" data-close-modal></div>
        <div class="modal-dialog">
          <div class="modal-header">
            <div>
              <span class="eyebrow" style="margin-bottom:6px;">Complimentary Session</span>
              <h3 id="demo-modal-title">Book a Free Demo Class</h3>
              <p style="font-size:0.9rem;color:var(--text-muted);margin-top:4px;">Experience our classroom &amp; live online teaching before enrolling. No payment required.</p>
            </div>
            <button type="button" class="modal-close" data-close-modal aria-label="Close modal">&times;</button>
          </div>
          <form id="demo-booking-form" class="validated-form" data-form-type="demo" novalidate>
            <div class="form-group">
              <label for="demo-name">Student Full Name *</label>
              <input type="text" id="demo-name" name="name" class="form-control" placeholder="e.g., Rohan Deshmukh" required minlength="3">
              <span class="field-error">Please enter your full name (at least 3 characters).</span>
            </div>
            <div class="form-grid">
              <div class="form-group">
                <label for="demo-phone">Mobile Number *</label>
                <input type="tel" id="demo-phone" name="phone" class="form-control" placeholder="10-digit mobile number" required pattern="[6-9][0-9]{9}">
                <span class="field-error">Enter a valid 10-digit Indian mobile number.</span>
              </div>
              <div class="form-group">
                <label for="demo-email">Email Address *</label>
                <input type="email" id="demo-email" name="email" class="form-control" placeholder="student@example.com" required>
                <span class="field-error">Please enter a valid email address.</span>
              </div>
            </div>
            <div class="form-grid">
              <div class="form-group">
                <label for="demo-course">Target Examination *</label>
                <select id="demo-course" name="course" class="form-control" required>
                  <option value="">Select a Course</option>
                  ${COURSES_DATA.map(c => `<option value="${c.title}">${c.title}</option>`).join("")}
                </select>
                <span class="field-error">Please select your target exam.</span>
              </div>
              <div class="form-group">
                <label for="demo-mode">Preferred Mode *</label>
                <select id="demo-mode" name="mode" class="form-control" required>
                  <option value="">Select Mode</option>
                  <option value="Offline Classroom">Offline Classroom</option>
                  <option value="Live Online">Live Online</option>
                </select>
                <span class="field-error">Please choose a preferred mode.</span>
              </div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;margin-top:6px;">Request Free Demo Slot</button>
            <div class="form-alert" role="status"></div>
          </form>
        </div>
      </div>

      <!-- Global Search Modal -->
      <div class="modal" id="search-modal" aria-hidden="true" role="dialog" aria-labelledby="search-modal-title">
        <div class="modal-backdrop" data-close-modal></div>
        <div class="modal-dialog">
          <div class="modal-header">
            <div>
              <h3 id="search-modal-title">Search Crea Coaching Hub</h3>
              <p style="font-size:0.88rem;color:var(--text-muted);">Find courses, faculty, study resources, and articles</p>
            </div>
            <button type="button" class="modal-close" data-close-modal aria-label="Close search">&times;</button>
          </div>
          <div class="form-group">
            <input type="search" id="global-search-input" class="form-control" placeholder="Type e.g., MHT-CET, Physics, UPSC, Scholarship, Biology...">
          </div>
          <div id="global-search-results" style="display:flex;flex-direction:column;gap:10px;max-height:340px;overflow-y:auto;"></div>
        </div>
      </div>
    `;
  }
}
