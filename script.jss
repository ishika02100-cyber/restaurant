/* Base styles and theme */
:root {
  --cream: #fdf4ea;
  --sand: #f4e1d2;
  --terracotta: #d77a61;
  --coffee: #4b342f;
  --charcoal: #2d2a2a;
  --white: #ffffff;
  --shadow: 0 18px 40px rgba(45, 42, 42, 0.12);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "Segoe UI", "Helvetica Neue", sans-serif;
  background: var(--cream);
  color: var(--charcoal);
  line-height: 1.6;
}

img {
  max-width: 100%;
  display: block;
}

a {
  color: inherit;
  text-decoration: none;
}

/* Utility class for accessibility */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

/* Navigation */
.site-header {
  background: var(--white);
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 6vw;
  gap: 1rem;
}

.logo {
  font-weight: 700;
  font-size: 1.3rem;
  color: var(--coffee);
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.nav-links a {
  font-weight: 500;
  color: var(--charcoal);
  padding-bottom: 0.2rem;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--terracotta);
  border-color: var(--terracotta);
}

.nav-toggle {
  display: none;
  font-size: 1.5rem;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--coffee);
}

/* Hero section */
.hero {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  align-items: center;
  padding: 4rem 6vw;
}

.hero-content {
  display: grid;
  gap: 1.5rem;
}

.hero-eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.2rem;
  color: var(--terracotta);
  font-size: 0.85rem;
  font-weight: 600;
}

.hero h1 {
  font-size: clamp(2.5rem, 4vw, 3.5rem);
  color: var(--coffee);
}

.hero-tagline {
  font-size: 1.1rem;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.hero-hours {
  background: var(--sand);
  padding: 1rem 1.5rem;
  border-radius: 16px;
  box-shadow: var(--shadow);
}

.hero-hours h3 {
  margin-bottom: 0.5rem;
  color: var(--coffee);
}

.hero-image {
  min-height: 360px;
  border-radius: 28px;
  background:
    linear-gradient(120deg, rgba(215, 122, 97, 0.75), rgba(45, 42, 42, 0.5)),
    url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80")
      center / cover;
  box-shadow: var(--shadow);
}

/* Highlight cards */
.highlights {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
  padding: 0 6vw 4rem;
}

.highlight-card {
  background: var(--white);
  padding: 1.5rem;
  border-radius: 20px;
  box-shadow: var(--shadow);
}

.highlight-card h3 {
  color: var(--coffee);
  margin-bottom: 0.5rem;
}

/* Page hero */
.page-hero {
  text-align: center;
  padding: 3.5rem 6vw 2rem;
}

.page-hero h1 {
  font-size: clamp(2rem, 3vw, 2.8rem);
  color: var(--coffee);
  margin-bottom: 0.5rem;
}

/* Menu */
.menu-section {
  padding: 0 6vw 4rem;
  display: grid;
  gap: 2rem;
}

.menu-category {
  background: var(--white);
  padding: 2rem;
  border-radius: 20px;
  box-shadow: var(--shadow);
}

.menu-category h2 {
  margin-bottom: 1rem;
  color: var(--terracotta);
}

.menu-category ul {
  list-style: none;
  display: grid;
  gap: 0.75rem;
}

.menu-category li {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid rgba(75, 52, 47, 0.1);
  padding-bottom: 0.5rem;
}

.menu-category .price {
  font-weight: 600;
  color: var(--coffee);
}

/* About */
.about-section {
  padding: 0 6vw 4rem;
  display: grid;
  gap: 1.5rem;
}

.about-card {
  background: var(--white);
  padding: 2rem;
  border-radius: 20px;
  box-shadow: var(--shadow);
}

.about-card h2 {
  color: var(--terracotta);
  margin-bottom: 0.75rem;
}

/* Contact */
.contact-section {
  padding: 0 6vw 4rem;
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}

.contact-details,
.contact-form {
  background: var(--white);
  padding: 2rem;
  border-radius: 20px;
  box-shadow: var(--shadow);
}

.contact-details h2,
.contact-form h2 {
  color: var(--terracotta);
  margin-bottom: 1rem;
}

.map-wrapper {
  margin-top: 1rem;
  border-radius: 16px;
  overflow: hidden;
}

.map-wrapper iframe {
  width: 100%;
  height: 240px;
  border: 0;
}

form {
  display: grid;
  gap: 0.75rem;
}

label {
  font-weight: 600;
}

input,
select,
textarea {
  padding: 0.7rem 0.9rem;
  border-radius: 12px;
  border: 1px solid rgba(75, 52, 47, 0.2);
  font: inherit;
  background: #fffaf5;
}

input:focus,
select:focus,
textarea:focus {
  outline: 2px solid rgba(215, 122, 97, 0.4);
  border-color: var(--terracotta);
}

.form-status {
  font-weight: 600;
  color: var(--coffee);
  min-height: 1.5rem;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.6rem;
  border-radius: 999px;
  font-weight: 600;
  border: 2px solid transparent;
  transition: all 0.2s ease;
}

.btn.primary {
  background: var(--terracotta);
  color: var(--white);
}

.btn.primary:hover {
  background: #c96b54;
}

.btn.secondary {
  border-color: var(--terracotta);
  color: var(--terracotta);
  background: transparent;
}

.btn.secondary:hover {
  background: rgba(215, 122, 97, 0.1);
}

/* Footer */
.site-footer {
  text-align: center;
  padding: 2rem 1rem;
  background: var(--sand);
  color: var(--coffee);
}

/* Responsive adjustments */
@media (max-width: 820px) {
  .nav {
    flex-wrap: wrap;
  }

  .nav-toggle {
    display: block;
  }

  .nav-links {
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    display: none;
    gap: 0.75rem;
    padding-top: 1rem;
  }

  .nav-links.open {
    display: flex;
  }

  .hero {
    padding-top: 2.5rem;
  }
}

@media (max-width: 600px) {
  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .hero-image {
    min-height: 280px;
  }
}


