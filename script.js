// Melo M Consulting — content + interactions

const SERVICES = [
  { n: "01", title: "Bookkeeping & Financial Administration", body: "Accurate records, clean books and financial administration that keeps your business decision-ready." },
  { n: "02", title: "Compliance Support & Governance", body: "Stay compliant and well-governed with structured support across statutory and regulatory obligations." },
  { n: "03", title: "Funding Readiness & Advisory", body: "Get investor and lender ready with the documentation, structure and story funders expect." },
  { n: "04", title: "Business Strategy & Operations", body: "Practical strategy that translates into operating rhythms, priorities and measurable outcomes." },
  { n: "05", title: "Entrepreneur & SME Development", body: "Hands-on capacity building for founders and small enterprises growing into their next stage." },
  { n: "06", title: "Reporting & Process Improvement", body: "Financial reporting and process design that reduce friction and improve business performance." },
];

const VALUES = [
  { title: "Professionalism", body: "High standards of integrity, accountability and excellence in every service." },
  { title: "Collaboration", body: "Strong relationships and close partnership to achieve meaningful results." },
  { title: "Innovation", body: "Practical, forward-thinking solutions that improve efficiency and performance." },
  { title: "Sustainability", body: "Businesses structured for long-term success and stability." },
  { title: "Empowerment", body: "Equipping entrepreneurs and organisations to grow confidently." },
];

const REASONS = [
  "Tailored and practical business solutions",
  "Professional and reliable support",
  "Strong understanding of SME and organisational needs",
  "Commitment to sustainable business growth",
  "Strategic and results-driven approach",
  "Client-focused service delivery",
];

const CONTACT = [
  { label: "Email", value: "Boitumelo@melom.co.za", href: "mailto:Boitumelo@melom.co.za" },
  { label: "Phone", value: "+27 84 999 2696", href: "tel:+27849992696" },
  { label: "Website", value: "www.melom.co.za", href: "https://www.melom.co.za" },
  { label: "Instagram", value: "@melom_consulting", href: "https://instagram.com/melom_consulting" },
];

document.getElementById("servicesGrid").innerHTML = SERVICES.map(
  (s) => `<article class="card reveal"><span class="num">${s.n}</span><h3>${s.title}</h3><p>${s.body}</p></article>`
).join("");

document.getElementById("valuesList").innerHTML = VALUES.map(
  (v) => `<div class="value reveal"><h3>${v.title}</h3><p>${v.body}</p></div>`
).join("");

document.getElementById("reasonsList").innerHTML = REASONS.map((r) => `<li>${r}</li>`).join("");

document.getElementById("contactRows").innerHTML = CONTACT.map(
  (c) => `<a class="contact-row" href="${c.href}"><div class="label">${c.label}</div><div class="value">${c.value}</div></a>`
).join("");

document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.getElementById("menuToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => links.classList.toggle("open"));
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") links.classList.remove("open");
});

// Scroll reveal
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
