// Renders the content from data.js into the page. You shouldn't need to edit
// this file to update content; change js/data.js instead.
import { hero, projects, skills, experience, about, education, contact } from "./data.js";

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const $ = (sel) => document.querySelector(sel);

// "[Name]" in data.js becomes a highlighted name.
const highlight = (s) => esc(s).replace(/\[(.+?)\]/g, '<span class="hl">$1</span>');

const tagList = (tags = [], label = "Tech used") =>
  tags.length
    ? `<ul class="tags" aria-label="${esc(label)}">${tags.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>`
    : "";

const badge = (status) => {
  const shipped = /shipped|built|live|done/i.test(status);
  return `<span class="badge${shipped ? " badge--shipped" : ""}"><span class="badge__dot" aria-hidden="true"></span>${esc(status)}</span>`;
};

const external = (href) => /^https?:/.test(href);
const newTab = (href) => (external(href) ? ' target="_blank" rel="noopener noreferrer"' : "");
const newTabHint = (href) => (external(href) ? '<span class="visually-hidden"> (opens in a new tab)</span>' : "");

// 1. Hero ---------------------------------------------------------------------
document.querySelectorAll("[data-hero]").forEach((el) => {
  el.textContent = hero[el.dataset.hero] ?? "";
});
$("#hero-intro").innerHTML = highlight(hero.intro);
document.querySelectorAll('[data-link="resume"]').forEach((a) => (a.href = contact.resume));

const photo = $("#hero-photo");
if (hero.photo) {
  photo.src = hero.photo;
  photo.alt = hero.photoAlt ?? "";
} else {
  photo.closest("figure").remove();
}

// 2. Projects -----------------------------------------------------------------
const projectLinks = (p) => {
  const links = [
    p.demo && `<a href="${esc(p.demo)}"${newTab(p.demo)}>Live demo &nearr;<span class="visually-hidden"> of ${esc(p.title)}</span>${newTabHint(p.demo)}</a>`,
    p.repo && `<a href="${esc(p.repo)}"${newTab(p.repo)}>Code &nearr;<span class="visually-hidden"> for ${esc(p.title)}</span>${newTabHint(p.repo)}</a>`,
  ].filter(Boolean);
  return links.length ? `<p class="card__links">${links.join("")}</p>` : "";
};

$("#project-list").innerHTML = projects
  .map(
    (p) => `
      <li class="card">
        <div class="card__top">
          <h3 class="card__title">${esc(p.title)}</h3>
          ${badge(p.status)}
        </div>
        <p class="card__summary">${esc(p.summary)}</p>
        ${tagList(p.tags)}
        ${projectLinks(p)}
      </li>`
  )
  .join("");

// 3. Skills -------------------------------------------------------------------
$("#skill-list").innerHTML = skills
  .map(
    (g, i) => `
      <div class="skill-group" aria-labelledby="skill-${i}">
        <h3 class="skill-group__title" id="skill-${i}">${esc(g.group)}</h3>
        <ul class="skill-group__list">${g.items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>`
  )
  .join("");

// 4. Experience ---------------------------------------------------------------
$("#experience-list").innerHTML = experience
  .map(
    (e) => `
      <li class="xp__row">
        <p class="xp__date">${esc(e.date)}</p>
        <div class="xp__body">
          <h3 class="xp__title">${esc(e.role)}</h3>
          <p class="xp__org">${esc(e.org)}</p>
          <p class="xp__summary">${esc(e.summary)}</p>
          ${e.note ? `<p class="note xp__note">${esc(e.note)}</p>` : ""}
          ${
            e.image
              ? `<figure class="xp__media">
                  <img src="${esc(e.image)}" alt="${esc(e.imageAlt ?? "")}" width="960" height="540" loading="lazy" decoding="async">
                  ${e.caption ? `<figcaption>${esc(e.caption)}</figcaption>` : ""}
                </figure>`
              : ""
          }
        </div>
      </li>`
  )
  .join("");

// 5. About + education --------------------------------------------------------
$("#about-title").textContent = about.heading;

// The wandering line: solid for ground covered, dashed for what's next.
$("#about-path").innerHTML = `
  <svg class="path__art" viewBox="0 0 1120 160" fill="none" aria-hidden="true">
    <path d="M8 130C72 130 88 24 150 24C204 24 204 100 160 100C118 100 128 42 190 50C244 57 236 130 288 130"/>
    <path d="M288 130C340 130 338 152 388 146C452 138 426 36 480 36C532 36 516 130 568 130"/>
    <path class="path__next" d="M568 130C628 130 636 18 700 20C760 22 752 96 708 92C668 88 680 32 742 42C800 52 792 130 848 130"/>
    <circle cx="8" cy="130" r="7"/><circle cx="288" cy="130" r="7"/><circle cx="568" cy="130" r="7"/>
    <circle class="path__open" cx="848" cy="130" r="6"/>
    <g class="path__ball" transform="translate(1010 84) rotate(-14)">
      <circle r="40"/>
      <path d="M-20 -20h.01M0 -26h.01M20 -20h.01M-27 0h.01M-9 -7h.01M10 -6h.01M27 1h.01M-19 19h.01M0 13h.01M19 20h.01M1 29h.01"/>
    </g>
    <path class="path__swoosh" d="M868 122C898 104 922 98 950 98M902 132C924 122 938 118 956 118"/>
  </svg>
  <ol class="path">
    ${about.path.map((s) => `<li class="path__stop"><span class="path__title">${esc(s.title)}</span><span class="path__detail">${esc(s.detail)}</span></li>`).join("")}
  </ol>`;

