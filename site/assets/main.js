(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  /* ---------------- i18n ---------------- */
  const ES = {
    'nav.services': 'Servicios', 'nav.results': 'Antes y después', 'nav.why': 'Nosotros', 'nav.process': 'Proceso', 'nav.reviews': 'Opiniones', 'nav.cta': 'Cotización gratis',
    'hero.eyebrow': 'Limpieza de hogares · Orlando, FL', 'hero.t1': 'Tu hogar,', 'hero.t2': 'impecable.',
    'hero.lead': 'Limpieza profesional de casas y apartamentos en todo Orlando. Atención meticulosa al detalle, productos ecológicos y un equipo de confianza dentro de tu hogar.',
    'hero.cta1': 'Quiero mi cotización gratis', 'hero.cta2': 'Ver antes y después', 'hero.rating': 'calificación de clientes', 'hero.insured': 'Con licencia y asegurados', 'hero.reply': 'Respuesta en 24h',
    'hero.k1': 'años limpiando hogares en Orlando', 'hero.k2': 'satisfacción garantizada', 'hero.k3': 'Seguro para niños y mascotas — productos ecológicos',
    'tick.1': 'Limpieza de casas', 'tick.2': 'Limpieza profunda', 'tick.3': 'Apartamentos', 'tick.4': 'Servicio recurrente', 'tick.5': 'Post-construcción', 'tick.6': 'Express el mismo día', 'tick.7': 'Ecológico',
    'svc.eyebrow': 'Lo que hacemos', 'svc.t1': 'Limpieza pensada para', 'svc.t2': 'la vida real',
    'svc.lead': 'Desde un repaso semanal hasta una limpieza profunda de arriba a abajo: cada servicio se adapta a tu hogar en Orlando.',
    'svc.most': 'El más solicitado',
    'svc.1.t': 'Limpieza de casas', 'svc.1.d': 'Cuidado completo de cada habitación, la cocina y cada baño.', 'svc.1.a': 'Aspirado y trapeado', 'svc.1.b': 'Desinfección de baños', 'svc.1.c': 'Cocina completa', 'svc.1.e': 'Habitaciones y salas',
    'svc.2.t': 'Limpieza de apartamentos', 'svc.2.d': 'Rutinas eficientes diseñadas para apartamentos compactos en Orlando.', 'svc.2.a': 'Adaptado a espacios pequeños', 'svc.2.b': 'Cuidado de muebles y superficies', 'svc.2.c': 'Toques finales organizados',
    'svc.3.t': 'Limpieza profunda', 'svc.3.d': 'Una renovación detallada que refresca y desinfecta tu hogar de arriba a abajo.', 'svc.3.a': 'Desinfección de toda la casa', 'svc.3.b': 'Ventanas interiores', 'svc.3.c': 'Electrodomésticos y zonas difíciles',
    'svc.4.t': 'Limpieza recurrente', 'svc.4.d': 'Semanal, quincenal o mensual: un hogar fresco con un horario hecho a tu medida.', 'svc.4.a': 'Horarios flexibles', 'svc.4.b': 'Los mismos especialistas de confianza', 'svc.4.c': 'Garantía de calidad',
    'svc.5.t': 'Limpieza express', 'svc.5.d': 'Servicio rápido antes de un evento o una visita sorpresa.', 'svc.5.a': 'Respuesta rápida', 'svc.5.b': 'Equipo dedicado', 'svc.5.c': 'Precios competitivos',
    'svc.6.chip': 'Listo para mudarse', 'svc.6.t': 'Limpieza post-construcción', 'svc.6.d': 'Eliminamos con precisión el polvo y los escombros que dejan las remodelaciones y obras nuevas.', 'svc.6.a': 'Retiro de escombros', 'svc.6.b': 'Equipo especializado', 'svc.6.c': 'Cuidado minucioso de superficies',
    'svc.cta.t': '¿No sabes cuál necesitas?', 'svc.cta.d': 'Cuéntanos de tu hogar y armamos un plan de limpieza a tu medida — gratis, en menos de 24 horas.', 'svc.cta.b': 'Quiero mi plan',
    'ba.eyebrow': 'Resultados reales · Hogares reales de Orlando', 'ba.t1': 'Antes', 'ba.t2': 'después',
    'ba.lead': 'Desliza el control para ver la diferencia que hace nuestro equipo. Son trabajos reales, fotografiados en el lugar.',
    'ba.before': 'Antes', 'ba.after': 'Después',
    'ba.p1.t': 'Ducha', 'ba.p1.d': 'Juntas, azulejos y sarro', 'ba.p2.t': 'Puertas de vidrio', 'ba.p2.d': 'Manchas de agua dura eliminadas', 'ba.p3.t': 'Umbral de la ducha', 'ba.p3.d': 'Moho y acumulación eliminados', 'ba.p4.t': 'Lavamanos del baño', 'ba.p4.d': 'Ordenado, limpio y pulido',
    'ba.cta': 'Quiero resultados así',
    'why.eyebrow': 'Por qué Cleaning Soluciones', 'why.t1': 'Una limpieza que se', 'why.t2': 'siente',
    'why.lead': 'Excelencia, confianza y la satisfacción total de cada cliente: ese es nuestro estándar.',
    'why.s1': 'Años de experiencia', 'why.s2': 'Satisfacción garantizada', 'why.s3': 'Respuesta de cotización', 'why.s4': 'Calificación de clientes',
    'why.1.t': 'Garantía de calidad', 'why.1.d': '100% de satisfacción o repetimos el servicio sin costo adicional.',
    'why.2.t': 'Profesionales capacitados', 'why.2.d': 'Un equipo experto, en formación constante en métodos modernos de limpieza.',
    'why.3.t': 'Con licencia y asegurados', 'why.3.d': 'Protección total para tu tranquilidad y la seguridad de tu hogar.',
    'why.4.t': 'Horarios flexibles', 'why.4.d': 'Nos adaptamos a tu calendario, no al revés.',
    'why.5.t': 'Productos ecológicos', 'why.5.d': 'Soluciones seguras para tu familia, tus mascotas y el planeta.',
    'why.6.t': 'Obsesionados con el detalle', 'why.6.d': 'Zócalos, juntas, grifería: donde otros no limpian, nosotros brillamos.',
    'pr.eyebrow': 'Cómo funciona', 'pr.t1': 'Cinco pasos simples para un hogar', 'pr.t2': 'reluciente', 'pr.t3': '',
    'pr.1.t': 'Contáctanos', 'pr.1.d': 'Llámanos o escríbenos. Recibirás una cotización personalizada en menos de 24 horas.',
    'pr.2.t': 'Agenda', 'pr.2.d': 'Elegimos la fecha y hora que mejor se adapten a tu calendario.',
    'pr.3.t': 'Recorrido', 'pr.3.d': 'Revisamos tu espacio y confirmamos cada detalle antes de empezar.',
    'pr.4.t': 'Limpiamos', 'pr.4.d': 'Productos de grado profesional y técnicas comprobadas, habitación por habitación.',
    'pr.5.t': 'Inspección final', 'pr.5.d': 'Un recorrido final contigo para asegurarnos de superar tus expectativas.',
    'rv.eyebrow': 'Testimonios', 'rv.t1': 'Las familias de Orlando', 'rv.t2': 'aman volver a casa', 'rv.lead': 'más de 100 reseñas',
    'rv.1': '“¡Excelente servicio! Mi apartamento quedó impecable. El equipo es profesional, puntual y los recomiendo totalmente.”',
    'rv.2': '“Llevo 6 meses con Cleaning Soluciones. Son confiables, minuciosos y mi casa siempre huele increíble después de cada visita.”',
    'rv.3': '“Después de una remodelación necesitaba una limpieza profunda. Hicieron un trabajo increíble quitando todo el polvo y mi casa quedó perfecta.”',
    'rv.4': '“Equipo profesional, precios justos y resultados sobresalientes. Cuidan cada detalle. No confiaría mi casa a nadie más.”',
    'rv.5': '“Como mamá ocupada, este servicio me cambió la vida. Llego a casa y todo está perfecto. Vale cada centavo.”',
    'rv.6': '“Usan productos ecológicos, lo cual es importante para mí con niños y mascotas. Gran servicio y verdadera tranquilidad.”',
    'ct.eyebrow': 'Cotización gratis y sin compromiso', 'ct.t1': '¿Listo para un hogar', 'ct.t2': 'impecable?', 'ct.t3': '',
    'ct.lead': 'Cuéntanos sobre tu espacio y te responderemos con una cotización personalizada en menos de 24 horas.',
    'ct.phone': 'Teléfono', 'ct.loc': 'Ubicación', 'ct.hours': 'Horario', 'ct.hours.v': 'Lun–Vie 8 AM–6 PM · Sáb 9 AM–4 PM · Dom con cita',
    'f.title': 'Solicita tu cotización', 'f.name': 'Nombre completo', 'f.phone': 'Teléfono', 'f.email': 'Correo (opcional)', 'f.service': 'Tipo de servicio', 'f.post': 'Post-construcción',
    'f.details': 'Cuéntanos de tu hogar (habitaciones, baños, fecha…)', 'f.send': 'Enviar solicitud', 'f.note': 'También abriremos WhatsApp para que nos lo envíes al instante.',
    'f.ok.t': '¡Solicitud enviada!', 'f.ok.d': 'Gracias — te responderemos en menos de 24 horas.',
    'ft.about': 'Tu aliado de confianza en limpieza profesional en Orlando, FL — comprometidos con una calidad excepcional y la satisfacción total de cada cliente.',
    'ft.services': 'Servicios', 'ft.areas': 'Zonas de servicio', 'ft.contact': 'Contacto', 'ft.h1': 'Lun–Vie: 8:00 AM – 6:00 PM', 'ft.h2': 'Sáb: 9:00 AM – 4:00 PM', 'ft.h3': 'Dom: con cita previa', 'ft.made': 'Orlando, Florida · Hecho con cariño',
    'wa': 'Escríbenos',
  };
  const nodes = $$('[data-i18n]');
  nodes.forEach(n => { n.dataset.en = n.innerHTML; });
  const setLang = (lang) => {
    document.documentElement.lang = lang;
    nodes.forEach(n => {
      const v = lang === 'es' ? ES[n.dataset.i18n] : n.dataset.en;
      if (v !== undefined) n.innerHTML = v;
    });
    store.set('cs-lang', lang);
  };
  const saved = store.get('cs-lang');
  const initial = saved || ((navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en');
  if (initial === 'es') setLang('es');
  $('#langToggle').addEventListener('click', () => setLang(document.documentElement.lang === 'es' ? 'en' : 'es'));

  /* ---------------- Nav ---------------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
    burger.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
  });
  $$('#mnav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); burger.querySelector('use').setAttribute('href', '#i-menu'); }));

  // active link
  const links = $$('.nav__links a');
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => secObs.observe(s));

  /* ---------------- Reveal + counters ---------------- */
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    if (reduce) { el.textContent = end.toFixed(dec); return; }
    const t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = (end * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    $$('[data-count]', e.target).forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal, .step').forEach(el => io.observe(el));

  // process line progress
  const steps = $('#steps');
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) steps.style.setProperty('--p', 1); }), { threshold: .4 }).observe(steps);

  /* ---------------- Bubbles ---------------- */
  if (!reduce) $$('[data-bubbles]').forEach(box => {
    const n = +box.dataset.bubbles;
    for (let i = 0; i < n; i++) {
      const b = document.createElement('span');
      const s = 14 + Math.random() * 70;
      b.className = 'bubble';
      b.style.cssText = `width:${s}px;height:${s}px;left:${Math.random() * 100}%;--dx:${(Math.random() * 80 - 40).toFixed(0)}px;animation-duration:${(12 + Math.random() * 16).toFixed(1)}s;animation-delay:-${(Math.random() * 20).toFixed(1)}s`;
      box.appendChild(b);
    }
  });

  /* ---------------- Card glow follows cursor ---------------- */
  $$('.card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`);
    c.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));

  /* ---------------- Before / After ---------------- */
  const compare = $('#compare'), range = $('#baRange');
  const setPos = v => compare.style.setProperty('--pos', v + '%');
  range.addEventListener('input', () => setPos(range.value));
  // intro hint animation when it comes into view
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (!e.isIntersecting || reduce) return;
    o.disconnect();
    const t0 = performance.now();
    const anim = t => {
      const p = Math.min(1, (t - t0) / 1800);
      const v = 50 + Math.sin(p * Math.PI * 2) * 22 * (1 - p);
      setPos(v); range.value = v;
      if (p < 1) requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }), { threshold: .5 }).observe(compare);

  const imgB = $('#baBefore'), imgA = $('#baAfter');
  const items = $$('.ba__item');
  items.forEach(btn => btn.addEventListener('click', () => {
    if (btn.classList.contains('is-active')) return;
    items.forEach(i => { i.classList.toggle('is-active', i === btn); i.setAttribute('aria-selected', i === btn); });
    const pre = [btn.dataset.before, btn.dataset.after].map(src => new Promise(res => { const im = new Image(); im.onload = im.onerror = res; im.src = src; }));
    compare.classList.add('is-swapping');
    Promise.all([...pre, new Promise(r => setTimeout(r, 250))]).then(() => {
      imgB.src = btn.dataset.before; imgA.src = btn.dataset.after;
      compare.style.setProperty('--ratio', btn.dataset.ratio);
      compare.classList.toggle('is-landscape', btn.dataset.ratio === '4/3');
      setPos(50); range.value = 50;
      compare.classList.remove('is-swapping');
    });
  }));

  /* ---------------- Reviews rail (duplicate for seamless loop) ---------------- */
  $$('[data-rail] .rail__track, .ticker__track').forEach(t => {
    t.innerHTML += t.innerHTML;
    $$('[data-i18n]', t).forEach(n => { if (!nodes.includes(n)) { n.dataset.en = n.dataset.en || n.innerHTML; nodes.push(n); } });
  });
  // re-apply language to the cloned nodes
  if (document.documentElement.lang === 'es') setLang('es');

  /* ---------------- Form ---------------- */
  const form = $('#quoteForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const es = document.documentElement.lang === 'es';
    const msg = [
      es ? 'Hola Cleaning Soluciones, quiero una cotización:' : 'Hi Cleaning Soluciones, I would like a quote:',
      `${es ? 'Nombre' : 'Name'}: ${d.get('name')}`,
      `${es ? 'Teléfono' : 'Phone'}: ${d.get('phone')}`,
      d.get('email') ? `Email: ${d.get('email')}` : '',
      `${es ? 'Servicio' : 'Service'}: ${d.get('service')}`,
      d.get('details') ? `${es ? 'Detalles' : 'Details'}: ${d.get('details')}` : '',
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/14077707272?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(d).toString() }).catch(() => {});
    $('.form__ok', form).hidden = false;
    setTimeout(() => { form.reset(); $('.form__ok', form).hidden = true; }, 6000);
  });

  $('#year').textContent = new Date().getFullYear();
})();
