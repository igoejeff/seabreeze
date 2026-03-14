/* ================================================================
   SEABREEZE ON THE DOCK — Order Modal + Reservation JS
   ================================================================ */

(function() {
  'use strict';

  // ── MODAL HTML ──────────────────────────────────────────────────
  const ORDER_MODAL_HTML = `
  <div class="sb-modal-backdrop" id="orderModalBackdrop" role="dialog" aria-modal="true" aria-labelledby="orderModalTitle">
    <div class="sb-modal">
      <button class="sb-modal-close" id="orderModalClose" aria-label="Close"><i class="fas fa-times"></i></button>
      <div class="sb-modal-tag"><i class="fas fa-bag-shopping"></i> Order Delivery or Pickup</div>
      <h2 id="orderModalTitle">Order Online</h2>
      <p class="sb-modal-sub">Choose your favorite delivery platform and get Seabreeze on the Dock delivered straight to you.</p>
      <div class="order-platforms">

        <a href="https://www.doordash.com/store/seabreeze-on-the-dock-jack-london-square-oakland-1225845/"
           target="_blank" rel="noopener" class="order-platform-btn doordash">
          <div class="platform-icon doordash-icon"><i class="fas fa-circle-dot"></i></div>
          <div class="platform-info">
            <span class="platform-name">DoorDash</span>
            <span class="platform-desc">Delivery &amp; Pickup · Usually 30–45 min</span>
          </div>
          <i class="fas fa-chevron-right platform-arrow"></i>
        </a>

        <a href="https://www.ubereats.com/store/seabreeze-on-the-dock-jack-london-square/mORnzB9PVG6bBstnvQZpXg"
           target="_blank" rel="noopener" class="order-platform-btn ubereats">
          <div class="platform-icon ubereats-icon"><i class="fas fa-motorcycle"></i></div>
          <div class="platform-info">
            <span class="platform-name">Uber Eats</span>
            <span class="platform-desc">Delivery &amp; Pickup · Track in real time</span>
          </div>
          <i class="fas fa-chevron-right platform-arrow"></i>
        </a>

        <a href="https://www.grubhub.com/restaurant/seabreeze-on-the-dock-420-water-st-oakland/392771"
           target="_blank" rel="noopener" class="order-platform-btn grubhub">
          <div class="platform-icon grubhub-icon"><i class="fas fa-burger"></i></div>
          <div class="platform-info">
            <span class="platform-name">Grubhub</span>
            <span class="platform-desc">Delivery &amp; Pickup · Earn Grubhub rewards</span>
          </div>
          <i class="fas fa-chevron-right platform-arrow"></i>
        </a>

      </div>
      <div class="order-modal-footer">
        <i class="fas fa-phone-alt"></i>
        Prefer to call? <a href="tel:+15108935115">(510) 893-5115</a>
      </div>
    </div>
  </div>`;

  // ── RESERVATION MODAL HTML ──────────────────────────────────────
  const RESERVATION_MODAL_HTML = `
  <div class="sb-modal-backdrop" id="resModalBackdrop" role="dialog" aria-modal="true" aria-labelledby="resModalTitle">
    <div class="sb-modal res-modal">
      <button class="sb-modal-close" id="resModalClose" aria-label="Close"><i class="fas fa-times"></i></button>
      <div class="sb-modal-tag"><i class="fas fa-calendar-check"></i> Reserve a Table</div>
      <h2 id="resModalTitle">Make a Reservation</h2>
      <p class="sb-modal-sub">Book your table at the dock — waterfront dining since 1981.</p>

      <div class="res-tabs">
        <button class="res-tab active" data-panel="form">
          <i class="fas fa-pen-to-square"></i> Request Online
        </button>
        <button class="res-tab" data-panel="call">
          <i class="fas fa-phone-alt"></i> Call Us
        </button>
      </div>

      <!-- FORM PANEL -->
      <div class="res-panel active" id="resPanel-form">
        <div id="resFormWrap">
          <form class="res-form" id="reservationForm" novalidate>
            <div class="res-form-row">
              <div class="res-field">
                <label for="resName">Your Name <span style="color:var(--red)">*</span></label>
                <input type="text" id="resName" name="name" placeholder="Full name" required />
              </div>
              <div class="res-field">
                <label for="resPhone">Phone <span style="color:var(--red)">*</span></label>
                <input type="tel" id="resPhone" name="phone" placeholder="(510) 000-0000" required />
              </div>
            </div>
            <div class="res-form-row">
              <div class="res-field">
                <label for="resEmail">Email</label>
                <input type="email" id="resEmail" name="email" placeholder="you@example.com" />
              </div>
              <div class="res-field">
                <label for="resParty">Party Size <span style="color:var(--red)">*</span></label>
                <select id="resParty" name="party" required>
                  <option value="">Select size…</option>
                  <option value="1">1 person</option>
                  <option value="2">2 people</option>
                  <option value="3">3 people</option>
                  <option value="4">4 people</option>
                  <option value="5">5 people</option>
                  <option value="6">6 people</option>
                  <option value="7-10">7–10 people</option>
                  <option value="11+">11+ (large group)</option>
                </select>
              </div>
            </div>
            <div class="res-form-row">
              <div class="res-field">
                <label for="resDate">Preferred Date <span style="color:var(--red)">*</span></label>
                <input type="date" id="resDate" name="date" required />
              </div>
              <div class="res-field">
                <label for="resTime">Preferred Time <span style="color:var(--red)">*</span></label>
                <select id="resTime" name="time" required>
                  <option value="">Select time…</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="11:30">11:30 AM</option>
                  <option value="12:00">12:00 PM (Noon)</option>
                  <option value="12:30">12:30 PM</option>
                  <option value="13:00">1:00 PM</option>
                  <option value="13:30">1:30 PM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="14:30">2:30 PM</option>
                  <option value="15:00">3:00 PM</option>
                  <option value="15:30">3:30 PM</option>
                  <option value="16:00">4:00 PM</option>
                  <option value="16:30">4:30 PM</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="17:30">5:30 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="18:30">6:30 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="19:30">7:30 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="20:30">8:30 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>
            </div>
            <div class="res-field">
              <label for="resNotes">Special Requests</label>
              <textarea id="resNotes" name="notes" placeholder="Birthday celebration, dietary needs, seating preferences, allergies…"></textarea>
            </div>
            <button type="submit" class="res-submit-btn" id="resSubmitBtn">
              <i class="fas fa-calendar-check"></i> Request Reservation
            </button>
            <p class="res-note">We'll call you within 2 hours to confirm your reservation.</p>
          </form>
        </div>

        <div class="res-success" id="resSuccess">
          <div class="res-success-icon"><i class="fas fa-circle-check"></i></div>
          <h3>Request Received!</h3>
          <p>Thanks! We'll call you within 2 hours to confirm your table at the dock. See you soon!</p>
        </div>
      </div>

      <!-- CALL PANEL -->
      <div class="res-panel" id="resPanel-call">
        <div class="res-call-info">
          <p style="color:rgba(255,255,255,0.55); font-size:0.9rem; margin-bottom:8px;">
            Call us directly to book your table — our team is happy to help!
          </p>
          <a href="tel:+15108935115" class="res-phone-display">
            <span class="res-phone-icon"><i class="fas fa-phone-alt"></i></span>
            <span class="res-phone-number">(510) 893-5115</span>
          </a>
          <div class="res-hours">
            <div class="res-hours-row">
              <strong>Mon – Thu</strong>
              <span>11:00 AM – 9:00 PM</span>
            </div>
            <div class="res-hours-row">
              <strong>Fri – Sat</strong>
              <span>11:00 AM – 10:00 PM</span>
            </div>
            <div class="res-hours-row">
              <strong>Sunday</strong>
              <span>11:00 AM – 9:00 PM</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>`;

  // ── INJECT MODALS INTO DOM ──────────────────────────────────────
  function injectModals() {
    const wrap = document.createElement('div');
    wrap.innerHTML = ORDER_MODAL_HTML + RESERVATION_MODAL_HTML;
    document.body.appendChild(wrap);
  }

  // ── MODAL OPEN/CLOSE LOGIC ──────────────────────────────────────
  function openModal(backdropId) {
    const backdrop = document.getElementById(backdropId);
    if (!backdrop) return;
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Focus first focusable element
    setTimeout(() => {
      const firstFocusable = backdrop.querySelector('button, a, input, select, textarea');
      if (firstFocusable) firstFocusable.focus();
    }, 350);
  }

  function closeModal(backdropId) {
    const backdrop = document.getElementById(backdropId);
    if (!backdrop) return;
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  function bindModalEvents() {
    // Order modal close
    const orderClose = document.getElementById('orderModalClose');
    const orderBackdrop = document.getElementById('orderModalBackdrop');
    if (orderClose) orderClose.addEventListener('click', () => closeModal('orderModalBackdrop'));
    if (orderBackdrop) {
      orderBackdrop.addEventListener('click', (e) => {
        if (e.target === orderBackdrop) closeModal('orderModalBackdrop');
      });
    }

    // Reservation modal close
    const resClose = document.getElementById('resModalClose');
    const resBackdrop = document.getElementById('resModalBackdrop');
    if (resClose) resClose.addEventListener('click', () => closeModal('resModalBackdrop'));
    if (resBackdrop) {
      resBackdrop.addEventListener('click', (e) => {
        if (e.target === resBackdrop) closeModal('resModalBackdrop');
      });
    }

    // ESC key closes any open modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('orderModalBackdrop');
        closeModal('resModalBackdrop');
      }
    });

    // Reservation tabs
    document.querySelectorAll('.res-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.res-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.res-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const panelId = 'resPanel-' + tab.dataset.panel;
        const panel = document.getElementById(panelId);
        if (panel) panel.classList.add('active');
      });
    });

    // Set min date on date input to today
    const dateInput = document.getElementById('resDate');
    if (dateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    // Reservation form submit
    const resForm = document.getElementById('reservationForm');
    const resSubmitBtn = document.getElementById('resSubmitBtn');
    const resSuccess = document.getElementById('resSuccess');
    const resFormWrap = document.getElementById('resFormWrap');

    if (resForm) {
      resForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Basic validation
        const name  = resForm.querySelector('#resName').value.trim();
        const phone = resForm.querySelector('#resPhone').value.trim();
        const party = resForm.querySelector('#resParty').value;
        const date  = resForm.querySelector('#resDate').value;
        const time  = resForm.querySelector('#resTime').value;

        if (!name || !phone || !party || !date || !time) {
          // Shake missing fields
          resForm.querySelectorAll('[required]').forEach(f => {
            if (!f.value.trim()) {
              f.style.borderColor = 'var(--red)';
              setTimeout(() => { f.style.borderColor = ''; }, 2500);
            }
          });
          return;
        }

        // Simulate submission
        resSubmitBtn.disabled = true;
        resSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

        setTimeout(() => {
          // Store in localStorage as a simple log
          const reservations = JSON.parse(localStorage.getItem('sb_reservations') || '[]');
          reservations.push({
            name, phone,
            email: resForm.querySelector('#resEmail').value.trim(),
            party,
            date,
            time,
            notes: resForm.querySelector('#resNotes').value.trim(),
            submitted: new Date().toISOString()
          });
          localStorage.setItem('sb_reservations', JSON.stringify(reservations));

          // Show success
          resFormWrap.style.display = 'none';
          resSuccess.style.display = 'block';

          // Reset after 6s
          setTimeout(() => {
            resFormWrap.style.display = 'block';
            resSuccess.style.display = 'none';
            resForm.reset();
            resSubmitBtn.disabled = false;
            resSubmitBtn.innerHTML = '<i class="fas fa-calendar-check"></i> Request Reservation';
          }, 6000);
        }, 1200);
      });

      // Clear red border on input
      resForm.querySelectorAll('input, select, textarea').forEach(f => {
        f.addEventListener('input', () => { f.style.borderColor = ''; });
      });
    }
  }

  // ── BIND ALL "Order Online" TRIGGERS ───────────────────────────
  function bindOrderTriggers() {
    document.querySelectorAll('[data-modal="order"]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('orderModalBackdrop');
      });
    });
  }

  // ── BIND ALL "Reservation" TRIGGERS ────────────────────────────
  function bindReservationTriggers() {
    document.querySelectorAll('[data-modal="reservation"]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('resModalBackdrop');
      });
    });
  }

  // ── INIT ────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    injectModals();
    bindModalEvents();
    bindOrderTriggers();
    bindReservationTriggers();
  });

})();