const doodles = {
  pickleball: '<circle cx="42" cy="13" r="7"/><path d="M8 32C2 22 8 8 20 8s17 13 9 22c-4 4-8 4-11 4l-7 10-6-4 6-9zM40 11h.01M44 11h.01M42 15h.01"/>',
  travel: '<path d="M4 23L45 6L32 42L21 29zM45 6L21 29V41L27 35"/>',
  reading: '<path d="M25 13C19 8 11 8 4 10V39C11 37 19 37 25 42C31 37 39 37 46 39V10C39 8 31 8 25 13ZM25 13V42M10 18c4-1 7 0 10 2M10 26c4-1 7 0 10 2M40 18c-4-1-7 0-10 2"/>',
  friends: '<circle cx="16" cy="15" r="8"/><circle cx="36" cy="18" r="7"/><path d="M3 43C3 32 8 27 16 27s13 5 13 16M31 30c9-3 16 2 16 13M13 17c2 2 4 2 6 0M33 20c2 2 4 2 6 0"/>',
};

$("#about-body").innerHTML = `
  ${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
  <div class="off">
    <h3 class="note">${esc(about.offClockTitle)}</h3>
    <ul class="off__list">
      ${about.offClock.map((o) => `<li><svg viewBox="0 0 50 50" width="56" height="56" fill="none" aria-hidden="true">${doodles[o.icon] ?? ""}</svg>${esc(o.label)}</li>`).join("")}
    </ul>
  </div>`;

$("#education").innerHTML = `
  <h3 class="eyebrow" id="edu-title">Education</h3>
  <p class="edu__school">${esc(education.school)}</p>
  <p class="edu__degree">${esc(education.degree)}</p>
  <dl class="edu__list">
    ${education.details.map((d) => `<div><dt>${esc(d.label)}</dt><dd>${esc(d.value)}</dd></div>`).join("")}
  </dl>`;

// 6. Contact ------------------------------------------------------------------
$("#contact-title").textContent = contact.heading;
$("#contact-blurb").textContent = contact.blurb;

$("#contact-emails").innerHTML = contact.emails
  .map(
    (e, i) => `
      <li class="contact__email-row">
        <span class="contact__email-label">${esc(e.label)}</span>
        <a class="contact__email" href="mailto:${esc(e.address)}">${esc(e.address)}</a>
        <button class="contact__copy" type="button" data-copy="${esc(e.address)}">Copy<span class="visually-hidden"> ${esc(e.label.toLowerCase())} email</span></button>
      </li>`
  )
  .join("");

const primaryEmail = contact.emails[0]?.address;
const buttons = [
  primaryEmail && `<a class="btn btn--primary" href="mailto:${esc(primaryEmail)}">Email me</a>`,
  contact.github && `<a class="btn btn--ghost" href="${esc(contact.github)}"${newTab(contact.github)}>GitHub &nearr;${newTabHint(contact.github)}</a>`,
  contact.linkedin && `<a class="btn btn--ghost" href="${esc(contact.linkedin)}"${newTab(contact.linkedin)}>LinkedIn &nearr;${newTabHint(contact.linkedin)}</a>`,
  contact.resume && `<a class="btn btn--ghost" href="${esc(contact.resume)}">Resume &darr;</a>`,
].filter(Boolean);
$("#contact-actions").innerHTML = `${buttons.join("")}<span class="visually-hidden" aria-live="polite" id="copy-status"></span>`;

document.querySelectorAll("[data-copy]").forEach((btn) => {
  const original = btn.innerHTML;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Copied";
      $("#copy-status").textContent = `${btn.dataset.copy} copied`;
    } catch {
      btn.textContent = "Select it"; // clipboard blocked: the address is still on screen to copy by hand
    }
    setTimeout(() => (btn.innerHTML = original), 2000);
  });
});

// Footer year -----------------------------------------------------------------
$("#year").textContent = new Date().getFullYear();

// Content is in place: show the page.
document.documentElement.classList.remove("js-pending");

// Sticky nav: highlight the section currently in view --------------------------
const navLinks = [...document.querySelectorAll(".nav__links a")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));

const setActive = (id) => {
  navLinks.forEach((a) => {
    const on = a.getAttribute("href") === `#${id}`;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
};

// A thin band across the upper-middle of the viewport decides the "current" section.
const band = { rootMargin: "-40% 0px -55% 0px" };

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
}, band);
sections.forEach((s) => s && observer.observe(s));

// Clear the highlight when back at the hero.
new IntersectionObserver(([entry]) => entry.isIntersecting && setActive(""), band).observe($("#top"));
