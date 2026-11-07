// Renders the content from data.js into the page. You shouldn't need to edit
// this file to update content; change js/data.js instead.
import { hero, projects, experience, about, education, contact } from "./data.js";

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const $ = (sel) => document.querySelector(sel);

// 1. Hero ---------------------------------------------------------------------
document.querySelectorAll("[data-hero]").forEach((el) => {
  el.textContent = hero[el.dataset.hero] ?? "";
});

// 2. Projects -----------------------------------------------------------------
$("#project-list").innerHTML = projects
  .map((p) => {
    const links = [
      p.repo && `<a href="${esc(p.repo)}">Code<span class="visually-hidden"> for ${esc(p.title)}</span></a>`,
      p.demo && `<a href="${esc(p.demo)}">Demo<span class="visually-hidden"> of ${esc(p.title)}</span></a>`,
    ].filter(Boolean);

    return `
      <li class="card">
        <div class="card__top">
          <h3 class="card__title">${esc(p.title)}</h3>
          <span class="badge"><span class="badge__dot" aria-hidden="true"></span>${esc(p.status)}</span>
        </div>
        <p class="card__summary">${esc(p.summary)}</p>
        <ul class="tags" aria-label="Tech used">
          ${p.tags.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}
        </ul>
        ${links.length ? `<p class="card__links">${links.join("")}</p>` : ""}
      </li>`;
  })
  .join("");

// 3. Experience ---------------------------------------------------------------
$("#experience-list").innerHTML = experience
  .map(
    (e) => `
      <li class="role">
        <p class="role__date">${esc(e.date)}</p>
        <div>
          <h3 class="role__title">${esc(e.role)}<span class="role__org">${esc(e.org)}</span></h3>
          ${e.note ? `<p class="role__note">${esc(e.note)}</p>` : ""}
          <ul class="role__points">
            ${e.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}
          </ul>
        </div>
      </li>`
  )
  .join("");

// 4. About + education --------------------------------------------------------
$("#about-body").innerHTML = `
  <p class="about__heading">${esc(about.heading)}</p>
  ${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}`;

$("#education").innerHTML = `
  <h3 class="edu__label" id="edu-title">Education</h3>
  <p class="edu__school">${esc(education.school)}</p>
  <p class="edu__degree">${esc(education.degree)}</p>
  <dl class="edu__list">
    ${education.details.map((d) => `<div><dt>${esc(d.label)}</dt><dd>${esc(d.value)}</dd></div>`).join("")}
  </dl>`;

// 5. Contact ------------------------------------------------------------------
$("#contact-blurb").textContent = contact.blurb;
$("#contact-list").innerHTML = contact.links
  .map((l) => {
    const external = /^https?:/.test(l.href);
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    const hint = external ? '<span class="visually-hidden"> (opens in a new tab)</span>' : "";
    return `
      <li>
        <a class="contact__link" href="${esc(l.href)}"${attrs}>
          <span class="contact__label">${esc(l.label)}</span>
          <span class="contact__value">${esc(l.value)}${hint}</span>
          <span class="contact__arrow" aria-hidden="true">&rarr;</span>
        </a>
      </li>`;
  })
  .join("");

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

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  },
  // A thin band across the upper-middle of the viewport decides the "current" section.
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => s && observer.observe(s));

// Clear the highlight when back at the hero.
new IntersectionObserver(([entry]) => entry.isIntersecting && setActive(""), {
  rootMargin: "-40% 0px -55% 0px",
}).observe(document.querySelector("#top"));
