import { BADGES, MISSIONS, PROMPT_CARDS } from './data.js';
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

export function openPrintableSheet(title, bodyHtml) {
  const win = window.open('', '_blank', 'noopener,noreferrer');
  if (!win) {
    return false;
  }

  const docHtml = `<!DOCTYPE html>
<html lang="es">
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
    <span><strong>Aula IA Quest</strong> · Vista lista para imprimir o guardar como PDF</span>
    <button class="btn-print" onclick="window.print()">Imprimir / Guardar PDF</button>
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

export function getPocketGuideMarkdown() {
  return `# Guía de bolsillo — Formación docente en 3 sesiones (Aula IA Quest)

## Sesión 1 · Diseño de materiales con IA: Antigravity
- Pasa de pedir texto plano a crear **recursos interactivos ligeros** (fichas autoevaluables, flashcards, casos prácticos o guías web sin servidor ni cuentas).
- Fórmula **M-O-I-E**: **Modalidad** (adultos a distancia o adolescentes presencial) + **Objetivo** + **Interacción** + **Estilo limpio**.
- Empieza por **1 recurso pequeño** para tu próxima unidad e itera en 1–2 frases cortas.

## Sesión 2 · Enseñar al alumnado a usar la IA
- De «hazme la tarea» a **«ayúdame a entenderlo»** (prompts en modo tutor socrático).
- Usa el **Semáforo de Aula**: Verde (explicar/practicar), Ámbar (feedback sobre borrador propio), Rojo (entregar como propio o subir datos personales).
- Entrena el ojo crítico con actividades breves de **«Caza el error de la IA»** y pide 2 líneas de transparencia de uso.

## Sesión 3 · Diseñar materiales con IA: Rúbricas
- Pide **4 criterios × 4 niveles con conductas observables** (prohíbe adjetivos vagos como «regular» o «muy bien»).
- Acompaña siempre la rúbrica de una **Lista «Antes de entregar»** (clave en educación a distancia con adultos) y un banco de feedback constructivo.
- **Límite ético:** nunca subas trabajos con nombres reales ni delegues la nota final a una IA.

---
Generado con Aula IA Quest · Formación práctica para claustros.
`;
}

export function getPocketGuideHtml() {
  return `
    <h1>Guía de bolsillo: Taller IA Docente (3 sesiones)</h1>
    <p>Resumen práctico de una hoja para aplicar en formación a distancia (adultos) y educación ordinaria (adolescentes).</p>
    <h2>Sesión 1 · Diseño de materiales con Antigravity</h2>
    <div class="box">
      <ul>
        <li><strong>Fórmula M-O-I-E:</strong> Modalidad (distancia/adultos o ordinaria/adolescentes) + Objetivo concreto + Interacción deseada + Estilo limpio sin registro.</li>
        <li><strong>Sin saturación:</strong> crea 1 recurso pequeño y real (5–6 ejercicios con pista y feedback) y púlelo en 2 mensajes cortos.</li>
      </ul>
    </div>
    <h2>Sesión 2 · Enseñar al alumnado a usar la IA</h2>
    <ul>
      <li><strong>Tutor socrático:</strong> enseñarles a pedir «no me des la solución, hazme preguntas guía paso a paso».</li>
      <li><strong>Semáforo claro:</strong> Verde (estudiar/repasar), Ámbar (feedback sobre borrador propio), Rojo (copiar sin pensar o compartir datos personales).</li>
      <li><strong>Verificación crítica:</strong> comprobar siempre datos, fechas y citas porque la IA puede inventarlos.</li>
    </ul>
    <h2>Sesión 3 · Rúbricas y evaluación formativa</h2>
    <ul>
      <li><strong>Descriptores observables:</strong> 4 criterios × 4 niveles describiendo qué muestra la entrega (nunca «bien» o «regular»).</li>
      <li><strong>Lista «Antes de entregar»:</strong> reduce dudas en el aula virtual y mejora la autonomía en adultos y adolescentes.</li>
      <li><strong>Criterio humano y RGPD:</strong> la calificación final siempre es docente y jamás se suben datos identificables del alumnado.</li>
    </ul>
  `;
}

export function getPrivacyChecklistMarkdown() {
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

export function getPrivacyChecklistHtml() {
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

export function getPersonalizedPackMarkdown(profile) {
  const mod = getModalityConfig(profile);
  const subject = profile.subject || 'Tu materia';
  const header = `# Pack de 15 Prompts Docentes — ${mod.fullLabel} (${subject})\n\nPersonalizado desde **Aula IA Quest** para las 3 sesiones del claustro (Antigravity · Alumnado · Rúbricas). Sustituye los bloques \`[ENTRE CORCHETES]\` por tu tema concreto.\n\n`;
  const body = PROMPT_CARDS.map((card, idx) => {
    const prompt = personalizeText(card.template, profile);
    return `## ${idx + 1}. ${card.title} (${card.category})\n*Consejo:* ${card.tip}\n\n\`\`\`text\n${prompt}\n\`\`\`\n`;
  }).join('\n');
  return header + body;
}

