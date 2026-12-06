/* Núcleo de la web: utilidades, componentes comunes, enrutado e Inicio, Fichas y Teoría. */
(function () {
  'use strict';
  const DB = window.DB, CT = window.CONTENIDO;
  const APP = window.APP = {};

  /* ---------- Utilidades ---------- */
  function h(tag, attrs, ...hijos) {
    const n = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'class') n.className = v;
        else if (k === 'html') n.innerHTML = v;
        else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
        else if (k === 'style' && typeof v === 'object') Object.assign(n.style, v);
        else n.setAttribute(k, v === true ? '' : v);
      }
    }
    agregar(n, hijos);
    return n;
  }
  function agregar(n, hijos) {
    hijos.forEach((c) => {
      if (c == null || c === false) return;
      if (Array.isArray(c)) agregar(n, c);
      else if (c instanceof Node) n.appendChild(c);
      else n.appendChild(document.createTextNode(String(c)));
    });
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }
  /* Texto propio con **negritas** (solo para el contenido del grupo, nunca para datos del Excel). */
  function md(s, tag) { return h(tag || 'span', { html: esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') }); }
  function mdP(s) { return md(s, 'p'); }
  function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  APP.h = h; APP.md = md; APP.mdP = mdP; APP.norm = norm; APP.esc = esc;

  /* ---------- Datos ---------- */
  const porId = {}; DB.juegos.forEach((j) => { porId[j.id] = j; });
  const practicas = {}; DB.practicas.forEach((p) => { practicas[p.id] = p; });
  APP.porId = porId; APP.practicas = practicas;
  APP.seis = CT.seis.map((s, i) => Object.assign({ n: i + 1, j: porId[s.id] }, s));
  APP.grupoNombre = (g) => DB.grupos[g].nombre;
  APP.procedencia = function (j) {
    const p = practicas[j.practica];
    let t = p.tipo;
    if (p.tipo === 'Práctica de deporte') t = 'Práctica de ' + p.deporte.toLowerCase();
    else if (p.deporte) t = p.tipo + ': ' + p.deporte.toLowerCase();
    return t + (p.grupo === 'U' ? '' : ', ' + DB.grupos[p.grupo].nombre);
  };
  APP.claseModelo = function (etq) {
    const e = norm(etq);
    if (e.includes('estructural')) return 'tm-estructural';
    if (e.includes('comprensivo')) return 'tm-comprensivo';
    if (e.includes('vertical')) return 'tm-vertical';
    return 'tm-transversal';
  };

  /* ---------- Componentes ---------- */
  function medidor(tipo, valor, grande) {
    const pips = h('span', { class: 'pips', 'aria-hidden': 'true' });
    for (let i = 1; i <= 5; i++) pips.appendChild(h('span', { class: 'pip' + (i <= valor ? ' on' : '') }));
    return h('div', { class: 'medidor ' + tipo + (grande ? ' grande' : ''), role: 'img', 'aria-label': (tipo === 'cuerpo' ? 'Complejidad física ' : 'Complejidad cognitiva ') + valor + ' de 5' },
      h('span', { class: 'etq' }, tipo === 'cuerpo' ? 'Física' : 'Cognitiva'), pips, h('span', { class: 'num' }, String(valor)));
  }
  APP.medidor = medidor;

  function imagenJuego(j, clase, alt, lazy) {
    if (!j.imagenes || !j.imagenes.length) return h('div', { class: 'miniatura vacia' }, 'Sin imagen en el Excel');
    const im = j.imagenes[0];
    return h('img', { src: im.src, width: im.w, height: im.h, alt: alt != null ? alt : ('Esquema del juego «' + j.nombre + '» tomado del Excel'), loading: lazy ? 'lazy' : 'eager', class: clase || '' });
  }
  APP.imagenJuego = imagenJuego;

  function chips(lista) { return h('ul', { class: 'chips' }, lista.filter(Boolean).map((c) => h('li', { class: 'chip' + (c.clase ? ' ' + c.clase : '') }, c.t || c))); }
  APP.chips = chips;

  function seccion(id, titulo, intro, contenido, clase) {
    return h('section', { class: 'seccion ' + (clase || ''), id: id, 'aria-labelledby': id + '-t' },
      h('div', { class: 'contenedor' },
        h('header', { class: 'seccion-cabecera' }, h('h2', { id: id + '-t' }, titulo), intro ? md(intro, 'p') : null),
        contenido));
  }
  APP.seccion = seccion;

  /* Líneas de pista de balonmano para el fondo de la portada */
  function lineasPista() {
    const s = '<svg class="lineas-pista" viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<g fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="3">' +
      '<rect x="40" y="40" width="1520" height="720" rx="2"/>' +
      '<line x1="800" y1="40" x2="800" y2="760"/>' +
      '<circle cx="800" cy="400" r="110"/>' +
      '<path d="M40 175 A 225 225 0 0 1 265 400 A 225 225 0 0 1 40 625"/>' +
      '<path d="M1560 175 A 225 225 0 0 0 1335 400 A 225 225 0 0 0 1560 625"/>' +
      '<path d="M40 85 A 330 330 0 0 1 370 400 A 330 330 0 0 1 40 715" stroke-dasharray="18 14"/>' +
      '<path d="M1560 85 A 330 330 0 0 0 1230 400 A 330 330 0 0 0 1560 715" stroke-dasharray="18 14"/>' +
      '</g></svg>';
    const d = h('div', { html: s });
    return d.firstChild;
  }
  APP.lineasPista = lineasPista;

  /* Escalera de los seis juegos: la altura de cada estación depende de la suma de sus dos valoraciones */
  function escalera(opts) {
    opts = opts || {};
    const cont = h('div', { class: 'escalera', role: 'list', 'aria-label': 'Progresión de los seis juegos, de menos a más complejo' });
    const svgCaja = h('div', { 'aria-hidden': 'true' });
    cont.appendChild(svgCaja);
    const xs = [9, 25.5, 42, 58, 74.5, 91];
    const estaciones = APP.seis.map((s, i) => {
      const a = h('a', { class: 'estacion' + (opts.animar ? ' aparece' : ''), href: opts.enlace ? opts.enlace(s) : '#/juego/' + s.n, role: 'listitem',
        style: { left: xs[i] + '%', animationDelay: opts.animar ? (0.35 + i * 0.17) + 's' : null },
        'aria-label': `Juego ${s.n}: ${s.j.nombre}. ${s.rol}. Física ${s.f}, cognitiva ${s.c}.` },
        h('span', { class: 'dorsal', 'aria-hidden': 'true' }, String(s.n)),
        h('span', {}, h('span', { class: 'nombre' }, s.j.nombre), h('span', { class: 'rol' }, s.rol)),
        h('span', { class: 'medidores' }, medidor('cuerpo', s.f), medidor('mente', s.c)));
      if (opts.animar) a.addEventListener('animationend', () => a.classList.remove('aparece'), { once: true });
      cont.appendChild(a);
      return a;
    });
    function colocar() {
      if (window.matchMedia('(max-width: 900px)').matches) { cont.style.height = ''; return; }
      if (opts.ajustarAlto) {
        const arriba = cont.getBoundingClientRect().top + window.scrollY;
        const disponible = window.innerHeight - arriba - 22;
        cont.style.height = Math.max(360, Math.min(540, disponible)) + 'px';
      }
      const W = cont.clientWidth, H = cont.clientHeight;
      if (!W) return;
      const altoCarta = Math.max(...estaciones.map((e) => e.offsetHeight)) || 120;
      const minS = 3, maxS = 10;
      const tops = APP.seis.map((s) => (H - altoCarta - 4) * (1 - (s.f + s.c - minS) / (maxS - minS)));
      estaciones.forEach((e, i) => { e.style.top = tops[i] + 'px'; });
      const pts = APP.seis.map((s, i) => [W * xs[i] / 100, tops[i] + altoCarta * 0.5]);
      let d = `M${pts[0][0]},${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) d += ` H${pts[i][0]} V${pts[i][1]}`;
      d += ` H${pts[pts.length - 1][0] + 40}`;
      svgCaja.innerHTML = `<svg class="trazo" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><path class="camino" d="${d}"/></svg>`;
      const path = svgCaja.querySelector('path');
      if (opts.animar && !cont.dataset.dibujado) {
        const L = path.getTotalLength();
        path.style.setProperty('--largo', L);
        path.classList.add('dibujar');
        cont.dataset.dibujado = '1';
      }
    }
    cont._colocar = colocar;
    requestAnimationFrame(() => requestAnimationFrame(colocar));
    APP.alRedimensionar(colocar, cont);
    return cont;
  }
  APP.escalera = escalera;

  /* Redibujado al cambiar el tamaño de la ventana */
  let redims = [];
  APP.alRedimensionar = function (fn, nodo) { redims.push({ fn, nodo }); };
  let tRes;
  window.addEventListener('resize', () => {
    clearTimeout(tRes);
    tRes = setTimeout(() => {
      redims = redims.filter((r) => document.body.contains(r.nodo));
      redims.forEach((r) => r.fn());
    }, 150);
  });

  /* Figura con gráfico, tabla de datos y lectura */
  function figura(o) {
    const cont = h('div', { class: 'grafico' });
    const tablaCaja = h('div', { hidden: true });
    let tabla = null;
    const boton = h('button', { class: 'boton-tabla', type: 'button', 'aria-expanded': 'false', onclick: () => {
      const abierto = tablaCaja.hidden;
      tablaCaja.hidden = !abierto;
      boton.setAttribute('aria-expanded', String(abierto));
      boton.textContent = abierto ? 'Ocultar tabla' : 'Ver tabla de datos';
    } }, 'Ver tabla de datos');
    const fig = h('figure', { class: 'figura' + (o.ancho ? ' ancho' : ''), id: o.id || null },
      h('header', {}, h('h3', {}, o.num ? h('span', { class: 'num-grafico' }, o.num + '.') : null, o.titulo), o.sub ? h('p', {}, o.sub) : null),
      o.leyenda || null, cont,
      h('div', { class: 'acciones-fig' }, boton), tablaCaja,
      o.lectura ? h('p', { class: 'lectura' }, h('b', {}, 'Lectura: '), o.lectura) : null);
    function dibujar() {
      tabla = o.dibujar(cont);
      tablaCaja.innerHTML = '';
      if (tabla) {
        tablaCaja.appendChild(h('table', { class: 'tabla-datos' },
          h('thead', {}, h('tr', {}, tabla.cabeceras.map((c, i) => h('th', { class: i > 0 && i < tabla.cabeceras.length ? 'num' : '' }, c)))),
          h('tbody', {}, tabla.filas.map((f) => h('tr', {}, f.map((c, i) => h('td', { class: i > 0 && /^[\d.,\s%n=]+$/.test(c) ? 'num' : '' }, c)))))));
      }
    }
    requestAnimationFrame(dibujar);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (document.body.contains(fig)) dibujar(); });
    APP.alRedimensionar(dibujar, fig);
    return fig;
  }
  APP.figura = figura;

  function leyenda(items) {
    return h('div', { class: 'ley' }, items.map((it) => h('span', {}, h('i', { class: it.linea ? 'linea' : '', style: { background: it.color } }), it.t)));
  }
  APP.leyenda = leyenda;

  /* Gráfico de la progresión (física y cognitiva) */
  function graficoProgresion(extra) {
    return figura(Object.assign({
      titulo: 'Complejidad física y cognitiva a lo largo de la secuencia',
      sub: 'Valoración pedagógica del grupo (1 a 5) de cada juego, en el orden de la progresión.',
      leyenda: leyenda([{ t: 'Física (cuerpo)', color: G.colores.cuerpo, linea: true }, { t: 'Cognitiva (mente)', color: G.colores.mente, linea: true }]),
      dibujar: (c) => G.lineas(c, {
        titulo: 'Complejidad física y cognitiva de los seis juegos',
        x: APP.seis.map((s) => s.n + '\n' + s.j.nombre.replace('Juego de los 10 pases', '10 pases').replace('Los cuatro castillos', 'Cuatro castillos')),
        series: [{ nombre: 'Física', color: G.colores.cuerpo, valores: APP.seis.map((s) => s.f) }, { nombre: 'Cognitiva', color: G.colores.mente, valores: APP.seis.map((s) => s.c) }],
        min: 0, max: 5, alto: 300, columna: 'Juego', ejeY: 'Nivel (1-5)', etiquetasX2: true,
        anchoLogico: extra && extra.anchoLogico, altoMax: extra && extra.altoMax
      }),
      lectura: CT.comparativa.regla
    }, extra || {}));
  }
  APP.graficoProgresion = graficoProgresion;

  /* ---------- Enrutado ---------- */
  const app = document.getElementById('app');
  const rutas = {};
  APP.ruta = (nombre, fn) => { rutas[nombre] = fn; };
  APP.configurarRuta = (nombre, conf) => { if (rutas[nombre]) Object.assign(rutas[nombre], conf); };
  let rutaAnterior = '#/';
  APP.rutaAnterior = () => rutaAnterior;

  function marcarNav(nombre) {
    document.querySelectorAll('.nav a').forEach((a) => {
      if (a.dataset.ruta === nombre) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  function leerHash() {
    const hash = location.hash || '#/';
    const sinAlmohadilla = hash.replace(/^#\/?/, '');
    const corte = sinAlmohadilla.indexOf('#');
    const ruta = corte >= 0 ? sinAlmohadilla.slice(0, corte) : sinAlmohadilla;
    const ancla = corte >= 0 ? sinAlmohadilla.slice(corte + 1) : '';
    const partes = ruta.split('/').filter((x, i) => i === 0 || x !== '');
    return { hash, nombre: partes[0] || 'inicio', params: partes.slice(1), ancla };
  }
  APP.ancla = () => leerHash().ancla;
  function navegar() {
    const r = leerHash();
    if (r.nombre === 'expo') {
      if (!app.hasChildNodes()) pintar('inicio', []);
      APP.abrirExpo(parseInt(r.params[0], 10) || 1);
      return;
    }
    if (APP.expoAbierta && APP.expoAbierta()) APP.cerrarExpo(true);
    rutaAnterior = r.hash;
    pintar(r.nombre, r.params);
  }
  function pintar(nombre, params) {
    if (!rutas[nombre]) nombre = 'inicio';
    const fn = rutas[nombre];
    const clave = nombre + '/' + params.join('/');
    const ya = app.dataset.vista === nombre && (nombre === 'catalogo' || app.dataset.clave === clave);
    /* Una ficha abierta del catálogo se cierra al ir a otra parte de la web */
    if (!(nombre === 'catalogo' && params.length)) document.querySelectorAll('dialog[open]').forEach((d) => d.close());
    if (!ya) {
      app.innerHTML = '';
      app.appendChild(fn(params));
      app.dataset.vista = nombre;
      window.scrollTo(0, 0);
      const t = app.querySelector('h1');
      if (t && nombre !== 'inicio') { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
    }
    app.dataset.clave = clave;
    const ancla = APP.ancla();
    if (ancla) { const n = document.getElementById(ancla); if (n) setTimeout(() => n.scrollIntoView(), ya ? 0 : 40); }
    if (rutas[nombre] && rutas[nombre].despues) rutas[nombre].despues(params);
    marcarNav(rutas[nombre] ? nombre : 'inicio');
    document.title = (rutas[nombre] && rutas[nombre].titulo ? rutas[nombre].titulo + ' | ' : '') + CT.meta.titulo;
    document.querySelector('.nav').classList.remove('abierta');
    G.ocultarTip();
  }
  window.addEventListener('hashchange', navegar);
  document.addEventListener('DOMContentLoaded', () => {
    const bm = document.querySelector('.boton-menu');
    bm.addEventListener('click', () => {
      const nav = document.querySelector('.nav');
      nav.classList.toggle('abierta');
      bm.setAttribute('aria-expanded', nav.classList.contains('abierta'));
    });
    const autores = CT.meta.autores ? ' Presentado por ' + CT.meta.autores + '.' : '';
    document.getElementById('pie-texto').textContent = `${CT.meta.asignatura}, ${CT.meta.curso}. ${CT.meta.universidad}.${autores}`;
    navegar();
  });

  /* =====================================================
     INICIO: la progresión como hilo de la exposición
     ===================================================== */
  function portada() {
    const pp = CT.puntoDePartida;
    const esc = escalera({ animar: true, ajustarAlto: true });
    esc.appendChild(h('div', { class: 'leyenda-escalas' },
      h('div', { class: 'fila' }, h('span', { class: 'clave cuerpo' }), h('p', {}, h('strong', {}, 'Física: '), 'coordinación, intensidad y dificultad de los movimientos (1-5).')),
      h('div', { class: 'fila' }, h('span', { class: 'clave mente' }), h('p', {}, h('strong', {}, 'Cognitiva: '), 'estímulos, decisiones, normas y anticipación (1-5).')),
      h('p', { class: 'regla' }, md(pp.regla))));
    return h('section', { class: 'portada sobre-pista', 'aria-labelledby': 'titulo-portada' },
      lineasPista(),
      h('div', { class: 'contenedor' },
        h('div', { class: 'portada-cabecera' },
          h('div', {},
            h('h1', { id: 'titulo-portada' }, CT.meta.titulo),
            h('p', { class: 'subtitulo' }, CT.meta.subtitulo + '.'),
            h('p', { class: 'contexto' }, CT.meta.destinatarios + '. ' + CT.meta.asignatura + ', ' + CT.meta.curso + '.' + (CT.meta.autores ? ' ' + CT.meta.autores + '.' : ''))),
          h('div', { class: 'acciones' },
            h('a', { class: 'boton claro', href: '#/expo/1' }, 'Empezar la exposición'),
            h('a', { class: 'boton borde-blanco', href: '#/#paso-a-paso' }, 'Ver la progresión paso a paso'))),
        esc));
  }

  function puntoDePartida() {
    const pp = CT.puntoDePartida, es = CT.escalas;
    return seccion('partida', 'Punto de partida', pp.meta, [
      h('div', { class: 'rejilla-4 aprendizajes' }, pp.aprendizajes.map((a) => h('div', { class: 'tarjeta aprendizaje' }, h('h4', {}, a.t), h('p', {}, a.d)))),
      h('div', { class: 'rejilla-2', style: { marginTop: '24px' } },
        h('div', {},
          h('div', { class: 'destacado' }, mdP(pp.grupo)),
          h('div', { style: { marginTop: '14px' } }, mdP(pp.apoyo), h('div', { class: 'aviso' }, mdP(pp.aviso)))),
        h('div', { class: 'tarjeta' },
          h('h3', {}, 'Cómo leemos las dos escalas'),
          h('table', { class: 'escalas-tabla' },
            h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, h('span', { class: 'clave cuerpo' }), ' Física'), h('th', {}, h('span', { class: 'clave mente' }), ' Cognitiva'))),
            h('tbody', {}, es.fisica.map((f, i) => h('tr', {}, h('td', { class: 'n' }, String(i + 1)), h('td', {}, f), h('td', {}, es.cognitiva[i])))))))
    ], 'blanca');
  }

  function mapaModelos(enlaceFn) {
    return h('div', { class: 'mapa-modelos' }, APP.seis.map((s) => h('a', { class: 'celda', href: enlaceFn ? enlaceFn(s) : '#/juego/' + s.n },
      h('span', { class: 'dorsal' }, String(s.n)), h('b', {}, s.j.nombre),
      h('span', { class: 'tipo-modelo ' + APP.claseModelo(s.modelo.etiqueta) }, s.modelo.etiqueta),
      h('span', { class: 'nota' }, s.modelo.variante))));
  }
  APP.mapaModelos = mapaModelos;

  function columnaModelo(m, clase) {
    return h('article', { class: 'modelo-col ' + clase },
      h('header', {}, h('h3', {}, m.nombre), h('p', {}, m.idea)),
      m.variantes.map((v) => h('div', { class: 'variante-modelo' },
        h('h4', {}, v.nombre), h('p', {}, v.cita),
        h('ol', { class: 'pasos-flecha' }, v.pasos.map((p) => h('li', {}, p))),
        v.pasosNota ? h('p', { class: 'nota', style: { fontStyle: 'italic' } }, v.pasosNota) : null,
        h('p', { class: 'nota' }, v.rasgos))),
      h('div', { class: 'variante-modelo' }, h('p', { class: 'nota' }, h('strong', {}, 'Objetivo: '), m.objetivo, ' ', h('strong', {}, 'Riesgo: '), m.riesgo)));
  }
  APP.columnaModelo = columnaModelo;

  function tablaComparativaModelos() {
    return h('div', { class: 'envoltura-tabla' }, h('table', { class: 'tabla-comparativa' },
      h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Vertical'), h('th', {}, 'Horizontal'))),
      h('tbody', {}, CT.modelos.comparativa.map((f) => h('tr', {}, h('th', { scope: 'row' }, f[0]), h('td', {}, f[1]), h('td', {}, f[2]))))));
  }
  APP.tablaComparativaModelos = tablaComparativaModelos;

  function marcoMetodologico() {
    const m = CT.modelos;
    return seccion('marco', 'Marco metodológico: modelos vertical y horizontal', m.intro, [
      h('div', { class: 'modelos-dos' }, columnaModelo(m.vertical, 'vertical'), columnaModelo(m.horizontal, 'horizontal')),
      h('div', { class: 'seis-en-modelos' },
        h('h3', {}, 'Dónde se sitúa cada uno de nuestros seis juegos'),
        mapaModelos(),
        h('div', { class: 'destacado', style: { marginTop: '14px' } }, mdP(m.hibrido))),
      h('div', { class: 'rejilla-2', style: { marginTop: '26px' } },
        h('div', {}, h('h3', {}, 'Comparación rápida'), tablaComparativaModelos()),
        h('div', {},
          h('h3', {}, 'Comprensión táctica y dominio técnico'),
          h('div', { class: 'tarjeta' }, mdP(m.tacticaVsTecnica.tactica), mdP(m.tacticaVsTecnica.tecnica), h('p', { class: 'nota' }, m.tacticaVsTecnica.nota)),
          h('div', { class: 'no-confundir', style: { marginTop: '14px' } },
            h('h4', {}, 'No confundir con la transferencia'),
            mdP(CT.transferencia.noConfundir),
            h('p', {}, h('a', { href: '#/teoria#transferencia' }, 'Tipos de transferencia y el ejemplo de las caídas de judo')))))
    ]);
  }

  function cicloPI(compacto) {
    const pr = CT.procesamiento;
    const cortos = ['Capta e interpreta lo que pasa.', 'Elige la respuesta entre las posibles.', 'Organiza y realiza el movimiento.'];
    const est = h('div', { class: 'eslabon' }, h('span', { class: 'letra' }, '→'), h('h4', {}, 'Estímulos'), h('p', {}, compacto ? 'Señal, compañero, rival, móvil.' : 'Lo que ocurre en el juego: una señal, un compañero, un rival, el móvil.'));
    const mecs = pr.mecanismos.slice(0, 3).map((m, i) => h('div', { class: 'eslabon' }, h('span', { class: 'letra' }, m.id), h('h4', {}, m.nombre), h('p', {}, compacto ? cortos[i] : m.d)));
    const resp = h('div', { class: 'eslabon' }, h('span', { class: 'letra' }, '✓'), h('h4', {}, 'Respuesta motriz'), h('p', {}, compacto ? 'El pase, la esquiva, el lanzamiento.' : 'El pase, la esquiva, el lanzamiento… y su resultado.'));
    return [
      h('div', { class: 'ciclo' + (compacto ? ' compacto' : '') }, est, mecs, resp),
      h('div', { class: 'retorno' },
        h('span', { html: '<svg width="44" height="22" viewBox="0 0 44 22" aria-hidden="true"><path d="M40 4 V14 H6" fill="none" stroke="#0d5a99" stroke-width="2.5"/><path d="M11 9 L5 14 L11 19" fill="none" stroke="#0d5a99" stroke-width="2.5"/></svg>' }),
        md('**Feedback**: ' + pr.mecanismos[3].d + ' Interno (sensaciones del propio cuerpo) y externo (resultado, docente, compañeros, marcador).'))
    ];
  }
  APP.cicloPI = cicloPI;

  function matrizPI() {
    const tonos = ['#eef4fa', '#cce3fd', '#9dc8f7', '#6aabf1', '#2370cd', '#0e3d7e'];
    const celda = (v) => h('td', { style: { background: tonos[v], color: v >= 4 ? '#fff' : '#10233a' }, title: 'Nivel ' + v }, String(v));
    return h('div', { class: 'envoltura-tabla', style: { padding: '8px' } }, h('table', { class: 'matriz-pi' },
      h('caption', { class: 'sr-only' }, 'Nivel de exigencia de cada mecanismo en los seis juegos'),
      h('thead', {}, h('tr', {}, h('th', {}, 'Juego'), h('th', {}, 'Perceptivo'), h('th', {}, 'Decisión'), h('th', {}, 'Efector'))),
      h('tbody', {}, APP.seis.map((s) => h('tr', {}, h('th', { scope: 'row' }, s.n + '. ' + s.j.nombre), celda(s.pi.niveles.P), celda(s.pi.niveles.D), celda(s.pi.niveles.E))))));
  }
  APP.matrizPI = matrizPI;

  function procesamiento() {
    const pr = CT.procesamiento;
    return seccion('procesamiento', 'Procesamiento de la información', pr.intro, [
      cicloPI(),
      h('div', { class: 'rejilla-2' },
        h('div', {},
          h('h3', {}, 'Qué analizamos en cada mecanismo'),
          h('div', { class: 'rejilla-2' }, pr.mecanismos.map((m) => h('div', { class: 'tarjeta' }, h('h4', {}, m.nombre), h('ul', { class: 'lista-limpia nota' }, m.factores.map((f) => h('li', {}, f))))))),
        h('div', {},
          h('h3', {}, 'Cómo sube la exigencia de un juego a otro'),
          matrizPI(),
          h('p', { style: { marginTop: '12px' } }, md(pr.progresion)),
          h('div', { class: 'no-confundir' }, h('h4', {}, 'No confundir con las fases de la sesión'), mdP(pr.noConfundir))))
    ], 'blanca');
  }

  function cadenaPI(s, corto) {
    const pi = s.pi;
    const src = corto ? s.corto : pi;
    return h('div', { class: 'cadena-pi' },
      [['P', 'Percibe'], ['D', 'Decide'], ['E', 'Ejecuta'], ['F', 'Feedback']].map(([k, t]) => h('div', { class: 'paso' }, h('b', {}, t), src[k])));
  }
  APP.cadenaPI = cadenaPI;

  function bloqueJuego(s, i) {
    const j = s.j;
    const siguiente = APP.seis[i + 1];
    return h('article', { class: 'bloque-juego' + (i % 2 ? ' par' : ''), id: 'juego-' + s.n, 'aria-labelledby': 'bj-' + s.n },
      h('div', { class: 'lado-imagen' },
        h('figure', {}, h('div', { class: 'marco-imagen' }, imagenJuego(j)),
          h('figcaption', { class: 'pie-imagen' }, 'Esquema del Excel. ', APP.procedencia(j) + '.')),
        h('dl', { class: 'lista-datos', style: { marginTop: '16px', fontSize: '0.95rem' } },
          h('dt', {}, 'Participantes'), h('dd', {}, j.participantes),
          h('dt', {}, 'Espacio'), h('dd', {}, j.espacio),
          h('dt', {}, 'Edad'), h('dd', {}, j.edad === '-' ? 'No indicada en el Excel' : j.edad),
          h('dt', {}, 'Duración'), h('dd', {}, j.duracion),
          h('dt', {}, 'Material'), h('dd', {}, j.material))),
      h('div', {},
        h('div', { class: 'titulo-juego' }, h('span', { class: 'dorsal', 'aria-hidden': 'true' }, String(s.n)),
          h('div', {}, h('h3', { id: 'bj-' + s.n }, h('span', { class: 'sr-only' }, 'Juego ' + s.n + ': '), j.nombre), h('div', { class: 'rol' }, s.rol))),
        h('p', {}, h('strong', {}, 'Objetivo: '), s.objetivo),
        h('div', { class: 'dos-medidores' },
          h('div', { class: 'tarjeta' }, medidor('cuerpo', s.f, true), h('p', {}, s.rf)),
          h('div', { class: 'tarjeta' }, medidor('mente', s.c, true), h('p', {}, s.rc))),
        h('h4', {}, 'Qué ocurre en el jugador'),
        h('p', { class: 'nota', style: { marginBottom: '4px' } }, h('strong', {}, 'Estímulo que desencadena la acción: '), s.pi.estimulo),
        cadenaPI(s, true),
        h('div', { class: 'd-modelo' }, h('span', { class: 'chip modelo' }, s.modelo.etiqueta), h('span', { class: 'nota' }, s.modelo.variante)),
        h('p', { class: 'nota', style: { marginTop: '8px' } }, s.posicion),
        siguiente ? h('div', { class: 'puente' },
          h('h4', {}, 'Por qué el siguiente es «' + siguiente.j.nombre + '»'),
          h('dl', {},
            h('dt', {}, 'Nueva exigencia motriz'), h('dd', {}, s.puente.motriz),
            h('dt', {}, 'Nueva exigencia cognitiva'), h('dd', {}, s.puente.cognitiva),
            h('dt', {}, 'Lo que aprovecha'), h('dd', {}, s.puente.aprovecha)))
          : h('div', { class: 'puente' }, h('h4', {}, 'Después de la secuencia'), h('p', { style: { margin: 0 } }, s.siguiente)),
        h('p', { style: { marginTop: '14px' } }, h('a', { href: '#/juego/' + s.n }, 'Ficha completa del juego ' + s.n))));
  }

  function progresion() {
    return seccion('paso-a-paso', 'La progresión, juego a juego',
      'Seis juegos de nuestra base de datos ordenados de menos a más. En cada uno: qué pide al cuerpo, qué pide a la mente, qué mecanismo se pone a prueba y por qué el siguiente va después.',
      APP.seis.map(bloqueJuego));
  }

  function tablaProgresion(completa) {
    const filas = APP.seis.map((s, i) => h('tr', {},
      h('td', { class: 'n' }, String(s.n)),
      h('th', { scope: 'row' }, s.j.nombre, h('div', { class: 'nota' }, APP.procedencia(s.j))),
      h('td', { class: 'v', style: { color: G.colores.cuerpo } }, String(s.f)),
      h('td', { class: 'v', style: { color: G.colores.mente } }, String(s.c)),
      completa ? [h('td', { class: 'v' }, String(s.pi.niveles.P)), h('td', { class: 'v' }, String(s.pi.niveles.D)), h('td', { class: 'v' }, String(s.pi.niveles.E))] : null,
      completa ? null : h('td', {}, s.cai.tipo),
      h('td', {}, CT.comparativa.nuevo[i]),
      completa ? h('td', {}, h('ul', { class: 'factores' }, s.factoresF.map((f) => h('li', {}, f)))) : null,
      completa ? h('td', {}, h('ul', { class: 'factores' }, s.factoresC.map((f) => h('li', {}, f)))) : null,
      h('td', {}, h('span', { class: 'chip modelo' }, s.modelo.etiqueta))));
    return h('div', { class: 'envoltura-tabla' }, h('table', { class: 'tabla-progresion' + (completa ? ' completa' : '') },
      h('thead', {}, h('tr', {},
        h('th', {}, ''), h('th', {}, 'Juego'), h('th', {}, 'Física'), h('th', {}, 'Cognitiva'),
        completa ? [h('th', { title: 'Mecanismo perceptivo' }, 'Percep.'), h('th', { title: 'Mecanismo de decisión' }, 'Decis.'), h('th', { title: 'Mecanismo efector' }, 'Efector')] : null,
        completa ? null : h('th', {}, 'Compañeros y adversarios'), h('th', {}, 'Lo nuevo'),
        completa ? [h('th', {}, 'Factores físicos'), h('th', {}, 'Factores cognitivos')] : null,
        h('th', {}, 'Modelo'))),
      h('tbody', {}, filas)));
  }
  APP.tablaProgresion = tablaProgresion;

  function comparativa() {
    const cp = CT.comparativa;
    return seccion('comparativa', 'Análisis comparativo', 'Cómo evolucionan las demandas desde el primer juego hasta el sexto.', [
      h('div', { class: 'rejilla-2' },
        graficoProgresion(),
        h('div', {},
          h('div', { class: 'destacado' }, h('p', {}, cp.lectura)),
          h('p', { style: { marginTop: '14px' } }, cp.escalera),
          h('h4', {}, 'Lo que aparece en cada paso'),
          h('ol', { class: 'lista-limpia' }, APP.seis.map((s, i) => h('li', {}, h('strong', {}, s.j.nombre + ': '), cp.nuevo[i] + '.'))))),
      h('h3', { style: { marginTop: '28px' } }, 'Tabla comparativa de las seis actividades'),
      tablaProgresion(false)
    ], 'blanca');
  }

  function conclusion() {
    const cc = CT.conclusion;
    return seccion('conclusion', 'Conclusión', null, [
      h('div', { class: 'rejilla-3' }, cc.puntos.map((p) => h('div', { class: 'tarjeta' }, h('h3', {}, p.t), h('p', {}, p.d)))),
      h('p', { class: 'cierre' }, cc.cierre),
      h('div', { class: 'rejilla-4', style: { marginTop: '28px' } },
        [['#/teoria', 'Teoría completa', 'Modelos, transferencia, procesamiento, lógica interna y sesión de Santos Berrocal.'],
         ['#/catalogo', 'Base de datos', `Los ${DB.juegos.length} registros del Excel con buscador y filtros.`],
         ['#/graficos', 'Gráficos', 'Dieciocho gráficos con los datos reales y la matriz de valoración.'],
         ['#/informe', 'Informe', 'Cómo elegimos los seis juegos y comprobación de la rúbrica.']].map(([href, t, d]) =>
          h('a', { class: 'tarjeta', href: href, style: { textDecoration: 'none', color: 'inherit' } }, h('h4', {}, t), h('p', { class: 'nota' }, d))))
    ]);
  }

  APP.ruta('inicio', () => h('div', {}, portada(), puntoDePartida(), marcoMetodologico(), procesamiento(), progresion(), comparativa(), conclusion()));
  rutas.inicio.titulo = '';

  /* =====================================================
     FICHAS DIDÁCTICAS DE LOS SEIS JUEGOS
     ===================================================== */
  function textoOriginal(t, vacio) { return t && t !== '-' ? h('p', {}, t) : h('p', { class: 'nota' }, vacio); }

  function fichaDidactica(params) {
    const n = Math.min(6, Math.max(1, parseInt(params[0], 10) || 1));
    const s = APP.seis[n - 1], j = s.j, p = practicas[j.practica];
    const ant = APP.seis[n - 2], sig = APP.seis[n];
    const varOrig = j.variante && j.variante !== '-' && j.variante !== 'Ninguna';
    return h('div', {},
      h('header', { class: 'cabecera-pagina' }, h('div', { class: 'contenedor' },
        h('nav', { class: 'migas', 'aria-label': 'Ruta' }, h('a', { href: '#/' }, 'Progresión'), ' / Ficha del juego ' + n),
        h('div', { class: 'ficha-cabecera' },
          h('div', {},
            h('div', { class: 'titulo-juego' }, h('span', { class: 'dorsal', 'aria-hidden': 'true' }, String(n)),
              h('div', {}, h('h1', {}, h('span', { class: 'sr-only' }, 'Juego ' + n + ': '), j.nombre), h('div', { class: 'rol' }, s.rol))),
            chips([{ t: 'Juego ' + n + ' de 6', clase: 'seis' }, APP.procedencia(j), { t: s.modelo.etiqueta, clase: 'modelo' }]),
            h('p', { style: { marginTop: '14px' } }, h('strong', {}, 'Objetivo principal: '), s.objetivo),
            h('p', { class: 'nota' }, 'Objetivo didáctico redactado por el grupo a partir de la descripción original.')),
          h('figure', { style: { margin: 0 } }, h('div', { class: 'marco-imagen' }, imagenJuego(j)), h('figcaption', { class: 'pie-imagen' }, 'Esquema incluido en el Excel (página ' + j.pagina + ' del PDF).'))))),
      h('section', { class: 'seccion' }, h('div', { class: 'contenedor' },
        h('div', { class: 'rejilla-2' },
          h('div', { class: 'tarjeta bloque-texto' },
            h('h2', { style: { fontSize: '2rem' } }, 'Ficha del juego'),
            h('p', { class: 'nota' }, 'Datos tal como aparecen en nuestro Excel (con las erratas corregidas).'),
            h('h4', {}, 'Desarrollo'), textoOriginal(j.descripcion, 'Sin descripción en el Excel.'),
            h('h4', {}, 'Normas'), textoOriginal(j.normas, 'El Excel no indica normas aparte de la descripción.'),
            h('h4', {}, 'Variantes originales'),
            h('div', { class: 'variantes-orig' }, varOrig ? h('p', { style: { margin: 0 } }, j.variante) : h('p', { style: { margin: 0 } }, 'En el Excel no figura ninguna variante para este juego.'))),
          h('div', { class: 'tarjeta' },
            h('dl', { class: 'lista-datos' },
              h('dt', {}, 'Orden'), h('dd', {}, n + ' de 6'),
              h('dt', {}, 'Nombre original'), h('dd', {}, j.nombre),
              h('dt', {}, 'Práctica'), h('dd', {}, APP.procedencia(j)),
              p.grupo !== 'U' ? [h('dt', {}, 'Autores'), h('dd', {}, DB.grupos[p.grupo].miembros)] : null,
              h('dt', {}, 'Clasificación'), h('dd', {}, j.clasificacion + (j.fase !== 'Sin fase indicada' && !norm(j.clasificacion).includes(norm(j.fase)) ? ' (fase: ' + j.fase.toLowerCase() + ')' : '')),
              h('dt', {}, 'Participantes'), h('dd', {}, j.participantes),
              h('dt', {}, 'Espacio'), h('dd', {}, j.espacio),
              h('dt', {}, 'Edad'), h('dd', {}, j.edad === '-' ? 'No indicada en el Excel (compatible con 10-12 años)' : j.edad),
              h('dt', {}, 'Duración'), h('dd', {}, j.duracion),
              h('dt', {}, 'Material'), h('dd', {}, j.material),
              h('dt', {}, 'Parlebas (CAI)'), h('dd', {}, s.cai.tipo + ': compañeros ' + (s.cai.c ? 'sí' : 'no') + ', adversarios ' + (s.cai.a ? 'sí' : 'no') + ', incertidumbre del medio ' + (s.cai.i ? 'sí' : 'no') + '.')),
            j.nota ? h('div', { class: 'aviso', style: { marginTop: '14px' } }, h('p', {}, j.nota)) : null)),
        h('h2', { style: { marginTop: '44px' } }, 'Análisis del aprendizaje'),
        h('div', { class: 'dos-medidores' },
          h('div', { class: 'tarjeta' }, medidor('cuerpo', s.f, true), h('p', {}, s.rf), h('ul', { class: 'lista-limpia nota' }, s.factoresF.map((f) => h('li', {}, f)))),
          h('div', { class: 'tarjeta' }, medidor('mente', s.c, true), h('p', {}, s.rc), h('ul', { class: 'lista-limpia nota' }, s.factoresC.map((f) => h('li', {}, f))))),
        h('h3', { style: { marginTop: '22px' } }, 'Procesamiento de la información'),
        h('p', {}, h('strong', {}, 'Estímulo que desencadena la acción: '), s.pi.estimulo),
        h('div', { class: 'pi-detalle' },
          [['P', 'Mecanismo perceptivo'], ['D', 'Mecanismo de decisión'], ['E', 'Mecanismo efector'], ['F', 'Feedback']].map(([k, t]) =>
            h('div', { class: 'item' }, h('span', { class: 'letra' }, k), h('div', {}, h('h4', {}, t + (s.pi.niveles[k] ? ' (nivel ' + s.pi.niveles[k] + ')' : '')), h('p', {}, s.pi[k]))))),
        h('div', { class: 'rejilla-2', style: { marginTop: '26px' } },
          h('div', { class: 'tarjeta' },
            h('h3', {}, 'Modelo de enseñanza'),
            h('p', {}, h('span', { class: 'chip modelo' }, s.modelo.etiqueta), ' ', h('span', { class: 'nota' }, s.modelo.variante)),
            h('p', {}, s.modelo.porque),
            h('p', {}, h('strong', {}, 'Aprendizaje que permite: '), s.modelo.aprendizaje),
            h('p', {}, h('strong', {}, 'Transferencia: '), s.modelo.transferencia)),
          h('div', { class: 'tarjeta' },
            h('h3', {}, 'Por qué ocupa el puesto ' + n),
            h('p', {}, s.posicion),
            ant ? h('p', {}, h('strong', {}, 'Viene de «' + ant.j.nombre + '»: '), ant.puente.porque) : null,
            sig ? h('p', {}, h('strong', {}, 'Prepara para «' + sig.j.nombre + '»: '), s.puente.prepara) : h('p', {}, h('strong', {}, 'Después: '), s.siguiente))),
        sig ? h('div', { class: 'puente', style: { marginTop: '22px' } },
          h('h4', {}, 'Transición al juego ' + (n + 1) + ': ' + sig.j.nombre),
          h('dl', {},
            h('dt', {}, 'Por qué es más complejo'), h('dd', {}, s.puente.porque),
            h('dt', {}, 'Nueva exigencia motriz'), h('dd', {}, s.puente.motriz),
            h('dt', {}, 'Nueva exigencia cognitiva'), h('dd', {}, s.puente.cognitiva),
            h('dt', {}, 'Lo que se aprovecha'), h('dd', {}, s.puente.aprovecha),
            h('dt', {}, 'Lo que prepara'), h('dd', {}, s.puente.prepara))) : null,
        h('h3', { style: { marginTop: '26px' } }, 'Propuestas de adaptación del grupo'),
        h('p', { class: 'nota' }, 'No son variantes del Excel: son modificaciones de la lógica interna que proponemos para facilitar o dificultar el juego.'),
        h('ul', { class: 'adaptaciones' }, s.adaptaciones.map((a) => h('li', {}, h('span', { class: 'marca-ad ' + a.tipo }, a.tipo === 'facilitar' ? 'Facilitar' : 'Dificultar'), h('span', { class: 'elemento-ad' }, a.elemento), h('span', {}, a.texto)))),
        h('h3', { style: { marginTop: '26px' } }, 'Guion oral para explicarlo'),
        h('div', { class: 'guion-oral' }, h('p', {}, s.guion)),
        h('nav', { class: 'nav-fichas', 'aria-label': 'Otras fichas' },
          ant ? h('a', { class: 'boton borde', href: '#/juego/' + (n - 1) }, '← ' + (n - 1) + '. ' + ant.j.nombre) : h('span'),
          h('a', { class: 'boton borde', href: '#/expo/' + (4 + n) }, 'Ver en modo exposición'),
          sig ? h('a', { class: 'boton', href: '#/juego/' + (n + 1) }, (n + 1) + '. ' + sig.j.nombre + ' →') : h('a', { class: 'boton', href: '#/#comparativa' }, 'Ver el análisis comparativo')))));
  }
  APP.ruta('juego', fichaDidactica);
  rutas.juego.titulo = 'Ficha del juego';

  /* Índice de fichas */
  APP.ruta('fichas', () => h('div', {},
    h('header', { class: 'cabecera-pagina' }, h('div', { class: 'contenedor' }, h('h1', {}, 'Fichas de los seis juegos'), h('p', {}, 'Cada ficha reúne los datos originales del Excel y el análisis del aprendizaje.'))),
    h('section', { class: 'seccion' }, h('div', { class: 'contenedor' }, h('div', { class: 'catalogo' }, APP.seis.map((s) => h('a', { class: 'carta', href: '#/juego/' + s.n },
      h('div', { class: 'miniatura' }, imagenJuego(s.j)),
      h('div', { class: 'cuerpo-carta' }, h('span', { class: 'dorsal', style: { fontSize: '2.6rem' } }, String(s.n)), h('h3', {}, s.j.nombre), h('span', { class: 'procedencia' }, s.rol),
        h('div', { class: 'medidores' }, medidor('cuerpo', s.f), medidor('mente', s.c))))))))));
  rutas.fichas.titulo = 'Fichas';

  /* =====================================================
     TEORÍA
     ===================================================== */
  APP.ruta('teoria', () => {
    const m = CT.modelos, tr = CT.transferencia, pr = CT.procesamiento, sb = CT.santos, lg = CT.logica;
    const enlaceJuego = (id) => { const j = porId[id]; return h('a', { href: '#/catalogo/' + id }, j.nombre); };
    const totalFase = {}; DB.juegos.forEach((j) => { totalFase[j.fase] = (totalFase[j.fase] || 0) + 1; });
    const mitad = (f) => (f.min + f.max) / 2;
    const totalSB = sb.fases.reduce((a, f) => a + mitad(f), 0);
    return h('div', {},
      h('header', { class: 'cabecera-pagina' }, h('div', { class: 'contenedor' },
        h('h1', {}, 'Marco teórico'),
        h('p', {}, 'Lo que sostiene la progresión, según los apuntes del Tema 2 y el encargo de la asignatura.'),
        h('nav', { 'aria-label': 'Apartados', style: { marginTop: '14px' } }, chips([
          h('a', { href: '#/teoria#t-modelos' }, 'Modelos'), h('a', { href: '#/teoria#transferencia' }, 'Transferencia'),
          h('a', { href: '#/teoria#t-procesamiento' }, 'Procesamiento'), h('a', { href: '#/teoria#t-logica' }, 'Lógica interna'),
          h('a', { href: '#/teoria#t-santos' }, 'Sesión de Santos Berrocal'), h('a', { href: '#/teoria#t-referencias' }, 'Referencias')])))),
      seccion('t-modelos', 'Modelos de enseñanza deportiva', m.intro, [
        h('div', { class: 'modelos-dos' }, columnaModelo(m.vertical, 'vertical'), columnaModelo(m.horizontal, 'horizontal')),
        h('h3', { style: { marginTop: '26px' } }, 'Comparación'), tablaComparativaModelos(),
        h('h3', { style: { marginTop: '26px' } }, 'Comprensión táctica frente a dominio técnico'),
        h('div', { class: 'rejilla-2' }, h('div', { class: 'tarjeta' }, mdP(m.tacticaVsTecnica.tactica)), h('div', { class: 'tarjeta' }, mdP(m.tacticaVsTecnica.tecnica))),
        h('p', { class: 'nota', style: { marginTop: '10px' } }, m.tacticaVsTecnica.nota),
        h('h3', { style: { marginTop: '26px' } }, 'Ejemplos de nuestra base de datos'),
        h('div', { class: 'rejilla-2' }, m.ejemplosBD.map((e) => h('div', { class: 'tarjeta' }, h('h4', {}, e.modelo), h('p', { class: 'nota' }, e.nota),
          h('p', {}, e.juegos.map((id, k) => [k ? ', ' : '', enlaceJuego(id)]))))),
        h('h3', { style: { marginTop: '26px' } }, 'Nuestros seis juegos'), mapaModelos(),
        h('div', { class: 'destacado', style: { marginTop: '14px' } }, mdP(m.hibrido))
      ], 'blanca'),
      seccion('transferencia', 'Transferencia de aprendizajes', tr.def, [
        h('div', { class: 'envoltura-tabla' }, h('table', { class: 'tabla-comparativa' }, h('tbody', {}, tr.tipos.map((t) => h('tr', {}, h('th', { scope: 'row' }, t[0]), h('td', {}, t[1])))))),
        h('div', { class: 'rejilla-2', style: { marginTop: '20px' } },
          h('div', { class: 'tarjeta' }, h('h3', {}, 'El ejemplo de las caídas'), mdP(tr.ejemploJudo), h('p', {}, tr.ejemploBD, ' ', enlaceJuego('J040'), ' → ', enlaceJuego('J051'), '.')),
          h('div', {}, h('div', { class: 'no-confundir' }, h('h4', {}, 'Transferencia no es lo mismo que modelo'), mdP(tr.noConfundir)),
            h('div', { class: 'destacado', style: { marginTop: '14px' } }, mdP(tr.enLaSecuencia))))
      ]),
      seccion('t-procesamiento', 'Procesamiento de la información', pr.intro, [
        cicloPI(),
        h('div', { class: 'rejilla-4' }, pr.mecanismos.map((mm) => h('div', { class: 'tarjeta' }, h('h4', {}, mm.nombre), h('p', { class: 'nota' }, mm.d), h('ul', { class: 'lista-limpia nota' }, mm.factores.map((f) => h('li', {}, f)))))),
        h('h3', { style: { marginTop: '24px' } }, 'Los seis juegos, mecanismo a mecanismo'),
        h('div', { class: 'envoltura-tabla' }, h('table', { class: 'tabla-progresion' },
          h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Estímulo'), h('th', {}, 'Percibe'), h('th', {}, 'Decide'), h('th', {}, 'Ejecuta'), h('th', {}, 'Feedback'))),
          h('tbody', {}, APP.seis.map((s) => h('tr', {}, h('th', { scope: 'row' }, s.n + '. ' + s.j.nombre), h('td', {}, s.pi.estimulo), h('td', {}, s.corto.P), h('td', {}, s.corto.D), h('td', {}, s.corto.E), h('td', {}, s.corto.F)))))),
        h('div', { class: 'no-confundir', style: { marginTop: '16px' } }, h('h4', {}, 'No confundir'), mdP(pr.noConfundir))
      ], 'blanca'),
      seccion('t-logica', 'Lógica interna y clasificación de Parlebas', lg.intro, [
        mdP(lg.cai),
        h('div', { class: 'envoltura-tabla' }, h('table', { class: 'tabla-progresion' },
          h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Compañeros'), h('th', {}, 'Adversarios'), h('th', {}, 'Incertidumbre del medio'), h('th', {}, 'Tipo de situación'))),
          h('tbody', {}, APP.seis.map((s) => h('tr', {}, h('th', { scope: 'row' }, s.n + '. ' + s.j.nombre), h('td', {}, s.cai.c ? 'Sí' : 'No'), h('td', {}, s.cai.a ? 'Sí' : 'No'), h('td', {}, s.cai.i ? 'Sí' : 'No'), h('td', {}, s.cai.tipo)))))),
        h('h3', { style: { marginTop: '22px' } }, 'Estrategias para crear y modificar juegos (apuntes)'),
        chips(lg.estrategias),
        h('p', { style: { marginTop: '12px' } }, 'Las propuestas de adaptación de cada ficha y el ', h('a', { href: '#/bonus#laboratorio' }, 'laboratorio de lógica interna'), ' aplican estas estrategias.')
      ]),
      seccion('t-santos', 'Modelo de sesión de Santos Berrocal', sb.intro, [
        h('div', { class: 'santos-barra', role: 'img', 'aria-label': 'Fases de la sesión con su duración' }, sb.fases.map((f, i) =>
          h('div', { class: 'tramo fase-' + (i + 1), style: { flex: mitad(f) / totalSB } }, h('b', {}, f.nombre), h('span', {}, f.min === f.max ? f.min + ' min' : f.min + '-' + f.max + ' min')))),
        h('div', { class: 'rejilla-3', style: { marginTop: '18px' } }, sb.fases.map((f, i) => h('div', { class: 'tarjeta' }, h('h4', {}, (i + 1) + '. ' + f.nombre), h('p', { class: 'nota' }, f.d),
          h('p', { class: 'nota' }, h('strong', {}, 'Registros del Excel en esta fase: '), String(totalFase[f.nombre] || 0))))),
        h('div', { class: 'rejilla-2', style: { marginTop: '18px', alignItems: 'start' } },
          h('div', { class: 'destacado' }, h('p', {}, sb.relacion)),
          h('div', { class: 'no-confundir' }, h('h4', {}, 'No confundir'), h('p', {}, sb.seis), mdP(CT.procesamiento.noConfundir))),
        h('p', { style: { marginTop: '14px' } }, 'Podéis montar una sesión con los juegos de la base de datos en el ', h('a', { href: '#/bonus#constructor' }, 'constructor de sesiones'), '.')
      ], 'blanca'),
      seccion('t-referencias', 'Referencias', null, [
        h('ul', { class: 'lista-limpia' }, CT.referencias.map((r) => h('li', {}, r.r, r.apuntes ? '' : ' (referencia complementaria, no está en los apuntes)')))
      ]));
  });
  rutas.teoria.titulo = 'Teoría';
})();
