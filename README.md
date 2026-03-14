# Seabreeze on the Dock — Website

**Oakland's freshest seafood restaurant since 1981. Jack London Square waterfront.**

---

## ✅ Completed Features

### Core Pages
- **index.html** — Homepage with hero, photo strip, menu previews, reviews widget, location/map, CTA
- **menu.html** — Full menu with category tabs (Boils, Seafood, Sandwiches, Soups, Sides, Drinks)
- **cajun-boils.html** — Dedicated Cajun boil page with interactive "boil builder"
- **about.html** — Our story, team, contact form, Google Maps embed
- **reviews.html** — Guest reviews page with auto-scrolling testimonial carousel
- **gallery.html** — Photo gallery with masonry grid, filter tabs, lightbox viewer

### Business Features
- **Order Online Modal** — Clicking any "Order Online" button opens a platform picker:
  - DoorDash, Uber Eats, Grubhub — all three platforms linked
  - Dark-themed premium modal with brand colors per platform
- **Reservation Modal** — Two-tab system:
  - "Request Online" — full form (name, phone, email, party size, date, time, notes), stores to localStorage
  - "Call Us" — direct phone link with full hours displayed
- **Google Reviews Widget** — Static widget on homepage showing:
  - 4.5 aggregate score with Google (4.7 / 500+) and Yelp (4.5 / 889) breakdown
  - 6 real guest review cards with platform badges (Google/Yelp)
  - Links to Yelp reviews, all-reviews page, and Google review submission
- **Floating Sticky Order Bar** — Appears after scrolling 400px, dismissible, site-wide
- **Schema.org JSON-LD** — Full Restaurant structured data on all pages

### SEO
- Page titles, meta descriptions, keywords optimized with local search terms
- Open Graph + Twitter Card tags on all 6 pages
- Canonical URLs on all pages
- sitemap.xml + robots.txt
- Favicon (logo-based PNG)

### Performance
- 🖼️ Heavy images replaced/compressed: `cajun-boil-spread.jpg` reduced from **922 KB → 179 KB** (81%)
- 🖼️ `og-image.jpg` reduced from **922 KB → 286 KB** (69%)
- 🗑️ Deleted unused `logo-v2.png` (1.17 MB)
- ⚡ Font Awesome loaded **asynchronously** (non-render-blocking)
- ⚡ All scripts loaded with **`defer`** attribute
- ⚡ CSS `animation: pageFadeIn` replaces JS opacity trick
- 📐 `loading="lazy"` on all below-fold images
- 🔗 Google Fonts `display=swap` for non-blocking font loading

---

## 📁 File Structure

```
index.html             Homepage
menu.html              Full menu
cajun-boils.html       Cajun boils feature page
about.html             Our story + contact
reviews.html           Guest reviews
gallery.html           Photo gallery

css/
  style.css            Main design system
  extended.css         Homepage + inner page extensions
  reviews.css          Reviews page + home strip styles
  gallery.css          Gallery page styles
  modals.css           Order modal + Reservation modal + Reviews widget

js/
  main.js              Navbar, scroll reveal, counters, lazy load, sticky bar
  modals.js            Order Online modal + Reservation modal logic
  gallery.js           Gallery filter, masonry reveal, lightbox, swipe
  reviews.js           Reviews page-specific functionality

images/
  logo-original.jpg       Main logo (JPEG)
  logo-transparent.png    Logo with transparent background
  logo-white-circle.png   Logo circular version
  favicon.png             Favicon
  og-image.jpg            OpenGraph social share image (1200px wide)
  food/
    cajun-boil-spread.jpg    179 KB — hero food image
    hero-seafood.jpg         248 KB — seafood feature
    restaurant-waterfront.jpg 172 KB — waterfront/venue
    ubereats-feature.jpg      72 KB — food feature
    ezcater-1.jpg             62 KB — catering
    ezcater-2.jpg             37 KB — catering
    visitoakland-feature.jpg  ~10 KB — venue
    yelp-photo-1 to 11.jpg    15–49 KB each — community photos

sitemap.xml
robots.txt
```

---

## 🔗 Key URLs & Links

- **DoorDash**: https://www.doordash.com/store/seabreeze-on-the-dock-jack-london-square-oakland-1225845/
- **Uber Eats**: https://www.ubereats.com/store/seabreeze-on-the-dock-jack-london-square/mORnzB9PVG6bBstnvQZpXg
- **Grubhub**: https://www.grubhub.com/restaurant/seabreeze-on-the-dock-420-water-st-oakland/392771
- **Yelp**: https://www.yelp.com/biz/seabreeze-on-the-dock-oakland-2
- **Phone**: (510) 893-5115

---

## 🚀 How to Trigger Modals

Any element with `data-modal="order"` opens the Order Online platform picker.
Any element with `data-modal="reservation"` opens the Reservation form.

```html
<a href="#" data-modal="order">Order Online</a>
<a href="#" data-modal="reservation">Make a Reservation</a>
```

---

## 📋 Recommended Next Steps

1. **Verify DoorDash / Uber Eats / Grubhub URLs** — confirm the three ordering links go to the correct restaurant listing pages
2. **Connect reservation form to email** — use Formspree, Netlify Forms, or EmailJS to actually send reservation requests to the restaurant
3. **Replace Unsplash food images with real restaurant photos** — swap `images/food/` folder with actual photos
4. **Update reviews** — refresh the 6 review cards with real recent Google/Yelp reviews quarterly
5. **Events/Specials page** — happy hour, weekly specials, live events
6. **Email newsletter capture** — "Join the dock crew" opt-in form
7. **Accessibility audit** — WCAG 2.1 AA compliance check
8. **Custom 404 page** — branded error page

---

*Last updated: March 2026*
