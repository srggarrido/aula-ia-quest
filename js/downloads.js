import { BADGES, MISSIONS, PROMPT_CARDS } from './data.js';
import { computeLevel, personalizeText } from './state.js';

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
    h1 { margin-top: 0; font-size: 1.8rem; color: #1f2421; }
    h2 { font-size: 1.15rem; color: #2f6b55; margin-top: 1.5rem; border-bottom: 1px solid #e4dbcd; padding-bottom: 0.25rem; }
    p, li { font-family: system-ui, sans-serif; font-size: 0.95rem; }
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
  return `# Guía de bolsillo: IA práctica para docentes (Aula IA Quest)

## 1. La fórmula C-R-O-F para pedir bien a cualquier IA
- **C — Contexto:** Indica etapa, curso, tiempo disponible y características generales del grupo (sin datos personales).
- **R — Rol:** Dile desde qué papel responder (docente de tu materia, especialista en DUA, evaluador/a formativo/a).
- **O — Objetivo:** Concreta qué necesitas preparar y sobre qué tema exacto.
- **F — Formato:** Pide tabla, guion con tiempos, ficha imprimible o lista con solucionario separado.

## 2. Cómo mejorar cualquier respuesta en 2 frases
No te conformes con el primer borrador. Puedes pedirle:
1. «Acórtalo a la mitad y usa un lenguaje más claro para alumnado de esta edad.»
2. «Cambia la actividad 2 por una dinámica participativa en parejas de 10 minutos.»
3. «Añade una versión en lectura fácil y un reto breve para quien termine antes.»

## 3. Cinco errores habituales (y su solución)
1. **Pedir cosas demasiado vagas** -> Añade etapa, duración y formato.
2. **Pegar nombres reales del alumnado** -> Anonimiza siempre describiendo necesidades generales.
3. **Confiar sin revisar** -> Verifica fechas, cálculos, citas y solucionarios.
4. **Aceptar clases 100% expositivas** -> Pide tiempos breves de explicación y más práctica activa.
5. **Creer que necesitas herramientas de pago** -> Con una buena estructura C-R-O-F, las versiones gratuitas cubren la mayoría de necesidades de aula.

---
Generado con Aula IA Quest · Proyecto abierto para la comunidad docente.
`;
}

export function getPocketGuideHtml() {
  return `
    <h1>Guía de bolsillo: IA práctica para docentes</h1>
    <p>Hoja rápida de consulta para preparar clases, materiales y evaluaciones con criterio pedagógico.</p>
    <h2>1. La fórmula C-R-O-F</h2>
    <div class="box">
      <ul>
        <li><strong>C — Contexto:</strong> Etapa, materia, duración y necesidades generales (sin datos personales).</li>
        <li><strong>R — Rol:</strong> «Actúa como docente de..., especialista en DUA o evaluador/a formativo/a».</li>
        <li><strong>O — Objetivo:</strong> Qué recurso concreto quieres lograr y sobre qué contenido.</li>
        <li><strong>F — Formato:</strong> Tabla, ficha imprimible, guion cronometrado o cuestionario con solucionario aparte.</li>
      </ul>
    </div>
    <h2>2. Tres frases mágicas para refinar cualquier borrador</h2>
    <ul>
      <li>«Reduce la extensión a la mitad y usa ejemplos más cercanos a esta edad.»</li>
      <li>«Convierte la actividad 2 en una dinámica cooperativa de 15 minutos.»</li>
      <li>«Añade una versión en lectura fácil con glosario y un reto de ampliación.»</li>
    </ul>
    <h2>3. Reglas de oro antes de llevar un material a clase</h2>
    <ul>
      <li><strong>Privacidad primero:</strong> Cero nombres reales, notas individuales o informes médicos.</li>
      <li><strong>Revisión humana:</strong> Comprueba siempre el rigor de datos, citas y solucionarios.</li>
      <li><strong>Tu voz docente:</strong> Ajusta el tono y los ejemplos a la realidad de tu grupo.</li>
    </ul>
  `;
}

export function getPrivacyChecklistMarkdown() {
  return `# Semáforo de Uso Seguro y Ético de la IA en el Aula

## VERDE — Úsala con tranquilidad
- Generar borradores de secuencias didácticas, actividades, analogías y ejemplos.
- Adaptar textos públicos o propios a lectura fácil, crear glosarios y andamiajes DUA.
- Diseñar rúbricas observables, listas de autoevaluación y dinámicas de repaso.
- Redactar plantillas de correos o actas dejando huecos [ENTRE CORCHETES] para completar fuera de la IA.

## ÁMBAR — Úsala con revisión docente obligatoria
- Solucionarios de ejercicios numéricos, científicos, históricos o gramaticales (verifica cada respuesta).
- Citas bibliográficas, referencias legales o normativa educativa (la IA puede inventar referencias).
- Materiales sensibles o debates complejos (revisa posibles sesgos o simplificaciones).

## ROJO — Nunca introduzcas ni delegues esto
- Nombres, apellidos, fotos, correos o calificaciones de estudiantes o familias (protección de datos / RGPD).
- Informes psicopedagógicos, diagnósticos médicos o situaciones personales identificables.
- Delegar en la IA la calificación definitiva de un estudiante sin revisión y criterio humano.

---
Generado con Aula IA Quest · Privacidad primero.
`;
}

export function getPrivacyChecklistHtml() {
  return `
    <h1>Semáforo de Uso Seguro y Ético de la IA en el Centro</h1>
    <p>Checklist práctico de protección de datos (RGPD) y criterio profesional docente.</p>
    <h2>VERDE — Usos seguros y recomendados</h2>
    <ul>
      <li>Crear borradores de sesiones, actividades graduadas, juegos de repaso y analogías.</li>
      <li>Generar versiones en lectura fácil, glosarios y apoyos DUA a partir de materiales propios.</li>
      <li>Elaborar rúbricas observables, listas de cotejo y plantillas con huecos [ENTRE CORCHETES].</li>
    </ul>
    <h2>ÁMBAR — Revisión humana imprescindible</h2>
    <ul>
      <li>Verificar siempre solucionarios, cálculos, fechas históricas y referencias normativas.</li>
      <li>Comprobar que no existan sesgos culturales, de género o lenguaje inadecuado a la edad.</li>
    </ul>
    <h2>ROJO — Qué NO introducir nunca</h2>
    <div class="box">
      <ul>
        <li>Nombres reales, apellidos, correos, fotos o notas individuales del alumnado.</li>
        <li>Informes médicos, psicopedagógicos o datos familiares identificables.</li>
        <li>Delegar la nota final de un estudiante en una respuesta automática.</li>
      </ul>
    </div>
  `;
}

export function getPersonalizedPackMarkdown(profile) {
  const stage = profile.stage || 'Tu etapa educativa';
  const subject = profile.subject || 'Tu materia';
  const header = `# Pack de 18 Prompts Docentes — ${stage} (${subject})\n\nPersonalizado desde **Aula IA Quest**. Sustituye los bloques \`[ENTRE CORCHETES]\` por tu tema concreto.\n\n`;
  const body = PROMPT_CARDS.map((card, idx) => {
    const prompt = personalizeText(card.template, profile);
    return `## ${idx + 1}. ${card.title} (${card.category})\n*Consejo:* ${card.tip}\n\n\`\`\`text\n${prompt}\n\`\`\`\n`;
  }).join('\n');
  return header + body;
}

export function getDiplomaHtml(state) {
  const { current } = computeLevel(state.xp);
  const teacher = (state.profile.teacherName || 'Docente Explorador/a').trim();
  const stage = state.profile.stage || 'Todas las etapas';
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
      : '<p><em>Aún no hay insignias desbloqueadas. ¡Completa tu primera misión para añadirlas aquí!</em></p>';

  return `
    <div class="diploma-frame">
      <p style="text-transform:uppercase;letter-spacing:0.12em;font-size:0.78rem;color:#2f6b55;font-weight:700;">
        Aula IA Quest · Constancia de progreso docente
      </p>
      <h1 style="font-size:2.1rem;margin:0.5rem 0;">Certificado de Ruta IA en el Aula</h1>
      <p>Se reconoce el progreso en el uso práctico, ético y pedagógico de la Inteligencia Artificial a:</p>
      <p style="font-size:1.65rem;font-family:Georgia,serif;font-weight:700;color:#c85a32;margin:0.75rem 0;">
        ${escapeHtml(teacher)}
      </p>
      <p style="color:#555;">${escapeHtml(stage)} · ${escapeHtml(subject)}</p>
      <div class="box" style="margin:1.5rem auto;max-width:520px;">
        <p style="margin:0.2rem 0;"><strong>Nivel alcanzado:</strong> Nivel ${current.level} — ${escapeHtml(current.title)}</p>
        <p style="margin:0.2rem 0;"><strong>Experiencia acumulada:</strong> ${state.xp} XP</p>
        <p style="margin:0.2rem 0;"><strong>Misiones completadas:</strong> ${state.completedMissions.length} de ${MISSIONS.length}</p>
      </div>
      <h2 style="border:0;text-align:center;margin-top:1.25rem;">Insignias conseguidas (${unlockedList.length}/${BADGES.length})</h2>
      <div>${badgesHtml}</div>
      <p style="margin-top:2rem;font-size:0.82rem;color:#666;">Emitido el ${escapeHtml(today)} desde Aula IA Quest (formato autogestionado).</p>
    </div>
  `;
}
