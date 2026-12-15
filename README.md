# Aula IA Quest — Formación práctica en IA para docentes

Aplicación web interactiva, gamificada y **sin cuentas ni instalaciones**, diseñada para acompañar las sesiones prácticas de este módulo formativo dirigido a docentes, evitando la sobresaturación y ofreciendo recursos útiles desde el primer minuto.

- **Bilingüe Castellano / Valencià en 1 clic (`ES | VA`):** traduce al instante toda la interfaz, las 3 sesiones, los prompts, los descargables, el guion privado del formador y los mensajes de Mini-Sergio (también admite `?lang=va` o `?lang=es`).
- **Enfoque dual en 1 clic:** adapta al instante todos los ejemplos, retos y prompts entre **Formación a distancia para personas adultas** y **Educación ordinaria con adolescentes (ESO / Bachillerato / FP)**.
- **Privacidad primero:** funciona 100 % en el navegador (`localStorage`), con exportación e importación de progreso en `.json`.

## Sesiones incluidas

- **Diseño de materiales con IA: Antigravity** — Crear actividades interactivas reales (fichas autoevaluables, flashcards, casos prácticos) sin saber programar usando la fórmula **M-O-I-E**.
- **Enseñar al alumnado a usar la IA** — Pasar de prohibir a educar: Semáforo de Uso, prompts en modo tutor socrático, actividad «Caza el error» y transparencia.
- **Diseñar materiales con IA: rúbricas** — Construir rúbricas con 4 criterios × 4 niveles observables, listas «Antes de entregar» y bancos de feedback constructivo manteniendo siempre la evaluación humana.

## Qué incluye además

- **Asistente «Mini-Sergio» ilustrado animado estilo Clippy** (13 fotogramas Retina 2× con parpadeo natural, boca sincronizada al hablar, saludo animado con la mano izquierda, reloj siempre en la muñeca izquierda y arrastre libre por pantalla).
- **Laboratorio guiado C-R-O-F** enfocado a Antigravity, guías de IA para alumnado, rúbricas, feedback y adaptación dual Adultos ↔ Adolescentes.
- **Biblioteca de 15 tarjetas de prompts** filtrables por temática y modalidad, con buscador y favoritas.
- **Guías imprimibles de 1 hoja** (guía de bolsillo de las sesiones, semáforo RGPD docente+alumnado, pack de 15 prompts, fichas de entrega y constancia imprimible).

## Dos páginas separadas (proyector + formador)

- **`index.html` (vista proyectable / participantes):** completamente limpia, sin enlaces ni controles de formador. **«Enseñar al alumnado a usar la IA»** y **«Diseñar materiales con IA: rúbricas»** vienen **bloqueadas por defecto** hasta que decidas abrirlas.
- **`formador.html` (consola del formador para tu pantalla):** abierta directamente sin clave, con el guion paso a paso de las 3 sesiones, chuleta de soluciones/prompts, exportación a PDF y botones para copiar los enlaces de apertura (`?abrir=SOCRATES` o `?abrir=CRITERIOS`) al instante.
- **Abrir de forma permanente para todo el mundo:** cambia `open: false` por `open: true` en `SESSION_RELEASE_CONFIG` dentro de `js/data.js`.

## Prueba local rápida

```bash
python3 -m http.server 8080
```
