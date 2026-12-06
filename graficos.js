/* Pequeña librería de gráficos en SVG, sin dependencias.
   Cada función dibuja en un contenedor, ajusta el tamaño a su ancho real,
   añade un tooltip al pasar el ratón o al enfocar con el teclado y devuelve
   la tabla de datos equivalente (para la vista de tabla). */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const C = {
    serie: '#1f6fc5', serieClaro: '#84b9f3', gris: '#c9d2db', grisOsc: '#9aa8b6',
    cuerpo: '#e8590c', mente: '#6a4ce2', tinta: '#10233a', tinta2: '#45566a', tinta3: '#6b7b8c',
    hilo: '#e3e9ef', eje: '#b8c3ce', blanco: '#ffffff',
    rampa: ['#eef4fa', '#cce3fd', '#9dc8f7', '#6aabf1', '#338ced', '#2370cd', '#1757ac', '#0e3d7e']
  };

  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function texto(parent, x, y, contenido, attrs) {
    const t = el('text', Object.assign({ x: x, y: y, fill: C.tinta2, 'font-size': 13 }, attrs || {}), parent);
    t.textContent = contenido;
    return t;
  }
  function svgBase(cont, w, h, etiqueta) {
    cont.innerHTML = '';
    const s = el('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h, role: 'img', 'aria-label': etiqueta || '' });
    cont.appendChild(s);
    return s;
  }
  /* Ancho real del texto con la fuente de la web (si aún no ha cargado, mide con la de reserva) */
  const lienzo = document.createElement('canvas').getContext('2d');
  function medir(t, tam, peso) {
    lienzo.font = `${peso || 400} ${tam || 13}px Barlow, "Segoe UI", system-ui, sans-serif`;
    return lienzo.measureText(String(t)).width;
  }
  function recortar(t, max, tam) {
    let r = String(t);
    while (r.length > 1 && medir(r + '…', tam) > max) r = r.slice(0, -1);
    return r.trimEnd() + '…';
  }
  /* Etiqueta de fila alineada a la derecha: si no cabe, pasa a dos líneas cortando por una palabra */
  function etiquetaFila(parent, x, yc, t, max, tam) {
    const multi = medir(t, tam) > max;
    const n = el('text', multi ? { x: x, fill: C.tinta, 'font-size': tam, 'text-anchor': 'end' } : { x: x, y: yc + tam * 0.35, fill: C.tinta, 'font-size': tam, 'text-anchor': 'end' }, parent);
    if (!multi) { n.textContent = t; return n; }
    const pal = String(t).split(' ');
    let mejor = null;
    for (let k = 1; k < pal.length; k++) {
      const a = pal.slice(0, k).join(' '), b = pal.slice(k).join(' ');
      const m = Math.max(medir(a, tam), medir(b, tam));
      if (!mejor || m < mejor.m) mejor = { a: a, b: b, m: m };
    }
    if (!mejor) { n.setAttribute('y', yc + tam * 0.35); n.textContent = recortar(t, max, tam); }
    else {
      [mejor.a, mejor.b].forEach((linea, i) => {
        const ts = el('tspan', { x: x, y: yc + tam * 0.35 + (i - 0.5) * tam * 1.12 }, n);
        ts.textContent = medir(linea, tam) > max ? recortar(linea, max, tam) : linea;
      });
    }
    el('title', {}, n).textContent = t;
    return n;
  }
  function anchoEtiquetas(lista, tam, tope) {
    return Math.min(tope, Math.max(...lista.map((t) => medir(t, tam))) + 14);
  }
  function fmt(v, dec) { return Number(v).toLocaleString('es-ES', { maximumFractionDigits: dec == null ? 0 : dec, minimumFractionDigits: 0 }); }

  /* Barra con el extremo de datos redondeado (4px) y la base recta. */
  function rutaBarraH(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    if (w <= 0) return '';
    return `M${x},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} H${x} Z`;
  }
  function rutaBarraV(x, yBase, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    if (h <= 0) return '';
    const y = yBase - h;
    return `M${x},${yBase} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${yBase} Z`;
  }

  /* ---------- Tooltip compartido ---------- */
  let tip;
  function tooltip() {
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'tooltip';
      tip.setAttribute('role', 'status');
      document.body.appendChild(tip);
    }
    return tip;
  }
  function mostrarTip(ev, lineas, ancla) {
    const t = tooltip();
    t.innerHTML = '';
    lineas.forEach((l, i) => {
      const span = document.createElement('span');
      if (l.clave) { const k = document.createElement('i'); k.className = 'linea-clave'; k.style.background = l.clave; span.appendChild(k); }
      if (i === 0 && l.valor) span.className = 'valor';
      span.appendChild(document.createTextNode(l.t));
      t.appendChild(span);
      if (!(i === 0 && l.valor)) t.appendChild(document.createElement('br'));
    });
    t.classList.add('visible');
    let x, y;
    if (ev && ev.clientX != null && ev.type !== 'focus') { x = ev.clientX; y = ev.clientY; }
    else if (ancla) { const r = ancla.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top; }
    const tw = t.offsetWidth, th = t.offsetHeight;
    let left = x + 14, top = y - th - 12;
    if (left + tw > window.innerWidth - 8) left = x - tw - 14;
    if (top < 8) top = y + 18;
    t.style.left = left + 'px'; t.style.top = top + 'px';
  }
  function ocultarTip() { if (tip) tip.classList.remove('visible'); }
  function interactivo(nodo, lineas) {
    nodo.setAttribute('tabindex', '0');
    nodo.style.cursor = 'default';
    nodo.addEventListener('pointermove', (e) => mostrarTip(e, lineas, nodo));
    nodo.addEventListener('pointerleave', ocultarTip);
    nodo.addEventListener('focus', (e) => mostrarTip(e, lineas, nodo));
    nodo.addEventListener('blur', ocultarTip);
  }
  function aclarar(nodo) {
    nodo.addEventListener('pointerenter', () => nodo.style.opacity = '0.8');
    nodo.addEventListener('pointerleave', () => nodo.style.opacity = '1');
    nodo.addEventListener('focus', () => nodo.style.opacity = '0.8');
    nodo.addEventListener('blur', () => nodo.style.opacity = '1');
  }
  function ancho(cont, min) { return Math.max(min || 300, Math.floor(cont.clientWidth || 600)); }

  /* ---------- Barras horizontales (una serie) ---------- */
  function barras(cont, o) {
    const datos = o.datos.slice();
    if (o.orden !== 'ninguno') datos.sort((a, b) => b.valor - a.valor);
    const w = ancho(cont);
    const tam = w < 480 ? 12 : 13;
    const fila = 32, grosor = 18;
    const etiq = anchoEtiquetas(datos.map(d => d.etiqueta), tam, w * 0.42);
    const derecha = Math.max(40, ...datos.map(d => medir((o.formato ? o.formato(d.valor) : fmt(d.valor)) + (o.sufijo || ''), tam, 600) + 12));
    const h = datos.length * fila + 10;
    const s = svgBase(cont, w, h, o.titulo);
    const max = o.max || Math.max(...datos.map(d => d.valor), 1);
    const esc = (v) => (w - etiq - derecha) * v / max;
    el('line', { x1: etiq, x2: etiq, y1: 2, y2: h - 6, stroke: C.eje, 'stroke-width': 1 }, s);
    datos.forEach((d, i) => {
      const y = 6 + i * fila;
      etiquetaFila(s, etiq - 10, y + grosor / 2, d.etiqueta, etiq - 14, tam);
      const g = el('g', {}, s);
      el('rect', { x: etiq, y: y - 6, width: w - etiq, height: fila, fill: 'transparent' }, g);
      const color = d.color || o.color || C.serie;
      el('path', { d: rutaBarraH(etiq, y, Math.max(esc(d.valor), d.valor > 0 ? 2 : 0), grosor, 4), fill: color }, g);
      const etiquetaValor = (o.formato ? o.formato(d.valor) : fmt(d.valor)) + (o.sufijo || '');
      texto(g, etiq + esc(d.valor) + 6, y + grosor / 2 + 4.5, etiquetaValor, { fill: C.tinta, 'font-size': tam, 'font-weight': 600 });
      interactivo(g, [{ t: etiquetaValor, valor: true }, { t: d.etiqueta }].concat(d.nota ? [{ t: d.nota }] : []));
      aclarar(g);
      g.setAttribute('aria-label', `${d.etiqueta}: ${etiquetaValor}`);
    });
    return { cabeceras: [o.columna || 'Categoría', o.columnaValor || 'Valor'], filas: datos.map(d => [d.etiqueta, (o.formato ? o.formato(d.valor) : fmt(d.valor)) + (o.sufijo || '')]) };
  }

  /* ---------- Columnas (categorías ordenadas) ---------- */
  function columnas(cont, o) {
    const datos = o.datos;
    const w = ancho(cont);
    const tam = w < 480 ? 11 : 13;
    const h = o.alto || 260;
    const izq = 36, abajo = o.etiquetasLargas ? 46 : 34, arriba = 22;
    const s = svgBase(cont, w, h, o.titulo);
    const max = o.max || Math.max(...datos.map(d => d.valor), 1);
    const paso = niceStep(max);
    const top = Math.ceil(max / paso) * paso;
    const alto = h - abajo - arriba;
    const yv = (v) => h - abajo - alto * v / top;
    for (let v = 0; v <= top + 0.0001; v += paso) {
      el('line', { x1: izq, x2: w - 6, y1: yv(v), y2: yv(v), stroke: v === 0 ? C.eje : C.hilo, 'stroke-width': 1 }, s);
      texto(s, izq - 6, yv(v) + 4, fmt(v), { 'text-anchor': 'end', 'font-size': 11, fill: C.tinta3 });
    }
    const slot = (w - izq - 10) / datos.length;
    const bw = Math.min(24, slot * 0.6);
    datos.forEach((d, i) => {
      const cx = izq + slot * i + slot / 2;
      const g = el('g', {}, s);
      el('rect', { x: cx - slot / 2, y: arriba, width: slot, height: alto, fill: 'transparent' }, g);
      el('path', { d: rutaBarraV(cx - bw / 2, yv(0), bw, yv(0) - yv(d.valor), 4), fill: d.color || o.color || C.serie }, g);
      const etiquetaValor = (o.formato ? o.formato(d.valor) : fmt(d.valor)) + (o.sufijo || '');
      if (d.valor > 0) texto(g, cx, yv(d.valor) - 6, etiquetaValor, { 'text-anchor': 'middle', fill: C.tinta, 'font-size': tam, 'font-weight': 600 });
      const lineas = d.etiqueta.split('\n');
      lineas.forEach((l, k) => texto(s, cx, h - abajo + 16 + k * 14, l, { 'text-anchor': 'middle', fill: C.tinta, 'font-size': tam }));
      interactivo(g, [{ t: etiquetaValor, valor: true }, { t: d.etiqueta.replace('\n', ' ') }].concat(d.nota ? [{ t: d.nota }] : []));
      aclarar(g);
    });
    if (o.ejeY) texto(s, 2, 12, o.ejeY, { 'font-size': 11, fill: C.tinta3 });
    return { cabeceras: [o.columna || 'Categoría', o.columnaValor || 'Valor'], filas: datos.map(d => [d.etiqueta.replace('\n', ' '), (o.formato ? o.formato(d.valor) : fmt(d.valor)) + (o.sufijo || '')]) };
  }
  function niceStep(max) {
    const bruto = max / 5;
    const p = Math.pow(10, Math.floor(Math.log10(bruto)));
    const n = bruto / p;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
  }

  /* ---------- Barras apiladas al 100 % ---------- */
  function apiladas(cont, o) {
    const w = ancho(cont);
    const tam = w < 480 ? 11 : 13;
    const fila = 34, grosor = 22;
    const etiq = anchoEtiquetas(o.categorias, tam, w * 0.36);
    const derecha = 40;
    const h = o.categorias.length * fila + 8;
    const s = svgBase(cont, w, h, o.titulo);
    const ancho0 = w - etiq - derecha;
    o.categorias.forEach((cat, i) => {
      const y = 4 + i * fila;
      etiquetaFila(s, etiq - 10, y + grosor / 2, cat, etiq - 14, tam);
      const total = o.valores[i].reduce((a, b) => a + b, 0) || 1;
      let x = etiq;
      o.series.forEach((ser, k) => {
        const v = o.valores[i][k];
        if (!v) return;
        const segW = ancho0 * v / total;
        const g = el('g', {}, s);
        const gap = 2;
        const r = el('rect', { x: x, y: y, width: Math.max(segW - gap, 1), height: grosor, fill: ser.color, rx: 3 }, g);
        const pct = Math.round(100 * v / total);
        if (segW - gap > medir(pct + ' %', 11, 600) + 12) {
          texto(g, x + 6, y + grosor / 2 + 4, pct + ' %', { fill: ser.tintaInterior || C.blanco, 'font-size': 11, 'font-weight': 600 });
        }
        interactivo(g, [{ t: `${pct} % (${v} de ${total})`, valor: true }, { t: ser.nombre, clave: ser.color }, { t: cat }]);
        aclarar(g);
        x += segW;
      });
      texto(s, w - derecha + 6, y + grosor / 2 + 4.5, 'n=' + total, { fill: C.tinta3, 'font-size': 11 });
    });
    return { cabeceras: ['Categoría'].concat(o.series.map(s => s.nombre)).concat(['Total']), filas: o.categorias.map((c, i) => [c].concat(o.valores[i].map(v => fmt(v))).concat([fmt(o.valores[i].reduce((a, b) => a + b, 0))])) };
  }

  /* ---------- Líneas (progresión) ---------- */
  function lineas(cont, o) {
    const real = ancho(cont);
    const escalar = o.anchoLogico && real > o.anchoLogico;
    const w = escalar ? o.anchoLogico : real;
    const compacto = w < 520;
    const tam = compacto ? 11 : 13;
    const h = o.alto || 300;
    const izq = 40, der = compacto ? 70 : 96, arriba = 18, abajo = o.etiquetasX2 ? 54 : 38;
    const s = svgBase(cont, w, h, o.titulo);
    const ymin = o.min == null ? 0 : o.min, ymax = o.max || 5;
    const xs = (i) => izq + (w - izq - der) * (o.x.length === 1 ? 0.5 : i / (o.x.length - 1));
    const ys = (v) => h - abajo - (h - abajo - arriba) * (v - ymin) / (ymax - ymin);
    for (let v = ymin; v <= ymax; v++) {
      el('line', { x1: izq, x2: w - der + 10, y1: ys(v), y2: ys(v), stroke: v === ymin ? C.eje : C.hilo, 'stroke-width': 1 }, s);
      texto(s, izq - 8, ys(v) + 4, String(v), { 'text-anchor': 'end', 'font-size': 11, fill: C.tinta3 });
    }
    if (o.ejeY) texto(s, 0, 11, o.ejeY, { 'font-size': 11, fill: C.tinta3 });
    o.x.forEach((lab, i) => {
      const partes = String(lab).split('\n').slice(0, compacto ? 1 : 2);
      partes.forEach((p, k) => texto(s, xs(i), h - abajo + 18 + k * 14, p, { 'text-anchor': 'middle', fill: k === 0 ? C.tinta : C.tinta2, 'font-size': k === 0 ? tam + 1 : tam - 1, 'font-weight': k === 0 ? 700 : 400 }));
    });
    const cruz = el('line', { x1: 0, x2: 0, y1: arriba, y2: h - abajo, stroke: C.tinta3, 'stroke-width': 1, opacity: 0 }, s);
    o.series.forEach((ser, si) => {
      const desplaz = (si - (o.series.length - 1) / 2) * 2.5;
      const pts = ser.valores.map((v, i) => [xs(i), ys(v) + desplaz]);
      el('path', { d: 'M' + pts.map(p => p.join(',')).join(' L'), fill: 'none', stroke: ser.color, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, s);
      pts.forEach((p) => el('circle', { cx: p[0], cy: p[1], r: 5, fill: ser.color, stroke: C.blanco, 'stroke-width': 2 }, s));
      const ult = pts[pts.length - 1];
      texto(s, ult[0] + 12, ult[1] + 4 + (si === 0 ? -9 : 9), ser.nombre, { fill: C.tinta, 'font-size': tam, 'font-weight': 600 });
    });
    const capa = el('rect', { x: izq - 10, y: arriba, width: w - izq - der + 30, height: h - abajo - arriba, fill: 'transparent' }, s);
    function indiceDesde(evX) {
      const r = s.getBoundingClientRect();
      const x = (evX - r.left) * (w / r.width);
      let mejor = 0, d = Infinity;
      o.x.forEach((_, i) => { const dd = Math.abs(xs(i) - x); if (dd < d) { d = dd; mejor = i; } });
      return mejor;
    }
    function mostrar(i, ev) {
      cruz.setAttribute('x1', xs(i)); cruz.setAttribute('x2', xs(i)); cruz.setAttribute('opacity', 0.6);
      const lineasTip = o.series.map(ser => ({ t: `${ser.nombre}: ${ser.valores[i]}`, clave: ser.color }));
      mostrarTip(ev, [{ t: String(o.x[i]).replace('\n', ' · '), valor: true }].concat(lineasTip), cruz);
    }
    capa.addEventListener('pointermove', (e) => mostrar(indiceDesde(e.clientX), e));
    capa.addEventListener('pointerleave', () => { cruz.setAttribute('opacity', 0); ocultarTip(); });
    capa.setAttribute('tabindex', '0');
    let foco = 0;
    capa.addEventListener('focus', () => mostrar(foco, null));
    capa.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { foco = Math.min(o.x.length - 1, foco + 1); mostrar(foco, null); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { foco = Math.max(0, foco - 1); mostrar(foco, null); e.preventDefault(); }
    });
    capa.addEventListener('blur', () => { cruz.setAttribute('opacity', 0); ocultarTip(); });
    if (escalar) { s.setAttribute('width', '100%'); s.removeAttribute('height'); s.style.height = 'auto'; s.style.maxHeight = o.altoMax || 'none'; }
    return { cabeceras: [o.columna || 'Punto'].concat(o.series.map(s => s.nombre)), filas: o.x.map((x, i) => [String(x).replace('\n', ' · ')].concat(o.series.map(s => String(s.valores[i])))) };
  }

  /* ---------- Matriz de burbujas (complejidad física x cognitiva) ---------- */
  function matriz(cont, o) {
    const w = ancho(cont);
    const lado = Math.min(w, 620);
    const izq = 54, abajo = 46, arriba = 12, der = 12;
    const h = lado * 0.86;
    const s = svgBase(cont, w, h, o.titulo);
    const ox = (w - lado) / 2;
    const cw = (lado - izq - der) / 5, ch = (h - abajo - arriba) / 5;
    const cx = (v) => ox + izq + cw * (v - 0.5);
    const cy = (v) => h - abajo - ch * (v - 0.5);
    for (let i = 0; i <= 5; i++) {
      el('line', { x1: ox + izq, x2: ox + izq + cw * 5, y1: h - abajo - ch * i, y2: h - abajo - ch * i, stroke: i === 0 ? C.eje : C.hilo }, s);
      el('line', { x1: ox + izq + cw * i, x2: ox + izq + cw * i, y1: arriba, y2: h - abajo, stroke: i === 0 ? C.eje : C.hilo }, s);
    }
    for (let v = 1; v <= 5; v++) {
      texto(s, cx(v), h - abajo + 18, String(v), { 'text-anchor': 'middle', fill: C.tinta, 'font-size': 13, 'font-weight': 600 });
      texto(s, ox + izq - 12, cy(v) + 4, String(v), { 'text-anchor': 'end', fill: C.tinta, 'font-size': 13, 'font-weight': 600 });
    }
    texto(s, ox + izq + cw * 2.5, h - 6, o.ejeX || 'Complejidad física', { 'text-anchor': 'middle', fill: C.tinta2, 'font-size': 12 });
    const ty = texto(s, 0, 0, o.ejeY || 'Complejidad cognitiva', { 'text-anchor': 'middle', fill: C.tinta2, 'font-size': 12 });
    ty.setAttribute('transform', `translate(${ox + 14}, ${arriba + (h - abajo - arriba) / 2}) rotate(-90)`);
    const maxN = Math.max(...o.celdas.map(c => c.n), 1);
    const rmax = Math.min(cw, ch) * 0.42;
    const radio = (n) => Math.max(5, rmax * Math.sqrt(n / maxN));
    const camino = o.camino || [];
    const enCamino = (c) => camino.some(p => p.x === c.x && p.y === c.y);
    /* La línea de la progresión va por detrás: une los centros de las casillas y asoma entre burbujas */
    if (camino.length) {
      el('path', { d: 'M' + camino.map(p => `${cx(p.x)},${cy(p.y)}`).join(' L'), fill: 'none', stroke: C.tinta, 'stroke-width': 2, 'stroke-linejoin': 'round', opacity: 0.7 }, s);
    }
    o.celdas.forEach((c) => {
      const r = radio(c.n);
      const g = el('g', {}, s);
      el('rect', { x: cx(c.x) - cw / 2, y: cy(c.y) - ch / 2, width: cw, height: ch, fill: 'transparent' }, g);
      const marcada = enCamino(c);
      el('circle', { cx: cx(c.x), cy: cy(c.y), r: r, fill: C.serieClaro, stroke: marcada ? C.tinta : C.blanco, 'stroke-width': 2 }, g);
      if (r > 10) texto(g, cx(c.x), cy(c.y) + 4.5, String(c.n), { 'text-anchor': 'middle', fill: C.tinta, 'font-size': 12, 'font-weight': 700 });
      const nombres = c.items.slice(0, 8).join(', ') + (c.items.length > 8 ? ` y ${c.items.length - 8} más` : '');
      interactivo(g, [{ t: `${c.n} ${c.n === 1 ? 'juego' : 'juegos'}`, valor: true }, { t: `Física ${c.x} · cognitiva ${c.y}` }, { t: nombres }]);
      aclarar(g);
    });
    /* Cada paso de la progresión lleva su número en un distintivo pegado a la burbuja, arriba a la izquierda */
    if (camino.length) {
      const rm = Math.max(7, Math.min(10, cw * 0.1));
      const angulos = [[-0.707, -0.707], [0.707, -0.707], [-0.707, 0.707], [0.707, 0.707]];
      camino.forEach((p, i) => {
        const dup = camino.filter((q, k) => k < i && q.x === p.x && q.y === p.y).length;
        const celda = o.celdas.find(c => c.x === p.x && c.y === p.y);
        const d = (celda ? radio(celda.n) : 6) + rm * 0.6;
        const a = angulos[dup % 4];
        const bx = cx(p.x) + a[0] * d, by = cy(p.y) + a[1] * d;
        el('circle', { cx: bx, cy: by, r: rm, fill: C.tinta, stroke: C.blanco, 'stroke-width': 2 }, s);
        texto(s, bx, by + rm * 0.42, String(p.n), { 'text-anchor': 'middle', fill: C.blanco, 'font-size': Math.round(rm * 1.2), 'font-weight': 700 });
      });
    }
    return { cabeceras: ['Física', 'Cognitiva', 'Juegos', 'Nombres'], filas: o.celdas.map(c => [String(c.x), String(c.y), String(c.n), c.items.join(', ')]) };
  }

  /* ---------- Mapa de calor ---------- */
  function calor(cont, o) {
    const w = ancho(cont);
    const tam = w < 520 ? 11 : 13;
    const etiq = anchoEtiquetas(o.filas, tam, w * 0.34);
    const arriba = 30;
    const cwid = (w - etiq - 6) / o.columnas.length;
    const chgt = 34;
    const h = arriba + o.filas.length * chgt + 4;
    const s = svgBase(cont, w, h, o.titulo);
    const max = Math.max(...o.valores.flat(), 1);
    o.columnas.forEach((c, j) => texto(s, etiq + cwid * j + cwid / 2, 18, c, { 'text-anchor': 'middle', fill: C.tinta, 'font-size': tam - 1, 'font-weight': 600 }));
    o.filas.forEach((f, i) => {
      etiquetaFila(s, etiq - 10, arriba + chgt * i + chgt / 2, f, etiq - 14, tam);
      o.columnas.forEach((c, j) => {
        const v = o.valores[i][j];
        const idx = v === 0 ? 0 : Math.max(1, Math.ceil((C.rampa.length - 1) * v / max));
        const color = C.rampa[idx];
        const g = el('g', {}, s);
        el('rect', { x: etiq + cwid * j + 1, y: arriba + chgt * i + 1, width: cwid - 2, height: chgt - 2, fill: color, rx: 4 }, g);
        if (v > 0) texto(g, etiq + cwid * j + cwid / 2, arriba + chgt * i + chgt / 2 + 4.5, String(v), { 'text-anchor': 'middle', fill: idx >= 4 ? C.blanco : C.tinta, 'font-size': tam, 'font-weight': 600 });
        interactivo(g, [{ t: `${v} ${v === 1 ? 'juego' : 'juegos'}`, valor: true }, { t: f }, { t: (o.etiquetaColumna || '') + c }]);
        aclarar(g);
      });
    });
    return { cabeceras: [''].concat(o.columnas), filas: o.filas.map((f, i) => [f].concat(o.valores[i].map(String))) };
  }

  /* ---------- Gráfico de puntos por grupos (con mediana) ---------- */
  function puntos(cont, o) {
    const w = ancho(cont);
    const tam = w < 480 ? 11 : 13;
    const etiq = anchoEtiquetas(o.grupos.map(g => g.etiqueta), tam, w * 0.3);
    const fila = 38, arriba = 6, abajo = 30;
    const h = arriba + o.grupos.length * fila + abajo;
    const s = svgBase(cont, w, h, o.titulo);
    const max = o.max || Math.max(...o.grupos.flatMap(g => g.valores.map(v => v.v)), 1);
    const paso = niceStep(max);
    const top = Math.ceil(max / paso) * paso;
    const xs = (v) => etiq + (w - etiq - 16) * v / top;
    for (let v = 0; v <= top + 0.001; v += paso) {
      el('line', { x1: xs(v), x2: xs(v), y1: arriba, y2: h - abajo, stroke: v === 0 ? C.eje : C.hilo }, s);
      texto(s, xs(v), h - abajo + 16, fmt(v), { 'text-anchor': 'middle', 'font-size': 11, fill: C.tinta3 });
    }
    if (o.ejeX) texto(s, w - 16, h - 2, o.ejeX, { 'text-anchor': 'end', 'font-size': 11, fill: C.tinta3 });
    o.grupos.forEach((g, i) => {
      const yc = arriba + fila * i + fila / 2;
      etiquetaFila(s, etiq - 10, yc, g.etiqueta, etiq - 14, tam);
      const vals = g.valores.map(v => v.v).sort((a, b) => a - b);
      const med = vals.length ? (vals.length % 2 ? vals[(vals.length - 1) / 2] : (vals[vals.length / 2 - 1] + vals[vals.length / 2]) / 2) : 0;
      g.valores.forEach((v, k) => {
        const jit = ((k * 37) % 13 - 6) * 0.9;
        const grupo = el('g', {}, s);
        el('circle', { cx: xs(v.v), cy: yc + jit, r: 12, fill: 'transparent' }, grupo);
        el('circle', { cx: xs(v.v), cy: yc + jit, r: 4.5, fill: C.serie, 'fill-opacity': 0.75, stroke: C.blanco, 'stroke-width': 1.5 }, grupo);
        interactivo(grupo, [{ t: `${v.v} ${o.unidad || ''}`.trim(), valor: true }, { t: v.nombre }]);
      });
      if (vals.length) {
        el('line', { x1: xs(med), x2: xs(med), y1: yc - 13, y2: yc + 13, stroke: C.tinta, 'stroke-width': 2.5 }, s);
      }
      g.mediana = med;
    });
    return { cabeceras: ['Grupo', 'Juegos', 'Mediana', 'Mínimo', 'Máximo'], filas: o.grupos.map(g => { const v = g.valores.map(x => x.v); return [g.etiqueta, String(v.length), fmt(g.mediana, 1), fmt(Math.min(...v)), fmt(Math.max(...v))]; }) };
  }

  window.G = { barras, columnas, apiladas, lineas, matriz, calor, puntos, ocultarTip, colores: C, fmt };
})();
