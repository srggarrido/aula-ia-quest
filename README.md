# Aula IA Quest — Ruta gamificada de IA para docentes

Aplicación web interactiva, gratuita y **sin necesidad de cuentas ni servidor**, diseñada para ayudar a docentes de cualquier etapa educativa a empezar a usar la Inteligencia Artificial para preparar clases, materiales, adaptaciones DUA y evaluaciones.

- **Web publicada (GitHub Pages):** https://srggarrido.github.io/aula-ia-quest/
- **Enfoque:** Transversal (Infantil/Primaria, ESO, Bachillerato, FP y Universidad/Adultos).
- **Privacidad primero:** Todo funciona en el navegador del docente (`localStorage`), con exportación e importación de progreso en `.json` para cambiar de ordenador fácilmente.

## Qué incluye

1. **Ruta de 6 misiones progresivas** con XP, 6 niveles de maestría y 7 insignias coleccionables:
   - Misión 1: Primeros pasos sin miedo y privacidad (RGPD).
   - Misión 2: El arte de pedir bien con la fórmula **C-R-O-F** (*Contexto, Rol, Objetivo, Formato*).
   - Misión 3: Planifica una sesión completa en 10 minutos.
   - Misión 4: Crea materiales, fichas graduadas y actividades listas.
   - Misión 5: Atención a la diversidad y DUA en minutos.
   - Misión 6: Evaluación formativa, rúbricas observables y feedback constructivo.
2. **Personalizador de etapa y materia:** adapta automáticamente ejemplos, retos y prompts al aula de cada docente.
3. **Laboratorio guiado de prompts C-R-O-F:** constructor paso a paso con copia en 1 clic, descarga en `.txt` y cuaderno personal de prompts guardados.
4. **Biblioteca de 18 tarjetas de prompts:** filtrable por categoría, con buscador y favoritas.
5. **Guías descargables e imprimibles:** guía de bolsillo C-R-O-F, pack personalizado de 18 prompts, semáforo de privacidad y certificado imprimible de progreso.
6. **Asistente «mini-yo» virtual estilo Clippy:** personaje de cuerpo completo sin fondo con 4 poses (*guía con tablet*, *idea con bombilla*, *pensando* y *celebración*), arrastrable por la pantalla, con consejos proactivos y botones rápidos de ayuda.

## Estructura del proyecto

```text
aula-ia-quest/
├── index.html                        # Aplicación principal (4 secciones + modal + mini-yo)
├── assets/
│   ├── favicon.svg                   # Icono brújula SVG
│   ├── hero-expedicion.jpg           # Ilustración editorial principal
│   └── mini-yo/                      # 4 poses PNG transparentes de cuerpo completo del mini-yo
├── styles/
│   ├── tokens.css                    # Paleta cálida, tipografía y variables CSS
│   └── main.css                      # Maquetación responsive, componentes y animaciones
├── js/
│   ├── data.js                       # 6 misiones, 7 insignias, niveles y 18 tarjetas de prompts
│   ├── state.js                      # Persistencia local, XP y personalización dinámica
│   ├── companion.js                  # Lógica reutilizable del asistente mini-yo estilo Clippy
│   ├── promptBuilder.js              # Generador guiado C-R-O-F
│   ├── downloads.js                  # Exportación .md/.txt y vistas imprimibles/PDF
│   └── app.js                        # Lógica interactiva completa
├── recursos/
│   ├── guia-rapida-crof.md           # Guía de bolsillo en Markdown
│   └── semaforo-privacidad-ia.md     # Checklist RGPD y criterio docente
└── .github/workflows/
    └── deploy-pages.yml              # Despliegue automático en GitHub Pages
```

## Cómo seguir desarrollándolo desde cualquier sitio

Al estar alojado en GitHub (`srggarrido/aula-ia-quest`), puedes continuar mejorándolo desde cualquier ordenador o en nuevas conversaciones conmigo simplemente pidiendo cambios sobre este repositorio (por ejemplo: añadir nuevas misiones, adaptar contenidos a la normativa de la Comunitat Valenciana, añadir más tarjetas por materia o traducir la interfaz al valenciano).

Para probarlo localmente sin instalar dependencias:

```bash
python3 -m http.server 8080
```

Y abre `http://localhost:8080` en tu navegador.
