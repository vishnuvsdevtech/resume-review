/* Two small behaviours: animate the score once it is on screen, and print the
 * keyword lists from one source of truth so the page cannot drift from the numbers. */
(() => {
  const HAVE = ["kubernetes","docker","python","java","distributed systems","microservices","rest apis",
                "networking","tcp/tls","dns","load balancing","linux","ci/cd","postgresql","mongodb",
                "api design","latency","scalability","incident handling","failover"];
  const MISS = ["terraform","aws","azure","gcp","redis","kafka","observability","prometheus","grafana",
                "helm","ansible","sre","site reliability","on-call","slo","grpc","llm","rag","vector db"];

  const kw = document.getElementById('kw');
  if (kw) {
    kw.innerHTML = HAVE.map((k) => `<span class="have">${k}</span>`).join('')
                 + MISS.map((k) => `<span class="miss">${k}</span>`).join('');
  }

  const dial = document.querySelector('.dial');
  const score = dial ? Number(dial.dataset.score) : 0;
  const ring = dial && dial.querySelector('.fill');

  const animate = () => {
    document.querySelectorAll('.bar .track i').forEach((el, i) => {
      setTimeout(() => { el.style.width = getComputedStyle(el).getPropertyValue('--w').trim(); }, 120 * i);
    });
    if (ring) {
      const len = 327;
      const offset = len - (len * score) / 100;
      setTimeout(() => { ring.style.strokeDashoffset = String(offset); }, 120);
    }
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { animate(); io.disconnect(); } });
  }, { threshold: 0.25 });
  if (dial) io.observe(dial);
  document.documentElement.dataset.ready = '1';
})();
