/* =========================================================
   ARIA CONSULTORÍA — Interacciones + i18n
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Inject Google-review stars (DRY) ---------- */
  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>';
  document.querySelectorAll('.review .stars').forEach(function (el) {
    if (el.textContent.indexOf('{{STARS}}') !== -1 || !el.children.length) {
      el.innerHTML = STAR + STAR + STAR + STAR + STAR;
    }
  });

  /* ---------- Sticky navbar ---------- */
  var navbar = document.getElementById('navbar');
  function onScroll() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
    var st = document.documentElement.scrollTop || document.body.scrollTop;
    var h = (document.documentElement.scrollHeight - document.documentElement.clientHeight) || 1;
    var bar = document.getElementById('scroll-progress');
    if (bar) bar.style.width = (st / h * 100) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Hamburger / mobile menu ---------- */
  var burger = document.getElementById('hamburger');
  var mobile = document.getElementById('mobileMenu');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  if (mobile) {
    mobile.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
        if (burger) burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    var dur = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- Duplicate client marquee for seamless loop ---------- */
  var track = document.getElementById('clientTrack');
  if (track) { track.innerHTML += track.innerHTML; }

  /* ---------- FAQ accordion (servicios.html) ---------- */
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq-item');
      var ans = item.querySelector('.faq-a');
      var open = item.classList.toggle('open');
      ans.style.maxHeight = open ? ans.scrollHeight + 'px' : '0px';
    });
  });

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var note = document.getElementById('formNote');
      var submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.setAttribute('disabled', 'true');

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
        .then(function (response) {
          if (response.ok) {
            if (note) { note.textContent = note.dataset.thanks || note.textContent; note.classList.add('show'); }
            form.reset();
          } else {
            if (note) { note.textContent = 'No se pudo enviar. Escríbenos a ariaconsultoria.es@gmail.com o inténtalo de nuevo.'; note.classList.add('show'); }
            submitBtn.removeAttribute('disabled');
          }
        })
        .catch(function () {
          if (note) { note.textContent = 'No se pudo enviar. Escríbenos a ariaconsultoria.es@gmail.com o inténtalo de nuevo.'; note.classList.add('show'); }
          submitBtn.removeAttribute('disabled');
        });
    });
  }

  /* =======================================================
     i18n — ES / EN / IT
     ======================================================= */
  var I18N = {
    es: {
      nav_home: 'Inicio', nav_services: 'Servicios', nav_about: 'Quiénes Somos',
      nav_cases: 'Casos de Éxito', nav_testimonials: 'Testimonios', nav_contact: 'Contacto',
      nav_cta: 'Agenda una llamada',
      hero_badge: 'Consultoría comercial B2B',
      hero_h1: 'Conectamos tu empresa con <em>tus próximos clientes</em>',
      hero_sub: 'Armamos la estructura del proceso comercial. Generamos leads cualificados, agendamos reuniones y cerramos ventas. Para que tu equipo se enfoque en crecer.',
      hero_cta1: 'Solicita tu diagnóstico gratuito <span class="arrow">→</span>',
      hero_cta2: 'Ver cómo trabajamos',
      hero_stat1: 'empresas confían en nosotros', hero_stat2: 'tres idiomas de trabajo', hero_stat3: 'España · Italia',
      hero_chip: 'reuniones cualificadas de media',
      clients_label: 'Empresas que ya impulsan sus ventas con Aria',
      ps_eyebrow1: 'El reto', ps_eyebrow2: 'La solución',
      ps_h1: '¿Te suena esto?', ps_h2: 'Nosotros lo resolvemos',
      ps_p1: 'Tu equipo invierte más tiempo prospectando que vendiendo.',
      ps_p2: 'Las reuniones que consigues no son con los decision-makers correctos.',
      ps_p3: 'Los leads entran, pero no se convierten en clientes.',
      ps_p4: 'No puedes escalar el proceso comercial sin contratar más gente.',
      ps_p5: 'Pierdes oportunidades por falta de seguimiento sistemático.',
      ps_s1: 'Identificamos y contactamos a tus clientes ideales por ti.',
      ps_s2: 'Agendamos reuniones solo con prospects cualificados.',
      ps_s3: 'Gestionamos el seguimiento hasta el cierre.',
      ps_s4: 'Escalamos sin que tengas que contratar un equipo.',
      ps_s5: 'Medimos cada paso: leads, reuniones y conversiones.',
      srv_eyebrow: 'Servicios', srv_h2: 'Nuestros servicios B2B',
      srv_sub: 'Cubrimos todo el proceso comercial, desde la primera llamada hasta el cierre.',
      srv1_t: 'Prospección y generación de leads<span class="en">Lead Generation</span>',
      srv1_d: 'Identificamos y contactamos sistemáticamente a tus clientes potenciales con herramientas de prospección avanzada. Te entregamos leads cualificados listos para trabajar.',
      srv2_t: 'Agendado de reuniones<span class="en">Appointment Setting</span>',
      srv2_d: 'Conectamos a tu equipo directamente con los decision-makers. Programamos reuniones estratégicas con prospects que ya tienen interés real en tu solución.',
      srv3_t: 'Desarrollo de negocio<span class="en">Business Development</span>',
      srv3_d: 'Diseñamos y ejecutamos estrategias de crecimiento adaptadas a tu mercado, identificando nuevas oportunidades de negocio y alianzas estratégicas.',
      srv4_t: 'Cierre de ventas<span class="en">Sales Closing</span>',
      srv4_d: 'Maximizamos tus conversiones con técnicas avanzadas de negociación y cierre. No solo generamos oportunidades: las transformamos en contratos firmados.',
      srv5_t: 'Asistente virtual comercial<span class="en">Virtual Assistant</span>',
      srv5_d: 'Soporte administrativo y comercial personalizado: gestión de CRM, seguimiento de pipelines, reportes y coordinación de equipos para optimizar tu tiempo.',
      srv_all: 'Ver todos los servicios en detalle <span class="arrow">→</span>',
      met_eyebrow: 'Metodología', met_h2: '¿Cómo trabajamos?',
      met_sub: 'Un proceso claro y medible. Sabes exactamente qué ocurre en cada fase.',
      met1_i: 'Paso 01', met1_t: 'Diagnóstico', met1_d: 'Analizamos tu negocio, mercado y proceso comercial. Identificamos cuellos de botella y oportunidades.',
      met2_i: 'Paso 02', met2_t: 'Estrategia', met2_d: 'Diseñamos un plan personalizado: target ideal, mensajes, canales y KPIs. Nada genérico.',
      met3_i: 'Paso 03', met3_t: 'Ejecución', met3_d: 'Nuestro equipo sale al mercado por ti: prospección, contacto, seguimiento y agenda de reuniones.',
      met4_i: 'Paso 04', met4_t: 'Resultados', met4_d: 'Reportes semanales con métricas reales: leads contactados, tasa de respuesta, reuniones y conversiones.',
      met_cta: 'Empieza con un diagnóstico gratuito <span class="arrow">→</span>',
      cas_eyebrow: 'Casos de éxito', cas_h2: 'Resultados reales para empresas reales',
      cas_sub: 'Una muestra del impacto que generamos en distintos sectores B2B.',
      cas1_c: 'Necesitaban tener un manejo eficiente de la cartera de clientes activas, como así también el seguimiento de oportunidades abiertas.', cas1_m: 'Up-Selling y Cross-Selling',
      cas2_c: 'Buen producto SaaS, pero sin máquina de prospección outbound.', cas2_m: 'leads cualificados por mes',
      cas3_c: 'Pérdida de oportunidades calientes por no tener equipo comercial estructurado.', cas3_m: 'pipeline en un trimestre',
      cas4_c: 'No sabían cómo captar leads y generar oportunidades comerciales.', cas4_m: 'conversión outbound',
      cas_note: 'Resultados orientativos del sector. Datos reales disponibles bajo solicitud.',
      tes_eyebrow: 'Testimonios', tes_h2: 'Lo que dicen nuestros clientes',
      tes_sub: 'Conversaciones reales con los equipos comerciales que confían en Aria.',
      tes1_q: '"En tres meses pasamos de improvisar a tener una agenda llena de reuniones cualificadas."', tes1_r: 'Director Comercial · Levelab',
      tes2_q: '"Por fin hablamos con los decision-makers correctos. El equipo de Aria entiende el B2B técnico."', tes2_r: 'CEO · Kubisoft',
      tes3_q: '"Escalamos la prospección sin contratar a nadie. Los reportes semanales nos dan total visibilidad."', tes3_r: 'Business Dev · Geotec',
      tes4_q: '"El trato es cercano y multilingüe. Trabajamos en español e italiano sin fricción alguna."', tes4_r: 'Sales Lead · Avivvo',
      rev_basis: 'Basado en reseñas verificadas',
      rev1_t: '"Profesionales, directos y orientados a resultados. En el primer mes ya teníamos reuniones cerradas con cuentas que llevábamos meses persiguiendo."', rev1_r: 'Directora Comercial · ISD', rev1_w: 'Hace 2 meses',
      rev2_t: '"Externalizar la prospección con Aria nos permitió penetrar en el mercado español."', rev2_r: 'CEO · Done', rev2_w: 'Hace 1 mes',
      rev3_t: '"Transparencia total con los reportes semanales. Sabemos exactamente qué se está haciendo y qué resultados produce."', rev3_r: 'Co-Founder · Tres Bombillas', rev3_w: 'Hace 3 meses',
      rev4_t: '"Gracias a Aria, aumentamos la conversión de las oportunidades generadas por los SDR\'s."', rev4_r: 'Founder · Wuelga', rev4_w: 'Hace 2 meses',
      rev5_t: '"Trato cercano y muy humano, sin perder rigor. Se nota que les importa el resultado tanto como a nosotros."', rev5_r: 'CEO · Avivvo', rev5_w: 'Hace 4 meses',
      rev6_t: '"Recuperamos el control de nuestro pipeline. Recomiendo Aria a cualquier empresa B2B que quiera escalar sin contratar."', rev6_r: 'CEO · Geotec', rev6_w: 'Hace 1 mes',
      abt_badge: 'Empresa joven, resultados sólidos',
      abt_h2: 'Especialistas en conectar empresas con sus clientes',
      abt_p: 'Aria Consultoría es una consultora comercial B2B con sede en Málaga, especializada en prospección tecnológica, generación de leads y cierre de ventas. Con un enfoque multilingüe (ES · EN · IT), trabajamos con empresas de toda España, Italia y Latinoamérica para escalar sus procesos comerciales sin ampliar su equipo interno.',
      val1_t: 'Innovación', val1_d: 'Prospección tecnológica y herramientas de última generación.',
      val2_t: 'Eficacia', val2_d: 'Foco absoluto en métricas y resultados medibles.',
      val3_t: 'Adaptabilidad', val3_d: 'Estrategias a medida de cada mercado y sector.',
      val4_t: 'Compromiso', val4_d: 'Tu crecimiento es nuestro indicador de éxito.',
      abt_cta: 'Conoce nuestro equipo <span class="arrow">→</span>', abt_tag: 'Málaga · España',
      con_eyebrow: 'Contacto', con_h2: '¿Listo para conseguir más clientes?',
      con_p: 'Agenda una llamada de 20 minutos y te contamos cómo podemos ayudarte. Sin compromisos.',
      form_name: 'Nombre *', form_company: 'Empresa *', form_email: 'Email *', form_phone: 'Teléfono',
      form_need: '¿Qué necesitas?', form_opt1: 'Generación de leads', form_opt2: 'Agendado de reuniones',
      form_opt3: 'Desarrollo de negocio', form_opt4: 'Cierre de ventas', form_opt5: 'Otro',
      form_msg: 'Mensaje', form_consent: 'He leído y acepto la política de privacidad.',
      form_submit: 'Enviar solicitud', form_thanks: 'Gracias. Te contactaremos en menos de 24 horas hábiles.',
      ft_about: 'Consultoría comercial B2B en Málaga. Conectamos empresas con sus próximos clientes mediante prospección, agendado y cierre de ventas.',
      ft_services: 'Servicios', ft_company: 'Empresa', ft_contact: 'Contacto',
      srv1_t2: 'Generación de leads', srv2_t2: 'Agendado de reuniones', srv3_t2: 'Desarrollo de negocio', srv4_t2: 'Cierre de ventas', srv5_t2: 'Asistente virtual',
      ft_legal1: 'Aviso legal', ft_legal2: 'Privacidad', ft_legal3: 'Cookies'
    },
    en: {
      nav_home: 'Home', nav_services: 'Services', nav_about: 'About Us',
      nav_cases: 'Case Studies', nav_testimonials: 'Testimonials', nav_contact: 'Contact',
      nav_cta: 'Book a call',
      hero_badge: 'B2B sales consultancy',
      hero_h1: 'We connect your company with <em>your next clients</em>',
      hero_sub: 'We build the structure of your sales process. We generate qualified leads, set up meetings and close sales. So your team can focus on growing.',
      hero_cta1: 'Request your free assessment <span class="arrow">→</span>',
      hero_cta2: 'See how we work',
      hero_stat1: 'companies trust us', hero_stat2: 'three working languages', hero_stat3: 'Spain · Italy',
      hero_chip: 'qualified meetings on average',
      clients_label: 'Companies already growing their sales with Aria',
      ps_eyebrow1: 'The challenge', ps_eyebrow2: 'The solution',
      ps_h1: 'Sound familiar?', ps_h2: 'We solve it',
      ps_p1: 'Your team spends more time prospecting than selling.',
      ps_p2: 'The meetings you get are not with the right decision-makers.',
      ps_p3: 'Leads come in but don\'t convert into clients.',
      ps_p4: 'You can\'t scale the sales process without hiring more people.',
      ps_p5: 'You lose opportunities for lack of systematic follow-up.',
      ps_s1: 'We identify and contact your ideal clients for you.',
      ps_s2: 'We book meetings only with qualified prospects.',
      ps_s3: 'We manage the follow-up all the way to closing.',
      ps_s4: 'We scale without you having to hire a team.',
      ps_s5: 'We measure every step: leads, meetings and conversions.',
      srv_eyebrow: 'Services', srv_h2: 'Our B2B services',
      srv_sub: 'We cover the entire sales process, from the first call to closing.',
      srv1_t: 'Prospecting & lead generation<span class="en">Lead Generation</span>',
      srv1_d: 'We systematically identify and contact your potential clients with advanced prospecting tools. We deliver qualified leads ready to work.',
      srv2_t: 'Appointment setting<span class="en">Appointment Setting</span>',
      srv2_d: 'We connect your team directly with decision-makers. We schedule strategic meetings with prospects who already have real interest in your solution.',
      srv3_t: 'Business development<span class="en">Business Development</span>',
      srv3_d: 'We design and execute growth strategies tailored to your market, identifying new business opportunities and strategic alliances.',
      srv4_t: 'Sales closing<span class="en">Sales Closing</span>',
      srv4_d: 'We maximize your conversions with advanced negotiation and closing techniques. We don\'t just create opportunities: we turn them into signed contracts.',
      srv5_t: 'Commercial virtual assistant<span class="en">Virtual Assistant</span>',
      srv5_d: 'Personalized administrative and commercial support: CRM management, pipeline tracking, reporting and team coordination to optimize your time.',
      srv_all: 'See all services in detail <span class="arrow">→</span>',
      met_eyebrow: 'Methodology', met_h2: 'How we work',
      met_sub: 'A clear, measurable process. You know exactly what happens at each stage.',
      met1_i: 'Step 01', met1_t: 'Diagnosis', met1_d: 'We analyze your business, market and sales process. We identify bottlenecks and opportunities.',
      met2_i: 'Step 02', met2_t: 'Strategy', met2_d: 'We design a tailored plan: ideal target, messaging, channels and KPIs. Nothing generic.',
      met3_i: 'Step 03', met3_t: 'Execution', met3_d: 'Our team goes to market for you: prospecting, outreach, follow-up and meeting scheduling.',
      met4_i: 'Step 04', met4_t: 'Results', met4_d: 'Weekly reports with real metrics: leads contacted, response rate, meetings and conversions.',
      met_cta: 'Start with a free assessment <span class="arrow">→</span>',
      cas_eyebrow: 'Case studies', cas_h2: 'Real results for real companies',
      cas_sub: 'A sample of the impact we generate across different B2B sectors.',
      cas1_c: 'They needed efficient management of their active client portfolio, as well as follow-up on open opportunities.', cas1_m: 'up-selling and cross-selling',
      cas2_c: 'Great SaaS product, but no outbound prospecting machine.', cas2_m: 'qualified leads per month',
      cas3_c: 'Losing hot opportunities for lack of a structured sales team.', cas3_m: 'pipeline in one quarter',
      cas4_c: 'They didn\'t know how to capture leads and generate sales opportunities.', cas4_m: 'outbound conversion',
      cas_note: 'Indicative sector results. Real data available on request.',
      tes_eyebrow: 'Testimonials', tes_h2: 'What our clients say',
      tes_sub: 'Real conversations with the sales teams that trust Aria.',
      tes1_q: '"In three months we went from improvising to a calendar full of qualified meetings."', tes1_r: 'Sales Director · Levelab',
      tes2_q: '"We finally talk to the right decision-makers. Aria\'s team understands technical B2B."', tes2_r: 'CEO · Kubisoft',
      tes3_q: '"We scaled prospecting without hiring anyone. The weekly reports give us full visibility."', tes3_r: 'Business Dev · Geotec',
      tes4_q: '"The approach is close and multilingual. We work in Spanish and Italian with zero friction."', tes4_r: 'Sales Lead · Avivvo',
      rev_basis: 'Based on verified reviews',
      rev1_t: '"Professional, direct and results-driven. In the first month we already had meetings closed with accounts we\'d chased for months."', rev1_r: 'Sales Director · ISD', rev1_w: '2 months ago',
      rev2_t: '"Outsourcing prospecting to Aria allowed us to break into the Spanish market."', rev2_r: 'CEO · Done', rev2_w: '1 month ago',
      rev3_t: '"Total transparency with the weekly reports. We know exactly what\'s being done and what results it produces."', rev3_r: 'Co-Founder · Tres Bombillas', rev3_w: '3 months ago',
      rev4_t: '"Thanks to Aria, we increased the conversion of the opportunities generated by our SDRs."', rev4_r: 'Founder · Wuelga', rev4_w: '2 months ago',
      rev5_t: '"A close, very human approach without losing rigor. You can tell they care about results as much as we do."', rev5_r: 'CEO · Avivvo', rev5_w: '4 months ago',
      rev6_t: '"We regained control of our pipeline. I recommend Aria to any B2B company that wants to scale without hiring."', rev6_r: 'CEO · Geotec', rev6_w: '1 month ago',
      abt_badge: 'Young company, solid results',
      abt_h2: 'Specialists in connecting companies with their clients',
      abt_p: 'Aria Consultoría is a B2B sales consultancy based in Málaga, specialized in technological prospecting, lead generation and sales closing. With a multilingual approach (ES · EN · IT), we work with companies across Spain, Italy and Latin America to scale their sales processes without expanding their internal team.',
      val1_t: 'Innovation', val1_d: 'Technological prospecting and cutting-edge tools.',
      val2_t: 'Effectiveness', val2_d: 'Absolute focus on metrics and measurable results.',
      val3_t: 'Adaptability', val3_d: 'Strategies tailored to each market and sector.',
      val4_t: 'Commitment', val4_d: 'Your growth is our success metric.',
      abt_cta: 'Meet our team <span class="arrow">→</span>', abt_tag: 'Málaga · Spain',
      con_eyebrow: 'Contact', con_h2: 'Ready to win more clients?',
      con_p: 'Book a 20-minute call and we\'ll tell you how we can help. No commitments.',
      form_name: 'Name *', form_company: 'Company *', form_email: 'Email *', form_phone: 'Phone',
      form_need: 'What do you need?', form_opt1: 'Lead generation', form_opt2: 'Appointment setting',
      form_opt3: 'Business development', form_opt4: 'Sales closing', form_opt5: 'Other',
      form_msg: 'Message', form_consent: 'I have read and accept the privacy policy.',
      form_submit: 'Send request', form_thanks: 'Thank you. We\'ll contact you within 24 business hours.',
      ft_about: 'B2B sales consultancy in Málaga. We connect companies with their next clients through prospecting, appointment setting and sales closing.',
      ft_services: 'Services', ft_company: 'Company', ft_contact: 'Contact',
      srv1_t2: 'Lead generation', srv2_t2: 'Appointment setting', srv3_t2: 'Business development', srv4_t2: 'Sales closing', srv5_t2: 'Virtual assistant',
      ft_legal1: 'Legal notice', ft_legal2: 'Privacy', ft_legal3: 'Cookies'
    },
    it: {
      nav_home: 'Home', nav_services: 'Servizi', nav_about: 'Chi Siamo',
      nav_cases: 'Casi di Successo', nav_testimonials: 'Testimonianze', nav_contact: 'Contatti',
      nav_cta: 'Prenota una chiamata',
      hero_badge: 'Consulenza commerciale B2B',
      hero_h1: 'Colleghiamo la tua azienda con <em>i tuoi prossimi clienti</em>',
      hero_sub: 'Costruiamo la struttura del processo commerciale. Generiamo lead qualificati, fissiamo riunioni e chiudiamo vendite. Così il tuo team può concentrarsi sulla crescita.',
      hero_cta1: 'Richiedi la tua analisi gratuita <span class="arrow">→</span>',
      hero_cta2: 'Scopri come lavoriamo',
      hero_stat1: 'aziende si fidano di noi', hero_stat2: 'tre lingue di lavoro', hero_stat3: 'Spagna · Italia',
      hero_chip: 'riunioni qualificate in media',
      clients_label: 'Aziende che già crescono nelle vendite con Aria',
      ps_eyebrow1: 'La sfida', ps_eyebrow2: 'La soluzione',
      ps_h1: 'Ti suona familiare?', ps_h2: 'Lo risolviamo noi',
      ps_p1: 'Il tuo team passa più tempo a fare prospecting che a vendere.',
      ps_p2: 'Le riunioni che ottieni non sono con i decision-maker giusti.',
      ps_p3: 'I lead arrivano ma non si convertono in clienti.',
      ps_p4: 'Non riesci a scalare il processo commerciale senza assumere altre persone.',
      ps_p5: 'Perdi opportunità per mancanza di follow-up sistematico.',
      ps_s1: 'Identifichiamo e contattiamo i tuoi clienti ideali per te.',
      ps_s2: 'Fissiamo riunioni solo con prospect qualificati.',
      ps_s3: 'Gestiamo il follow-up fino alla chiusura.',
      ps_s4: 'Scaliamo senza che tu debba assumere un team.',
      ps_s5: 'Misuriamo ogni passo: lead, riunioni e conversioni.',
      srv_eyebrow: 'Servizi', srv_h2: 'I nostri servizi B2B',
      srv_sub: 'Copriamo tutto il processo commerciale, dalla prima chiamata alla chiusura.',
      srv1_t: 'Prospecting e generazione lead<span class="en">Lead Generation</span>',
      srv1_d: 'Identifichiamo e contattiamo sistematicamente i tuoi clienti potenziali con strumenti di prospecting avanzati. Ti consegniamo lead qualificati pronti da lavorare.',
      srv2_t: 'Fissaggio appuntamenti<span class="en">Appointment Setting</span>',
      srv2_d: 'Colleghiamo il tuo team direttamente con i decision-maker. Programmiamo riunioni strategiche con prospect che hanno già reale interesse nella tua soluzione.',
      srv3_t: 'Sviluppo commerciale<span class="en">Business Development</span>',
      srv3_d: 'Progettiamo ed eseguiamo strategie di crescita su misura per il tuo mercato, individuando nuove opportunità di business e alleanze strategiche.',
      srv4_t: 'Chiusura delle vendite<span class="en">Sales Closing</span>',
      srv4_d: 'Massimizziamo le conversioni con tecniche avanzate di negoziazione e chiusura. Non generiamo solo opportunità: le trasformiamo in contratti firmati.',
      srv5_t: 'Assistente virtuale commerciale<span class="en">Virtual Assistant</span>',
      srv5_d: 'Supporto amministrativo e commerciale personalizzato: gestione CRM, monitoraggio pipeline, report e coordinamento dei team per ottimizzare il tuo tempo.',
      srv_all: 'Vedi tutti i servizi in dettaglio <span class="arrow">→</span>',
      met_eyebrow: 'Metodologia', met_h2: 'Come lavoriamo',
      met_sub: 'Un processo chiaro e misurabile. Sai esattamente cosa succede in ogni fase.',
      met1_i: 'Fase 01', met1_t: 'Diagnosi', met1_d: 'Analizziamo la tua azienda, il mercato e il processo commerciale. Individuiamo colli di bottiglia e opportunità.',
      met2_i: 'Fase 02', met2_t: 'Strategia', met2_d: 'Progettiamo un piano personalizzato: target ideale, messaggi, canali e KPI. Niente di generico.',
      met3_i: 'Fase 03', met3_t: 'Esecuzione', met3_d: 'Il nostro team va sul mercato per te: prospecting, contatto, follow-up e agenda delle riunioni.',
      met4_i: 'Fase 04', met4_t: 'Risultati', met4_d: 'Report settimanali con metriche reali: lead contattati, tasso di risposta, riunioni e conversioni.',
      met_cta: 'Inizia con un\'analisi gratuita <span class="arrow">→</span>',
      cas_eyebrow: 'Casi di successo', cas_h2: 'Risultati reali per aziende reali',
      cas_sub: 'Un esempio dell\'impatto che generiamo in diversi settori B2B.',
      cas1_c: 'Avevano bisogno di gestire in modo efficiente il portafoglio clienti attivi e di seguire le opportunità aperte.', cas1_m: 'up-selling e cross-selling',
      cas2_c: 'Ottimo prodotto SaaS, ma senza una macchina di prospecting outbound.', cas2_m: 'lead qualificati al mese',
      cas3_c: 'Perdita di opportunità calde per mancanza di un team commerciale strutturato.', cas3_m: 'pipeline in un trimestre',
      cas4_c: 'Non sapevano come acquisire lead e generare opportunità commerciali.', cas4_m: 'conversione outbound',
      cas_note: 'Risultati indicativi del settore. Dati reali disponibili su richiesta.',
      tes_eyebrow: 'Testimonianze', tes_h2: 'Cosa dicono i nostri clienti',
      tes_sub: 'Conversazioni reali con i team commerciali che si fidano di Aria.',
      tes1_q: '"In tre mesi siamo passati dall\'improvvisare a un\'agenda piena di riunioni qualificate."', tes1_r: 'Direttore Commerciale · Levelab',
      tes2_q: '"Finalmente parliamo con i decision-maker giusti. Il team di Aria capisce il B2B tecnico."', tes2_r: 'CEO · Kubisoft',
      tes3_q: '"Abbiamo scalato il prospecting senza assumere nessuno. I report settimanali ci danno piena visibilità."', tes3_r: 'Business Dev · Geotec',
      tes4_q: '"L\'approccio è vicino e multilingue. Lavoriamo in spagnolo e italiano senza alcun attrito."', tes4_r: 'Sales Lead · Avivvo',
      rev_basis: 'Basato su recensioni verificate',
      rev1_t: '"Professionali, diretti e orientati ai risultati. Nel primo mese avevamo già chiuso riunioni con account che inseguivamo da mesi."', rev1_r: 'Direttore Commerciale · ISD', rev1_w: '2 mesi fa',
      rev2_t: '"Esternalizzare il prospecting con Aria ci ha permesso di entrare nel mercato spagnolo."', rev2_r: 'CEO · Done', rev2_w: '1 mese fa',
      rev3_t: '"Totale trasparenza con i report settimanali. Sappiamo esattamente cosa si fa e quali risultati produce."', rev3_r: 'Co-Founder · Tres Bombillas', rev3_w: '3 mesi fa',
      rev4_t: '"Grazie ad Aria, abbiamo aumentato la conversione delle opportunità generate dai nostri SDR."', rev4_r: 'Founder · Wuelga', rev4_w: '2 mesi fa',
      rev5_t: '"Approccio vicino e molto umano, senza perdere rigore. Si vede che tengono al risultato quanto noi."', rev5_r: 'CEO · Avivvo', rev5_w: '4 mesi fa',
      rev6_t: '"Abbiamo ripreso il controllo della pipeline. Consiglio Aria a qualsiasi azienda B2B che vuole scalare senza assumere."', rev6_r: 'CEO · Geotec', rev6_w: '1 mese fa',
      abt_badge: 'Azienda giovane, risultati solidi',
      abt_h2: 'Specialisti nel collegare le aziende con i loro clienti',
      abt_p: 'Aria Consultoría è una società di consulenza commerciale B2B con sede a Málaga, specializzata in prospecting tecnologico, generazione di lead e chiusura delle vendite. Con un approccio multilingue (ES · EN · IT), lavoriamo con aziende in tutta la Spagna, l\'Italia e l\'America Latina per scalare i loro processi commerciali senza ampliare il team interno.',
      val1_t: 'Innovazione', val1_d: 'Prospecting tecnologico e strumenti all\'avanguardia.',
      val2_t: 'Efficacia', val2_d: 'Focus assoluto su metriche e risultati misurabili.',
      val3_t: 'Adattabilità', val3_d: 'Strategie su misura per ogni mercato e settore.',
      val4_t: 'Impegno', val4_d: 'La tua crescita è il nostro indicatore di successo.',
      abt_cta: 'Conosci il nostro team <span class="arrow">→</span>', abt_tag: 'Málaga · Spagna',
      con_eyebrow: 'Contatti', con_h2: 'Pronto a conquistare più clienti?',
      con_p: 'Prenota una chiamata di 20 minuti e ti diciamo come possiamo aiutarti. Senza impegno.',
      form_name: 'Nome *', form_company: 'Azienda *', form_email: 'Email *', form_phone: 'Telefono',
      form_need: 'Di cosa hai bisogno?', form_opt1: 'Generazione di lead', form_opt2: 'Fissaggio appuntamenti',
      form_opt3: 'Sviluppo commerciale', form_opt4: 'Chiusura vendite', form_opt5: 'Altro',
      form_msg: 'Messaggio', form_consent: 'Ho letto e accetto l\'informativa sulla privacy.',
      form_submit: 'Invia richiesta', form_thanks: 'Grazie. Ti contatteremo entro 24 ore lavorative.',
      ft_about: 'Consulenza commerciale B2B a Málaga. Colleghiamo le aziende con i loro prossimi clienti tramite prospecting, fissaggio appuntamenti e chiusura vendite.',
      ft_services: 'Servizi', ft_company: 'Azienda', ft_contact: 'Contatti',
      srv1_t2: 'Generazione di lead', srv2_t2: 'Fissaggio appuntamenti', srv3_t2: 'Sviluppo commerciale', srv4_t2: 'Chiusura vendite', srv5_t2: 'Assistente virtuale',
      ft_legal1: 'Note legali', ft_legal2: 'Privacy', ft_legal3: 'Cookie'
    }
  };

  var LANG_LABEL = { es: 'es', en: 'en', it: 'it' };

  function setLang(lang) {
    var dict = I18N[lang];
    if (!dict) return;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.innerHTML = dict[key];
    });
    document.documentElement.setAttribute('lang', LANG_LABEL[lang]);
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    try { localStorage.setItem('aria-lang', lang); } catch (e) {}
  }

  document.querySelectorAll('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  var saved = 'es';
  try { saved = localStorage.getItem('aria-lang') || 'es'; } catch (e) {}
  if (saved !== 'es') setLang(saved);

})();
