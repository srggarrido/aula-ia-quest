import { getLocalizedData, normalizeLang, t } from './i18n.js';
import { computeLevel, getModalityConfig, personalizeText } from './state.js';

export function downloadTextFile(filename, content, mimeType = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function openPrintableSheet(title, bodyHtml, lang = 'es') {
  const safeLang = normalizeLang(lang);
  const isVa = safeLang === 'va';
  const win = window.open('', '_blank', 'noopener,noreferrer');
  if (!win) {
    return false;
  }

  const toolbarHint = isVa
    ? 'Vista llesta per a imprimir o guardar com a PDF'
    : 'Vista lista para imprimir o guardar como PDF';
  const printBtnLabel = isVa ? 'Imprimir / Guardar PDF' : 'Imprimir / Guardar PDF';

  const docHtml = `<!DOCTYPE html>
<html lang="${isVa ? 'ca-ES-valencia' : 'es'}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)} — Aula IA Quest</title>
  <style>
    body {
      font-family: Georgia, 'Times New Roman', serif;
      color: #1f2421;
      background: #faf7f2;
      margin: 0;
      padding: 2rem;
      line-height: 1.6;
    }
    .sheet {
      max-width: 780px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e4dbcd;
      border-radius: 14px;
      padding: 2.2rem 2.5rem;
    }
    .toolbar {
      max-width: 780px;
      margin: 0 auto 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: system-ui, sans-serif;
    }
    .btn-print {
      background: #c85a32;
      color: #fff;
      border: 0;
      padding: 0.6rem 1.15rem;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }
    h1 { margin-top: 0; font-size: 1.75rem; color: #1f2421; }
    h2 { font-size: 1.12rem; color: #2f6b55; margin-top: 1.45rem; border-bottom: 1px solid #e4dbcd; padding-bottom: 0.25rem; }
    p, li { font-family: system-ui, sans-serif; font-size: 0.94rem; }
    ul { padding-left: 1.25rem; }
    li + li { margin-top: 0.4rem; }
    .box {
      background: #f5efe6;
      border: 1px solid #e4dbcd;
      border-radius: 10px;
      padding: 0.9rem 1.1rem;
      margin: 1rem 0;
      font-family: system-ui, sans-serif;
    }
    .diploma-frame {
      border: 3px double #c98a2b;
      padding: 2rem;
      border-radius: 12px;
      text-align: center;
    }
    .badge-chip {
      display: inline-block;
      background: #f5efe6;
      border: 1px solid #d9cbb6;
      padding: 0.3rem 0.7rem;
      border-radius: 999px;
      font-size: 0.82rem;
      margin: 0.25rem;
      font-family: system-ui, sans-serif;
    }
    @media print {
      body { background: #fff; padding: 0; }
      .toolbar { display: none; }
      .sheet { border: 0; padding: 0; max-width: 100%; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <span><strong>Aula IA Quest</strong> · ${escapeHtml(toolbarHint)}</span>
    <button class="btn-print" onclick="window.print()">${escapeHtml(printBtnLabel)}</button>
  </div>
  <article class="sheet">
    ${bodyHtml}
  </article>
</body>
</html>`;

  win.document.open();
  win.document.write(docHtml);
  win.document.close();
  return true;
}

export function getPocketGuideMarkdown(lang = 'es') {
  if (normalizeLang(lang) === 'va') {
    return `# Guia de butxaca — Sessions pràctiques d'IA per a docents (Aula IA Quest)

## Disseny de materials amb IA: Antigravity
- Passa de demanar text pla a crear **recursos interactius lleugers** (fitxes autoavaluables, flashcards, casos pràctics o guies web sense servidor ni comptes).
- Fórmula **M-O-I-E**: **Modalitat** (adults a distància o adolescents presencial) + **Objectiu** + **Interacció** + **Estil net**.
- Comença per **1 recurs menut** per a la teua pròxima unitat i itera en 1–2 frases curtes.

## Ensenyar l'alumnat a usar la IA
- De «fes-me la tasca» a **«ajuda'm a entendre-ho»** (prompts en mode tutor socràtic).
- Usa el **Semàfor d'Aula**: Verd (explicar/practicar), Ambre (feedback sobre esborrany propi), Roig (entregar com a propi o pujar dades personals).
- Entrena l'ull crític amb activitats breus de **«Caça l'error de la IA»** i demana 2 línies de transparència d'ús.

## Dissenyar materials amb IA: rúbriques
- Demana **4 criteris × 4 nivells amb conductes observables** (prohibeix adjectius vagues com «regular» o «molt bé»).
- Acompanya sempre la rúbrica d'una **Llista «Abans d'entregar»** (clau en educació a distància amb adults) i un banc de feedback constructiu.
- **Límit ètic:** mai puges treballs amb noms reals ni delegues la nota final a una IA.

---
Generat amb Aula IA Quest · Formació pràctica per a docents.
`;
  }

  return `# Guía de bolsillo — Sesiones prácticas de IA para docentes (Aula IA Quest)

## Diseño de materiales con IA: Antigravity
- Pasa de pedir texto plano a crear **recursos interactivos ligeros** (fichas autoevaluables, flashcards, casos prácticos o guías web sin servidor ni cuentas).
- Fórmula **M-O-I-E**: **Modalidad** (adultos a distancia o adolescentes presencial) + **Objetivo** + **Interacción** + **Estilo limpio**.
- Empieza por **1 recurso pequeño** para tu próxima unidad e itera en 1–2 frases cortas.

## Enseñar al alumnado a usar la IA
- De «hazme la tarea» a **«ayúdame a entenderlo»** (prompts en modo tutor socrático).
- Usa el **Semáforo de Aula**: Verde (explicar/practicar), Ámbar (feedback sobre borrador propio), Rojo (entregar como propio o subir datos personales).
- Entrena el ojo crítico con actividades breves de **«Caza el error de la IA»** y pide 2 líneas de transparencia de uso.

## Diseñar materiales con IA: rúbricas
- Pide **4 criterios × 4 niveles con conductas observables** (prohíbe adjetivos vagos como «regular» o «muy bien»).
- Acompaña siempre la rúbrica de una **Lista «Antes de entregar»** (clave en educación a distancia con adultos) y un banco de feedback constructivo.
- **Límite ético:** nunca subas trabajos con nombres reales ni delegues la nota final a una IA.

---
Generado con Aula IA Quest · Formación práctica para docentes.
`;
}

export function getPocketGuideHtml(lang = 'es') {
  if (normalizeLang(lang) === 'va') {
    return `
      <h1>Guia de butxaca: Sessions pràctiques d'IA docent</h1>
      <p>Resum pràctic d'un full per a aplicar en formació a distància (adults) i educació ordinària (adolescents).</p>
      <h2>Disseny de materials amb IA: Antigravity</h2>
      <div class="box">
        <ul>
          <li><strong>Fórmula M-O-I-E:</strong> Modalitat (distància/adults o ordinària/adolescents) + Objectiu concret + Interacció desitjada + Estil net sense registre.</li>
          <li><strong>Sense saturació:</strong> crea 1 recurs menut i real (5–6 exercicis amb pista i feedback) i poleix-lo en 2 missatges curts.</li>
        </ul>
      </div>
      <h2>Ensenyar l'alumnat a usar la IA</h2>
      <ul>
        <li><strong>Tutor socràtic:</strong> ensenyar-los a demanar «no em dones la solució, fes-me preguntes guia pas a pas».</li>
        <li><strong>Semàfor clar:</strong> Verd (estudiar/repassar), Ambre (feedback sobre esborrany propi), Roig (copiar sense pensar o compartir dades personals).</li>
        <li><strong>Verificació crítica:</strong> comprovar sempre dades, dates i cites perquè la IA pot inventar-les.</li>
      </ul>
      <h2>Dissenyar materials amb IA: rúbriques</h2>
      <ul>
        <li><strong>Descriptors observables:</strong> 4 criteris × 4 nivells descrivint què mostra l'entrega (mai «bé» o «regular»).</li>
        <li><strong>Llista «Abans d'entregar»:</strong> redueix dubtes a l'aula virtual i millora l'autonomia en adults i adolescents.</li>
        <li><strong>Criteri humà i RGPD:</strong> la qualificació final sempre és docent i mai es pugen dades identificables de l'alumnat.</li>
      </ul>
    `;
  }

  return `
    <h1>Guía de bolsillo: Sesiones prácticas de IA docente</h1>
    <p>Resumen práctico de una hoja para aplicar en formación a distancia (adultos) y educación ordinaria (adolescentes).</p>
    <h2>Diseño de materiales con IA: Antigravity</h2>
    <div class="box">
      <ul>
        <li><strong>Fórmula M-O-I-E:</strong> Modalidad (distancia/adultos o ordinaria/adolescentes) + Objetivo concreto + Interacción deseada + Estilo limpio sin registro.</li>
        <li><strong>Sin saturación:</strong> crea 1 recurso pequeño y real (5–6 ejercicios con pista y feedback) y púlelo en 2 mensajes cortos.</li>
      </ul>
    </div>
    <h2>Enseñar al alumnado a usar la IA</h2>
    <ul>
      <li><strong>Tutor socrático:</strong> enseñarles a pedir «no me des la solución, hazme preguntas guía paso a paso».</li>
      <li><strong>Semáforo claro:</strong> Verde (estudiar/repasar), Ámbar (feedback sobre borrador propio), Rojo (copiar sin pensar o compartir datos personales).</li>
      <li><strong>Verificación crítica:</strong> comprobar siempre datos, fechas y citas porque la IA puede inventarlos.</li>
    </ul>
    <h2>Diseñar materiales con IA: rúbricas</h2>
    <ul>
      <li><strong>Descriptores observables:</strong> 4 criterios × 4 niveles describiendo qué muestra la entrega (nunca «bien» o «regular»).</li>
      <li><strong>Lista «Antes de entregar»:</strong> reduce dudas en el aula virtual y mejora la autonomía en adultos y adolescentes.</li>
      <li><strong>Criterio humano y RGPD:</strong> la calificación final siempre es docente y jamás se suben datos identificables del alumnado.</li>
    </ul>
  `;
}

export function getPrivacyChecklistMarkdown(lang = 'es') {
  if (normalizeLang(lang) === 'va') {
    return `# Semàfor d'Ús Segur i Ètic de la IA (Docents + Alumnat)

## VERD — Usos segurs i recomanats
- **Docents:** crear recursos interactius amb Antigravity, esborranys de rúbriques observables, llistes d'autoavaluació i guies d'estudi asincrònic.
- **Alumnat:** demanar explicacions amb exemples quotidians, repassar amb un tutor socràtic i practicar preguntes abans d'una prova.

## AMBRE — Sempre amb revisió humana i esborrany propi
- **Docents:** verificar solucionaris, xifres, cites i absència de biaixos abans de publicar a l'aula virtual o imprimir.
- **Alumnat:** demanar suggeriments de claredat/estructura sobre un esborrany escrit per ells mateixos, revisant cada canvi.

## ROIG — Mai introduir ni delegar açò
- Noms reals, cognoms, correus, qualificacions o informes personals de l'alumnat (RGPD).
- Delegar en una IA la nota definitiva d'una entrega o usar detectors automàtics com a prova única de sanció.
- Entregar text generat per IA fent-lo passar per treball propi.

---
Generat amb Aula IA Quest · Privacitat i criteri pedagògic primer.
`;
  }

  return `# Semáforo de Uso Seguro y Ético de la IA (Docentes + Alumnado)

## VERDE — Usos seguros y recomendados
- **Docentes:** crear recursos interactivos con Antigravity, borradores de rúbricas observables, listas de autoevaluación y guías de estudio asincrónico.
- **Alumnado:** pedir explicaciones con ejemplos cotidianos, repasar con un tutor socrático y practicar preguntas antes de una prueba.

## ÁMBAR — Siempre con revisión humana y borrador propio
- **Docentes:** verificar solucionarios, cifras, citas y ausencia de sesgos antes de publicar en el aula virtual o imprimir.
- **Alumnado:** pedir sugerencias de claridad/estructura sobre un borrador escrito por ellos mismos, revisando cada cambio.

## ROJO — Nunca introducir ni delegar esto
- Nombres reales, apellidos, correos, calificaciones o informes personales del alumnado (RGPD).
- Delegar en una IA la nota definitiva de una entrega o usar detectores automáticos como prueba única de sanción.
- Entregar texto generado por IA haciéndolo pasar por trabajo propio.

---
Generado con Aula IA Quest · Privacidad y criterio pedagógico primero.
`;
}

export function getPrivacyChecklistHtml(lang = 'es') {
  if (normalizeLang(lang) === 'va') {
    return `
      <h1>Semàfor d'Ús Segur i Ètic de la IA (Centre i Aula Virtual)</h1>
      <p>Referència ràpida de protecció de dades (RGPD), transparència i criteri pedagògic per a docents i alumnat.</p>
      <h2>VERD — Usos recomanats</h2>
      <ul>
        <li><strong>Docents:</strong> crear activitats interactives en Antigravity, esborranys de rúbriques observables, llistes de comprovació i feedback base.</li>
        <li><strong>Alumnat:</strong> demanar explicacions clares, analogies, pràctica guiada en mode tutor socràtic i test de repàs.</li>
      </ul>
      <h2>AMBRE — Revisió crítica obligatòria</h2>
      <ul>
        <li><strong>Docents:</strong> comprovar sempre el rigor de solucions, cites i adequació a adults a distància o adolescents.</li>
        <li><strong>Alumnat:</strong> demanar feedback sobre un esborrany propi sense demanar que la IA reescriga la tasca sencera.</li>
      </ul>
      <h2>ROIG — Què NO fer mai</h2>
      <div class="box">
        <ul>
          <li>Introduir noms reals, cognoms, correus, notes individuals o informes mèdics/psicopedagògics (RGPD).</li>
          <li>Delegar la qualificació definitiva en una IA o sancionar basant-se només en detectors automàtics poc fiables.</li>
          <li>Presentar respostes generades per IA com a treball personal sense elaboració ni transparència.</li>
        </ul>
      </div>
    `;
  }

  return `
    <h1>Semáforo de Uso Seguro y Ético de la IA (Centro y Aula Virtual)</h1>
    <p>Referencia rápida de protección de datos (RGPD), transparencia y criterio pedagógico para docentes y alumnado.</p>
    <h2>VERDE — Usos recomendados</h2>
    <ul>
      <li><strong>Docentes:</strong> crear actividades interactivas en Antigravity, borradores de rúbricas observables, listas de comprobación y feedback base.</li>
      <li><strong>Alumnado:</strong> pedir explicaciones claras, analogías, práctica guiada en modo tutor socrático y test de repaso.</li>
    </ul>
    <h2>ÁMBAR — Revisión crítica obligatoria</h2>
    <ul>
      <li><strong>Docentes:</strong> comprobar siempre el rigor de soluciones, citas y adecuación a adultos a distancia o adolescentes.</li>
      <li><strong>Alumnado:</strong> pedir feedback sobre un borrador propio sin pedir que la IA reescriba la tarea entera.</li>
    </ul>
    <h2>ROJO — Qué NO hacer nunca</h2>
    <div class="box">
      <ul>
        <li>Introducir nombres reales, apellidos, correos, notas individuales o informes médicos/psicopedagógicos (RGPD).</li>
        <li>Delegar la calificación definitiva en una IA o sancionar basándose solo en detectores automáticos poco fiables.</li>
        <li>Presentar respuestas generadas por IA como trabajo personal sin elaboración ni transparencia.</li>
      </ul>
    </div>
  `;
}

export function getPersonalizedPackMarkdown(profile, lang = 'es') {
  const safeLang = normalizeLang(lang);
  const isVa = safeLang === 'va';
  const { PROMPT_CARDS } = getLocalizedData(safeLang);
  const mod = getModalityConfig(profile, safeLang);
  const subject = profile.subject || t(safeLang, 'fallbackSubject');
  const header = isVa
    ? `# Pack de 15 Prompts Docents — ${mod.fullLabel} (${subject})\n\nPersonalitzat des d'**Aula IA Quest** per a les sessions de formació (Antigravity · IA amb alumnat · Rúbriques). Substitueix els blocs \`[ENTRE CLAUDÀTORS]\` pel teu tema concret.\n\n`
    : `# Pack de 15 Prompts Docentes — ${mod.fullLabel} (${subject})\n\nPersonalizado desde **Aula IA Quest** para las sesiones de formación (Antigravity · IA con alumnado · Rúbricas). Sustituye los bloques \`[ENTRE CORCHETES]\` por tu tema concreto.\n\n`;
  const tipLabel = isVa ? 'Consell' : 'Consejo';
  const body = PROMPT_CARDS.map((card, idx) => {
    const prompt = personalizeText(card.template, profile, safeLang);
    return `## ${idx + 1}. ${card.title} (${card.category})\n*${tipLabel}:* ${card.tip}\n\n\`\`\`text\n${prompt}\n\`\`\`\n`;
  }).join('\n');
  return header + body;
}

export function getDiplomaHtml(state, lang = 'es') {
  const safeLang = normalizeLang(lang);
  const isVa = safeLang === 'va';
  const { BADGES, MISSIONS } = getLocalizedData(safeLang);
  const { current } = computeLevel(state.xp, safeLang);
  const mod = getModalityConfig(state.profile, safeLang);
  const teacher = (state.profile.teacherName || t(safeLang, 'fallbackTeacher')).trim();
  const subject = state.profile.subject || (isVa ? 'Àmbit transversal' : 'Ámbito transversal');
  const today = new Date().toLocaleDateString(t(safeLang, 'locale'), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const unlockedList = BADGES.filter((b) => state.unlockedBadges.includes(b.id));
  const badgesHtml =
    unlockedList.length > 0
      ? unlockedList.map((b) => `<span class="badge-chip">${escapeHtml(b.name)}</span>`).join('')
      : `<p><em>${
          isVa
            ? 'Completa una sessió per a desbloquejar insígnies i vore-les ací.'
            : 'Completa una sesión para desbloquear insignias y verlas aquí.'
        }</em></p>`;

  if (isVa) {
    return `
      <div class="diploma-frame">
        <p style="text-transform:uppercase;letter-spacing:0.12em;font-size:0.78rem;color:#2f6b55;font-weight:700;">
          Aula IA Quest · Formació pràctica en IA per a docents
        </p>
        <h1 style="font-size:2rem;margin:0.5rem 0;">Constància de Participació i Progrés</h1>
        <p>Es reconeix la realització de les sessions pràctiques: <strong>Disseny de materials amb IA: Antigravity</strong>, <strong>Ensenyar l'alumnat a usar la IA</strong> i <strong>Dissenyar materials amb IA: rúbriques</strong> a:</p>
        <p style="font-size:1.65rem;font-family:Georgia,serif;font-weight:700;color:#c85a32;margin:0.75rem 0;">
          ${escapeHtml(teacher)}
        </p>
        <p style="color:#555;">${escapeHtml(mod.fullLabel)} · ${escapeHtml(subject)}</p>
        <div class="box" style="margin:1.4rem auto;max-width:520px;">
          <p style="margin:0.2rem 0;"><strong>Nivell assolit:</strong> Nivell ${current.level} — ${escapeHtml(current.title)}</p>
          <p style="margin:0.2rem 0;"><strong>Experiència acumulada:</strong> ${state.xp} XP</p>
          <p style="margin:0.2rem 0;"><strong>Sessions completades:</strong> ${state.completedMissions.length} de ${MISSIONS.length}</p>
        </div>
        <h2 style="border:0;text-align:center;margin-top:1.25rem;">Insígnies aconseguides (${unlockedList.length}/${BADGES.length})</h2>
        <div>${badgesHtml}</div>
        <p style="margin-top:2rem;font-size:0.82rem;color:#666;">Emés el ${escapeHtml(today)} des d'Aula IA Quest (format autogestionat).</p>
      </div>
    `;
  }

  return `
    <div class="diploma-frame">
      <p style="text-transform:uppercase;letter-spacing:0.12em;font-size:0.78rem;color:#2f6b55;font-weight:700;">
        Aula IA Quest · Formación práctica en IA para docentes
      </p>
      <h1 style="font-size:2rem;margin:0.5rem 0;">Constancia de Participación y Progreso</h1>
      <p>Se reconoce la realización de las sesiones prácticas: <strong>Diseño de materiales con IA: Antigravity</strong>, <strong>Enseñar al alumnado a usar la IA</strong> y <strong>Diseñar materiales con IA: rúbricas</strong> a:</p>
      <p style="font-size:1.65rem;font-family:Georgia,serif;font-weight:700;color:#c85a32;margin:0.75rem 0;">
        ${escapeHtml(teacher)}
      </p>
      <p style="color:#555;">${escapeHtml(mod.fullLabel)} · ${escapeHtml(subject)}</p>
      <div class="box" style="margin:1.4rem auto;max-width:520px;">
        <p style="margin:0.2rem 0;"><strong>Nivel alcanzado:</strong> Nivel ${current.level} — ${escapeHtml(current.title)}</p>
        <p style="margin:0.2rem 0;"><strong>Experiencia acumulada:</strong> ${state.xp} XP</p>
        <p style="margin:0.2rem 0;"><strong>Sesiones completadas:</strong> ${state.completedMissions.length} de ${MISSIONS.length}</p>
      </div>
      <h2 style="border:0;text-align:center;margin-top:1.25rem;">Insignias conseguidas (${unlockedList.length}/${BADGES.length})</h2>
      <div>${badgesHtml}</div>
      <p style="margin-top:2rem;font-size:0.82rem;color:#666;">Emitido el ${escapeHtml(today)} desde Aula IA Quest (formato autogestionado).</p>
    </div>
  `;
}

export function getDeliverableMarkdown(mission, state, lang = 'es') {
  const safeLang = normalizeLang(lang);
  const isVa = safeLang === 'va';
  const mod = getModalityConfig(state.profile, safeLang);
  const teacher = (state.profile.teacherName || t(safeLang, 'fallbackTeacher')).trim();
  const subject = (state.profile.subject || (isVa ? 'Sense especificar' : 'Sin especificar')).trim();
  const data = state.deliverables?.[mission.id] || {};
  const today = new Date().toLocaleDateString(t(safeLang, 'locale'));

  const lines = isVa
    ? [
        `# ${mission.deliverable.title}`,
        '',
        `- **Docent:** ${teacher}`,
        `- **Modalitat triada:** ${mod.fullLabel}`,
        `- **Matèria / Àmbit:** ${subject}`,
        `- **Sessió:** ${mission.title}`,
        `- **Data:** ${today}`,
        '',
      ]
    : [
        `# ${mission.deliverable.title}`,
        '',
        `- **Docente:** ${teacher}`,
        `- **Modalidad elegida:** ${mod.fullLabel}`,
        `- **Materia / Ámbito:** ${subject}`,
        `- **Sesión:** ${mission.title}`,
        `- **Fecha:** ${today}`,
        '',
      ];

  for (const f of mission.deliverable.fields) {
    const val = (data[f.id] || '').trim() || (isVa ? '(Sense completar)' : '(Sin completar)');
    lines.push(`## ${f.label}`, '', val, '');
  }

  lines.push(
    '---',
    isVa
      ? "Generat des d'Aula IA Quest per a entrega de la sessió."
      : 'Generado desde Aula IA Quest para entrega de la sesión.'
  );
  return lines.join('\n');
}

export function getDeliverableHtml(mission, state, lang = 'es') {
  const safeLang = normalizeLang(lang);
  const isVa = safeLang === 'va';
  const mod = getModalityConfig(state.profile, safeLang);
  const teacher = (state.profile.teacherName || t(safeLang, 'fallbackTeacher')).trim();
  const subject = (state.profile.subject || (isVa ? 'Sense especificar' : 'Sin especificar')).trim();
  const data = state.deliverables?.[mission.id] || {};
  const today = new Date().toLocaleDateString(t(safeLang, 'locale'));

  const fieldsHtml = mission.deliverable.fields
    .map((f) => {
      const val = (data[f.id] || '').trim() || (isVa ? '(Sense completar)' : '(Sin completar)');
      return `
        <h2>${escapeHtml(f.label)}</h2>
        <div class="box" style="white-space:pre-wrap;">${escapeHtml(val)}</div>
      `;
    })
    .join('');

  return `
    <p style="text-transform:uppercase;letter-spacing:0.08em;font-size:0.78rem;color:#2f6b55;font-weight:700;margin-bottom:0.25rem;">
      ${isVa ? "Aula IA Quest · Fitxa d'entrega per a Sergio" : 'Aula IA Quest · Ficha de entrega para Sergio'}
    </p>
    <h1>${escapeHtml(mission.deliverable.title)}</h1>
    <div class="box">
      <p style="margin:0.15rem 0;"><strong>${isVa ? 'Docent:' : 'Docente:'}</strong> ${escapeHtml(teacher)}</p>
      <p style="margin:0.15rem 0;"><strong>${isVa ? 'Modalitat:' : 'Modalidad:'}</strong> ${escapeHtml(mod.fullLabel)} · <strong>${isVa ? 'Matèria:' : 'Materia:'}</strong> ${escapeHtml(subject)}</p>
      <p style="margin:0.15rem 0;"><strong>${isVa ? 'Data:' : 'Fecha:'}</strong> ${escapeHtml(today)}</p>
    </div>
    ${fieldsHtml}
  `;
}

export function getFullTrainerScriptHtml(lang = 'es') {
  const safeLang = normalizeLang(lang);
  const isVa = safeLang === 'va';
  const { MISSIONS } = getLocalizedData(safeLang);

  const stepNames = isVa
    ? {
        guia: 'Pas 1 · Què és (general) → Enfocament docent',
        reto: 'Pas 2 · Repte guiat en grup',
        aula: "Pas 3 · Obertura d'Antigravity i pràctica guiada",
        entrega: 'Pas 4 · Producte final entregable i tancament',
      }
    : {
        guia: 'Paso 1 · Qué es (general) → Enfoque docente',
        reto: 'Paso 2 · Reto guiado en grupo',
        aula: 'Paso 3 · Apertura de Antigravity y práctica guiada',
        entrega: 'Paso 4 · Producto final entregable y cierre',
      };

  const sections = MISSIONS.map((m) => {
    const stepsHtml = Object.entries(stepNames)
      .map(([key, label]) => {
        const s = m.trainerScript?.steps?.[key];
        if (!s) return '';
        return `
          <div class="box">
            <p style="margin:0 0 0.4rem;color:#2f6b55;"><strong>${escapeHtml(label)}</strong></p>
            <p style="margin:0.25rem 0;"><strong>${isVa ? 'Què explicar:' : 'Qué explicar:'}</strong> ${escapeHtml(s.say)}</p>
            <p style="margin:0.25rem 0;"><strong>${isVa ? 'Pregunta per al grup:' : 'Pregunta para el grupo:'}</strong> ${escapeHtml(s.ask)}</p>
            <p style="margin:0.25rem 0;color:#8a431f;"><strong>${isVa ? 'Ull / dubtes típics:' : 'Ojo / dudas típicas:'}</strong> ${escapeHtml(s.watchOut)}</p>
          </div>
        `;
      })
      .join('');

    return `
      <h2>${escapeHtml(m.title)}</h2>
      <p><strong>${isVa ? 'Enfocament del formador:' : 'Enfoque del formador:'}</strong> ${escapeHtml(m.trainerScript?.overview || '')}</p>
      <p><strong>${isVa ? 'Entregable esperat:' : 'Entregable esperado:'}</strong> ${escapeHtml(m.deliverableBadge || '')}</p>
      ${stepsHtml}
    `;
  }).join('');

  return `
    <p style="text-transform:uppercase;letter-spacing:0.1em;font-size:0.78rem;color:#c85a32;font-weight:700;margin-bottom:0.25rem;">
      ${isVa ? 'Ús exclusiu del formador (Sergio)' : 'Uso exclusivo del formador (Sergio)'}
    </p>
    <h1>${isVa ? 'Guió complet del formador — Aula IA Quest' : 'Guion completo del formador — Aula IA Quest'}</h1>
    <p>${
      isVa
        ? 'Guia de suport per a conduir cada sessió pas a pas amb docents (formació a distància per a persones adultes i educació ordinària amb adolescents).'
        : 'Guía de apoyo para conducir cada sesión paso a paso con docentes (formación a distancia para personas adultas y educación ordinaria con adolescentes).'
    }</p>
    ${sections}
  `;
}

