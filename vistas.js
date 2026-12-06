/* Vistas secundarias: base de datos, gráficos, bonus e informe. */
(function () {
  'use strict';
  const DB = window.DB, CT = window.CONTENIDO, APP = window.APP;
  const { h, md, mdP, norm, chips, medidor, imagenJuego, figura, leyenda, seccion } = APP;
  const J = DB.juegos;
  const juegos = J.filter((j) => j.categoria === 'Juego');
  const ORDEN_TIPO = ['Juegos de calentamiento', 'Juegos con finalidad motriz', 'Juegos predeportivos', 'Juegos deportivos', 'Juegos alternativos', 'Práctica de deporte'];
  const ORDEN_FASE = ['Animación', 'Parte principal', 'Vuelta a la calma', 'Análisis de resultados', 'Sin fase indicada'];
  const ORDEN_EDAD = ['8-10', '8-12', '10-12', '11-12', '12-14', '13-14', '13-15', 'Sin dato'];
  const GRUPOS = ['G1', 'G2', 'G3', 'G4', 'G5', 'U'];
  const cuenta = (arr, f) => { const m = {}; arr.forEach((x) => { const k = f(x); m[k] = (m[k] || 0) + 1; }); return m; };
  const pct = (a, b) => Math.round(100 * a / b);
  const mediana = (v) => { const s = v.slice().sort((a, b) => a - b); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : 0; };
  const durMedia = (j) => j.durMin == null ? 0 : (j.durMin + j.durMax) / 2;
  const fmt = (v) => G.fmt(v, 1);

  /* =====================================================
     BASE DE DATOS
     ===================================================== */
  const estado = { q: '', tipo: '', grupo: '', fase: '', edad: '', cat: 'Juego', deporte: '', variante: '', seis: false, orden: 'excel', vista: 'tarjetas' };
  let dialogo;

  function opciones(lista, todas) { return [h('option', { value: '' }, todas)].concat(lista.map((o) => h('option', { value: o.v != null ? o.v : o }, o.t || o))); }
  function selectFiltro(etiqueta, clave, lista, todas) {
    const s = h('select', { onchange: (e) => { estado[clave] = e.target.value; refrescar(); } }, opciones(lista, todas));
    s.value = estado[clave];
    return h('label', {}, etiqueta, s);
  }
  function filtrar() {
    const q = norm(estado.q).trim();
    let r = J.filter((j) => {
      if (estado.tipo && j.tipo !== estado.tipo) return false;
      if (estado.grupo && j.grupo !== estado.grupo) return false;
      if (estado.fase && j.fase !== estado.fase) return false;
      if (estado.edad && j.edadCat !== estado.edad) return false;
      if (estado.cat && j.categoria !== estado.cat) return false;
      if (estado.deporte && (j.deporte || '—') !== estado.deporte) return false;
      if (estado.variante && j.varianteEstado !== estado.variante) return false;
      if (estado.seis && !j.seq) return false;
      if (q) {
        const texto = norm([j.nombre, j.descripcion, j.normas, j.variante, j.material, j.tipo, j.deporte, j.participantes, j.clasificacion].join(' '));
        /* En el Excel el disco se llama «ultimate»: así también lo encuentra quien busque «disco» o «frisbee» */
        const SINONIMOS = { disco: 'ultimate', discos: 'ultimate', frisbee: 'ultimate', frisbi: 'ultimate' };
        if (!q.split(/\s+/).every((t) => texto.includes(t) || (SINONIMOS[t] && texto.includes(SINONIMOS[t])))) return false;
      }
      return true;
    });
    if (estado.orden === 'nombre') r = r.slice().sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    if (estado.orden === 'duracion') r = r.slice().sort((a, b) => durMedia(b) - durMedia(a));
    if (estado.orden === 'cognitiva') r = r.slice().sort((a, b) => ((b.val ? b.val.c * 10 + b.val.f : -1) - (a.val ? a.val.c * 10 + a.val.f : -1)));
    if (estado.orden === 'fisica') r = r.slice().sort((a, b) => ((b.val ? b.val.f * 10 + b.val.c : -1) - (a.val ? a.val.f * 10 + a.val.c : -1)));
    return r;
  }
  function carta(j) {
    return h('a', { class: 'carta', href: '#/catalogo/' + j.id, 'aria-label': j.nombre + ', ' + APP.procedencia(j) },
      h('div', { class: 'miniatura' + (j.imagenes.length ? '' : ' vacia') }, j.imagenes.length ? imagenJuego(j, '', '', true) : 'Sin imagen en el Excel'),
      h('div', { class: 'cuerpo-carta' },
        h('h3', {}, j.nombre),
        h('span', { class: 'procedencia' }, APP.procedencia(j)),
        chips([j.seq ? { t: 'Juego ' + j.seq + ' de la progresión', clase: 'seis' } : null, j.fase, j.edadCat === 'Sin dato' ? 'Edad sin dato' : j.edadCat + ' años', j.duracion, j.varianteEstado === 'Con variante' ? 'Con variante' : null]),
        j.val ? h('div', { class: 'medidores' }, medidor('cuerpo', j.val.f), medidor('mente', j.val.c)) : null));
  }
  function tablaCatalogo(lista) {
    return h('div', { class: 'envoltura-tabla' }, h('table', { class: 'tabla-catalogo' },
      h('thead', {}, h('tr', {}, ['Nombre', 'Práctica', 'Fase', 'Participantes', 'Espacio', 'Edad', 'Duración', 'Material', 'Variante', 'Física', 'Cognitiva'].map((c) => h('th', { scope: 'col' }, c)))),
      h('tbody', {}, lista.map((j) => h('tr', {},
        h('td', {}, h('a', { href: '#/catalogo/' + j.id }, j.nombre), j.seq ? h('div', { class: 'nota' }, 'Juego ' + j.seq + ' de la progresión') : null),
        h('td', {}, APP.procedencia(j)), h('td', {}, j.fase), h('td', {}, j.participantes), h('td', {}, j.espacio), h('td', {}, j.edad), h('td', {}, j.duracion), h('td', {}, j.material),
        h('td', {}, j.variante), h('td', { class: 'num' }, j.val ? String(j.val.f) : '—'), h('td', { class: 'num' }, j.val ? String(j.val.c) : '—'))))));
  }
  let zonaRes, infoRes;
  function refrescar() {
    if (!zonaRes) return;
    const lista = filtrar();
    infoRes.textContent = `${lista.length} ${lista.length === 1 ? 'registro' : 'registros'} de ${J.length}`;
    zonaRes.innerHTML = '';
    if (!lista.length) { zonaRes.appendChild(h('div', { class: 'vacio' }, 'Ningún registro cumple estos filtros. Prueba a quitar alguno o a buscar otra palabra.')); return; }
    zonaRes.appendChild(estado.vista === 'tabla' ? tablaCatalogo(lista) : h('div', { class: 'catalogo' }, lista.map(carta)));
  }
  function vistaCatalogo() {
    const deportes = [...new Set(J.map((j) => j.deporte || '—'))].sort((a, b) => a.localeCompare(b, 'es'));
    const buscar = h('input', { type: 'search', placeholder: 'Nombre, material, norma…', value: estado.q, oninput: (e) => { estado.q = e.target.value; refrescar(); } });
    infoRes = h('p', { class: 'nota', 'aria-live': 'polite', style: { margin: 0 } });
    zonaRes = h('div', {});
    const vistaBtns = ['tarjetas', 'tabla'].map((v) => h('button', { type: 'button', 'aria-pressed': String(estado.vista === v), onclick: (e) => {
      estado.vista = v; e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); refrescar();
    } }, v === 'tarjetas' ? 'Tarjetas' : 'Tabla'));
    const vista = h('div', {},
      h('header', { class: 'cabecera-pagina' }, h('div', { class: 'contenedor' },
        h('h1', {}, 'Base de datos de juegos'),
        h('p', {}, `Los ${J.length} registros del Excel «Diario de prácticas»: ${juegos.length} juegos y el resto, dinámicas de feedback, vuelta a la calma y movilidad. Por defecto se muestran los juegos.`))),
      h('section', { class: 'seccion', style: { paddingTop: '28px' } }, h('div', { class: 'contenedor' },
        h('div', { class: 'filtros', role: 'search' },
          h('label', { class: 'buscar' }, 'Buscar', buscar),
          selectFiltro('Tipo de práctica', 'tipo', ORDEN_TIPO, 'Todos'),
          selectFiltro('Grupo', 'grupo', GRUPOS.map((g) => ({ v: g, t: DB.grupos[g].nombre })), 'Todos'),
          selectFiltro('Fase', 'fase', ORDEN_FASE, 'Todas'),
          selectFiltro('Edad', 'edad', ORDEN_EDAD, 'Todas'),
          h('div', { class: 'fila-2' },
            selectFiltro('Tipo de registro', 'cat', ['Juego', 'Feedback', 'Vuelta a la calma', 'Activación'], 'Todos'),
            selectFiltro('Deporte', 'deporte', deportes, 'Todos'),
            selectFiltro('Variante', 'variante', ['Con variante', 'Indica «Ninguna»', 'Sin variante'], 'Todas'),
            (() => { const s = h('select', { onchange: (e) => { estado.orden = e.target.value; refrescar(); } },
              [['excel', 'Orden del Excel'], ['nombre', 'Nombre (A-Z)'], ['duracion', 'Duración (mayor primero)'], ['fisica', 'Complejidad física'], ['cognitiva', 'Complejidad cognitiva']].map(([v, t]) => h('option', { value: v }, t)));
              s.value = estado.orden; return h('label', {}, 'Ordenar', s); })(),
            h('label', { class: 'casilla' }, (() => { const c = h('input', { type: 'checkbox', onchange: (e) => { estado.seis = e.target.checked; refrescar(); } }); c.checked = estado.seis; return c; })(), 'Solo los seis de la progresión'))),
        h('div', { class: 'resultado-info' }, infoRes, h('div', { class: 'conmutador', role: 'group', 'aria-label': 'Vista' }, vistaBtns)),
        zonaRes,
        h('p', { class: 'nota', style: { marginTop: '18px' } }, 'Las valoraciones de complejidad física y cognitiva (1-5) son del grupo; el resto de campos reproduce el Excel con las erratas corregidas. ',
          h('a', { href: '#/informe#revision' }, 'Ver la revisión de datos'), '.'))));
    requestAnimationFrame(refrescar);
    return vista;
  }
  function abrirFicha(id) {
    const j = APP.porId[id];
    if (!j) return;
    if (!dialogo) {
      dialogo = h('dialog', { class: 'ficha-dialogo', 'aria-labelledby': 'dlg-t' });
      dialogo.addEventListener('close', () => { if (location.hash.startsWith('#/catalogo/')) history.replaceState(null, '', '#/catalogo'); });
      dialogo.addEventListener('click', (e) => { if (e.target === dialogo) dialogo.close(); });
      document.body.appendChild(dialogo);
    }
    const p = APP.practicas[j.practica];
    const dato = (t, v) => [h('dt', {}, t), h('dd', {}, v && v !== '-' ? v : 'Sin dato en el Excel')];
    dialogo.innerHTML = '';
    dialogo.appendChild(h('div', { class: 'dialogo-cabecera' },
      h('div', {}, h('h2', { id: 'dlg-t' }, j.nombre), h('p', { class: 'nota', style: { margin: 0 } }, APP.procedencia(j) + ' · ' + j.id)),
      h('button', { class: 'cerrar', type: 'button', 'aria-label': 'Cerrar ficha', onclick: () => dialogo.close() }, '×')));
    dialogo.appendChild(h('div', { class: 'dialogo-cuerpo' },
      j.seq ? h('div', { class: 'destacado' }, h('p', {}, 'Es el juego ' + j.seq + ' de la progresión. ', h('a', { href: '#/juego/' + j.seq, onclick: () => dialogo.close() }, 'Abrir su ficha didáctica'), '.')) : null,
      h('div', { class: 'dlg-arriba' + (j.imagenes.length ? '' : ' sin-imagen') },
        j.imagenes.length ? h('div', { class: 'galeria' }, j.imagenes.map((im, k) => h('img', { src: im.src, width: im.w, height: im.h, alt: 'Esquema ' + (k + 1) + ' de «' + j.nombre + '»' }))) : h('p', { class: 'nota' }, 'Este registro no tiene imagen en el Excel.'),
        h('dl', { class: 'lista-datos' },
          dato('Práctica', APP.procedencia(j)),
          p.grupo !== 'U' ? dato('Autores', DB.grupos[p.grupo].miembros) : dato('Grupo', 'No indicado en el Excel'),
          dato('Clasificación', j.clasificacion), dato('Participantes', j.participantes), dato('Espacio', j.espacio), dato('Edad', j.edad), dato('Duración', j.duracion), dato('Material', j.material))),
      h('div', {}, h('h4', {}, 'Descripción'), h('p', {}, j.descripcion !== '-' ? j.descripcion : 'Sin descripción en el Excel.'),
        h('h4', {}, 'Normas'), h('p', {}, j.normas !== '-' ? j.normas : 'Sin normas en el Excel.'),
        h('h4', {}, 'Variante'), h('p', {}, j.variante === '-' ? 'Sin variante en el Excel.' : j.variante)),
      j.nombreNota || j.nota ? h('div', { class: 'aviso' }, j.nombreNota ? h('p', {}, j.nombreNota) : null, j.nota ? h('p', {}, j.nota) : null) : null,
      j.val ? h('div', { class: 'tarjeta' }, h('h4', {}, 'Valoración del grupo'),
        h('div', { class: 'dos-medidores', style: { margin: '6px 0 0' } },
          h('div', {}, medidor('cuerpo', j.val.f, true), h('p', { class: 'nota' }, j.val.rf)),
          h('div', {}, medidor('mente', j.val.c, true), h('p', { class: 'nota' }, j.val.rc)))) : null,
      h('p', { class: 'nota' }, 'Fuente: Excel «Diario de prácticas», página ' + j.pagina + ' de la exportación a PDF.')));
    if (!dialogo.open) dialogo.showModal();
  }
  APP.ruta('catalogo', vistaCatalogo);

  /* =====================================================
     GRÁFICOS (datos reales del Excel)
     ===================================================== */
  function vistaGraficos() {
    const C = G.colores;
    const practicasConFeedback = new Set(J.filter((j) => j.categoria === 'Feedback').map((j) => j.practica)).size;
    const deportes = new Set(DB.practicas.filter((p) => p.deporte).map((p) => p.deporte));
    const figs = [];
    let n = 0;
    const nueva = (o) => { n += 1; o.num = n; o.id = 'g' + n; figs.push(o); };

    // 1 Registros por tipo de práctica
    const porTipo = cuenta(J, (j) => j.tipo);
    nueva({ titulo: 'Registros por tipo de práctica', sub: `Todos los registros del Excel (${J.length}).`,
      dibujar: (c) => G.barras(c, { titulo: 'Registros por tipo de práctica', datos: ORDEN_TIPO.map((t) => ({ etiqueta: t, valor: porTipo[t] || 0 })), columna: 'Tipo de práctica', columnaValor: 'Registros' }),
      lectura: (() => {
        const m = ORDEN_TIPO.slice().sort((a, b) => porTipo[b] - porTipo[a]);
        const resto = m.slice(1).map((t) => porTipo[t] || 0);
        const nombre = { 'Práctica de deporte': 'Las prácticas de deporte' }[m[0]] || ('«' + m[0] + '»');
        return `${nombre} reúnen ${porTipo[m[0]]} registros porque son sesiones completas de un deporte; los otros ${resto.length} tipos tienen entre ${Math.min(...resto)} y ${Math.max(...resto)} registros cada uno.`;
      })() });

    // 2 Tipo de registro
    const porCat = cuenta(J, (j) => j.categoria);
    nueva({ titulo: 'Qué tipo de actividad es cada registro', sub: 'Juego, dinámica de feedback, vuelta a la calma o movilidad articular.',
      dibujar: (c) => G.barras(c, { titulo: 'Tipo de registro', datos: Object.keys(porCat).map((k) => ({ etiqueta: k, valor: porCat[k] })), columna: 'Tipo de registro', columnaValor: 'Registros' }),
      lectura: `El ${pct(porCat['Juego'], J.length)} % de los registros son juegos. ${practicasConFeedback} de las ${DB.practicas.length} prácticas cierran con una dinámica de feedback.` });

    // 3 Juegos por grupo
    const porGrupo = cuenta(juegos, (j) => j.grupo);
    nueva({ titulo: 'Juegos aportados por cada grupo', sub: `Solo juegos (${juegos.length}). La práctica de ultimate no indica grupo.`,
      dibujar: (c) => G.barras(c, { titulo: 'Juegos por grupo', datos: GRUPOS.map((g) => ({ etiqueta: DB.grupos[g].nombre, valor: porGrupo[g] || 0, nota: g === 'U' ? 'Práctica de ultimate' : DB.grupos[g].miembros })), columna: 'Grupo', columnaValor: 'Juegos' }),
      lectura: (() => { const m = GRUPOS.slice().sort((a, b) => (porGrupo[b] || 0) - (porGrupo[a] || 0)); return `El ${DB.grupos[m[0]].nombre} es el que más juegos aporta (${porGrupo[m[0]]}).`; })() });

    // 4 Fases
    const porFase = cuenta(J, (j) => j.fase);
    nueva({ titulo: 'Registros según la fase de la sesión', sub: 'Columna «Clasificación» del Excel agrupada en las fases de Santos Berrocal, en su orden.',
      dibujar: (c) => G.columnas(c, { titulo: 'Registros por fase', datos: ORDEN_FASE.map((f) => ({ etiqueta: f.replace(' de ', ' de\n').replace('Sin fase indicada', 'Sin fase\nindicada').replace('Vuelta a la calma', 'Vuelta a\nla calma').replace('Parte principal', 'Parte\nprincipal'), valor: porFase[f] || 0 })), etiquetasLargas: true, columna: 'Fase', columnaValor: 'Registros' }),
      lectura: `La parte principal concentra el ${pct(porFase['Parte principal'], J.length)} % de los registros. Ninguna práctica registra la fase de información como fila propia.` });

    // 5 Deportes
    const porDep = cuenta(juegos.filter((j) => j.deporte), (j) => j.deporte);
    nueva({ titulo: 'Juegos por deporte o modalidad', sub: 'Juegos de las prácticas dedicadas a un deporte concreto.',
      dibujar: (c) => G.barras(c, { titulo: 'Juegos por deporte', datos: Object.keys(porDep).map((k) => ({ etiqueta: k, valor: porDep[k] })), columna: 'Deporte', columnaValor: 'Juegos' }),
      lectura: (() => { const m = Object.keys(porDep).sort((a, b) => porDep[b] - porDep[a]); return `Hay ${deportes.size} deportes o modalidades distintas. Los que más juegos tienen son ${m[0].toLowerCase()} (${porDep[m[0]]}) y ${m[1].toLowerCase()} (${porDep[m[1]]}).`; })() });

    // 6 Edad
    const porEdad = cuenta(juegos, (j) => j.edadCat);
    nueva({ titulo: 'Juegos por franja de edad', sub: 'Edad indicada en el Excel para cada juego.',
      dibujar: (c) => G.columnas(c, { titulo: 'Juegos por edad', datos: ORDEN_EDAD.map((e) => ({ etiqueta: e === 'Sin dato' ? 'Sin\ndato' : e, valor: porEdad[e] || 0 })), etiquetasLargas: true, columna: 'Edad', columnaValor: 'Juegos' }),
      lectura: `La franja 12-14 años es la más frecuente (${porEdad['12-14']} juegos), seguida de 8-10 (${porEdad['8-10']}). Para 10-12 años, la edad de nuestra progresión, hay ${porEdad['10-12']} juegos con esa edad exacta.` });

    // 7 Duración
    const binsDur = [['1-4 min', 1, 4.99], ['5-7 min', 5, 7.99], ['8-10 min', 8, 10.99], ['11-15 min', 11, 15.99], ['16-30 min', 16, 30]];
    const durs = juegos.map(durMedia);
    nueva({ titulo: 'Duración de los juegos', sub: 'Minutos indicados en el Excel; en los rangos (p. ej., 3-5) se usa el punto medio.',
      dibujar: (c) => G.columnas(c, { titulo: 'Duración de los juegos', datos: binsDur.map(([t, a, b]) => ({ etiqueta: t, valor: durs.filter((d) => d >= a && d <= b).length })), columna: 'Duración', columnaValor: 'Juegos' }),
      lectura: `La mediana es de ${fmt(mediana(durs))} minutos y ${juegos.filter((j) => j.durMin === 10 && j.durMax === 10).length} juegos duran exactamente 10 minutos.` });

    // 8 Minutos por tipo
    const minTipo = {}; J.forEach((j) => { minTipo[j.tipo] = (minTipo[j.tipo] || 0) + durMedia(j); });
    const totalMin = Object.values(minTipo).reduce((a, b) => a + b, 0);
    nueva({ titulo: 'Minutos registrados por tipo de práctica', sub: 'Suma de la duración de todos los registros de cada tipo.',
      dibujar: (c) => G.barras(c, { titulo: 'Minutos por tipo de práctica', datos: ORDEN_TIPO.map((t) => ({ etiqueta: t, valor: Math.round(minTipo[t]) })), sufijo: ' min', columna: 'Tipo de práctica', columnaValor: 'Minutos' }),
      lectura: `En total hay unos ${Math.round(totalMin)} minutos de actividad registrada, unas ${fmt(totalMin / 60)} horas de práctica.` });

    // 9 Participantes
    const porPart = cuenta(juegos, (j) => j.participantesCat);
    nueva({ titulo: 'Cómo se organiza a los participantes', sub: 'Columna «Participantes» agrupada en categorías.',
      dibujar: (c) => G.barras(c, { titulo: 'Organización de los participantes', datos: Object.keys(porPart).map((k) => ({ etiqueta: k, valor: porPart[k] })), columna: 'Organización', columnaValor: 'Juegos' }),
      lectura: (() => { const m = Object.keys(porPart).sort((a, b) => porPart[b] - porPart[a]); return `La organización más habitual es «${m[0].toLowerCase()}» (${porPart[m[0]]} juegos); solo ${porPart['Individual'] || 0} juegos son individuales.`; })() });

    // 10 Espacio
    const porEsp = cuenta(juegos, (j) => j.espacioCat);
    nueva({ titulo: 'Espacio utilizado', sub: 'Columna «Espacio» agrupada por medidas.',
      dibujar: (c) => G.barras(c, { titulo: 'Espacio utilizado', datos: Object.keys(porEsp).map((k) => ({ etiqueta: k, valor: porEsp[k] })), columna: 'Espacio', columnaValor: 'Juegos' }),
      lectura: `La pista de 40x20 m es el espacio más usado (${porEsp['40x20 m']} juegos), seguida del cuadrado de 20x20 m (${porEsp['20x20 m']}).` });

    // 11 Material
    const porMat = {}; juegos.forEach((j) => j.materiales.forEach((m) => { porMat[m] = (porMat[m] || 0) + 1; }));
    const matTop = Object.keys(porMat).sort((a, b) => porMat[b] - porMat[a]).slice(0, 12);
    nueva({ titulo: 'Material más utilizado', sub: 'Número de juegos que usan cada material (los doce más frecuentes).',
      dibujar: (c) => G.barras(c, { titulo: 'Material más utilizado', datos: matTop.map((m) => ({ etiqueta: m, valor: porMat[m] })), columna: 'Material', columnaValor: 'Juegos' }),
      lectura: `Balones o pelotas aparecen en ${porMat['Balones o pelotas']} de los ${juegos.length} juegos; conos en ${porMat['Conos']}.` });

    // 12 Nº materiales distintos
    const porNMat = cuenta(juegos, (j) => Math.min(j.materiales.length, 4));
    nueva({ titulo: 'Cuántos materiales distintos necesita cada juego', sub: 'Tipos de material identificados en la columna «Material».',
      dibujar: (c) => G.columnas(c, { titulo: 'Materiales distintos por juego', datos: [0, 1, 2, 3, 4].map((k) => ({ etiqueta: k === 4 ? '4 o más' : k === 0 ? 'Ninguno' : String(k), valor: porNMat[k] || 0 })), columna: 'Materiales distintos', columnaValor: 'Juegos' }),
      lectura: `${porNMat[0] || 0} juegos no necesitan material específico y la mayoría se resuelve con uno o dos tipos de material.` });

    // 13 Variantes por tipo (apiladas)
    const serVar = [{ nombre: 'Con variante', color: C.serie }, { nombre: 'Indica «Ninguna»', color: C.serieClaro, tintaInterior: C.tinta }, { nombre: 'Sin variante', color: C.gris, tintaInterior: C.tinta }];
    const valVar = ORDEN_TIPO.map((t) => serVar.map((s) => juegos.filter((j) => j.tipo === t && j.varianteEstado === s.nombre).length));
    const conVar = juegos.filter((j) => j.varianteEstado === 'Con variante').length;
    nueva({ titulo: 'Variantes por tipo de práctica', sub: 'Proporción de juegos con variante escrita, con «Ninguna» o con la celda vacía.', ancho: true,
      leyenda: leyenda(serVar.map((s) => ({ t: s.nombre, color: s.color }))),
      dibujar: (c) => G.apiladas(c, { titulo: 'Variantes por tipo de práctica', categorias: ORDEN_TIPO, series: serVar, valores: valVar }),
      lectura: (() => { const ratios = ORDEN_TIPO.map((t, i) => [t, valVar[i][0] / valVar[i].reduce((a, b) => a + b, 0)]).sort((a, b) => b[1] - a[1]); return `${conVar} de los ${juegos.length} juegos (${pct(conVar, juegos.length)} %) incluyen alguna variante. Donde más abundan es en ${ratios[0][0] === 'Práctica de deporte' ? 'las prácticas de deporte' : 'los ' + ratios[0][0].toLowerCase()} (${Math.round(100 * ratios[0][1])} %).`; })() });

    // 14 Variantes por grupo
    const porcVarG = GRUPOS.map((g) => { const js = juegos.filter((j) => j.grupo === g); return { etiqueta: DB.grupos[g].nombre, valor: pct(js.filter((j) => j.varianteEstado === 'Con variante').length, js.length), nota: `${js.filter((j) => j.varianteEstado === 'Con variante').length} de ${js.length} juegos` }; });
    nueva({ titulo: 'Juegos con variante, por grupo', sub: 'Porcentaje de los juegos de cada grupo que incluyen una variante escrita.',
      dibujar: (c) => G.barras(c, { titulo: 'Porcentaje de juegos con variante por grupo', datos: porcVarG, sufijo: ' %', max: 100, columna: 'Grupo', columnaValor: '% con variante' }),
      lectura: (() => { const m = porcVarG.slice().sort((a, b) => b.valor - a.valor); return `El ${m[0].etiqueta} es el que más documenta las variantes (${m[0].valor} %).`; })() });

    // 15 Normas por tipo
    const porcNormas = ORDEN_TIPO.map((t) => { const js = juegos.filter((j) => j.tipo === t); const con = js.filter((j) => j.normas !== '-').length; return { etiqueta: t, valor: pct(con, js.length), nota: `${con} de ${js.length} juegos` }; });
    const conNormas = juegos.filter((j) => j.normas !== '-').length;
    nueva({ titulo: 'Juegos con normas escritas, por tipo de práctica', sub: 'Porcentaje de juegos con la columna «Normas» rellena.',
      dibujar: (c) => G.barras(c, { titulo: 'Juegos con normas por tipo de práctica', datos: porcNormas, sufijo: ' %', max: 100, orden: 'ninguno', columna: 'Tipo de práctica', columnaValor: '% con normas' }),
      lectura: `El ${pct(conNormas, juegos.length)} % de los juegos tiene normas escritas aparte de la descripción.` });

    // 16 Extensión de las descripciones
    const gruposPal = GRUPOS.map((g) => ({ etiqueta: DB.grupos[g].nombre, valores: juegos.filter((j) => j.grupo === g && j.palabras > 0).map((j) => ({ v: j.palabras, nombre: j.nombre })) }));
    nueva({ titulo: 'Extensión de las descripciones', sub: 'Cada punto es un juego; la raya vertical marca la mediana de palabras de cada grupo.', ancho: true,
      dibujar: (c) => G.puntos(c, { titulo: 'Palabras por descripción', grupos: gruposPal, ejeX: 'palabras', unidad: 'palabras' }),
      lectura: (() => { const m = gruposPal.map((g) => [g.etiqueta, mediana(g.valores.map((v) => v.v))]).sort((a, b) => b[1] - a[1]); return `El ${m[0][0]} escribe las descripciones más largas (mediana de ${fmt(m[0][1])} palabras); la mediana más baja es de ${fmt(m[m.length - 1][1])} (${m[m.length - 1][0].toLowerCase()}).`; })() });

    // 17 Mapa edad x tipo
    const edadesH = ORDEN_EDAD;
    const valCalor = ORDEN_TIPO.map((t) => edadesH.map((e) => juegos.filter((j) => j.tipo === t && j.edadCat === e).length));
    nueva({ titulo: 'Edad y tipo de práctica', sub: 'Número de juegos de cada tipo de práctica en cada franja de edad.', ancho: true,
      dibujar: (c) => G.calor(c, { titulo: 'Juegos por edad y tipo de práctica', filas: ORDEN_TIPO, columnas: edadesH, valores: valCalor, etiquetaColumna: 'Edad: ' }),
      lectura: (() => { let mx = [0, 0, 0]; valCalor.forEach((f, i) => f.forEach((v, k) => { if (v > mx[0]) mx = [v, i, k]; })); return `La casilla con más juegos es «${ORDEN_TIPO[mx[1]]}» con ${edadesH[mx[2]]} años (${mx[0]} juegos).`; })() });

    // 18 Dinámicas de feedback
    const fb = J.filter((j) => j.categoria === 'Feedback');
    const tecnicas = [
      ['Definir la sesión con una palabra', (d) => d.includes('palabra')],
      ['Opinión abierta sobre la sesión', (d) => d.includes('opinion') || d.includes('comentar') || d.includes('feedback') || d.includes('que les ha parecido')],
      ['Lo que más (y menos) gustó', (d) => d.includes('mas les gusto') || d.includes('mas y lo que menos') || d.includes('favorita')],
      ['Puntuar la implicación del 1 al 10', (d) => d.includes('del 1 al 10')],
      ['Reflexión guiada', (d) => d.includes('reflexion')]
    ];
    const porTec = tecnicas.map(([t, f]) => ({ etiqueta: t, valor: fb.filter((j) => f(norm(j.descripcion))).length }));
    nueva({ titulo: 'Cómo se cierran las sesiones', sub: `Técnicas de las ${fb.length} dinámicas de feedback (una dinámica puede usar varias).`,
      dibujar: (c) => G.barras(c, { titulo: 'Técnicas de feedback', datos: porTec, columna: 'Técnica', columnaValor: 'Dinámicas' }),
      lectura: (() => { const m = porTec.slice().sort((a, b) => b.valor - a.valor); return `La técnica más repetida es «${m[0].etiqueta.toLowerCase()}» (${m[0].valor} dinámicas).`; })() });

    // 19 Matriz de valoración
    const valorados = juegos.filter((j) => j.val);
    const celdas = {}; valorados.forEach((j) => { const k = j.val.f + '-' + j.val.c; (celdas[k] = celdas[k] || { x: j.val.f, y: j.val.c, n: 0, items: [] }); celdas[k].n++; celdas[k].items.push(j.nombre); });
    const diag = valorados.filter((j) => j.val.f === j.val.c).length, masC = valorados.filter((j) => j.val.c > j.val.f).length, masF = valorados.filter((j) => j.val.f > j.val.c).length;
    nueva({ titulo: 'Matriz de complejidad de los 77 juegos', sub: 'Valoración del grupo, no medida. El tamaño del círculo indica cuántos juegos hay en cada casilla; los números 1-6 marcan nuestra progresión.', ancho: true,
      leyenda: leyenda([{ t: 'Juegos de la base de datos', color: C.serieClaro }, { t: 'Juegos de la progresión', color: C.tinta }]),
      dibujar: (c) => G.matriz(c, { titulo: 'Matriz de complejidad física y cognitiva', celdas: Object.values(celdas), camino: APP.seis.map((s) => ({ x: s.f, y: s.c, n: s.n })) }),
      lectura: `${diag} juegos tienen la misma complejidad física y cognitiva, ${masF} exigen más al cuerpo que a la mente y ${masC} más a la mente que al cuerpo. Nuestra progresión recorre la matriz en diagonal sin retroceder.` });

    const total = figs.length;
    return h('div', {},
      h('header', { class: 'cabecera-pagina' }, h('div', { class: 'contenedor' },
        h('h1', {}, 'Gráficos de la base de datos'),
        h('p', {}, `${total - 1} gráficos hechos con los datos reales del Excel y una matriz con nuestra valoración. Cada uno tiene su tabla de datos.`))),
      h('section', { class: 'seccion', style: { paddingTop: '28px' } }, h('div', { class: 'contenedor' },
        h('div', { class: 'resumen-kpi' },
          [[J.length, 'registros en el Excel'], [juegos.length, 'juegos'], [DB.practicas.length, 'prácticas'], [deportes.size, 'deportes o modalidades']].map(([v, t]) => h('div', { class: 'kpi' }, h('b', {}, String(v)), h('span', {}, t)))),
        h('ul', { class: 'indice-graficos', 'aria-label': 'Índice de gráficos' }, figs.map((f) => h('li', {}, h('a', { href: '#/graficos#' + f.id }, f.num + '. ' + f.titulo)))),
        h('div', { class: 'graficos' }, figs.map((f) => figura(f))))));
  }
  APP.ruta('graficos', vistaGraficos);

  /* =====================================================
     BONUS TRACK
     ===================================================== */
  function constructor() {
    const fases = CT.santos.fases;
    const slots = { 'Animación': 3, 'Parte principal': 4, 'Vuelta a la calma': 2, 'Análisis de resultados': 2 };
    const opcionesFase = (f) => J.filter((j) => {
      if (f === 'Análisis de resultados') return j.categoria === 'Feedback';
      if (f === 'Parte principal') return j.fase === 'Parte principal' || j.fase === 'Sin fase indicada';
      if (f === 'Vuelta a la calma') return j.fase === 'Vuelta a la calma' && j.categoria !== 'Feedback';
      return j.fase === f;
    });
    const sel = {};
    const infoInput = h('input', { type: 'number', min: 0, max: 15, value: 4, style: { width: '5em', padding: '6px', border: '1px solid #c5d0da', borderRadius: '6px' }, 'aria-label': 'Minutos de información', oninput: actualizar });
    const barra = h('div', { class: 'santos-barra', 'aria-live': 'polite', style: { marginTop: '10px' } });
    const resumen = h('p', { style: { marginTop: '10px', fontWeight: 600 } });
    const avisos = h('ul', { class: 'lista-limpia' });
    const estados = {};
    const filas = fases.map((f) => {
      const est = h('span', { class: 'estado' });
      estados[f.nombre] = est;
      let control;
      if (f.nombre === 'Información') control = h('div', {}, h('label', {}, infoInput, ' minutos'), h('p', { class: 'nota', style: { margin: '4px 0 0' } }, 'En el Excel no hay filas de esta fase: se indica el tiempo a mano.'));
      else {
        sel[f.nombre] = [];
        const ops = opcionesFase(f.nombre);
        control = h('div', {}, Array.from({ length: slots[f.nombre] }, (_, k) => {
          const s = h('select', { 'aria-label': f.nombre + ', actividad ' + (k + 1), onchange: actualizar },
            [h('option', { value: '' }, '— Ninguna —')].concat(ops.map((j) => h('option', { value: j.id }, `${j.nombre} (${APP.procedencia(j)}) · ${j.duracion}`))));
          sel[f.nombre].push(s);
          return s;
        }));
      }
      return h('div', { class: 'fila-fase' }, h('div', {}, h('h4', {}, f.nombre), h('span', { class: 'rango' }, 'Recomendado: ' + (f.min === f.max ? f.min : f.min + '-' + f.max) + ' min')), control, est);
    });
    function minutosFase(f) {
      if (f.nombre === 'Información') return Number(infoInput.value) || 0;
      return sel[f.nombre].reduce((a, s) => a + (s.value ? durMedia(APP.porId[s.value]) : 0), 0);
    }
    function actualizar() {
      if (!sel['Animación']) return;
      const mins = fases.map(minutosFase);
      const total = mins.reduce((a, b) => a + b, 0);
      barra.innerHTML = '';
      fases.forEach((f, i) => { if (mins[i] > 0) barra.appendChild(h('div', { class: 'tramo fase-' + (i + 1), style: { flex: mins[i] }, title: f.nombre + ': ' + fmt(mins[i]) + ' min' }, h('b', {}, f.nombre), h('span', {}, fmt(mins[i]) + ' min'))); });
      if (!total) barra.appendChild(h('div', { class: 'tramo', style: { flex: 1, background: '#eef2f6', color: '#45566a' } }, 'Elige actividades para ver la sesión.'));
      avisos.innerHTML = '';
      fases.forEach((f, i) => {
        const m = mins[i];
        const ok = m >= f.min && m <= f.max;
        estados[f.nombre].textContent = (m ? fmt(m) + ' min' : 'Sin tiempo') + (ok ? ': dentro del rango' : m < f.min ? ': por debajo' : ': por encima');
        estados[f.nombre].className = 'estado ' + (ok ? 'bien' : 'mal');
        if (!ok && total) avisos.appendChild(h('li', {}, `${f.nombre}: ${m ? fmt(m) + ' min' : 'sin actividades'}, recomendado ${f.min === f.max ? f.min : f.min + '-' + f.max} min.`));
      });
      resumen.textContent = `Duración total: ${fmt(total)} min (el modelo suma entre 49 y 55 min).`;
    }
    function cargar(conf) {
      infoInput.value = conf.info;
      Object.keys(sel).forEach((f) => sel[f].forEach((s, k) => { s.value = (conf[f] && conf[f][k]) || ''; }));
      actualizar();
    }
    const bm = { info: 4, 'Animación': ['J100', 'J101', 'J102'], 'Parte principal': ['J103', 'J104', 'J105'], 'Vuelta a la calma': ['J106'], 'Análisis de resultados': [] };
    const bc = { info: 4, 'Animación': ['J079'], 'Parte principal': ['J080', 'J081', 'J082'], 'Vuelta a la calma': ['J083'], 'Análisis de resultados': ['J084'] };
    requestAnimationFrame(actualizar);
    return h('div', { class: 'constructor' },
      h('div', { class: 'no-imprimir', style: { display: 'flex', gap: '10px', flexWrap: 'wrap' } },
        h('button', { class: 'boton peque borde', type: 'button', onclick: () => cargar(bm) }, 'Cargar la sesión de balonmano (Grupo 2)'),
        h('button', { class: 'boton peque borde', type: 'button', onclick: () => cargar(bc) }, 'Cargar la sesión de baloncesto (Grupo 1)'),
        h('button', { class: 'boton peque borde', type: 'button', onclick: () => cargar({ info: 4 }) }, 'Vaciar')),
      filas, barra, resumen, avisos);
  }

  function laboratorio() {
    let base = APP.seis[0];
    const sel = new Set();
    const res = h('div', { class: 'tarjeta lab-resultado', 'aria-live': 'polite' });
    const elegir = h('select', { 'aria-label': 'Juego de partida', onchange: (e) => { base = APP.seis[Number(e.target.value)]; pintar(); }, style: { width: '100%', padding: '8px', border: '1px solid #c5d0da', borderRadius: '6px' } },
      APP.seis.map((s, i) => h('option', { value: i }, s.n + '. ' + s.j.nombre)));
    const lista = h('div', { class: 'lab-opciones' }, CT.laboratorio.map((m) => {
      const signo = (v) => v > 0 ? '+' + v : v < 0 ? String(v) : '0';
      const cb = h('input', { type: 'checkbox', onchange: (e) => { if (e.target.checked) sel.add(m.id); else sel.delete(m.id); pintar(); } });
      return h('label', {}, cb, h('span', {}, h('strong', {}, m.t), h('br'), h('span', { class: 'nota' }, m.el + '. ' + m.e)), h('span', { class: 'efecto' }, 'F ' + signo(m.f) + ' · C ' + signo(m.c)));
    }));
    function pintar() {
      let df = 0, dc = 0;
      CT.laboratorio.forEach((m) => { if (sel.has(m.id)) { df += m.f; dc += m.c; } });
      const f = Math.max(1, Math.min(5, base.f + df)), c = Math.max(1, Math.min(5, base.c + dc));
      res.innerHTML = '';
      res.appendChild(h('h3', {}, base.j.nombre));
      res.appendChild(h('p', { class: 'nota' }, 'Valoración original'));
      res.appendChild(medidor('cuerpo', base.f, true)); res.appendChild(medidor('mente', base.c, true));
      res.appendChild(h('p', { class: 'nota', style: { marginTop: '12px' } }, 'Con las modificaciones elegidas'));
      res.appendChild(medidor('cuerpo', f, true)); res.appendChild(medidor('mente', c, true));
      const lectura = !sel.size ? 'Marca una o varias modificaciones de la lógica interna.' :
        (f === base.f && c === base.c ? 'Los cambios se compensan: el juego queda en un nivel parecido.' :
          `El juego pasa de ${base.f} y ${base.c} a ${f} y ${c}. ` + (c > base.c && f <= base.f ? 'Sube la exigencia cognitiva sin cargar más el cuerpo.' : f > base.f && c <= base.c ? 'Sube la exigencia física sin añadir carga cognitiva.' : ''));
      res.appendChild(h('p', { style: { marginTop: '12px' } }, lectura));
      res.appendChild(h('p', { class: 'nota' }, 'Estimación orientativa: cada modificación suma o resta un punto y el resultado se limita a la escala de 1 a 5.'));
    }
    pintar();
    return h('div', { class: 'lab' }, h('div', {}, h('label', { style: { display: 'block', fontWeight: 600, marginBottom: '10px' } }, 'Juego de partida', elegir), lista), res);
  }

  function test() {
    let aciertos = 0, respondidas = 0;
    const marcador = h('p', { 'aria-live': 'polite', style: { fontWeight: 600 } }, `0 de ${CT.quiz.length} respondidas.`);
    const preguntas = CT.quiz.map((q, i) => {
      const resp = h('div', { class: 'respuesta', hidden: true });
      let hecho = false;
      const fs = h('fieldset', {}, h('legend', {}, (i + 1) + '. ' + q.q), q.o.map((op, k) => {
        const r = h('input', { type: 'radio', name: 'q' + i, value: k, onchange: () => {
          if (hecho) return;
          hecho = true; respondidas++;
          const bien = k === q.a; if (bien) aciertos++;
          resp.hidden = false; resp.className = 'respuesta ' + (bien ? 'bien' : 'mal');
          resp.textContent = (bien ? 'Correcto. ' : 'No: la respuesta es «' + q.o[q.a] + '». ') + q.e;
          fs.querySelectorAll('input').forEach((x) => { x.disabled = true; });
          marcador.textContent = `${respondidas} de ${CT.quiz.length} respondidas, ${aciertos} ${aciertos === 1 ? 'acierto' : 'aciertos'}.`;
        } });
        return h('label', {}, r, op);
      }));
      return h('div', { class: 'quiz-pregunta' }, fs, resp);
    });
    return h('div', { style: { display: 'grid', gap: '12px' } }, marcador, preguntas);
  }

  APP.ruta('bonus', () => h('div', {},
    h('header', { class: 'cabecera-pagina' }, h('div', { class: 'contenedor' },
      h('h1', {}, 'Bonus Track'),
      h('p', {}, 'Tres herramientas para usar en la exposición o después: montar una sesión con los juegos de la base de datos, modificar la lógica interna de un juego y un test para la clase.'))),
    seccion('constructor', 'Constructor de sesiones según Santos Berrocal', 'Elige actividades de la base de datos para cada fase y comprueba si la sesión respeta los tiempos del modelo. Las dos sesiones de ejemplo son prácticas reales del Excel.', constructor(), 'blanca'),
    seccion('laboratorio', 'Laboratorio de lógica interna', 'Modificar un elemento de la lógica interna (espacio, participantes, material, normas, comunicación, tiempo o puntuación) cambia lo que pide el juego. Elige uno de nuestros seis juegos y prueba.', laboratorio()),
    seccion('test', 'Test para la clase', 'Seis preguntas para comprobar si se distinguen los modelos, los mecanismos y la transferencia.', test(), 'blanca')));

  /* =====================================================
     INFORME
     ===================================================== */
  function tablaValoracion() {
    const valorados = J.filter((j) => j.val);
    let tipo = '';
    const cuerpo = h('tbody');
    function pintar() {
      cuerpo.innerHTML = '';
      valorados.filter((j) => !tipo || j.tipo === tipo).forEach((j) => cuerpo.appendChild(h('tr', {},
        h('td', {}, h('a', { href: '#/catalogo/' + j.id }, j.nombre), j.seq ? h('div', { class: 'nota' }, 'Juego ' + j.seq + ' de la progresión') : null),
        h('td', {}, APP.procedencia(j)), h('td', {}, j.edadCat),
        h('td', { class: 'v' }, String(j.val.f)), h('td', {}, j.val.rf),
        h('td', { class: 'v' }, String(j.val.c)), h('td', {}, j.val.rc))));
    }
    pintar();
    const s = h('select', { onchange: (e) => { tipo = e.target.value; pintar(); }, style: { padding: '6px', border: '1px solid #c5d0da', borderRadius: '6px' } }, opciones(ORDEN_TIPO, 'Todos los tipos de práctica'));
    return h('div', {}, h('label', { class: 'no-imprimir', style: { display: 'inline-flex', gap: '10px', alignItems: 'center', marginBottom: '10px', fontWeight: 600 } }, 'Filtrar', s),
      h('div', { class: 'envoltura-tabla' }, h('table', { class: 'tabla-catalogo tabla-valoracion' },
        h('thead', {}, h('tr', {}, ['Juego', 'Práctica', 'Edad', 'Física', 'Por qué', 'Cognitiva', 'Por qué'].map((c) => h('th', { scope: 'col' }, c)))), cuerpo)));
  }

  APP.ruta('informe', () => {
    const sl = CT.seleccion;
    const maxN = sl.embudo[0].n;
    return h('div', {},
      h('header', { class: 'cabecera-pagina' }, h('div', { class: 'contenedor' },
        h('h1', {}, 'Informe del trabajo'),
        h('p', {}, 'Cómo elegimos y ordenamos los seis juegos, la tabla de la progresión y la comprobación de los criterios de evaluación.'),
        h('p', { class: 'no-imprimir', style: { marginTop: '14px' } }, h('button', { class: 'boton peque', type: 'button', onclick: () => window.print() }, 'Imprimir o guardar en PDF')))),
      seccion('seleccion', '1. Selección de los seis juegos', 'Partimos de todos los registros del Excel y fuimos aplicando criterios hasta quedarnos con seis.', [
        h('div', { class: 'embudo' }, sl.embudo.map((e) => h('div', { class: 'escalon' }, h('span', { class: 'cifra' }, String(e.n)),
          h('div', { class: 'barra-embudo', style: { width: Math.max(28, 100 * e.n / maxN) + '%' } }, h('b', {}, e.t), h('div', { style: { fontSize: '0.9rem' } }, e.d))))),
        h('h3', { style: { marginTop: '26px' } }, 'Criterios'),
        h('div', { class: 'rejilla-3' }, sl.criterios.map((c) => h('div', { class: 'tarjeta' }, h('h4', {}, c.t), h('p', { class: 'nota' }, c.d)))),
        h('h3', { style: { marginTop: '26px' } }, 'Alternativas que valoramos'),
        h('ul', { class: 'lista-limpia' }, sl.alternativas.map((a) => h('li', {}, a.t))),
        h('div', { class: 'tarjeta', style: { marginTop: '18px' } }, h('h4', {}, sl.otraProgresion.t), h('p', {}, sl.otraProgresion.d))
      ], 'blanca'),
      seccion('tabla', '2. Tabla de la progresión', 'Valoración física y cognitiva de cada juego, nivel de cada mecanismo de procesamiento y factores que la justifican.', [
        APP.tablaProgresion(true),
        h('h3', { style: { marginTop: '26px' } }, 'Justificación de cada transición'),
        h('div', { class: 'envoltura-tabla' }, h('table', { class: 'tabla-progresion' },
          h('thead', {}, h('tr', {}, ['Paso', 'Por qué es más complejo', 'Nueva exigencia motriz', 'Nueva exigencia cognitiva', 'Lo que aprovecha', 'Lo que prepara'].map((c) => h('th', {}, c)))),
          h('tbody', {}, APP.seis.slice(0, 5).map((s, i) => h('tr', {}, h('th', { scope: 'row' }, `${s.n} → ${s.n + 1}`, h('div', { class: 'nota' }, s.j.nombre + ' → ' + APP.seis[i + 1].j.nombre)),
            h('td', {}, s.puente.porque), h('td', {}, s.puente.motriz), h('td', {}, s.puente.cognitiva), h('td', {}, s.puente.aprovecha), h('td', {}, s.puente.prepara)))))),
        h('div', { style: { marginTop: '22px' } }, APP.graficoProgresion())
      ]),
      seccion('valoracion', '3. Tabla interna de valoración', 'Los 77 juegos valorables con su complejidad física y cognitiva. Es la tabla que usamos para buscar la progresión.', tablaValoracion(), 'blanca'),
      seccion('rubrica', '4. Comprobación de los criterios de evaluación', 'Sin el PDF de la rúbrica no conocemos los descriptores de cada nivel; comprobamos los criterios que nos indicasteis.', [
        h('div', { class: 'envoltura-tabla' }, h('table', { class: 'tabla-catalogo rubrica-tabla' },
          h('thead', {}, h('tr', {}, ['Criterio', 'Cómo lo cubre la web', 'Dónde', 'Estado'].map((c) => h('th', {}, c)))),
          h('tbody', {}, CT.rubrica.map((r) => h('tr', {}, h('th', { scope: 'row' }, r.c), h('td', {}, r.d), h('td', {}, chips(r.donde.split(' · '))), h('td', { class: 'estado' }, 'Cubierto'))))))
      ]),
      seccion('revision', '5. Revisión de los datos del Excel', 'Lo que encontramos al pasar el Excel a la web. Ninguno de estos puntos afecta a los seis juegos salvo el espacio de «Los cuatro castillos».', [
        h('ul', { class: 'lista-limpia' }, CT.revision.map((r) => h('li', {}, r))),
        h('figure', { style: { margin: '18px 0 0', maxWidth: '360px' } },
          h('div', { class: 'marco-imagen' }, h('img', { src: 'img/juegos/sin-asignar-image31.png', alt: 'Imagen del Excel sin asignar: siete jugadores en círculo con un balón', width: 270, height: 225 })),
          h('figcaption', { class: 'pie-imagen' }, 'La imagen descolocada de la página 4, sin asignar a ningún juego.'))
      ], 'blanca'),
      seccion('faltan', '6. Documentos que no recibimos', null, [h('ul', { class: 'lista-limpia' }, CT.faltan.map((r) => h('li', {}, r)))]),
      seccion('referencias', '7. Referencias', null, [h('ul', { class: 'lista-limpia' }, CT.referencias.map((r) => h('li', {}, r.r, r.apuntes ? '' : ' (complementaria, no está en los apuntes)')))], 'blanca'));
  });

  /* Títulos y acciones posteriores al pintado */
  const rutasInternas = {
    catalogo: { titulo: 'Base de datos', despues: (params) => { if (params[0]) abrirFicha(params[0]); else if (dialogo && dialogo.open) dialogo.close(); } },
    graficos: { titulo: 'Gráficos' }, bonus: { titulo: 'Bonus Track' }, informe: { titulo: 'Informe' }
  };
  Object.keys(rutasInternas).forEach((k) => APP.configurarRuta(k, rutasInternas[k]));
})();
