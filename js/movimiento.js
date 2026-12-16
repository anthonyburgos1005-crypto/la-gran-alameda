/* Animaciones ligadas al desplazamiento (GSAP + ScrollTrigger). */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Escalonado: cada elemento espera un poco más que su hermano anterior.
  $$(".mitad__texto").forEach((m) => [...m.children].forEach((e, i) => e.style.setProperty("--i", i)));
  $$("section, footer").forEach((s) => {
    $$("[data-aparece]", s).forEach((e) => {
      const h = [...e.parentElement.children].filter((x) => x.hasAttribute("data-aparece"));
      e.style.setProperty("--i", Math.min(h.indexOf(e), 4));
    });
  });
  // Al saltar con el menú, lo que quedó por encima también se da por visto.
  const pendientes = $$("[data-aparece], [data-cortina]");
  const ojo = new IntersectionObserver((es) => {
    const ultimo = Math.max(-1, ...es.filter((e) => e.isIntersecting).map((e) => pendientes.indexOf(e.target)));
    pendientes.forEach((e, i) => {
      if (i <= ultimo && !e.classList.contains("visto")) { e.classList.add("visto"); ojo.unobserve(e); }
    });
  }, { threshold: 0, rootMargin: "0px 0px -10% 0px" });
  pendientes.forEach((e) => ojo.observe(e));

  const apertura = $("[data-apertura]");
  if (quieto || !window.gsap || !window.ScrollTrigger) { apertura.classList.add("es-quieta"); return; }
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* Portada: las dos cámaras avanzan a la vez. */
  gsap.timeline({ scrollTrigger: { trigger: "[data-portada]", start: "top top", end: "bottom bottom", scrub: 0.6 } })
    .to("[data-camara]", { scale: 1.12, ease: "none", duration: 1 }, 0)
    .to("[data-portada-texto]", { yPercent: -18, autoAlpha: 0, ease: "power1.in", duration: 0.8 }, 0.2);

  /* Deriva suave de las fotografías */
  $$("[data-deriva]").forEach((img) => {
    const fuego = img.closest(".cocina__fuego");
    gsap.fromTo(img, { yPercent: fuego ? -5 : -4, scale: fuego ? 1 : 1.1 }, { yPercent: fuego ? 5 : 4, ease: "none",
      scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* Salón: un ventanal en arco se abre hasta llenar la pantalla. */
  const led = $("[data-apertura-led]"), vista = $("[data-apertura-vista]");
  const titulo = $("[data-apertura-titulo]"), texto = $("[data-apertura-texto]");
  const p = { v: 0 };
  let geo;
  const medir = () => {
    const W = vista.offsetWidth, H = vista.offsetHeight;
    const w = Math.min(W * 0.62, H * 0.36), t = titulo.offsetTop + titulo.offsetHeight + H * 0.05;
    geo = { W, H, x: (W - w) / 2, t, b: H * 0.06, r: w / 2 };
  };
  const dibujar = () => {
    const q = 1 - p.v, { x, t, b, r } = geo;
    const forma = (g) => `inset(${t * q - g}px ${x * q - g}px ${b * q - g}px ${x * q - g}px round ${r * q + g}px ${r * q + g}px 0 0)`;
    vista.style.clipPath = forma(0);
    led.style.clipPath = forma(q > 0.01 ? 2 : 0);
  };
  medir(); dibujar();
  gsap.set(texto, { autoAlpha: 0, y: 30 });
  vista.style.setProperty("--velo", 0);
  gsap.timeline({ scrollTrigger: { trigger: apertura, start: "top top", end: "bottom bottom", scrub: 0.5, onRefresh: () => { medir(); dibujar(); } } })
    .to(titulo, { autoAlpha: 0, y: -50, duration: 0.14, ease: "power1.in" }, 0.08)
    .to(p, { v: 1, duration: 0.52, ease: "power2.inOut", onUpdate: dibujar }, 0.1)
    .fromTo("[data-apertura-vista] img", { scale: 1.3, xPercent: () => (innerWidth > innerHeight ? 19 : 0) }, { scale: 1, xPercent: 0, duration: 0.68, ease: "power1.inOut" }, 0)
    .to(vista, { "--velo": 1, duration: 0.16 }, 0.64)
    .to(texto, { autoAlpha: 1, y: 0, duration: 0.14, ease: "power2.out" }, 0.7)
    .to({}, { duration: 0.16 });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
