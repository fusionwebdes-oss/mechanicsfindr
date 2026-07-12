const fs = require('fs');
const path = require('path');
const services = require('./src/data/services');
const { regions, allLocations } = require('./src/data/locations');

const DIST = path.join(__dirname, 'dist');
const BASE_URL = 'https://www.mechanicsfindr.co.uk';
const SITE_NAME = 'MechanicsFindr';

function mkdirp(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function writeFile(filePath, content) {
  mkdirp(path.dirname(filePath));
  fs.writeFileSync(filePath, content, 'utf8');
}

function esc(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function countyOrTown(loc) {
  return loc.type === 'county' ? 'county' : 'town';
}

// ===================== PARTIALS =====================

function head({ title, metaDesc, canonical, ogImage, schema }) {
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(metaDesc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(metaDesc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:image" content="${ogImage || BASE_URL + '/assets/images/og-default.jpg'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="stylesheet" href="/assets/css/style.css">
${schema ? '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>' : ''}
</head>`;
}

function header() {
  return `<header class="header">
<div class="header-inner">
<a href="/" class="logo"><img src="/mechanicsfindr.png" alt="MechanicsFindr Logo" width="40" height="40"><span class="logo-text">Mechanics<span>Findr</span></span></a>
<nav class="nav-links">
<a href="/services/">Services</a>
<a href="/locations/">Locations</a>
<a href="/blog/">Blog</a>
<a href="/how-it-works/">How It Works</a>
<a href="/about/">About</a>
<a href="/contact/" class="nav-cta">Get a Quote</a>
</nav>
<button class="hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
</div>
<nav class="mobile-nav">
<a href="/">Home</a>
<a href="/services/">Services</a>
<a href="/locations/">Locations</a>
<a href="/blog/">Blog</a>
<a href="/how-it-works/">How It Works</a>
<a href="/about/">About</a>
<a href="/contact/">Contact</a>
<a href="/join/" class="btn-primary">Join as a Mechanic</a>
</nav>
</header>`;
}

function footer() {
  return `<footer class="footer">
<div class="container">
<div class="footer-grid">
<div>
<h4>MechanicsFindr</h4>
<p style="margin-bottom:16px;font-size:0.9rem;">Connecting customers with trusted local garages and mobile mechanics across England. Find, compare and book online.</p>
<a href="/join/" class="btn-primary" style="font-size:0.85rem;padding:10px 20px;">Join as a Mechanic</a>
</div>
<div>
<h4>Services</h4>
<a href="/services/mobile-mechanic/">Mobile Mechanic</a>
<a href="/services/car-servicing/">Car Servicing</a>
<a href="/services/brake-repairs/">Brake Repairs</a>
<a href="/services/clutch-replacement/">Clutch Replacement</a>
<a href="/services/diagnostics/">Diagnostics</a>
<a href="/services/">View All Services</a>
</div>
<div>
<h4>Popular Locations</h4>
<a href="/locations/london/">London</a>
<a href="/locations/manchester/">Manchester</a>
<a href="/locations/birmingham/">Birmingham</a>
<a href="/locations/leeds/">Leeds</a>
<a href="/locations/bristol/">Bristol</a>
<a href="/locations/">All Locations</a>
</div>
<div>
<h4>Company</h4>
<a href="/about/">About Us</a>
<a href="/contact/">Contact</a>
<a href="/blog/">Blog</a>
<a href="/how-it-works/">How It Works</a>
<a href="/privacy-policy/">Privacy Policy</a>
<a href="/terms/">Terms & Conditions</a>
<a href="/cookie-policy/">Cookie Policy</a>
</div>
</div>
<div class="footer-bottom">
<p>&copy; ${new Date().getFullYear()} MechanicsFindr. All rights reserved. Connecting you with trusted mechanics across England.</p>
</div>
</div>
</footer>
<button class="back-to-top" aria-label="Back to top">↑</button>
<div class="cookie-banner"><div class="cookie-inner">
<p>We use cookies to improve your experience. By continuing, you agree to our cookie policy.</p>
<div class="cookie-buttons">
<button class="cookie-accept btn-primary" style="font-size:0.85rem;">Accept All</button>
<button class="cookie-decline" style="background:rgba(255,255,255,0.1);color:#fff;border:1px solid rgba(255,255,255,0.2);font-size:0.85rem;">Decline</button>
</div>
</div></div>
<script src="/assets/js/main.js"></script>
</body></html>`;
}

function breadcrumbs(items) {
  let html = '<nav class="breadcrumbs" aria-label="Breadcrumb"><div class="container">';
  items.forEach((item, i) => {
    if (i < items.length - 1) {
      html += `<a href="${item.href}">${esc(item.label)}</a><span>›</span>`;
    } else {
      html += `<span class="current">${esc(item.label)}</span>`;
    }
  });
  return html + '</div></nav>';
}

function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };
}

// ===================== PAGE GENERATORS =====================

function generateHomePage() {
  const topServices = services.slice(0, 8);
  const reviews = [
    { text: "Excellent service! The mobile mechanic came to my house and fixed my brakes within an hour. Professional, friendly and great value. Highly recommended!", name: "Sarah T.", location: "London", stars: 5 },
    { text: "Used MechanicsFindr to find a garage for my MOT. Found a brilliant local garage that passed my car with no issues. Will definitely use again.", name: "James M.", location: "Manchester", stars: 5 },
    { text: "My car wouldn't start on a Monday morning. Found a mobile mechanic on MechanicsFindr who came out within 30 minutes and replaced my battery. Lifesaver!", name: "Emma K.", location: "Birmingham", stars: 5 },
    { text: "Fair pricing, excellent workmanship. Had my clutch replaced by a mechanic found through this site. He was honest about what was needed and the price was right.", name: "David R.", location: "Leeds", stars: 5 },
    { text: "Brilliant experience from start to finish. Easy to use the website, quick quote, and the mechanic was fantastic. My car runs like new after the full service.", name: "Rachel P.", location: "Bristol", stars: 5 },
    { text: "So convenient having the mechanic come to my workplace. Saved me taking time off. The diagnostic found an issue my main dealer missed. Outstanding service.", name: "Michael H.", location: "Sheffield", stars: 5 }
  ];
  const steps = [
    { num: "1", title: "Enter Your Postcode", desc: "Type in your postcode to find trusted mechanics and garages in your area." },
    { num: "2", title: "Choose a Service", desc: "Browse available services and compare prices from verified professionals." },
    { num: "3", title: "Book Online", desc: "Select a convenient time and book directly. The mechanic comes to you." }
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": SITE_NAME,
    "url": BASE_URL,
    "logo": BASE_URL + "/mechanicsfindr.png",
    "description": "Find trusted local garages and mobile mechanics across England",
    "areaServed": { "@type": "Country", "name": "United Kingdom" },
    "sameAs": []
  };
  let html = head({ title: "MechanicsFindr | Find Trusted Local Mechanics & Garages Across England", metaDesc: "Find trusted mobile mechanics and local garages across England. Compare prices, read reviews and book online. Car servicing, brake repairs, MOTs and more.", canonical: BASE_URL + "/", schema }) + '<body>' + header();
  html += breadcrumbs([{ label: "Home", href: "/" }]);
  html += `<section class="hero">
<div class="container">
<h1>Find a Trusted <span style="color:var(--primary)">Mechanic</span> Near You</h1>
<p>Connect with verified mobile mechanics and local garages across England. Compare prices, read reviews and book online in minutes.</p>
<div class="search-box">
<input type="text" class="search-input" placeholder="Enter your postcode (e.g. SW1A 1AA)" aria-label="Enter your postcode">
<button class="search-btn btn-primary">Find a Mechanic</button>
</div>
</div></section>`;

  // Trusted by section
  html += `<section class="section" style="padding:30px 0;background:var(--light-grey);">
<div class="container" style="text-align:center;">
<p style="color:var(--medium-grey);font-size:0.9rem;margin:0;">Trusted by <strong style="color:var(--dark);">10,000+</strong> customers across England | <strong style="color:var(--dark);">2,500+</strong> Verified Mechanics | <strong style="color:var(--dark);">4.8</strong> Average Rating</p>
</div></section>`;

  // Services
  html += `<section class="section"><div class="container">
<div class="section-header"><h2>Our Services</h2><p>From mobile mechanics to garage repairs, we cover all your vehicle maintenance needs</p></div>
<div class="services-grid">`;
  topServices.forEach(s => {
    html += `<div class="service-card" data-service="${esc(s.name.toLowerCase())}">
<div class="icon">${s.icon}</div>
<h3>${esc(s.name)}</h3>
<p>${esc(s.shortDesc)}</p>
<div class="price">${esc(s.averagePrice)}</div>
<a href="/services/${s.slug}/">Learn More →</a>
</div>`;
  });
  html += `</div>
<div style="text-align:center;margin-top:30px;"><a href="/services/" class="btn-secondary">View All Services</a></div>
</div></section>`;

  // How it works
  html += `<section class="section section-alt"><div class="container">
<div class="section-header"><h2>How It Works</h2><p>Getting your car fixed has never been easier</p></div>
<div class="steps-grid">`;
  steps.forEach(s => {
    html += `<div class="step"><div class="step-number">${s.num}</div><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></div>`;
  });
  html += `</div></div></section>`;

  // Reviews
  html += `<section class="section"><div class="container">
<div class="section-header"><h2>What Our Customers Say</h2><p>Real reviews from real customers across England</p></div>
<div class="reviews-grid">`;
  reviews.forEach(r => {
    html += `<div class="review-card">
<div class="review-stars">${'★'.repeat(r.stars)}</div>
<p class="review-text">"${esc(r.text)}"</p>
<div class="review-author">${esc(r.name)}</div>
<div class="review-location">${esc(r.location)}</div>
</div>`;
  });
  html += `</div></div></section>`;

  // Trust badges
  html += `<section class="section section-dark"><div class="container">
<div class="section-header"><h2>Why Choose MechanicsFindr?</h2></div>
<div class="trust-grid">
<div class="trust-badge"><div class="icon">✓</div><h4>Verified Mechanics</h4><p>Every mechanic is DBS checked, qualified and fully insured</p></div>
<div class="trust-badge"><div class="icon">★</div><h4>Real Reviews</h4><p>Read genuine reviews from verified customers</p></div>
<div class="trust-badge"><div class="icon">£</div><h4>Fair Prices</h4><p>Compare quotes and choose the best deal for you</p></div>
<div class="trust-badge"><div class="icon">🔒</div><h4>Secure Booking</h4><p>Safe and secure online booking with confirmation</p></div>
</div></div></section>`;

  // CTA
  html += `<section class="cta-section"><div class="container">
<h2>Need a Mechanic Today?</h2>
<p>Enter your postcode and get instant access to trusted mechanics in your area</p>
<a href="#top" class="btn-white" onclick="window.scrollTo({top:0,behavior:'smooth'});return false;">Find a Mechanic Now</a>
</div></section>`;

  // Contact
  html += `<section class="section"><div class="container">
<div class="section-header"><h2>Get in Touch</h2><p>Have a question? We'd love to hear from you.</p></div>
<form id="contact-form" class="contact-form">
<div class="form-group"><label for="name">Your Name</label><input type="text" id="name" required></div>
<div class="form-group"><label for="email">Email Address</label><input type="email" id="email" required></div>
<div class="form-group"><label for="phone">Phone Number</label><input type="tel" id="phone"></div>
<div class="form-group"><label for="message">Message</label><textarea id="message" required></textarea></div>
<button type="submit" class="btn-primary" style="width:100%;">Send Message</button>
</form></div></section>`;

  html += footer();
  return html;
}

function generateServicePage(service) {
  const otherServices = services.filter(s => s.slug !== service.slug).slice(0, 6);
  const topLocations = allLocations.filter(l => l.type === 'town').slice(0, 12);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name + " Services",
    "description": service.description,
    "provider": { "@type": "Organization", "name": SITE_NAME, "url": BASE_URL },
    "areaServed": { "@type": "Country", "name": "United Kingdom" },
    "serviceType": service.name,
    "offers": { "@type": "Offer", "price": service.averagePrice }
  };
  let html = head({ title: service.title, metaDesc: service.metaDesc, canonical: `${BASE_URL}/services/${service.slug}/`, schema }) + '<body>' + header();
  html += breadcrumbs([{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: service.name, href: `/services/${service.slug}/` }]);
  html += `<section class="hero" style="padding:40px 0 60px;">
<div class="container"><h1>${esc(service.name)} Services Across England</h1>
<p>${esc(service.shortDesc)}. Find trusted professionals near you today.</p></div></section>`;

  html += `<section class="section"><div class="container"><div class="profile-grid"><div class="page-content">
<h2>${esc(service.name)}</h2>
<p>${esc(service.description)}</p>
<h3>Benefits of ${esc(service.name)}</h3>
<ul>${service.benefits.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
<h3>How It Works</h3>
<p>${esc(service.howItWorks)}</p>
<h2>Frequently Asked Questions</h2>
<div class="faq-list">`;
  service.faqs.forEach(f => {
    html += `<div class="faq-item"><button class="faq-question">${esc(f.q)} <span class="faq-toggle">+</span></button><div class="faq-answer"><div class="faq-answer-inner">${esc(f.a)}</div></div></div>`;
  });
  html += `</div>
<h2>Find ${esc(service.name)} Near You</h2>
<p>We cover all areas of England. Choose your location below to find local ${esc(service.name).toLowerCase()} services:</p>
<div class="location-grid" style="margin:20px 0;">`;
  topLocations.forEach(l => {
    html += `<a href="/services/${service.slug}/${l.slug}/" class="location-link">${esc(l.name)} <span class="arrow">→</span></a>`;
  });
  html += `</div>
<div style="text-align:center;margin-top:20px;"><a href="/locations/" class="btn-secondary">View All Locations</a></div>
</div><aside>
<div class="profile-detail-card"><h3>Quick Quote</h3>
<p style="margin-bottom:16px;color:var(--medium-grey);font-size:0.9rem;">Get a free, no-obligation quote for ${esc(service.name).toLowerCase()} services.</p>
<a href="/contact/" class="btn-primary" style="width:100%;text-align:center;">Get a Quote</a></div>
<div class="profile-detail-card"><h3>Other Services</h3>`;
  otherServices.forEach(s => {
    html += `<a href="/services/${s.slug}/" style="display:block;padding:8px 0;border-bottom:1px solid var(--light-grey);font-size:0.9rem;">${s.icon} ${esc(s.name)}</a>`;
  });
  html += `</div></aside></div></div></section>`;
  html += `<section class="cta-section"><div class="container"><h2>Need ${esc(service.name)} Today?</h2><p>Get a free quote from trusted professionals in your area</p><a href="/contact/" class="btn-white">Get a Free Quote</a></div></section>`;
  html += footer();
  return html;
}

function generateLocationPage(location) {
  const locServices = services.slice(0, 12);
  const towns = location.towns || [];
  const nearbyLocations = allLocations.filter(l => l.slug !== location.slug && l.type === location.type).slice(0, 12);
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": SITE_NAME + " - " + location.name,
    "description": `Find trusted mechanics and garages in ${location.name}. Mobile mechanics, car servicing, brake repairs and more.`,
    "areaServed": { "@type": "Place", "name": location.name }
  };
  let html = head({ title: `Mechanics & Garages in ${location.name} | MechanicsFindr`, metaDesc: `Find trusted mobile mechanics and garages in ${location.name}. Compare prices, read reviews and book car servicing, brake repairs and more online.`, canonical: `${BASE_URL}/locations/${location.slug}/`, schema }) + '<body>' + header();
  html += breadcrumbs([{ label: "Home", href: "/" }, { label: "Locations", href: "/locations/" }, { label: location.name, href: `/locations/${location.slug}/` }]);
  html += `<section class="hero" style="padding:40px 0 60px;">
<div class="container"><h1>Find a Trusted Mechanic in ${esc(location.name)}</h1>
<p>Connect with verified mobile mechanics and local garages in ${esc(location.name)}. Book online today.</p>
<div class="search-box"><input type="text" class="search-input" placeholder="Enter your postcode..." aria-label="Postcode"><button class="search-btn btn-primary">Search</button></div></div></section>`;

  html += `<section class="section"><div class="container"><div class="page-content">
<h2>Mechanic Services in ${esc(location.name)}</h2>
<p>MechanicsFindr connects you with trusted, verified mechanics and garages throughout ${esc(location.name)}. Whether you need a mobile mechanic to come to your home or workplace, or you prefer to visit a local garage, we have options to suit every need and budget. All mechanics in our network are fully qualified, insured, and DBS checked for your complete peace of mind.</p>
<p>From routine car servicing and MOT preparation to emergency breakdowns and complex repairs, our network of professionals in ${esc(location.name)} are ready to help. Simply enter your postcode, choose the service you need, and book online in minutes.</p>
<h2>Services Available in ${esc(location.name)}</h2>
<div class="services-grid" style="margin:20px 0;">`;
  locServices.forEach(s => {
    html += `<div class="service-card"><div class="icon">${s.icon}</div><h3>${esc(s.name)}</h3><p>${esc(s.shortDesc)}</p><div class="price">${esc(s.averagePrice)}</div><a href="/services/${s.slug}/${location.slug}/">Find in ${esc(location.name)} →</a></div>`;
  });
  html += `</div>
<div style="text-align:center;margin-top:20px;"><a href="/services/" class="btn-secondary">View All Services</a></div>`;

  if (towns.length > 0) {
    html += `<h2>Towns and Areas in ${esc(location.name)}</h2>
<div class="location-grid" style="margin:20px 0;">`;
    towns.forEach(town => {
      const tSlug = town.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');
      html += `<a href="/locations/${tSlug}/" class="location-link">${esc(town)} <span class="arrow">→</span></a>`;
    });
    html += `</div>`;
  }

  html += `<h2>Why Choose MechanicsFindr in ${esc(location.name)}?</h2>
<ul>
<li>Fully verified and qualified mechanics</li>
<li>Transparent pricing with no hidden fees</li>
<li>Same-day and emergency services available</li>
<li>Mobile mechanics who come to you</li>
<li>Real customer reviews from ${esc(location.name)} locals</li>
<li>All work guaranteed for 12 months</li>
</ul>
<h2>Frequently Asked Questions</h2>
<div class="faq-list">`;
  const locFaqs = [
    { q: `How do I find a mechanic in ${location.name}?`, a: `Simply enter your postcode on MechanicsFindr to browse verified mechanics and garages in ${location.name}. You can compare prices, read reviews and book online.` },
    { q: `Are mechanics in ${location.name} verified?`, a: `Yes, every mechanic on MechanicsFindr is fully qualified, DBS checked, and fully insured. We verify all credentials before listing.` },
    { q: `Can I get a mobile mechanic in ${location.name}?`, a: `Yes, there are mobile mechanics available in ${location.name} who will come to your home, workplace, or roadside location.` },
    { q: `How much do mechanic services cost in ${location.name}?`, a: `Prices vary by service and provider. Enter your postcode to see prices from mechanics in ${location.name}. All prices are transparent with no hidden fees.` }
  ];
  locFaqs.forEach(f => {
    html += `<div class="faq-item"><button class="faq-question">${esc(f.q)} <span class="faq-toggle">+</span></button><div class="faq-answer"><div class="faq-answer-inner">${esc(f.a)}</div></div></div>`;
  });
  html += `</div>`;

  if (nearbyLocations.length > 0) {
    html += `<h2>Nearby Locations</h2>
<div class="location-grid" style="margin:20px 0;">`;
    nearbyLocations.forEach(l => {
      html += `<a href="/locations/${l.slug}/" class="location-link">${esc(l.name)} <span class="arrow">→</span></a>`;
    });
    html += `</div>`;
  }
  html += `</div></div></section>`;
  html += `<section class="cta-section"><div class="container"><h2>Need a Mechanic in ${esc(location.name)}?</h2><p>Get a free quote from trusted professionals in your area</p><a href="/contact/" class="btn-white">Get a Free Quote</a></div></section>`;
  html += footer();
  return html;
}

function generateServiceLocationPage(service, location) {
  const otherServices = services.filter(s => s.slug !== service.slug).slice(0, 5);
  const nearbyLocs = allLocations.filter(l => l.slug !== location.slug).slice(0, 8);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${service.name} in ${location.name}`,
    "description": `Professional ${service.name.toLowerCase()} services in ${location.name}. ${service.shortDesc}. Get a free quote today.`,
    "provider": { "@type": "Organization", "name": SITE_NAME },
    "areaServed": { "@type": "Place", "name": location.name },
    "serviceType": service.name
  };
  let html = head({ title: `${service.name} in ${location.name} | MechanicsFindr`, metaDesc: `Find trusted ${service.name.toLowerCase()} services in ${location.name}. Verified mechanics, competitive prices, guaranteed work. Get a free quote online.`, canonical: `${BASE_URL}/services/${service.slug}/${location.slug}/`, schema }) + '<body>' + header();
  html += breadcrumbs([
    { label: "Home", href: "/" }, { label: "Services", href: "/services/" },
    { label: service.name, href: `/services/${service.slug}/` },
    { label: location.name, href: `/locations/${location.slug}/` }
  ]);
  html += `<section class="hero" style="padding:40px 0 60px;">
<div class="container"><h1>${esc(service.name)} in ${esc(location.name)}</h1>
<p>${esc(service.shortDesc)} in ${esc(location.name)} and surrounding areas.</p>
<div class="search-box"><input type="text" class="search-input" placeholder="Enter your postcode..." aria-label="Postcode"><button class="search-btn btn-primary">Search</button></div></div></section>`;

  html += `<section class="section"><div class="container"><div class="profile-grid"><div class="page-content">
<h2>Professional ${esc(service.name)} in ${esc(location.name)}</h2>
<p>Looking for reliable ${service.name.toLowerCase()} services in ${esc(location.name)}? MechanicsFindr connects you with trusted, verified mechanics and garages in the ${esc(location.name)} area who specialise in ${service.name.toLowerCase()}. ${service.description.substring(0, 200)}.</p>
<p>All our mechanics serving ${esc(location.name)} are fully qualified, DBS checked, and carry comprehensive insurance. Whether you need emergency repairs or routine maintenance, our local professionals are ready to help with competitive pricing and guaranteed workmanship.</p>
<h2>Our ${esc(service.name)} Services in ${esc(location.name)}</h2>
<ul>${service.benefits.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
<h2>How It Works</h2>
<p>${esc(service.howItWorks)}</p>
<h2>Why Choose Us for ${esc(service.name)} in ${esc(location.name)}?</h2>
<ul>
<li>Verified and qualified mechanics in ${esc(location.name)}</li>
<li>Transparent pricing with no hidden charges</li>
<li>Same-day service available for urgent repairs</li>
<li>12-month guarantee on all work</li>
<li>Convenient online booking</li>
<li>Local mechanics who know the ${esc(location.name)} area</li>
</ul>
<h2>Frequently Asked Questions</h2>
<div class="faq-list">`;
  const slFaqs = [
    { q: `How much does ${service.name.toLowerCase()} cost in ${location.name}?`, a: `Prices for ${service.name.toLowerCase()} in ${location.name} vary depending on the vehicle and specific requirements. Enter your postcode above to get a free, no-obligation quote from local mechanics.` },
    { q: `Can I get a mobile ${service.name.toLowerCase()} service in ${location.name}?`, a: `Yes, there are mobile mechanics in ${location.name} who can carry out ${service.name.toLowerCase()} at your home or workplace. Many services can be completed on-site.` },
    { q: `How quickly can I get ${service.name.toLowerCase()} in ${location.name}?`, a: `Many mechanics in ${location.name} offer same-day and next-day appointments. For emergency situations, some offer same-day callouts. Enter your postcode to check availability.` },
    { q: `Are your ${location.name} mechanics qualified?`, a: `Yes, all mechanics on MechanicsFindr are fully qualified with recognised certifications (IMI, ATA or equivalent). They are also DBS checked and fully insured.` }
  ];
  slFaqs.forEach(f => {
    html += `<div class="faq-item"><button class="faq-question">${esc(f.q)} <span class="faq-toggle">+</span></button><div class="faq-answer"><div class="faq-answer-inner">${esc(f.a)}</div></div></div>`;
  });
  html += `</div></div><aside>
<div class="profile-detail-card"><h3>Get a Free Quote</h3>
<p style="margin-bottom:16px;color:var(--medium-grey);font-size:0.9rem;">Find trusted ${service.name.toLowerCase()} professionals in ${esc(location.name)}.</p>
<a href="/contact/" class="btn-primary" style="width:100%;text-align:center;">Get a Quote</a></div>
<div class="profile-detail-card"><h3>Other Services in ${esc(location.name)}</h3>`;
  otherServices.forEach(s => {
    html += `<a href="/services/${s.slug}/${location.slug}/" style="display:block;padding:8px 0;border-bottom:1px solid var(--light-grey);font-size:0.9rem;">${s.icon} ${esc(s.name)}</a>`;
  });
  html += `</div>
<div class="profile-detail-card"><h3>Nearby Locations</h3>`;
  nearbyLocs.forEach(l => {
    html += `<a href="/locations/${l.slug}/" style="display:block;padding:8px 0;border-bottom:1px solid var(--light-grey);font-size:0.9rem;">📍 ${esc(l.name)}</a>`;
  });
  html += `</div></aside></div></div></section>`;
  html += `<section class="cta-section"><div class="container"><h2>Need ${esc(service.name)} in ${esc(location.name)}?</h2><p>Get a free quote from trusted local professionals</p><a href="/contact/" class="btn-white">Get a Free Quote</a></div></section>`;
  html += footer();
  return html;
}

function generateProfilePage(id, name, location, serviceNames, rating, reviews, description) {
  const locSlug = location.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');
  const profileServices = services.filter(s => serviceNames.includes(s.slug));
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": name,
    "description": description,
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": rating, "reviewCount": reviews.length },
    "areaServed": { "@type": "Place", "name": location }
  };
  let html = head({ title: `${name} | Reviews & Contact | MechanicsFindr`, metaDesc: `${name} in ${location}. ${description.substring(0, 150)}. Read reviews and book online.`, canonical: `${BASE_URL}/profiles/${id}/`, schema }) + '<body>' + header();
  html += breadcrumbs([{ label: "Home", href: "/" }, { label: "Profiles", href: "/profiles/" }, { label: name, href: `/profiles/${id}/` }]);
  html += `<section class="profile-header"><div class="container"><div class="profile-info">
<h1>${esc(name)}</h1>
<div class="rating">${'★'.repeat(Math.round(rating))} ${rating}/5 (${reviews.length} reviews)</div>
<div class="location">📍 ${esc(location)} | ${profileServices.map(s => s.name).join(', ')}</div>
<a href="/contact/" class="btn-primary">Get a Quote</a></div></div></section>`;
  html += `<section class="section"><div class="container"><div class="profile-grid"><div>
<div class="profile-detail-card"><h3>About</h3><p>${esc(description)}</p></div>
<div class="profile-detail-card"><h3>Services Offered</h3><div>${profileServices.map(s => `<span class="service-tag">${s.icon} ${esc(s.name)}</span>`).join('')}</div></div>
<div class="profile-detail-card"><h3>Customer Reviews</h3>`;
  reviews.forEach(r => {
    html += `<div style="padding:16px 0;border-bottom:1px solid var(--light-grey);"><div class="review-stars">${'★'.repeat(r.stars)}</div><p class="review-text">"${esc(r.text)}"</p><div class="review-author">${esc(r.author)}</div></div>`;
  });
  html += `</div></div><aside>
<div class="profile-detail-card"><h3>Opening Hours</h3>
<table class="hours-table">
<tr><td>Monday</td><td>8:00 AM - 6:00 PM</td></tr>
<tr><td>Tuesday</td><td>8:00 AM - 6:00 PM</td></tr>
<tr><td>Wednesday</td><td>8:00 AM - 6:00 PM</td></tr>
<tr><td>Thursday</td><td>8:00 AM - 6:00 PM</td></tr>
<tr><td>Friday</td><td>8:00 AM - 6:00 PM</td></tr>
<tr><td>Saturday</td><td>9:00 AM - 4:00 PM</td></tr>
<tr><td>Sunday</td><td>Closed</td></tr>
</table></div>
<div class="profile-detail-card"><h3>Contact</h3>
<p style="margin-bottom:8px;">📞 0800 123 4567</p>
<p style="margin-bottom:8px;">✉️ info@mechanicsfindr.co.uk</p>
<p>📍 ${esc(location)}, England</p>
<div style="margin-top:16px;width:100%;height:200px;background:var(--light-grey);border-radius:var(--radius);display:flex;align-items:center;justify-content:center;color:var(--medium-grey);">Map Loading...</div></div>
<div class="profile-detail-card"><h3>Send an Enquiry</h3>
<form id="enquiry-form">
<div class="form-group"><label>Your Name</label><input type="text" required></div>
<div class="form-group"><label>Email</label><input type="email" required></div>
<div class="form-group"><label>Phone</label><input type="tel"></div>
<div class="form-group"><label>Message</label><textarea rows="4" required></textarea></div>
<button type="submit" class="btn-primary" style="width:100%;">Send Enquiry</button>
</form></div></aside></div></div></section>`;
  html += footer();
  return html;
}

function generateBlogPost(slug, title, metaDesc, content, date, category) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": title,
    "datePublished": date,
    "author": { "@type": "Organization", "name": SITE_NAME },
    "description": metaDesc
  };
  let html = head({ title: title + " | MechanicsFindr Blog", metaDesc, canonical: `${BASE_URL}/blog/${slug}/`, schema }) + '<body>' + header();
  html += breadcrumbs([{ label: "Home", href: "/" }, { label: "Blog", href: "/blog/" }, { label: title, href: `/blog/${slug}/` }]);
  html += `<section class="section"><div class="container" style="max-width:800px;">
<div class="blog-card-meta">${esc(category)} | ${esc(date)}</div>
<h1 style="font-size:2rem;margin:16px 0 24px;">${esc(title)}</h1>
<div class="page-content">${content}</div>
<div style="text-align:center;margin-top:40px;"><a href="/blog/" class="btn-secondary">← Back to Blog</a></div>
</div></section>`;
  html += `<section class="cta-section"><div class="container"><h2>Need a Mechanic?</h2><p>Find trusted mechanics in your area</p><a href="/" class="btn-white">Find a Mechanic</a></div></section>`;
  html += footer();
  return html;
}

function generateStaticPage(slug, title, metaDesc, content) {
  let html = head({ title: title + " | MechanicsFindr", metaDesc, canonical: `${BASE_URL}/${slug}/` }) + '<body>' + header();
  html += breadcrumbs([{ label: "Home", href: "/" }, { label: title, href: `/${slug}/` }]);
  html += `<section class="section"><div class="container" style="max-width:800px;">
<h1 style="font-size:2rem;margin-bottom:24px;">${esc(title)}</h1>
<div class="page-content">${content}</div>
</div></section>`;
  html += footer();
  return html;
}

// ===================== BLOG DATA =====================

const blogPosts = [
  { slug: "signs-your-brakes-need-replacing", title: "10 Signs Your Brakes Need Replacing", category: "Brake Maintenance", date: "2026-07-01",
    metaDesc: "Learn the 10 key warning signs that your car brakes need replacing. Expert advice on brake pads, discs and when to seek professional help.",
    content: `<p>Your brakes are the most important safety system on your vehicle. Recognising the warning signs of worn brakes can prevent accidents and costly repairs. Here are 10 signs that your brakes need attention.</p>
<h2>1. Squealing or Screeching Noises</h2><p>The most common sign of worn brake pads is a high-pitched squealing noise when you press the brake pedal. Most brake pads have built-in wear indicators that produce this sound when the pad material is getting thin.</p>
<h2>2. Grinding Sounds</h2><p>If you hear a grinding noise, your brake pads may be completely worn down, and the metal backing is contacting the brake disc. This requires immediate attention as it can damage the discs.</p>
<h2>3. Soft or Spongy Brake Pedal</h2><p>If your brake pedal feels soft or spongy when pressed, there may be air in the brake lines or a problem with the brake fluid. This significantly reduces braking effectiveness.</p>
<h2>4. Vehicle Pulling to One Side</h2><p>If your car pulls to one side when braking, it could indicate uneven brake pad wear, a stuck caliper, or a brake fluid leak on one side.</p>
<h2>5. Vibration Through the Steering Wheel</h2><p>Vibration when braking, especially at higher speeds, often indicates warped brake discs. This is common with discs that have been overheated.</p>
<h2>6. Increased Stopping Distance</h2><p>If you notice your car takes longer to stop than usual, your brakes may be losing effectiveness. This is a serious safety concern that needs immediate attention.</p>
<h2>7. Brake Warning Light</h2><p>If the brake warning light on your dashboard is illuminated, have your brakes checked as soon as possible. It could indicate low brake fluid or a problem with the braking system.</p>
<h2>8. Visible Brake Pad Wear</h2><p>Most alloy wheels allow you to see the brake pads. If the pad material appears very thin (less than 3-4mm), it is time for replacement.</p>
<h2>9. Burnt Smell</h2><p>A burning smell from the wheels after braking could indicate overheated brakes or a stuck caliper. Stop and check as soon as it is safe to do so.</p>
<h2>10. ABS Light Activation</h2><p>If your ABS light comes on during braking, the anti-lock system may be detecting a problem with brake performance.</p>
<h2>When to Seek Professional Help</h2><p>If you notice any of these signs, it is important to have your brakes checked by a qualified mechanic as soon as possible. Regular brake inspections can catch problems early and keep you safe on the road.</p>
<p><a href="/services/brake-repairs/">Find a brake repair specialist near you →</a></p>` },
  { slug: "how-often-should-you-service-your-car", title: "How Often Should You Service Your Car?", category: "Car Maintenance", date: "2026-06-15",
    metaDesc: "Learn how often you should service your car, the difference between interim and full services, and why regular servicing matters.",
    content: `<p>Regular car servicing is essential for keeping your vehicle safe, reliable and fuel-efficient. But how often should you actually get your car serviced? Here is everything you need to know.</p>
<h2>The General Rule</h2><p>Most manufacturers recommend a full service every 12 months or 12,000 miles, whichever comes first. For high-mileage drivers, interim services every 6 months or 6,000 miles are recommended.</p>
<h2>Interim vs Full Service</h2><p>An interim service typically includes oil and filter changes plus basic safety checks. A full service includes everything in an interim service plus comprehensive checks of brakes, suspension, tyres, lights, fluids and more.</p>
<h2>Manufacturer Requirements</h2><p>Always check your owner's manual for manufacturer-specific service intervals. Some modern vehicles have condition-based servicing systems that tell you when a service is needed based on actual driving conditions.</p>
<h2>Why Regular Servicing Matters</h2><ul><li>Maintains manufacturer warranty</li><li>Improves fuel efficiency by up to 10%</li><li>Catches small problems before they become expensive</li><li>Maintains resale value</li><li>Keeps you safe on the road</li></ul>
<h2>What Happens During a Service?</h2><p>A typical service includes oil and filter replacement, fluid level checks and top-ups, brake inspection, tyre condition and pressure check, lights and electrics check, exhaust inspection, and a general health check of your vehicle.</p>
<p><a href="/services/car-servicing/">Book a car service near you →</a></p>` },
  { slug: "understanding-your-mot-test", title: "Understanding Your MOT Test: What You Need to Know", category: "MOT Guide", date: "2026-06-01",
    metaDesc: "Complete guide to the UK MOT test. Learn what is checked, common failure points, and how to prepare your vehicle for its MOT.",
    content: `<p>The MOT test is a legal requirement for most vehicles over three years old in the UK. Understanding what the test covers and how to prepare can help you pass first time and avoid unexpected repair bills.</p>
<h2>What the MOT Test Checks</h2><p>The MOT test covers vehicle safety, structural condition, exhaust emissions, and visibility. Key areas include brakes, tyres, lights, steering, suspension, seatbelts, mirrors, and exhaust emissions.</p>
<h2>Common MOT Failure Points</h2><p>The most common reasons for MOT failure include defective lights, worn tyres, brake problems, suspension issues, and emissions failures. Many of these can be prevented with regular maintenance.</p>
<h2>How to Prepare for Your MOT</h2><p>Check all lights are working, ensure tyres are above the legal minimum tread depth of 1.6mm, top up all fluids, check wipers and washers, and ensure the horn works. A pre-MOT check at a local garage can identify issues before the test.</p>
<h2>What You Can Do Before the Test</h2><p>Simple checks like ensuring all lights work, checking tyre pressures, topping up windscreen washer fluid, and cleaning the vehicle inside and out can improve your chances of passing.</p>
<p><a href="/services/mot-repairs/">Find MOT preparation services near you →</a></p>` },
  { slug: "mobile-mechanic-vs-garage", title: "Mobile Mechanic vs Garage: Which is Right for You?", category: "Advice", date: "2026-05-15",
    metaDesc: "Compare mobile mechanics vs garages. Learn the pros and cons of each option to choose the best mechanic service for your needs.",
    content: `<p>When your car needs repairs or servicing, you have two main options: a mobile mechanic who comes to you, or taking your car to a traditional garage. Here is a comparison to help you decide.</p>
<h2>Mobile Mechanics</h2><p>Mobile mechanics bring the garage to your location, whether that is your home, workplace, or even the roadside. They arrive with professional tools and equipment to carry out most repairs on-site.</p>
<h3>Advantages</h3><ul><li>No need to take time off work or arrange transport</li><li>Often cheaper due to lower overheads</li><li>Convenient and time-saving</li><li>Good for routine maintenance and many repairs</li><li>Transparent pricing as you can watch the work</li></ul>
<h3>Limitations</h3><ul><li>Some complex repairs require a full workshop</li><li>Weather dependent for some work</li><li>Limited parts storage compared to a garage</li></ul>
<h2>Traditional Garages</h2><p>Garages offer a full workshop environment with lifts, specialist equipment, and parts stock. They can handle everything from routine servicing to major repairs.</p>
<h3>Advantages</h3><ul><li>Full workshop facilities for any repair</li><li>Multiple mechanics and specialists</li><li>Immediate access to a wide range of parts</li><li>Can handle complex and major repairs</li><li>Indoor working environment</li></ul>
<h3>Considerations</h3><ul><li>May need to arrange alternative transport</li><li>Higher overheads may mean higher prices</li><li>Less convenient for busy schedules</li></ul>
<h2>Which Should You Choose?</h2><p>For routine maintenance like oil changes, brake pads, battery replacement, and diagnostics, a mobile mechanic is often the most convenient and cost-effective choice. For major repairs, engine work, or jobs requiring specialist equipment, a garage may be more suitable.</p>
<p><a href="/services/mobile-mechanic/">Find a mobile mechanic near you →</a></p>` },
  { slug: "electric-vehicle-maintenance-guide", title: "Electric Vehicle Maintenance: What You Need to Know", category: "EV Guide", date: "2026-05-01",
    metaDesc: "Complete guide to electric vehicle maintenance. Learn what EVs need servicing, common issues, and how to keep your EV running smoothly.",
    content: `<p>Electric vehicles have different maintenance needs compared to traditional combustion engine cars. While they generally require less maintenance, there are still important checks and services to keep up with.</p>
<h2>What EVs Need</h2><p>Electric vehicles still need regular servicing including brake fluid changes, tyre rotation and replacement, cabin air filter replacement, coolant system checks for battery thermal management, and software updates.</p>
<h2>What EVs Don't Need</h2><p>Unlike combustion vehicles, EVs don't need oil changes, spark plug replacements, timing belt changes, exhaust system repairs, or clutch replacements. This significantly reduces running costs.</p>
<h2>EV Tyre Wear</h2><p>Electric vehicles tend to wear tyres faster due to the instant torque delivery and heavier weight from batteries. Regular tyre checks and rotation are important for maintaining range and safety.</p>
<h2>Battery Health</h2><p>Your EV battery is designed to last many years, but battery health can be maintained by avoiding frequent fast charging, not regularly discharging below 20%, and parking in shade when possible.</p>
<p><a href="/services/electric-vehicle-repairs/">Find an EV specialist near you →</a></p>` },
  { slug: "how-to-check-your-oil-level", title: "How to Check Your Car's Oil Level: Step by Step", category: "DIY Guide", date: "2026-04-15",
    metaDesc: "Step-by-step guide to checking your car's oil level. Learn how to use the dipstick and when to top up or change your engine oil.",
    content: `<p>Checking your engine oil level is one of the simplest but most important car maintenance tasks you can do. Here is a simple step-by-step guide.</p>
<h2>What You Need</h2><p>You just need a clean cloth or paper towel and the correct oil for your vehicle (check your owner's manual for the right grade).</p>
<h2>Step by Step</h2><ul><li>Park on level ground and wait for the engine to cool slightly (5-10 minutes after driving)</li><li>Open the bonnet and locate the dipstick (usually has a brightly coloured handle)</li><li>Pull the dipstick out and wipe it clean with the cloth</li><li>Reinsert the dipstick fully, then pull it out again</li><li>Check the oil level against the minimum and maximum markings</li></ul>
<h2>When to Top Up</h2><p>If the oil level is at or below the minimum mark, add oil in small amounts and check again. Do not overfill as this can cause damage.</p>
<h2>When to Change Your Oil</h2><p>Oil should be changed every 3,000-5,000 miles with conventional oil, or every 7,500-15,000 miles with synthetic oil. Check your owner's manual for specific recommendations.</p>
<p><a href="/services/oil-change/">Book an oil change near you →</a></p>` }
];

// ===================== PROFILE DATA =====================

const profiles = [
  { id: "precision-mobile-mechanics-london", name: "Precision Mobile Mechanics", location: "London", services: ["mobile-mechanic", "diagnostics", "brake-repairs", "battery-replacement", "oil-change"], rating: 4.9, reviews: [
    { text: "Absolutely fantastic service. The mechanic arrived on time, diagnosed the issue quickly, and fixed my brakes at a very fair price. Highly recommended!", author: "John D.", stars: 5 },
    { text: "Used them for my annual service. Very thorough and professional. Saved me a trip to the garage.", author: "Emma W.", stars: 5 },
    { text: "Brilliant mobile mechanic. Came to my office and replaced my battery in 20 minutes. Great value.", author: "Michael S.", stars: 5 }
  ], description: "Precision Mobile Mechanics provides professional mobile mechanic services across London and surrounding areas. With over 15 years of experience, our IMI-certified mechanics come fully equipped to handle everything from routine servicing to complex diagnostics at your home or workplace." },
  { id: "manchester-auto-care", name: "Manchester Auto Care", location: "Manchester", services: ["car-servicing", "mot-repairs", "brake-repairs", "clutch-replacement", "suspension"], rating: 4.8, reviews: [
    { text: "Top garage in Manchester. They serviced my BMW and found issues the main dealer missed. Honest and fair pricing.", author: "Sarah K.", stars: 5 },
    { text: "Failed my MOT here but they fixed everything quickly and fairly. Passed the retest no problem.", author: "David L.", stars: 5 },
    { text: "Excellent clutch replacement. Quick turnaround and great communication throughout.", author: "James M.", stars: 4 }
  ], description: "Manchester Auto Care is a family-run garage offering comprehensive vehicle maintenance and repair services. We specialise in MOT preparation and repairs, car servicing, and all mechanical repairs. Our state-of-the-art workshop handles all makes and models." },
  { id: "birmingham-mobile-repairs", name: "Birmingham Mobile Repairs", location: "Birmingham", services: ["mobile-mechanic", "diagnostics", "alternator-repairs", "starter-motors", "battery-replacement"], rating: 4.7, reviews: [
    { text: "Saved me so much hassle. They came to my driveway and fixed my alternator. Really professional.", author: "Rachel P.", stars: 5 },
    { text: "Good diagnostic work. Found the electrical fault that two other garages couldn't identify.", author: "Tom H.", stars: 4 },
    { text: "Quick, affordable and reliable. My go-to mechanic in Birmingham.", author: "Lisa M.", stars: 5 }
  ], description: "Birmingham Mobile Repairs brings professional automotive repair services directly to your location. Our experienced mechanics specialise in diagnostics, electrical repairs, and engine management systems. We carry a wide range of parts for same-day repairs." },
  { id: "leeds-garage-services", name: "Leeds Garage Services", location: "Leeds", services: ["car-servicing", "tyres", "wheel-alignment", "exhaust-repairs", "air-conditioning"], rating: 4.8, reviews: [
    { text: "Brilliant garage. They fitted four new tyres and did a wheel alignment. Great prices and fast service.", author: "Chris B.", stars: 5 },
    { text: "Regular servicing garage for my family cars. Always honest and fair.", author: "Helen G.", stars: 5 },
    { text: "Air conditioning recharge sorted in under an hour. Excellent service.", author: "Mark W.", stars: 5 }
  ], description: "Leeds Garage Services has been serving the Leeds community for over 20 years. We offer a complete range of garage services from MOTs and servicing to tyres, brakes, and air conditioning. Our modern workshop is equipped with the latest diagnostic and service equipment." },
  { id: "bristol-mechanics-online", name: "Bristol Mechanics Online", location: "Bristol", services: ["dpf-cleaning", "diagnostics", "exhaust-repairs", "car-servicing", "hybrid-repairs"], rating: 4.9, reviews: [
    { text: "DPF clean saved me replacing the entire filter. Great work and saved me hundreds.", author: "Anna R.", stars: 5 },
    { text: "Excellent hybrid specialist. They service my Toyota Prius and always do a thorough job.", author: "Peter K.", stars: 5 },
    { text: "Very professional diagnostic service. Identified the problem quickly and offered a fair repair quote.", author: "Sophie L.", stars: 5 }
  ], description: "Bristol Mechanics Online combines traditional mechanical expertise with modern technology. We specialise in DPF cleaning, hybrid vehicle maintenance, and advanced diagnostics. Our team holds specialist certifications for hybrid and electric vehicle systems." },
  { id: "sheffield-mobile-mot", name: "Sheffield Mobile MOT Prep", location: "Sheffield", services: ["mot-repairs", "brake-repairs", "suspension", "tyres", "diagnostics"], rating: 4.6, reviews: [
    { text: "Pre-MOT check saved me from a failure. They identified and fixed three issues before the test.", author: "Kevin T.", stars: 5 },
    { text: "Good value brake repairs. Pads and discs replaced at my workplace. Very convenient.", author: "Laura S.", stars: 4 },
    { text: "Professional service from start to finish. Will use again for my next MOT.", author: "Daniel R.", stars: 5 }
  ], description: "Sheffield Mobile MOT Prep specialises in MOT preparation and repairs. We come to your location to check your vehicle before its MOT, identify potential failure points, and carry out necessary repairs. We also offer a full range of general mechanical services." }
];

// ===================== MAIN BUILD =====================

function build() {
  console.log('Building MechanicsFindr...\n');
  mkdirp(DIST);

  // Copy static assets
  mkdirp(path.join(DIST, 'assets', 'css'));
  mkdirp(path.join(DIST, 'assets', 'js'));
  mkdirp(path.join(DIST, 'assets', 'images'));
  fs.copyFileSync(path.join(__dirname, 'src', 'assets', 'css', 'style.css'), path.join(DIST, 'assets', 'css', 'style.css'));
  fs.copyFileSync(path.join(__dirname, 'src', 'assets', 'js', 'main.js'), path.join(DIST, 'assets', 'js', 'main.js'));
  if (fs.existsSync(path.join(__dirname, 'mechanicsfindr.png'))) {
    fs.copyFileSync(path.join(__dirname, 'mechanicsfindr.png'), path.join(DIST, 'mechanicsfindr.png'));
  }

  let pageCount = 0;

  // 1. Homepage
  writeFile(path.join(DIST, 'index.html'), generateHomePage());
  pageCount++;
  console.log('✓ Homepage');

  // 2. Services index
  let servIdx = head({ title: "All Services | MechanicsFindr", metaDesc: "Browse all vehicle repair and maintenance services available on MechanicsFindr. Find trusted mechanics for any job.", canonical: `${BASE_URL}/services/` }) + '<body>' + header();
  servIdx += breadcrumbs([{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }]);
  servIdx += `<section class="hero" style="padding:40px 0 60px;"><div class="container"><h1>Our Services</h1><p>Professional vehicle repair and maintenance services from trusted mechanics across England</p></div></section>`;
  servIdx += `<section class="section"><div class="container"><div class="services-grid">`;
  services.forEach(s => {
    servIdx += `<div class="service-card"><div class="icon">${s.icon}</div><h3>${esc(s.name)}</h3><p>${esc(s.shortDesc)}</p><div class="price">${esc(s.averagePrice)}</div><a href="/services/${s.slug}/">Learn More →</a></div>`;
  });
  servIdx += `</div></div></section>`;
  servIdx += `<section class="cta-section"><div class="container"><h2>Not Sure What You Need?</h2><p>Get in touch and we will help you find the right service</p><a href="/contact/" class="btn-white">Contact Us</a></div></section>`;
  servIdx += footer();
  writeFile(path.join(DIST, 'services', 'index.html'), servIdx);
  pageCount++;
  console.log('✓ Services index');

  // 3. Individual service pages
  services.forEach(s => {
    writeFile(path.join(DIST, 'services', s.slug, 'index.html'), generateServicePage(s));
    pageCount++;
  });
  console.log(`✓ ${services.length} service pages`);

  // 4. Locations index
  let locIdx = head({ title: "All Locations | MechanicsFindr", metaDesc: "Find trusted mechanics across every county, city and town in England. Search by location for mobile mechanics and local garages.", canonical: `${BASE_URL}/locations/` }) + '<body>' + header();
  locIdx += breadcrumbs([{ label: "Home", href: "/" }, { label: "Locations", href: "/locations/" }]);
  locIdx += `<section class="hero" style="padding:40px 0 60px;"><div class="container"><h1>Find a Mechanic Near You</h1><p>Search our network of trusted mechanics across England</p>
  <div class="search-box"><input type="text" class="search-input" placeholder="Enter your postcode..." aria-label="Postcode"><button class="search-btn btn-primary">Search</button></div></div></section>`;
  regions.forEach(region => {
    locIdx += `<section class="section"><div class="container"><div class="section-header"><h2>${esc(region.name)}</h2></div>`;
    region.counties.forEach(county => {
      locIdx += `<h3 style="margin:20px 0 12px;"><a href="/locations/${county.slug}/" style="color:var(--dark);">${esc(county.name)}</a></h3>`;
      locIdx += `<div class="location-grid">`;
      county.towns.forEach(town => {
        const tSlug = town.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');
        locIdx += `<a href="/locations/${tSlug}/" class="location-link">${esc(town)} <span class="arrow">→</span></a>`;
      });
      locIdx += `</div>`;
    });
    locIdx += `</div></section>`;
  });
  locIdx += footer();
  writeFile(path.join(DIST, 'locations', 'index.html'), locIdx);
  pageCount++;
  console.log('✓ Locations index');

  // 5. Location pages
  allLocations.forEach(loc => {
    writeFile(path.join(DIST, 'locations', loc.slug, 'index.html'), generateLocationPage(loc));
    pageCount++;
  });
  console.log(`✓ ${allLocations.length} location pages`);

  // 6. Service + Location combination pages
  let comboCount = 0;
  services.forEach(s => {
    mkdirp(path.join(DIST, 'services', s.slug));
    allLocations.forEach(loc => {
      writeFile(path.join(DIST, 'services', s.slug, loc.slug, 'index.html'), generateServiceLocationPage(s, loc));
      comboCount++;
    });
  });
  console.log(`✓ ${comboCount} service+location combination pages`);

  // 7. Profile pages
  mkdirp(path.join(DIST, 'profiles'));
  let profileIdx = head({ title: "Mechanic Profiles | MechanicsFindr", metaDesc: "Browse profiles of trusted mechanics and garages on MechanicsFindr. Read reviews, view services and get in touch.", canonical: `${BASE_URL}/profiles/` }) + '<body>' + header();
  profileIdx += breadcrumbs([{ label: "Home", href: "/" }, { label: "Profiles", href: "/profiles/" }]);
  profileIdx += `<section class="hero" style="padding:40px 0 60px;"><div class="container"><h1>Mechanic Profiles</h1><p>Browse our verified mechanics and garages</p></div></section>`;
  profileIdx += `<section class="section"><div class="container"><div class="services-grid">`;
  profiles.forEach(p => {
    profileIdx += `<div class="service-card"><h3>${esc(p.name)}</h3><p>📍 ${esc(p.location)} | ${'★'.repeat(Math.round(p.rating))} ${p.rating}/5</p><p>${p.description.substring(0, 100)}...</p><a href="/profiles/${p.id}/">View Profile →</a></div>`;
  });
  profileIdx += `</div></div></section>`;
  profileIdx += footer();
  writeFile(path.join(DIST, 'profiles', 'index.html'), profileIdx);
  pageCount++;
  profiles.forEach(p => {
    writeFile(path.join(DIST, 'profiles', p.id, 'index.html'), generateProfilePage(p.id, p.name, p.location, p.services, p.rating, p.reviews, p.description));
    pageCount++;
  });
  console.log(`✓ ${profiles.length} profile pages`);

  // 8. Blog
  mkdirp(path.join(DIST, 'blog'));
  let blogIdx = head({ title: "Blog | MechanicsFindr", metaDesc: "Automotive advice, repair guides and maintenance tips from MechanicsFindr. Expert car care advice to keep you safe on the road.", canonical: `${BASE_URL}/blog/` }) + '<body>' + header();
  blogIdx += breadcrumbs([{ label: "Home", href: "/" }, { label: "Blog", href: "/blog/" }]);
  blogIdx += `<section class="hero" style="padding:40px 0 60px;"><div class="container"><h1>The MechanicsFindr Blog</h1><p>Expert advice, repair guides and maintenance tips</p></div></section>`;
  blogIdx += `<section class="section"><div class="container"><div class="blog-grid">`;
  blogPosts.forEach(b => {
    blogIdx += `<div class="blog-card"><div class="blog-card-image">🔧</div><div class="blog-card-content"><div class="blog-card-meta">${esc(b.category)} | ${esc(b.date)}</div><h3>${esc(b.title)}</h3><p>${esc(b.metaDesc.substring(0, 120))}...</p><a href="/blog/${b.slug}/">Read More →</a></div></div>`;
  });
  blogIdx += `</div></div></section>`;
  blogIdx += footer();
  writeFile(path.join(DIST, 'blog', 'index.html'), blogIdx);
  pageCount++;
  blogPosts.forEach(b => {
    writeFile(path.join(DIST, 'blog', b.slug, 'index.html'), generateBlogPost(b.slug, b.title, b.metaDesc, b.content, b.date, b.category));
    pageCount++;
  });
  console.log(`✓ ${blogPosts.length} blog posts`);

  // 9. Static pages
  const staticPages = [
    { slug: "about", title: "About Us", metaDesc: "Learn about MechanicsFindr. Our mission to connect customers with trusted mechanics across England.", content: `<p>MechanicsFindr was founded with a simple mission: to make finding a trusted mechanic easy, transparent and stress-free for everyone in England.</p><h2>Our Story</h2><p>We noticed that finding a reliable mechanic was one of the most common challenges car owners face. Word of mouth recommendations are limited, online reviews can be unreliable, and many people don't know where to start when their car needs attention.</p><p>MechanicsFindr was created to solve this problem by connecting customers with pre-vetted, qualified mechanics and garages in their area.</p><h2>Our Mission</h2><p>To be the UK's most trusted platform for finding mechanics, making vehicle maintenance accessible and affordable for everyone while helping quality mechanics grow their businesses.</p><h2>Our Values</h2><ul><li><strong>Trust</strong> - Every mechanic is verified, qualified and insured</li><li><strong>Transparency</strong> - Clear pricing with no hidden fees</li><li><strong>Quality</strong> - We only list mechanics we would use ourselves</li><li><strong>Convenience</strong> - Book online, from anywhere, anytime</li></ul><h2>How We Verify Mechanics</h2><p>Every mechanic on our platform goes through a rigorous verification process including qualification checks, DBS background checks, insurance verification, customer reference checks, and ongoing quality monitoring.</p>` },
    { slug: "how-it-works", title: "How It Works", metaDesc: "Learn how to find and book a trusted mechanic with MechanicsFindr. Simple steps to get your car serviced or repaired.", content: `<p>Finding and booking a trusted mechanic with MechanicsFindr is quick and easy. Here is how it works.</p><h2>Step 1: Enter Your Postcode</h2><p>Simply enter your postcode on our website to find mechanics and garages in your area. You can also browse by service type or location.</p><h2>Step 2: Choose Your Service</h2><p>Browse available services and compare profiles, reviews and prices from verified mechanics. Whether you need a mobile mechanic to come to you or prefer a local garage, we have options for every need.</p><h2>Step 3: Get a Quote</h2><p>Contact mechanics directly to get a free, no-obligation quote. Many offer instant online quoting for common services.</p><h2>Step 4: Book Online</h2><p>Choose a convenient time and book directly through our platform. You will receive confirmation and reminders to keep you on track.</p><h2>Step 5: Get Your Car Fixed</h2><p>Mobile mechanics come to your location, or visit your chosen garage at the scheduled time. All work is guaranteed.</p><h2>Step 6: Rate and Review</h2><p>After the work is completed, leave a review to help other customers make informed decisions. Your feedback helps maintain quality across our network.</p>` },
    { slug: "contact", title: "Contact Us", metaDesc: "Get in touch with MechanicsFindr. Contact us for support, enquiries or to learn more about our services.", content: `<p>We would love to hear from you. Whether you have a question about our services, need support, or want to partner with us, get in touch using the form below.</p><h2>Get in Touch</h2><p><strong>Email:</strong> info@mechanicsfindr.co.uk</p><p><strong>Phone:</strong> 0800 123 4567</p><p><strong>Hours:</strong> Monday to Friday, 9am - 5pm</p><h2>For Mechanics</h2><p>If you are a mechanic or garage owner interested in joining our platform, visit our <a href="/join/">Join as a Mechanic</a> page for more information.</p><h2>For Customers</h2><p>If you need help finding a mechanic or have a query about a booking, please use the contact form or call us on the number above.</p>` },
    { slug: "privacy-policy", title: "Privacy Policy", metaDesc: "MechanicsFindr Privacy Policy. Learn how we collect, use and protect your personal data.", content: `<p>This privacy policy explains how MechanicsFindr collects, uses and protects your personal information when you use our website and services.</p><h2>Information We Collect</h2><p>We collect information you provide directly, including your name, email address, phone number, postcode, and any messages you send through our platform.</p><h2>How We Use Your Information</h2><p>We use your information to provide our services, connect you with mechanics, send booking confirmations and reminders, improve our platform, and communicate with you about our services.</p><h2>Information Sharing</h2><p>We share your information with mechanics and garages only when you make a booking or enquiry. We do not sell your personal data to third parties.</p><h2>Cookies</h2><p>We use cookies to improve your experience on our website. You can manage cookie preferences through your browser settings.</p><h2>Data Security</h2><p>We implement appropriate security measures to protect your personal information against unauthorised access, alteration, disclosure or destruction.</p><h2>Your Rights</h2><p>You have the right to access, correct or delete your personal data. Contact us at info@mechanicsfindr.co.uk to exercise these rights.</p><h2>Changes to This Policy</h2><p>We may update this privacy policy from time to time. The latest version will always be available on this page.</p>` },
    { slug: "terms", title: "Terms and Conditions", metaDesc: "MechanicsFindr Terms and Conditions. Read our terms of service for using our platform.", content: `<p>These terms and conditions govern your use of the MechanicsFindr website and services. By using our platform, you agree to these terms.</p><h2>About MechanicsFindr</h2><p>MechanicsFindr is a platform that connects customers with mechanics and garages. We are not a party to any agreement between customers and mechanics.</p><h2>Our Role</h2><p>We facilitate connections between customers and mechanics but are not responsible for the quality of work performed. All agreements for services are between you and the mechanic.</p><h2>User Responsibilities</h2><p>You agree to provide accurate information, use the platform only for lawful purposes, and not attempt to circumvent our platform for bookings.</p><h2>Mechanic Responsibilities</h2><p>Mechanics listed on our platform must maintain appropriate qualifications, insurance, and comply with all applicable laws and regulations.</p><h2>Limitation of Liability</h2><p>MechanicsFindr is not liable for any loss or damage arising from services provided by mechanics on our platform.</p><h2>Disputes</h2><p>If you have a dispute with a mechanic, we encourage you to contact them directly first. We may assist in resolving disputes but are not obligated to do so.</p>` },
    { slug: "cookie-policy", title: "Cookie Policy", metaDesc: "MechanicsFindr Cookie Policy. Learn about the cookies we use and how to manage your preferences.", content: `<p>This cookie policy explains how MechanicsFindr uses cookies on our website.</p><h2>What Are Cookies?</h2><p>Cookies are small text files placed on your device when you visit a website. They help websites function properly and provide information to site owners.</p><h2>Cookies We Use</h2><ul><li><strong>Essential Cookies</strong> - Required for the website to function, including session management and security</li><li><strong>Analytics Cookies</strong> - Help us understand how visitors use our website so we can improve it</li><li><strong>Preference Cookies</strong> - Remember your settings and preferences</li></ul><h2>Managing Cookies</h2><p>You can control cookies through your browser settings. Disabling essential cookies may affect website functionality.</p><h2>Third-Party Cookies</h2><p>Some cookies are placed by third-party services embedded in our pages, such as analytics providers.</p><h2>Changes to This Policy</h2><p>We may update this cookie policy periodically. Please check this page for the latest information.</p>` },
    { slug: "join", title: "Join as a Mechanic", metaDesc: "Join MechanicsFindr as a verified mechanic or garage. Grow your business with our platform. Apply today.", content: `<p>MechanicsFindr is always looking for skilled, qualified mechanics and garages to join our growing network. If you deliver excellent work and great customer service, we want to hear from you.</p><h2>Why Join MechanicsFindr?</h2><ul><li><strong>More Customers</strong> - Reach thousands of potential customers across England</li><li><strong>Grow Your Business</strong> - Increase your bookings and revenue</li><li><strong>Free to Join</strong> - No upfront costs or subscription fees</li><li><strong>Easy to Use</strong> - Simple booking management system</li><li><strong>Build Reputation</strong> - Collect reviews and build your online presence</li></ul><h2>Requirements</h2><p>To join MechanicsFindr, you must have:</p><ul><li>Relevant mechanical qualifications (IMI, ATA or equivalent)</li><li>Valid public liability insurance</li><li>DBS check (we can help arrange this)</li><li>A commitment to quality workmanship and customer service</li></ul><h2>How to Apply</h2><p>Contact us at join@mechanicsfindr.co.uk with your details and we will be in touch to discuss your application.</p>` }
  ];
  staticPages.forEach(p => {
    writeFile(path.join(DIST, p.slug, 'index.html'), generateStaticPage(p.slug, p.title, p.metaDesc, p.content));
    pageCount++;
  });
  console.log(`✓ ${staticPages.length} static pages`);

  // 10. robots.txt
  writeFile(path.join(DIST, 'robots.txt'), `User-agent: *
Allow: /
Sitemap: ${BASE_URL}/sitemap.xml
`);
  pageCount++;
  console.log('✓ robots.txt');

  // 11. sitemap.xml
  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  const addUrl = (loc, priority = '0.8', changefreq = 'weekly') => {
    sitemap += `<url><loc>${BASE_URL}${loc}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>\n`;
  };
  addUrl('/', '1.0', 'weekly');
  addUrl('/services/', '0.9', 'weekly');
  services.forEach(s => addUrl(`/services/${s.slug}/`, '0.9', 'weekly'));
  addUrl('/locations/', '0.9', 'weekly');
  allLocations.forEach(l => addUrl(`/locations/${l.slug}/`, '0.7', 'monthly'));
  services.forEach(s => allLocations.forEach(l => addUrl(`/services/${s.slug}/${l.slug}/`, '0.5', 'monthly')));
  profiles.forEach(p => addUrl(`/profiles/${p.id}/`, '0.7', 'monthly'));
  addUrl('/blog/', '0.8', 'weekly');
  blogPosts.forEach(b => addUrl(`/blog/${b.slug}/`, '0.7', 'monthly'));
  staticPages.forEach(p => addUrl(`/${p.slug}/`, '0.6', 'monthly'));
  sitemap += '</urlset>';
  writeFile(path.join(DIST, 'sitemap.xml'), sitemap);
  pageCount++;
  console.log('✓ sitemap.xml');

  // Summary
  console.log(`\n✅ Build complete!`);
  console.log(`📄 ${pageCount} pages generated`);
  console.log(`📁 Output: ${DIST}`);
}

build();
