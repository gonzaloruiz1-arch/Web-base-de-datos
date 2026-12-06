/* Modo exposición: diapositivas a pantalla completa con guion oral y panel ampliado. */
(function () {
  'use strict';
  const CT = window.CONTENIDO, APP = window.APP, DB = window.DB;
  const { h, md, mdP, medidor, imagenJuego, chips } = APP;

  /* ---------- Contenido de cada diapositiva ---------- */
  function caja(titulo, ...cont) { return h('div', { class: 'd-caja' }, titulo ? h('h3', {}, titulo) : null, cont); }

  const diapos = [];
  diapos.push({
    etiqueta: 'Portada', titulo: 'Portada', guion: CT.guiones.portada,
    pintar: () => h('div', { class: 'd-portada sobre-pista' }, APP.lineasPista(),
      h('div', { style: { position: 'relative' } },
        h('h2', {}, CT.meta.titulo),
        h('p', { class: 'lema' }, CT.meta.subtitulo + '.'),
        h('p', { style: { color: '#cfe1f1', marginTop: '0.6em' } }, CT.meta.destinatarios + '. ' + CT.meta.asignatura + ', ' + CT.meta.curso + '.' + (CT.meta.autores ? ' ' + CT.meta.autores + '.' : ''))),
      APP.escalera({ enlace: (s) => '#/expo/' + (4 + s.n) })),
    ampliar: () => [h('h3', {}, 'Cómo usar el modo exposición'),
      h('ul', { class: 'lista-limpia' },
        h('li', {}, 'Flechas o barra espaciadora: avanzar y retroceder.'),
        h('li', {}, 'Teclas 1 a 6: saltar al juego correspondiente.'),
        h('li', {}, 'N: mostrar u ocultar el guion oral.'),
        h('li', {}, 'A: abrir este panel con la explicación ampliada.'),
        h('li', {}, 'F: pantalla completa. Esc: cerrar paneles o salir.')),
      h('p', {}, 'Las escaleras y los números de la portada se pueden pulsar para ir directamente a cada juego.')]
  });
  diapos.push({
    etiqueta: 'Objetivo', titulo: 'Punto de partida', guion: CT.guiones.partida,
    pintar: () => {
      const pp = CT.puntoDePartida;
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '1em', flex: 1 } },
        h('h2', {}, 'Punto de partida'),
        md(pp.meta, 'p'),
        h('div', { class: 'd-grid-4' }, pp.aprendizajes.map((a) => caja(a.t, h('p', {}, a.d)))),
        h('div', { class: 'd-grid-2' },
          caja('Para quién', mdP(pp.grupo)),
          caja('Cómo ordenamos los juegos',
            h('p', {}, h('span', { class: 'clave cuerpo' }), ' Complejidad física y ', h('span', { class: 'clave mente' }), ' complejidad cognitiva, de 1 a 5.'),
            md(pp.regla, 'p'))));
    },
    ampliar: () => {
      const es = CT.escalas, pp = CT.puntoDePartida;
      return [h('h3', {}, 'Las dos escalas'),
        h('table', { class: 'escalas-tabla' }, h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Física'), h('th', {}, 'Cognitiva'))),
          h('tbody', {}, es.fisica.map((f, i) => h('tr', {}, h('td', { class: 'n' }, String(i + 1)), h('td', {}, f), h('td', {}, es.cognitiva[i]))))),
        mdP(pp.apoyo), h('div', { class: 'aviso' }, mdP(pp.aviso))];
    }
  });
  diapos.push({
    etiqueta: 'Modelos', titulo: 'Marco metodológico', guion: CT.guiones.modelos,
    pintar: () => {
      const m = CT.modelos;
      const resumen = {
        'Vertical tradicional o técnico': 'Técnica descontextualizada → situación parcial → juego real',
        'Vertical centrado en el juego': 'Juegos simplificados → minideporte → forma adulta',
        'Horizontal estructural': 'Construye los elementos del juego: espacio, compañeros, adversarios, móvil y meta',
        'Horizontal comprensivo': 'Juegos modificados → transición → deporte estándar, con la táctica en el centro'
      };
      const col = (mod) => caja(mod.nombre, h('p', { style: { fontSize: '0.92em', margin: 0 } }, mod.objetivo),
        h('ul', { class: 'd-lineas-modelo' }, mod.variantes.map((v) => h('li', {}, h('b', {}, v.nombre), h('span', {}, resumen[v.nombre])))));
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '0.9em', flex: 1 } },
        h('h2', {}, 'Marco metodológico'),
        h('div', { class: 'd-grid-2' }, col(m.vertical), col(m.horizontal)),
        h('h3', { style: { margin: '0.2em 0 0' } }, 'Dónde se sitúan nuestros seis juegos'),
        APP.mapaModelos((s) => '#/expo/' + (4 + s.n)));
    },
    ampliar: () => {
      const m = CT.modelos;
      return [h('h3', {}, 'Comparación'), APP.tablaComparativaModelos(), h('h3', {}, 'Comprensión táctica y dominio técnico'),
        mdP(m.tacticaVsTecnica.tactica), mdP(m.tacticaVsTecnica.tecnica), h('p', { class: 'nota' }, m.tacticaVsTecnica.nota),
        h('div', { class: 'destacado' }, mdP(m.hibrido)),
        h('h3', {}, 'Citas de los apuntes'), m.vertical.variantes.concat(m.horizontal.variantes).map((v) => h('p', {}, h('strong', {}, v.nombre + ': '), v.cita, ' ', v.rasgos))];
    }
  });
  diapos.push({
    etiqueta: 'Procesamiento', titulo: 'Procesamiento de la información', guion: CT.guiones.procesamiento,
    pintar: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: '0.6em', flex: 1 } },
      h('h2', {}, 'Procesamiento de la información'),
      APP.cicloPI(true),
      h('div', { class: 'd-grid-2' }, APP.matrizPI(), h('div', {}, md(CT.procesamiento.progresion, 'p'), h('div', { class: 'no-confundir' }, h('h4', {}, 'No confundir'), mdP(CT.procesamiento.noConfundir))))),
    ampliar: () => [h('p', {}, CT.procesamiento.intro.replace(/\*\*/g, '')),
      CT.procesamiento.mecanismos.map((m) => [h('h3', {}, m.nombre), h('p', {}, m.d), h('ul', { class: 'lista-limpia' }, m.factores.map((f) => h('li', {}, f)))])]
  });
  APP.seis.forEach((s, i) => {
    const sig = APP.seis[i + 1];
    diapos.push({
      etiqueta: String(s.n), juego: true, titulo: 'Juego ' + s.n + ': ' + s.j.nombre, guion: s.guion,
      pintar: () => h('div', { class: 'd-juego' },
        h('div', { class: 'izq' },
          h('div', { class: 'encabezado' }, h('span', { class: 'dorsal', 'aria-hidden': 'true' }, String(s.n)), h('div', {}, h('h2', {}, s.j.nombre), h('p', { class: 'rol', style: { margin: 0 } }, s.rol))),
          h('p', { class: 'd-objetivo' }, s.objetivo),
          h('div', { class: 'medidores-d' }, medidor('cuerpo', s.f, true), medidor('mente', s.c, true)),
          h('div', { class: 'd-cadena' }, [['P', 'Percibe'], ['D', 'Decide'], ['E', 'Ejecuta'], ['F', 'Feedback']].map(([k, t]) => h('div', { class: 'paso' }, h('b', {}, t), s.corto[k]))),
          h('div', { class: 'd-modelo' }, h('span', { class: 'chip modelo' }, s.modelo.etiqueta), h('span', { class: 'nota' }, s.modelo.variante)),
          h('div', { class: 'd-puente', style: { marginTop: '0.9em' } },
            h('p', {}, h('b', {}, sig ? 'Hacia el juego ' + sig.n + ', «' + sig.j.nombre + '»: ' : 'Después de la secuencia: '), s.puenteCorto))),
        h('div', {},
          h('div', { class: 'imagen' }, imagenJuego(s.j)),
          h('p', { class: 'datos-cortos' }, [s.j.participantes, s.j.espacio, s.j.edad === '-' ? 'edad no indicada' : s.j.edad, s.j.duracion].join(', ') + '. Material: ' + s.j.material + '.'),
          h('p', { class: 'datos-cortos' }, APP.procedencia(s.j) + '.'),
          h('div', { style: { display: 'grid', gap: '0.3em', marginTop: '0.6em', fontSize: '0.85em' } },
            h('p', { style: { margin: 0 } }, h('strong', {}, 'Física ' + s.f + ': '), s.rf),
            h('p', { style: { margin: 0 } }, h('strong', {}, 'Cognitiva ' + s.c + ': '), s.rc)))),
      ampliar: () => {
        const j = s.j;
        const varOrig = j.variante && j.variante !== '-' && j.variante !== 'Ninguna';
        return [
          h('h3', {}, 'Ficha original'),
          h('p', {}, h('strong', {}, 'Desarrollo: '), j.descripcion),
          h('p', {}, h('strong', {}, 'Normas: '), j.normas !== '-' ? j.normas : 'sin normas aparte en el Excel.'),
          h('p', {}, h('strong', {}, 'Variantes originales: '), varOrig ? j.variante : 'el Excel no recoge variantes para este juego.'),
          h('h3', {}, 'Procesamiento de la información'),
          h('p', {}, h('strong', {}, 'Estímulo: '), s.pi.estimulo),
          [['P', 'Perceptivo'], ['D', 'Decisión'], ['E', 'Efector'], ['F', 'Feedback']].map(([k, t]) => h('p', {}, h('strong', {}, t + ': '), s.pi[k])),
          h('h3', {}, 'Modelo: ' + s.modelo.etiqueta), h('p', {}, s.modelo.porque), h('p', {}, h('strong', {}, 'Transferencia: '), s.modelo.transferencia),
          h('h3', {}, 'Por qué está en este puesto'), h('p', {}, s.posicion),
          sig ? [h('p', {}, h('strong', {}, 'Más complejo porque: '), s.puente.porque), h('p', {}, h('strong', {}, 'Motriz: '), s.puente.motriz), h('p', {}, h('strong', {}, 'Cognitiva: '), s.puente.cognitiva), h('p', {}, h('strong', {}, 'Aprovecha: '), s.puente.aprovecha), h('p', {}, h('strong', {}, 'Prepara: '), s.puente.prepara)] : h('p', {}, s.siguiente),
          h('h3', {}, 'Adaptaciones del grupo (no originales)'),
          h('ul', { class: 'adaptaciones' }, s.adaptaciones.map((a) => h('li', {}, h('span', { class: 'marca-ad ' + a.tipo }, a.tipo === 'facilitar' ? 'Facilitar' : 'Dificultar'), h('span', { class: 'elemento-ad' }, a.elemento), h('span', {}, a.texto)))),
          h('p', { style: { marginTop: '1em' } }, h('a', { href: '#/juego/' + s.n }, 'Abrir la ficha completa (sale del modo exposición)'))
        ];
      }
    });
  });
  diapos.push({
    etiqueta: 'Análisis', titulo: 'Análisis comparativo', guion: CT.guiones.comparativa,
    pintar: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: '0.8em', flex: 1 } },
      h('h2', {}, 'Análisis comparativo'),
      h('div', { class: 'd-grid-2' },
        APP.graficoProgresion({ sub: null, lectura: null, anchoLogico: 560, altoMax: '52vh' }),
        h('div', {},
          h('table', { class: 'd-tabla' },
            h('thead', {}, h('tr', {}, h('th', {}, 'Juego'), h('th', {}, 'Física'), h('th', {}, 'Cognitiva'), h('th', {}, 'Lo nuevo'))),
            h('tbody', {}, APP.seis.map((s, i) => h('tr', {}, h('th', { scope: 'row' }, s.n + '. ' + s.j.nombre), h('td', {}, String(s.f)), h('td', {}, String(s.c)), h('td', {}, CT.comparativa.nuevo[i]))))),
          h('div', { class: 'd-caja', style: { marginTop: '0.8em' } }, h('p', {}, CT.comparativa.regla))))),
    ampliar: () => [h('p', {}, CT.comparativa.lectura), h('p', {}, CT.comparativa.escalera), APP.tablaProgresion(true)]
  });
  diapos.push({
    etiqueta: 'Cierre', titulo: 'Conclusión', guion: CT.guiones.conclusion,
    pintar: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: '1em', flex: 1 } },
      h('h2', {}, 'Conclusión'),
      h('div', { class: 'd-grid-3' }, CT.conclusion.puntos.map((p) => caja(p.t, h('p', {}, p.d)))),
      h('p', { class: 'd-cita', style: { marginTop: 'auto' } }, CT.meta.titulo + '.')),
    ampliar: () => [h('p', {}, CT.conclusion.cierre), h('h3', {}, 'Cómo elegimos los seis'),
      h('ul', { class: 'lista-limpia' }, CT.seleccion.embudo.map((e) => h('li', {}, h('strong', {}, e.n + ' ' + e.t + ': '), e.d))),
      h('h3', {}, 'Criterios'), h('ul', { class: 'lista-limpia' }, CT.seleccion.criterios.map((c) => h('li', {}, h('strong', {}, c.t + ': '), c.d)))]
  });
  diapos.push({
    etiqueta: 'Anexo A', titulo: 'Anexo: sesión de Santos Berrocal', guion: CT.guiones.santos,
    pintar: () => {
      const sb = CT.santos, tot = sb.fases.reduce((a, f) => a + (f.min + f.max) / 2, 0);
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '0.9em', flex: 1 } },
        h('h2', {}, 'Anexo: modelo de sesión de Santos Berrocal'),
        h('div', { class: 'santos-barra' }, sb.fases.map((f, i) => h('div', { class: 'tramo fase-' + (i + 1), style: { flex: ((f.min + f.max) / 2) / tot, fontSize: '0.8em' } }, h('b', {}, f.nombre), h('span', {}, f.min === f.max ? f.min + ' min' : f.min + '-' + f.max + ' min')))),
        h('div', { class: 'd-grid-3' }, sb.fases.map((f) => caja(f.nombre, h('p', { style: { fontSize: '0.95em' } }, f.d.split('. ')[0].replace(/\.$/, '') + '.')))),
        h('div', { class: 'no-confundir' }, h('h4', {}, 'No confundir'), h('p', {}, sb.seis)));
    },
    ampliar: () => [h('p', {}, CT.santos.relacion), mdP(CT.procesamiento.noConfundir), h('p', {}, 'En el apartado Bonus hay un constructor de sesiones con los juegos de la base de datos.')]
  });
  diapos.push({
    etiqueta: 'Anexo B', titulo: 'Anexo: transferencia y modelos', guion: CT.guiones.transferencia,
    pintar: () => {
      const tr = CT.transferencia;
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '0.9em', flex: 1 } },
        h('h2', {}, 'Anexo: transferencia no es lo mismo que modelo'),
        h('div', { class: 'd-grid-2' },
          h('table', { class: 'd-tabla' }, h('tbody', {}, tr.tipos.map((t) => h('tr', {}, h('th', { scope: 'row' }, t[0]), h('td', {}, t[1]))))),
          caja('El ejemplo de las caídas', mdP(tr.ejemploJudo), h('p', { style: { fontSize: '0.9em' } }, tr.ejemploBD))),
        h('div', { class: 'no-confundir' }, mdP(tr.noConfundir)));
    },
    ampliar: () => [mdP(CT.transferencia.def), mdP(CT.transferencia.enLaSecuencia)]
  });

  /* ---------- Estructura y control ---------- */
  let raiz, escena, diapoNodo, panelGuion, panelAmpliar, contador, pista, bGuion, bAmpliar, actual = 0;
  let verGuion = false, verAmpliar = false;

  function construir() {
    pista = h('nav', { class: 'pista-progreso', 'aria-label': 'Diapositivas' });
    diapos.forEach((d, i) => {
      if (i === 4 || i === 10 || i === 12) pista.appendChild(h('span', { class: 'sep', 'aria-hidden': 'true' }));
      pista.appendChild(h('button', { type: 'button', class: d.juego ? 'juego' : '', 'aria-label': (d.juego ? 'Juego ' : '') + d.titulo, title: d.titulo, onclick: () => ir(i) }, d.etiqueta));
    });
    diapoNodo = h('section', { class: 'diapo', tabindex: '-1', 'aria-live': 'polite' });
    panelGuion = h('aside', { class: 'panel-guion', hidden: true, 'aria-label': 'Guion oral' });
    panelAmpliar = h('aside', { class: 'panel-ampliar', hidden: true, 'aria-label': 'Explicación ampliada' });
    escena = h('div', { class: 'expo-escena' }, diapoNodo, panelGuion, panelAmpliar);
    contador = h('span', { class: 'contador' });
    bGuion = h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => alternarGuion() }, 'Guion ', h('kbd', {}, 'N'));
    bAmpliar = h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => alternarAmpliar() }, 'Ampliar ', h('kbd', {}, 'A'));
    raiz = h('div', { class: 'expo', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Modo exposición', hidden: true },
      h('div', { class: 'expo-arriba' }, h('span', { class: 'titulo-expo' }, CT.meta.titulo), pista),
      escena,
      h('div', { class: 'expo-abajo' },
        h('button', { type: 'button', onclick: () => ir(actual - 1), 'aria-label': 'Diapositiva anterior' }, 'Anterior'),
        contador,
        h('button', { type: 'button', class: 'principal', onclick: () => ir(actual + 1), 'aria-label': 'Diapositiva siguiente' }, 'Siguiente'),
        h('span', { class: 'espacio' }),
        h('span', { class: 'atajos nota' }, 'Flechas para avanzar, 1-6 para ir a un juego'),
        bGuion, bAmpliar,
        h('button', { type: 'button', class: 'boton-pantalla', onclick: pantallaCompleta }, 'Pantalla completa ', h('kbd', {}, 'F')),
        h('button', { type: 'button', onclick: () => salir() }, 'Salir ', h('kbd', {}, 'Esc'))));
    document.body.appendChild(raiz);
    let x0 = null;
    escena.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') x0 = e.clientX; });
    escena.addEventListener('pointerup', (e) => { if (x0 != null) { const dx = e.clientX - x0; if (Math.abs(dx) > 70) ir(actual + (dx < 0 ? 1 : -1)); x0 = null; } });
    document.addEventListener('keydown', teclado);
  }

  function pintarPaneles() {
    const d = diapos[actual];
    panelGuion.hidden = !verGuion;
    bGuion.setAttribute('aria-pressed', String(verGuion));
    if (verGuion) { panelGuion.innerHTML = ''; panelGuion.appendChild(h('h4', {}, 'Guion oral')); panelGuion.appendChild(h('p', {}, d.guion)); }
    panelAmpliar.hidden = !verAmpliar;
    bAmpliar.setAttribute('aria-pressed', String(verAmpliar));
    if (verAmpliar) {
      panelAmpliar.innerHTML = '';
      panelAmpliar.appendChild(h('button', { class: 'cerrar', type: 'button', 'aria-label': 'Cerrar el panel', onclick: () => alternarAmpliar(false) }, '×'));
      panelAmpliar.appendChild(h('h2', { style: { fontSize: '1.9em' } }, d.titulo));
      const cont = h('div', {}, d.ampliar ? d.ampliar() : null);
      panelAmpliar.appendChild(cont);
      panelAmpliar.scrollTop = 0;
    }
  }
  function pintar(animar) {
    const d = diapos[actual];
    diapoNodo.innerHTML = '';
    diapoNodo.className = 'diapo' + (animar ? ' entrando' : '');
    diapoNodo.style.fontSize = '';
    diapoNodo.appendChild(d.pintar());
    diapoNodo.scrollTop = 0;
    requestAnimationFrame(() => requestAnimationFrame(ajustar));
    setTimeout(ajustar, 450);
    diapoNodo.querySelectorAll('img').forEach((im) => { if (!im.complete) im.addEventListener('load', ajustar, { once: true }); });
    contador.textContent = (actual + 1) + ' / ' + diapos.length;
    pista.querySelectorAll('button').forEach((b, i) => {
      if (i === actual) { b.setAttribute('aria-current', 'step'); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      else b.removeAttribute('aria-current');
      b.classList.toggle('hecho', i < actual);
    });
    pintarPaneles();
    document.title = d.titulo + ' | Modo exposición';
  }
  /* Reduce el tamaño del texto de la diapositiva hasta que quepa sin barra de desplazamiento */
  function ajustar() {
    if (!raiz || raiz.hidden) return;
    let escala = 1;
    diapoNodo.style.fontSize = '';
    if (window.matchMedia('(max-width: 900px)').matches) return;
    const cabe = () => diapoNodo.scrollHeight <= diapoNodo.clientHeight + 1;
    while (!cabe() && escala > 0.6) { escala -= 0.04; diapoNodo.style.fontSize = escala.toFixed(2) + 'em'; }
    diapoNodo.querySelectorAll('.escalera').forEach((e) => e._colocar && e._colocar());
  }
  let tAjuste;
  window.addEventListener('resize', () => { clearTimeout(tAjuste); tAjuste = setTimeout(ajustar, 200); });
  document.addEventListener('fullscreenchange', () => setTimeout(ajustar, 150));

  function ir(i) {
    i = Math.max(0, Math.min(diapos.length - 1, i));
    if (i === actual && !raiz.hidden && diapoNodo.hasChildNodes()) return;
    location.hash = '#/expo/' + (i + 1);
  }
  function alternarGuion(v) { verGuion = v == null ? !verGuion : v; pintarPaneles(); }
  function alternarAmpliar(v) { verAmpliar = v == null ? !verAmpliar : v; pintarPaneles(); }
  function pantallaCompleta() {
    if (!document.fullscreenElement) { (raiz.requestFullscreen ? raiz.requestFullscreen() : Promise.reject()).catch(() => {}); }
    else document.exitFullscreen();
  }
  function salir() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    location.hash = APP.rutaAnterior() && !APP.rutaAnterior().startsWith('#/expo') ? APP.rutaAnterior() : '#/';
  }
  function teclado(e) {
    if (!raiz || raiz.hidden) return;
    const t = e.target.tagName;
    if (t === 'INPUT' || t === 'SELECT' || t === 'TEXTAREA') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && t !== 'BUTTON' && t !== 'A')) { e.preventDefault(); ir(actual + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); ir(actual - 1); }
    else if (k === 'Home') { e.preventDefault(); ir(0); }
    else if (k === 'End') { e.preventDefault(); ir(diapos.length - 1); }
    else if (/^[1-6]$/.test(k)) { e.preventDefault(); ir(3 + Number(k)); }
    else if (k === 'n' || k === 'N') { e.preventDefault(); alternarGuion(); }
    else if (k === 'a' || k === 'A') { e.preventDefault(); alternarAmpliar(); }
    else if (k === 'f' || k === 'F') { e.preventDefault(); pantallaCompleta(); }
    else if (k === 'Escape') {
      if (document.fullscreenElement) return;
      e.preventDefault();
      if (verAmpliar) alternarAmpliar(false); else if (verGuion) alternarGuion(false); else salir();
    }
  }

  APP.abrirExpo = function (n) {
    if (!raiz) construir();
    const nuevo = Math.max(0, Math.min(diapos.length - 1, (n || 1) - 1));
    const estabaCerrado = raiz.hidden;
    raiz.hidden = false;
    document.body.classList.add('en-expo');
    const animar = !estabaCerrado && nuevo !== actual;
    actual = nuevo;
    pintar(animar);
    if (estabaCerrado) diapoNodo.focus({ preventScroll: true });
  };
  APP.cerrarExpo = function () {
    if (!raiz) return;
    raiz.hidden = true;
    document.body.classList.remove('en-expo');
    G.ocultarTip();
  };
  APP.expoAbierta = () => raiz && !raiz.hidden;
  APP.numDiapos = diapos.length;
})();
