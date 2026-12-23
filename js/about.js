// The playable path in the About section. The ball moves only because the visitor
// moved it, and jumps instead of rolling under prefers-reduced-motion.

const calm = matchMedia("(prefers-reduced-motion: reduce)");
const phone = matchMedia("(max-width: 720px)");
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

// Each drawing: size, ball scale, and one curve per leg between stops.
const wide = {
  w: 1120,
  h: 184,
  ball: 1,
  legs: [
    "M100 150C170 150 185 30 255 30C315 30 315 118 265 118C218 118 225 52 295 56C360 60 345 150 400 150",
    "M400 150C460 150 470 178 525 170C595 160 570 40 625 40C680 40 655 150 710 150",
    "M710 150C775 150 785 28 850 30C915 32 905 114 858 110C815 106 828 44 895 54C965 64 955 150 1020 150",
  ],
};
const narrow = {
  w: 360,
  h: 156,
  ball: 0.75,
  legs: [
    "M24 124C50 124 48 26 78 26C106 26 106 86 82 86C58 86 62 44 92 50C118 56 104 124 128 124",
    "M128 124C150 124 152 142 172 136C198 126 186 30 208 30C230 30 212 124 232 124",
    "M232 124C258 124 256 24 286 26C314 28 310 86 288 84C264 82 274 42 302 50C326 58 312 124 336 124",
  ],
};

export function playPath(root) {
  const svg = root.querySelector("svg");
  const line = root.querySelector(".quest__line");
  const trail = root.querySelector(".quest__trail");
  const ball = root.querySelector(".quest__ball");
  const spin = root.querySelector(".quest__spin");
  const dots = [...root.querySelectorAll(".quest__dot")];
  const buttons = [...root.querySelectorAll(".quest__stop")];
  const stories = [...root.querySelectorAll(".quest__story")];
  let art, total, stops; // stops: distance along the line of each stop
  let at = 0; // the ball's distance along the line
  let current = 0;
  let frame;

  const place = (d) => {
    at = clamp(d, 0, total);
    const { x, y } = line.getPointAtLength(at);
    ball.setAttribute("transform", `translate(${x} ${y}) scale(${art.ball})`);
    spin.setAttribute("transform", `rotate(${(at / (24 * art.ball)) * 57.3})`);
    trail.style.strokeDasharray = `${at} ${total + 1}`;
    dots.forEach((dot, i) => dot.classList.toggle("is-reached", stops[i] <= at + 1));
  };

  const show = (i) => {
    current = i;
    buttons.forEach((b, n) => b.setAttribute("aria-pressed", n === i));
    stories.forEach((s, n) => s.classList.toggle("is-on", n === i));
  };

  const nearest = () => stops.reduce((best, s, i) => (Math.abs(s - at) < Math.abs(stops[best] - at) ? i : best), 0);

  const rollTo = (i) => {
    cancelAnimationFrame(frame);
    show(i);
    const from = at;
    const dist = stops[i] - from;
    if (calm.matches || Math.abs(dist) < 1) return place(stops[i]);
    const time = clamp((Math.abs(dist) / total) * 1500, 250, 1100);
    const start = performance.now();
    const step = (now) => {
      const t = clamp((now - start) / time, 0, 1);
      place(from + dist * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };

  const draw = () => {
    cancelAnimationFrame(frame);
    art = phone.matches ? narrow : wide;
    svg.setAttribute("viewBox", `0 0 ${art.w} ${art.h}`);
    stops = [0];
    art.legs.forEach((_, i) => {
      line.setAttribute("d", art.legs.slice(0, i + 1).join(""));
      stops.push(line.getTotalLength());
    });
    total = stops.at(-1);
    trail.setAttribute("d", art.legs.join("").replace(/(?!^)M[\d. ]+/g, ""));
    line.setAttribute("d", trail.getAttribute("d"));
    buttons.forEach((b, i) => {
      const p = line.getPointAtLength(stops[i]);
      b.style.left = `${(p.x / art.w) * 100}%`;
      b.style.top = `${(p.y / art.h) * 100}%`;
      dots[i].setAttribute("cx", p.x);
      dots[i].setAttribute("cy", p.y);
    });
    place(stops[current]);
  };

  // Follow the pointer, but only look a little way along the line, so the ball
  // travels around the loops instead of jumping across them.
  const follow = (e) => {
    const box = svg.getBoundingClientRect();
    const scale = art.w / box.width;
    const x = (e.clientX - box.left) * scale;
    const y = (e.clientY - box.top) * scale;
    const reach = total * 0.09;
    let best = at;
    let bestGap = Infinity;
    for (let d = Math.max(0, at - reach); d <= Math.min(total, at + reach); d += 2) {
      const p = line.getPointAtLength(d);
      const gap = (p.x - x) ** 2 + (p.y - y) ** 2;
      if (gap < bestGap) [best, bestGap] = [d, gap];
    }
    place(best);
    const i = nearest();
    if (i !== current) show(i);
  };

  ball.addEventListener("pointerdown", (e) => {
    cancelAnimationFrame(frame);
    ball.setPointerCapture(e.pointerId);
    root.classList.add("is-dragging", "is-played");
  });
  ball.addEventListener("pointermove", (e) => ball.hasPointerCapture(e.pointerId) && follow(e));
  ball.addEventListener("lostpointercapture", () => {
    root.classList.remove("is-dragging");
    rollTo(nearest());
  });
  buttons.forEach((b, i) =>
    b.addEventListener("click", () => {
      root.classList.add("is-played");
      rollTo(i);
    })
  );
  phone.addEventListener("change", draw);
  draw();
}