export function getDiplomaHtml(state) {
  const { current } = computeLevel(state.xp);
  const mod = getModalityConfig(state.profile);
  const teacher = (state.profile.teacherName || 'Compañero/a Docente').trim();
  const subject = state.profile.subject || 'Ámbito transversal';
  const today = new Date().toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const unlockedList = BADGES.filter((b) => state.unlockedBadges.includes(b.id));
  const badgesHtml =
    unlockedList.length > 0
      ? unlockedList.map((b) => `<span class="badge-chip">${escapeHtml(b.name)}</span>`).join('')
      : '<p><em>Completa tu primera sesión para desbloquear insignias y verlas aquí.</em></p>';

  return `
    <div class="diploma-frame">
      <p style="text-transform:uppercase;letter-spacing:0.12em;font-size:0.78rem;color:#2f6b55;font-weight:700;">
        Aula IA Quest · Taller práctico para el claustro (3 sesiones)
      </p>
      <h1 style="font-size:2rem;margin:0.5rem 0;">Constancia de Participación y Progreso</h1>
      <p>Se reconoce la realización de los retos prácticos sobre <strong>Antigravity, uso crítico de IA con alumnado y diseño de rúbricas</strong> a:</p>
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

export function getDeliverableMarkdown(mission, state) {
  const mod = getModalityConfig(state.profile);
  const teacher = (state.profile.teacherName || 'Compañero/a docente').trim();
  const subject = (state.profile.subject || 'Sin especificar').trim();
  const data = state.deliverables?.[mission.id] || {};
  const today = new Date().toLocaleDateString('es-ES');

  const lines = [
    `# ${mission.deliverable.title}`,
    '',
    `- **Docente:** ${teacher}`,
    `- **Modalidad elegida:** ${mod.fullLabel}`,
    `- **Materia / Ámbito:** ${subject}`,
    `- **Sesión:** ${mission.duration} — ${mission.title}`,
    `- **Fecha:** ${today}`,
    '',
  ];

  for (const f of mission.deliverable.fields) {
    const val = (data[f.id] || '').trim() || '(Sin completar)';
    lines.push(`## ${f.label}`, '', val, '');
  }

  lines.push('---', 'Generado desde Aula IA Quest para entrega del taller.');
  return lines.join('\n');
}

export function getDeliverableHtml(mission, state) {
  const mod = getModalityConfig(state.profile);
  const teacher = (state.profile.teacherName || 'Compañero/a docente').trim();
  const subject = (state.profile.subject || 'Sin especificar').trim();
  const data = state.deliverables?.[mission.id] || {};
  const today = new Date().toLocaleDateString('es-ES');

  const fieldsHtml = mission.deliverable.fields
    .map((f) => {
      const val = (data[f.id] || '').trim() || '(Sin completar)';
      return `
        <h2>${escapeHtml(f.label)}</h2>
        <div class="box" style="white-space:pre-wrap;">${escapeHtml(val)}</div>
      `;
    })
    .join('');

  return `
    <p style="text-transform:uppercase;letter-spacing:0.08em;font-size:0.78rem;color:#2f6b55;font-weight:700;margin-bottom:0.25rem;">
      Aula IA Quest · Ficha de entrega para Sergio
    </p>
    <h1>${escapeHtml(mission.deliverable.title)}</h1>
    <div class="box">
      <p style="margin:0.15rem 0;"><strong>Docente:</strong> ${escapeHtml(teacher)}</p>
      <p style="margin:0.15rem 0;"><strong>Modalidad:</strong> ${escapeHtml(mod.fullLabel)} · <strong>Materia:</strong> ${escapeHtml(subject)}</p>
      <p style="margin:0.15rem 0;"><strong>Fecha:</strong> ${escapeHtml(today)}</p>
    </div>
    ${fieldsHtml}
  `;
}

export function getFullTrainerScriptHtml() {
  const stepNames = {
    guia: 'Paso 1 · Idea clave y apertura de Antigravity',
    reto: 'Paso 2 · Reto guiado en grupo',
    aula: 'Paso 3 · Taller práctico en Antigravity',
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
            <p style="margin:0.25rem 0;"><strong>Qué explicar:</strong> ${escapeHtml(s.say)}</p>
            <p style="margin:0.25rem 0;"><strong>Pregunta para el grupo:</strong> ${escapeHtml(s.ask)}</p>
            <p style="margin:0.25rem 0;color:#8a431f;"><strong>Ojo / dudas típicas:</strong> ${escapeHtml(s.watchOut)}</p>
          </div>
        `;
      })
      .join('');

    return `
      <h2>${escapeHtml(m.duration)} — ${escapeHtml(m.title)}</h2>
      <p><strong>Enfoque del formador:</strong> ${escapeHtml(m.trainerScript?.overview || '')}</p>
      <p><strong>Entregable esperado:</strong> ${escapeHtml(m.deliverableBadge || '')}</p>
      ${stepsHtml}
    `;
  }).join('');

  return `
    <p style="text-transform:uppercase;letter-spacing:0.1em;font-size:0.78rem;color:#c85a32;font-weight:700;margin-bottom:0.25rem;">
      Uso exclusivo del formador (Sergio)
    </p>
    <h1>Guion completo del taller — Aula IA Quest (3 sesiones)</h1>
    <p>Guía de apoyo para conducir las 3 sesiones paso a paso con compañeros del claustro (adultos a distancia y educación ordinaria).</p>
    ${sections}
  `;
}

