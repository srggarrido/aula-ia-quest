import {
  BADGES,
  LEVELS,
  MISSIONS,
  MODALITIES,
  PROMPT_CARDS,
  PROMPT_CATEGORIES,
} from './data.js';
import {
  BADGES_VA,
  LEVELS_VA,
  MISSIONS_VA,
  MODALITIES_VA,
  PROMPT_CARDS_VA,
  PROMPT_CATEGORIES_VA,
} from './data-va.js';

export const SUPPORTED_LANGS = ['es', 'va'];

export function normalizeLang(lang) {
  const val = String(lang || '').trim().toLowerCase();
  if (val === 'va' || val === 'val' || val === 'ca' || val === 'ca-es' || val === 'valencia') {
    return 'va';
  }
  return 'es';
}

export function getLocalizedData(lang) {
  if (normalizeLang(lang) === 'va') {
    return {
      MODALITIES: MODALITIES_VA,
      LEVELS: LEVELS_VA,
      BADGES: BADGES_VA,
      MISSIONS: MISSIONS_VA,
      PROMPT_CATEGORIES: PROMPT_CATEGORIES_VA,
      PROMPT_CARDS: PROMPT_CARDS_VA,
    };
  }
  return {
    MODALITIES,
    LEVELS,
    BADGES,
    MISSIONS,
    PROMPT_CATEGORIES,
    PROMPT_CARDS,
  };
}

export const UI_COPY = {
  es: {
    htmlLang: 'es',
    locale: 'es-ES',
    pageTitle: 'Aula IA Quest — Sesiones prácticas de IA para docentes',
    defaultSubject: '',
    fallbackSubject: 'tu materia',
    fallbackTeacher: 'Docente participante',

    // Header & Nav
    'brand.sub': 'Formación práctica · IA docente',
    'nav.aria': 'Secciones principales',
    'nav.ruta': 'Sesiones',
    'nav.ejemplos': 'Ideas y ejemplos',
    'nav.laboratorio': 'Laboratorio C-R-O-F',
    'nav.biblioteca': 'Tarjetas de prompts',
    'nav.descargas': 'Guías y progreso',
    'lang.aria': 'Seleccionar idioma',
    'lang.switched': 'Idioma cambiado a Castellano.',

    // Showcase (Ideas y ejemplos)
    'showcase.title': '¿Qué puedes crear con IA? Ideas y ejemplos por asignatura',
    'showcase.subtitle':
      '20 recursos reales ordenados por asignatura (más un bloque transversal y 3 ideas brillantes al final). Todos incluyen demo interactiva en vivo y el prompt listo para adaptar a tu tema.',
    'showcase.bannerHtml':
      '<strong>20 de 20 con demo interactiva en vivo:</strong> Explora cada contenedor por asignatura, filtra por tu departamento o baja al bloque final de <em>Ideas brillantes</em>.',
    'showcase.allDemosBadge': '▶ 20 demos en vivo',
    'showcase.allGroups': 'Todas las asignaturas (20)',
    'showcase.groupCountOne': '1 ejemplo con demo',
    'showcase.groupCountMany': '{n} ejemplos con demo',
    'showcase.searchPlaceholder':
      'Buscar idea (ej.: simulador, literatura, constelación, cortina, radar, IPE)...',
    'showcase.liveDemoBadge': '▶ Demo en vivo',
    'showcase.tryDemo': '▶ Probar demo en vivo',
    'showcase.copyPrompt': 'Copiar prompt',
    'showcase.demoCopyPrompt': 'Copiar prompt para hacerlo con mi tema',
    'showcase.empty': 'No hay ejemplos con ese filtro. Prueba con otra asignatura o palabra.',
    'showcase.promptCopied': 'Prompt copiado para «{title}». Cambia el texto entre corchetes y pégalo en Antigravity.',
    'showcase.paso1Text': '¿Qué cosas concretas pueden crear docentes de cada asignatura?',
    'showcase.paso1Btn': 'Ver 20 ideas con demo en vivo por asignatura →',

    // Hero
    'hero.eyebrow': 'Formación práctica y guiada · Sin agobios',
    'hero.title': 'Domina la IA para tus clases con sesiones prácticas y amenas',
    'hero.leadHtml':
      'Aprende a crear recursos interactivos con <strong>Antigravity</strong>, enseñar a tu alumnado a usar la IA con criterio crítico y diseñar <strong>rúbricas útiles</strong>. Cambia con un clic entre <strong>formación a distancia (adultos)</strong> y <strong>educación ordinaria (adolescentes)</strong>.',
    'hero.goLab': 'Abrir Laboratorio de Prompts',
    'hero.imgAlt':
      'Cuaderno docente abierto sobre escritorio de madera con brújula dorada, lápiz y notas de planificación',

    // Profile bar
    'profile.label': 'Enfoque del material',
    'profile.hint': 'Cambia al vuelo entre tus dos contextos.',
    'profile.modalityLabel': 'Modalidad y alumnado',
    'profile.modAdultos': 'A distancia · Adultos',
    'profile.modAdolescentes': 'Ordinaria · Adolescentes',
    'profile.subjectLabel': 'Tu materia o ámbito',
    'profile.subjectPlaceholder': 'Ej.: Matemáticas, Historia, Biología, Lengua, Tecnología...',
    'profile.teacherLabel': 'Tu nombre (para entregas y constancia)',
    'profile.teacherPlaceholder': 'Ej.: Profe Ana',
    'profile.apply': 'Aplicar',
    'profile.autoAntigravity': 'Abrir Antigravity en la práctica',
    'profile.autoAntigravityTitle':
      'Al llegar al Paso 3 (Práctica), se abrirá Google Antigravity en una ventana nueva',

    // Route & Badges
    'route.title': 'Sesiones prácticas',
    'route.subtitle':
      'Sin sobrecarga: entra en la sesión que toque siguiendo 4 pasos guiados en orden (idea clave, reto breve, práctica en Antigravity y ficha entregable).',
    'badges.title': 'Insignias del módulo',
    'badges.subtitle':
      'Consigue las insignias de cada sesión y la insignia bonus del Laboratorio C-R-O-F.',
    'badges.count': '{done} / {total} conseguidas',
    'hud.xpText': '{xp} XP · {done}/{total} insignias',
    'hud.levelTitle': 'Nivel {level}: {title}{nextInfo}',
    'hud.nextXp': ' (sig. {minXp})',
    'hud.maxLevel': ' · ¡Nivel máx.!',
    'progress.withLocked': '{done} de {open} {unit} · {locked} próximamente',
    'progress.unitOne': 'sesión abierta completada',
    'progress.unitMany': 'sesiones abiertas completadas',
    'progress.allOpen': '{done} de {total} sesiones completadas',
    'cta.start': 'Empezar: {title}',
    'cta.continue': 'Continuar: {title}',
    'cta.review': 'Repasar: {title}',

    // Session cards
    'card.lockedTag': '🔒 Bloqueada',
    'card.comingSoon': 'Próximamente',
    'card.lockedNote':
      'Esta sesión se habilitará cuando Sergio lo indique durante la formación.',
    'card.pendingOpen': 'Pendiente de apertura',
    'card.enterCode': 'Introducir clave',
    'card.stepOf4': 'Paso 1 de 4',
    'card.completed': 'Entregada y completada ✓',
    'card.inProgress': 'En curso · Paso {step} de 4',
    'card.trainerPreview': 'Vista previa formador',
    'card.guidedTag': 'Sesión guiada · 4 pasos',
    'card.previewTag': '👁 Vista previa · 4 pasos',
    'card.stepsToDelivery': '4 pasos en orden → Entrega',
    'card.btnReview': 'Repasar',
    'card.btnContinue': 'Continuar sesión',
    'card.btnStart': 'Iniciar sesión',

    // Modal
    'modal.openAntigravity': 'Abrir Antigravity ↗',
    'modal.closeAria': 'Cerrar sesión',
    'modal.tab1': '1. Qué es y enfoque',
    'modal.tab2': '2. Reto guiado',
    'modal.tab3': '3. Práctica en Antigravity',
    'modal.tab4': '4. Entrega final',
    'modal.step1Banner':
      '<strong>Paso 1 de 4 · En contexto:</strong> Primero vemos qué es y cómo se aplica a la docencia. Al pasar al <strong>Paso 3 (Práctica)</strong> se abrirá Google Antigravity en una ventana nueva.',
    'modal.step1Heading': 'Idea clave de la sesión',
    'modal.beforeAfter': 'Antes vs. Después ({mod})',
    'modal.beforeLabel': 'Petición mejorable',
    'modal.afterLabel': 'Petición pedagógica clara',
    'modal.step1Confirm': 'Entendido → Desbloquear Paso 2 (Reto guiado)',
    'modal.step2Heading': 'Paso 2 de 4 · Situación práctica ({mod})',
    'modal.challengeWon': '¡Reto superado!',
    'modal.challengeRetry': 'Buen intento — revisemos por qué:',
    'modal.challengeAlreadyWon': 'Reto superado (+{xp} XP).',
    'modal.challengeAlreadyWonSub': 'Ya tienes desbloqueado el Paso 3.',
    'modal.backStep1': '← Paso 1',
    'modal.goStep3': 'Pasar al Paso 3: Práctica en Antigravity →',
    'modal.lockedStep3': 'Acierta el reto para desbloquear el Paso 3',
    'modal.step3Heading': 'Paso 3 de 4 · Experimenta en Google Antigravity',
    'modal.copyGuidedPrompt': '1. Copiar prompt guiado',
    'modal.goAntigravity': '2. Ir a Google Antigravity ↗',
    'modal.adjustInLab': 'Ajustar en Laboratorio',
    'modal.checkProgress': 'Marca cada paso al completarlo ({done}/{total})',
    'modal.backStep2': '← Paso 2',
    'modal.goStep4': 'Ir al Paso 4: Generar producto entregable →',
    'modal.lockedStep4': 'Marca los {total} pasos para desbloquear la entrega ({done}/{total})',
    'modal.step4Heading': 'Paso 4 de 4 · {title}',
    'modal.delivPrint': 'Abrir ficha entregable (PDF / Imprimir)',
    'modal.delivMd': 'Descargar entrega (.md)',
    'modal.delivCopy': 'Copiar texto para el aula virtual',
    'modal.backStep3': '← Paso 3',
    'modal.sessionDoneBtn': 'Sesión completada · Insignia «{badge}» ✓',
    'modal.completeSessionBtn': 'Completar sesión (+{xp} XP y desbloquear insignia)',
    'modal.fillMinFields': 'Rellena al menos los puntos 1 y 2 para completar',

    // Lab C-R-O-F
    'lab.title': 'Laboratorio guiado de prompts (C-R-O-F)',
    'lab.subtitleHtml':
      'Genera en segundos encargos listos para <strong>Antigravity</strong>, guías de IA para el alumnado o <strong>rúbricas observables</strong>, tanto para adultos a distancia como para adolescentes.',
    'lab.c': 'Contexto y modalidad',
    'lab.r': 'Rol pedagógico',
    'lab.o': 'Objetivo concreto',
    'lab.f': 'Formato de salida',
    'lab.q1': '1. ¿Qué recurso quieres generar? (Objetivo)',
    'lab.optAntigravity': 'Antigravity · Material interactivo sin programar',
    'lab.optAlumnadoGuia': 'IA con alumnado · Guía + 3 prompts socráticos',
    'lab.optCazaError': 'IA con alumnado · Actividad «Caza los 3 errores de la IA»',
    'lab.optRubrica': 'Rúbricas · Rúbrica observable (4×4) + lista «Antes de entregar»',
    'lab.optFeedback': 'Rúbricas · Banco de 9 comentarios de feedback formativo',
    'lab.optDual': 'Enfoque dual · Doble versión: Adultos a distancia + Adolescentes ordinaria',
    'lab.q2': '2. Modalidad y alumnado (Contexto)',
    'lab.modOptAdultos': 'Formación a distancia · Adultos',
    'lab.modOptAdolescentes': 'Educación ordinaria · Adolescentes',
    'lab.q3': '3. Materia / Área',
    'lab.q3Placeholder': 'Ej.: Matemáticas, Historia, Biología, Lengua...',
    'lab.q4': '4. Tema o tarea concreta',
    'lab.q4Placeholder': 'Ej.: Ecuaciones, comentarios de texto, ecosistemas, presentación oral...',
    'lab.q5': '5. Dedicación estimada',
    'lab.dur15': '15 min (micro-práctica)',
    'lab.dur25': '20–25 min (taller / unidad)',
    'lab.dur50': '50 min (1 sesión ordinaria)',
    'lab.dur1page': '1 página para aula virtual',
    'lab.q6': '6. Formato de salida',
    'lab.fmtWeb': 'Web interactiva (Antigravity)',
    'lab.fmtTable': 'Tabla clara para aula virtual',
    'lab.fmtPrintable': 'Hoja imprimible para alumnado',
    'lab.fmtGuide': 'Guía con criterios al final',
    'lab.q7': '7. Detalles de tu grupo o necesidades DUA (opcional)',
    'lab.q7Placeholder':
      'Ej.: Alumnado adulto que estudia desde el móvil por la noche / grupo de ESO con ritmos diversos...',
    'lab.resultTag': 'Resultado listo para copiar',
    'lab.resultTitle': 'Tu prompt pedagógico',
    'lab.copyBtn': 'Copiar prompt',
    'lab.saveBtn': 'Guardar en mi cuaderno',
    'lab.downloadBtn': 'Descargar .txt',
    'lab.privacyHtml':
      '<span><strong>Regla de oro del centro (RGPD):</strong> Nunca pegues nombres reales, entregas identificables ni datos personales del alumnado en ninguna herramienta de IA. Revisa siempre el resultado con tu criterio docente.</span>',
    'lab.savedTitle': 'Mi cuaderno de prompts guardados',
    'lab.savedSubtitle': 'Se guardan en tu navegador para reutilizarlos durante el curso.',
    'lab.savedEmpty':
      'Todavía no has guardado prompts propios. Usa «Guardar en mi cuaderno» arriba para conservar tus favoritos del curso.',
    'lab.deleteBtn': 'Eliminar',
    'lab.copyShort': 'Copiar',
    'lab.defaultTopicTitle': 'Recurso de aula',

    // Library
    'lib.title': 'Biblioteca de tarjetas de prompts',
    'lib.subtitlePrefix': '15 plantillas listas para aplicar en clase, ya adaptadas a ',
    'lib.searchPlaceholder': 'Buscar (ej. Antigravity, socrático, rúbrica, adultos)...',
    'lib.empty':
      'No hay tarjetas que coincidan con ese filtro. Prueba otra categoría o limpia el buscador.',
    'lib.favRemove': 'Quitar de favoritas',
    'lib.favAdd': 'Marcar como favorita',
    'lib.favTitleOn': 'En favoritas',
    'lib.favTitleOff': 'Guardar en favoritas',
    'lib.copyBtn': 'Copiar prompt',

    // Downloads & Sync
    'dl.title': 'Guías del módulo y copia de progreso',
    'dl.subtitle':
      'Materiales ligeros de 1 hoja listos para imprimir en PDF o subir al aula virtual.',
    'dl.c1Tag': 'Guía imprimible · 1 hoja',
    'dl.c1Title': 'Resumen de bolsillo de las sesiones',
    'dl.c1Desc':
      'Todo lo esencial en una página: fórmula M-O-I-E para Antigravity, Semáforo de IA para el alumnado y claves para rúbricas observables.',
    'dl.c2Tag': 'Pack personalizado · Markdown',
    'dl.c2Title': 'Pack de 15 prompts para tu modalidad',
    'dl.c2Desc':
      'Descarga toda la biblioteca ya adaptada a tu enfoque actual (Adultos a distancia o Adolescentes ordinaria) y tu materia.',
    'dl.c3Tag': 'Ética y RGPD · Docentes + Alumnado',
    'dl.c3Title': 'Semáforo de uso seguro en el centro',
    'dl.c3Desc':
      'Lista clara Verde/Ámbar/Rojo para profesorado y estudiantes sobre privacidad, verificación de errores y evaluación humana.',
    'dl.c4Tag': 'Reconocimiento gamificado',
    'dl.c4Title': 'Constancia de participación y progreso',
    'dl.c4Desc':
      'Genera una hoja imprimible con tu nombre, nivel alcanzado, puntos XP e insignias desbloqueadas durante las sesiones.',
    'dl.btnPrint': 'Abrir para imprimir / PDF',
    'dl.btnMd': 'Descargar .md',
    'dl.btnPackMd': 'Descargar pack .md',
    'dl.btnDiploma': 'Generar constancia',
    'sync.title': 'Lleva tu progreso de casa al centro (sin cuentas)',
    'sync.subtitle':
      'Esta web funciona 100 % en tu navegador sin enviar datos a ningún servidor. Puedes exportar tu progreso en `.json` e importarlo en otro ordenador si cambias de equipo entre sesiones.',
    'sync.export': 'Exportar progreso (.json)',
    'sync.import': 'Importar progreso (.json)',
    'sync.reset': 'Reiniciar progreso',

    // Trainer Mode
    'trainer.badge': 'Modo Formador · Sergio',
    'trainer.showScript': 'Ver guion paso a paso',
    'trainer.hideScript': 'Ocultar guion',
    'trainer.demoSteps': 'Desbloquear pasos (demo)',
    'trainer.printPdf': 'Guion PDF',
    'trainer.exit': 'Salir',
    'trainer.kicker': 'Guion privado · Solo visible para ti',
    'trainer.lockTitle': '🔒 Control de apertura de sesiones',
    'trainer.openStatus': 'Abierta',
    'trainer.copyLink': 'Copiar enlace',
    'trainer.previewToggle': 'Ver sesiones bloqueadas en mi pantalla (vista previa)',
    'trainer.overviewLabel': 'Enfoque general:',
    'trainer.nowPrefix': '● AHORA · ',
    'trainer.sayLabel': 'Qué decir:',
    'trainer.askLabel': 'Lanza al grupo:',
    'trainer.watchLabel': 'Ojo / dudas:',
    'trainer.step1': 'Paso 1 · Idea clave y Antigravity',
    'trainer.step2': 'Paso 2 · Reto guiado',
    'trainer.step3': 'Paso 3 · Práctica en Antigravity',
    'trainer.step4': 'Paso 4 · Producto entregable',
    'trainer.promptLogin': 'Introduce la clave privada del formador para abrir tu guion y el control de sesiones.',
    'trainer.wrongPass': 'Clave incorrecta.',
    'dialog.cancel': 'Cancelar',
    'dialog.confirm': 'Aceptar',
    'dialog.trainerTitle': 'Acceso formador',
    'dialog.trainerPlaceholder': 'Escribe la clave...',
    'dialog.unlockTitle': 'Desbloquear sesión',
    'dialog.unlockPlaceholder': '',
    'dialog.resetTitle': 'Reiniciar progreso',
    'dialog.resetConfirmBtn': 'Sí, reiniciar',

    // Companion
    'companion.nextStep': '¿Qué hago ahora?',
    'companion.nextTip': 'Otro truco',
    'companion.restore': 'Llamar a Mini-Sergio',
    'companion.minTitle': 'Plegar bocadillo',
    'companion.hideTitle': 'Esconder a Mini-Sergio',
    'companion.stageTitle': 'Clic para consejos · Arrástrame donde quieras',

    // Footer
    'footer.leftHtml':
      '<strong>Aula IA Quest</strong> — Formación práctica y guiada (Antigravity · IA con alumnado · Rúbricas).',
    'footer.right': '100% local en tu navegador · Sin cuentas · Privacidad primero.',
    'footer.trainerBtn': 'Acceso formador',

    // Toasts & prompts
    'toast.antigravityBlocked':
      'Tu navegador bloqueó la ventana automática: pulsa «Abrir Antigravity ↗» arriba.',
    'toast.antigravityOpened': 'Google Antigravity abierto en una ventana nueva para ir practicando.',
    'toast.sessionLocked': 'Esta sesión aún está bloqueada hasta que Sergio la habilite.',
    'toast.trainerOn': 'Modo Formador activado (solo visible en tu navegador).',
    'toast.trainerOff': 'Modo Formador ocultado.',
    'toast.labBonus': '¡+25 XP e insignia «Tallerista C-R-O-F» desbloqueada!',
    'toast.modalityChanged': 'Modo cambiado a: {mod}',
    'toast.profileSaved': 'Perfil docente aplicado a todas las sesiones y tarjetas.',
    'toast.unlockPrompt':
      'Introduce la clave de apertura que te ha dado Sergio para «{title}»:',
    'toast.unlockedOne': '¡Sesión «{title}» desbloqueada!',
    'toast.unlockedLink': '¡Sesión desbloqueada: «{names}»!',
    'toast.wrongUnlockCode':
      'Clave no válida para esta sesión. Pídesela a Sergio cuando la abra.',
    'toast.completePrevStep':
      'Completa primero el Paso {step} para seguir el orden de la sesión.',
    'toast.challengeXp': '¡Reto superado! +{xp} XP · Paso 3 desbloqueado',
    'toast.promptCopied': 'Prompt copiado. Pégalo ahora en Google Antigravity.',
    'toast.copyFailed': 'No se pudo copiar.',
    'toast.popupBlockedDeliv':
      'Ventana bloqueada. Usa «Descargar entrega (.md)» o «Copiar texto».',
    'toast.delivDownloaded': 'Entrega de «{short}» descargada (.md).',
    'toast.delivCopied': 'Resumen de entrega copiado para pegar en el aula virtual.',
    'toast.sessionCompleted': '¡«{title}» completada! +{xp} XP · Insignia «{badge}»',
    'toast.demoOn': 'Modo demo activo: puedes navegar libremente por los 4 pasos.',
    'toast.demoOff': 'Modo demo desactivado: se restaura el orden secuencial.',
    'toast.popupBlockedScript':
      'Permite las ventanas emergentes para abrir el guion imprimible.',
    'toast.linkCopied': 'Enlace de apertura copiado para «{short}» (clave: {code}).',
    'toast.codeCopied': 'Clave «{code}» copiada para «{short}».',
    'toast.codeFallback': 'Clave de apertura: {code}',
    'toast.previewOn':
      'Vista previa activa: puedes abrir las sesiones bloqueadas en tu pantalla.',
    'toast.previewOff':
      'Vista previa desactivada: ves las sesiones igual que quien participa.',
    'toast.labPromptCopied': 'Prompt copiado y listo para usar.',
    'toast.labSaved': 'Prompt guardado en tu cuaderno personal.',
    'toast.txtDownloaded': 'Archivo .txt descargado.',
    'toast.savedCopied': 'Prompt guardado copiado.',
    'toast.savedDeleted': 'Prompt eliminado de tu cuaderno.',
    'toast.cardCopied': 'Copiada: «{title}»',
    'toast.popupBlockedGuide':
      'Tu navegador bloqueó la ventana emergente. Puedes usar Descargar .md.',
    'toast.guideDownloaded': 'Guía de bolsillo descargada (.md).',
    'toast.packDownloaded': 'Pack personalizado de 15 prompts descargado.',
    'toast.popupBlockedPrivacy':
      'Ventana emergente bloqueada. Usa Descargar .md como alternativa.',
    'toast.privacyDownloaded': 'Semáforo de uso seguro descargado (.md).',
    'toast.popupBlockedDiploma':
      'Permite las ventanas emergentes para ver e imprimir tu constancia.',
    'toast.progressExported': 'Copia de progreso exportada (.json).',
    'toast.progressImported': 'Progreso importado correctamente.',
    'toast.progressInvalid':
      'El archivo seleccionado no es una copia válida de Aula IA Quest.',
    'toast.resetConfirm':
      '¿Seguro que quieres reiniciar tus puntos XP, sesiones, entregas e insignias guardadas en este navegador?',
    'toast.progressReset': 'Progreso reiniciado.',

    // Dynamic companion messages from app.js
    'comp.allOpenDone':
      '¡Genial! Ya completaste las sesiones habilitadas por ahora. Mientras Sergio abre las siguientes, puedes practicar en el Laboratorio C-R-O-F.',
    'comp.allBlockDone':
      '¡Ya completaste todas las sesiones de este bloque! Usa el Laboratorio C-R-O-F para preparar tu próximo recurso real.',
    'comp.labBonus':
      '¡Genial! Has creado tu primer prompt en el Laboratorio (+25 XP) e insignia «Tallerista C-R-O-F».',
    'comp.modalityChanged':
      '¡Cambiado! Todos los ejemplos, retos y tarjetas ya están adaptados a «{mod}».',
    'comp.profileSaved': '¡Genial! Todo adaptado a {mod} en {subject}.',
    'comp.unlockedManual': '¡Abierta! Ya puedes entrar en «{title}» cuando quieras.',
    'comp.unlockedLink': '¡Sesión desbloqueada! Ya tienes disponible «{names}».',
    'comp.practiceDone':
      '¡Práctica completada! Ya tienes desbloqueado el Paso 4 para generar tu producto entregable.',
    'comp.challengeCorrect':
      '¡Clavado! Has sumado +{xp} XP. Ahora pasa al Paso 3 para probarlo en Antigravity.',
    'comp.challengeWrong':
      '¡Buen intento! Fíjate en el matiz pedagógico de la pista y prueba otra opción.',
    'comp.promptCopied':
      '¡Copiado! Pégalo en la ventana de Antigravity, prueba el resultado y pide al menos 1 mejora.',
    'comp.sessionCompleted':
      '¡Sesión «{title}» entregada y superada! Has ganado +{xp} XP y la insignia «{badge}».',
  },

  va: {
    htmlLang: 'ca-ES-valencia',
    locale: 'ca-ES',
    pageTitle: 'Aula IA Quest — Sessions pràctiques d’IA per a docents',
    defaultSubject: '',
    fallbackSubject: 'la teua matèria',
    fallbackTeacher: 'Docent participant',

    // Header & Nav
    'brand.sub': 'Formació pràctica · IA docent',
    'nav.aria': 'Seccions principals',
    'nav.ruta': 'Sessions',
    'nav.ejemplos': 'Idees i exemples',
    'nav.laboratorio': 'Laboratori C-R-O-F',
    'nav.biblioteca': 'Targetes de prompts',
    'nav.descargas': 'Guies i progrés',
    'lang.aria': 'Seleccionar idioma',
    'lang.switched': 'Idioma canviat a Valencià.',

    // Showcase (Idees i exemples)
    'showcase.title': 'Què pots crear amb IA? Idees i exemples per assignatura',
    'showcase.subtitle':
      '20 recursos reals ordenats per assignatura (més un bloc transversal i 3 idees brillants al final). Tots inclouen demo interactiva en directe i el prompt llest per a adaptar al teu tema.',
    'showcase.bannerHtml':
      '<strong>20 de 20 amb demo interactiva en directe:</strong> Explora cada contenidor per assignatura, filtra pel teu departament o baixa al bloc final d’<em>Idees brillants</em>.',
    'showcase.allDemosBadge': '▶ 20 demos en directe',
    'showcase.allGroups': 'Totes les assignatures (20)',
    'showcase.groupCountOne': '1 exemple amb demo',
    'showcase.groupCountMany': '{n} exemples amb demo',
    'showcase.searchPlaceholder':
      'Buscar idea (ex.: simulador, literatura, constel·lació, cortina, radar, IPO)...',
    'showcase.liveDemoBadge': '▶ Demo en directe',
    'showcase.tryDemo': '▶ Provar demo en directe',
    'showcase.copyPrompt': 'Copiar prompt',
    'showcase.demoCopyPrompt': 'Copiar prompt per a fer-lo amb el meu tema',
    'showcase.empty': 'No hi ha exemples amb aquest filtre. Prova amb una altra assignatura o paraula.',
    'showcase.promptCopied':
      "Prompt copiat per a «{title}». Canvia el text entre claudàtors i apega'l a Antigravity.",
    'showcase.paso1Text': 'Quines coses concretes poden crear docents de cada assignatura?',
    'showcase.paso1Btn': 'Vore 20 idees amb demo en directe per assignatura →',

    // Hero
    'hero.eyebrow': 'Formació pràctica i guiada · Sense aclaparaments',
    'hero.title': 'Domina la IA per a les teues classes amb sessions pràctiques i amenes',
    'hero.leadHtml':
      "Aprén a crear recursos interactius amb <strong>Antigravity</strong>, ensenyar el teu alumnat a usar la IA amb criteri crític i dissenyar <strong>rúbriques útils</strong>. Canvia amb un clic entre <strong>formació a distància (adults)</strong> i <strong>educació ordinària (adolescents)</strong>.",
    'hero.goLab': 'Obrir Laboratori de Prompts',
    'hero.imgAlt':
      "Quadern docent obert sobre escriptori de fusta amb brúixola daurada, llapis i notes de planificació",

    // Profile bar
    'profile.label': 'Enfocament del material',
    'profile.hint': 'Canvia al vol entre els teus dos contextos.',
    'profile.modalityLabel': 'Modalitat i alumnat',
    'profile.modAdultos': 'A distància · Adults',
    'profile.modAdolescentes': 'Ordinària · Adolescents',
    'profile.subjectLabel': 'La teua matèria o àmbit',
    'profile.subjectPlaceholder': 'Ex.: Matemàtiques, Història, Biologia, Valencià, Tecnologia...',
    'profile.teacherLabel': 'El teu nom (per a entregues i constància)',
    'profile.teacherPlaceholder': 'Ex.: Profe Anna',
    'profile.apply': 'Aplicar',
    'profile.autoAntigravity': 'Obrir Antigravity a la pràctica',
    'profile.autoAntigravityTitle':
      "En arribar al Pas 3 (Pràctica), s'obrirà Google Antigravity en una finestra nova",

    // Route & Badges
    'route.title': 'Sessions pràctiques',
    'route.subtitle':
      'Sense sobrecàrrega: entra a la sessió que toque seguint 4 passos guiats en orde (idea clau, repte breu, pràctica en Antigravity i fitxa entregable).',
    'badges.title': 'Insígnies del mòdul',
    'badges.subtitle':
      'Aconsegueix les insígnies de cada sessió i la insígnia bonus del Laboratori C-R-O-F.',
    'badges.count': '{done} / {total} aconseguides',
    'hud.xpText': '{xp} XP · {done}/{total} insígnies',
    'hud.levelTitle': 'Nivell {level}: {title}{nextInfo}',
    'hud.nextXp': ' (seg. {minXp})',
    'hud.maxLevel': ' · Nivell màx.!',
    'progress.withLocked': '{done} de {open} {unit} · {locked} pròximament',
    'progress.unitOne': 'sessió oberta completada',
    'progress.unitMany': 'sessions obertes completades',
    'progress.allOpen': '{done} de {total} sessions completades',
    'cta.start': 'Començar: {title}',
    'cta.continue': 'Continuar: {title}',
    'cta.review': 'Repassar: {title}',

    // Session cards
    'card.lockedTag': '🔒 Bloquejada',
    'card.comingSoon': 'Pròximament',
    'card.lockedNote':
      "Aquesta sessió s'habilitarà quan Sergio ho indique durant la formació.",
    'card.pendingOpen': "Pendent d'obertura",
    'card.enterCode': 'Introduir clau',
    'card.stepOf4': 'Pas 1 de 4',
    'card.completed': 'Entregada i completada ✓',
    'card.inProgress': 'En curs · Pas {step} de 4',
    'card.trainerPreview': 'Vista prèvia formador',
    'card.guidedTag': 'Sessió guiada · 4 passos',
    'card.previewTag': '👁 Vista prèvia · 4 passos',
    'card.stepsToDelivery': '4 passos en orde → Entrega',
    'card.btnReview': 'Repassar',
    'card.btnContinue': 'Continuar sessió',
    'card.btnStart': 'Iniciar sessió',

    // Modal
    'modal.openAntigravity': 'Obrir Antigravity ↗',
    'modal.closeAria': 'Tancar sessió',
    'modal.tab1': '1. Què és i enfocament',
    'modal.tab2': '2. Repte guiat',
    'modal.tab3': '3. Pràctica en Antigravity',
    'modal.tab4': '4. Entrega final',
    'modal.step1Banner':
      "<strong>Pas 1 de 4 · En context:</strong> Primer veiem què és i com s'aplica a la docència. En passar al <strong>Pas 3 (Pràctica)</strong> s'obrirà Google Antigravity en una finestra nova.",
    'modal.step1Heading': 'Idea clau de la sessió',
    'modal.beforeAfter': 'Abans vs. Després ({mod})',
    'modal.beforeLabel': 'Petició millorable',
    'modal.afterLabel': 'Petició pedagògica clara',
    'modal.step1Confirm': 'Entés → Desbloquejar Pas 2 (Repte guiat)',
    'modal.step2Heading': 'Pas 2 de 4 · Situació pràctica ({mod})',
    'modal.challengeWon': 'Repte superat!',
    'modal.challengeRetry': 'Bon intent — revisem per què:',
    'modal.challengeAlreadyWon': 'Repte superat (+{xp} XP).',
    'modal.challengeAlreadyWonSub': 'Ja tens desbloquejat el Pas 3.',
    'modal.backStep1': '← Pas 1',
    'modal.goStep3': 'Passar al Pas 3: Pràctica en Antigravity →',
    'modal.lockedStep3': 'Encerta el repte per a desbloquejar el Pas 3',
    'modal.step3Heading': 'Pas 3 de 4 · Experimenta en Google Antigravity',
    'modal.copyGuidedPrompt': '1. Copiar prompt guiat',
    'modal.goAntigravity': '2. Anar a Google Antigravity ↗',
    'modal.adjustInLab': 'Ajustar al Laboratori',
    'modal.checkProgress': 'Marca cada pas en completar-lo ({done}/{total})',
    'modal.backStep2': '← Pas 2',
    'modal.goStep4': 'Anar al Pas 4: Generar producte entregable →',
    'modal.lockedStep4': "Marca els {total} passos per a desbloquejar l'entrega ({done}/{total})",
    'modal.step4Heading': 'Pas 4 de 4 · {title}',
    'modal.delivPrint': 'Obrir fitxa entregable (PDF / Imprimir)',
    'modal.delivMd': 'Descarregar entrega (.md)',
    'modal.delivCopy': "Copiar text per a l'aula virtual",
    'modal.backStep3': '← Pas 3',
    'modal.sessionDoneBtn': 'Sessió completada · Insígnia «{badge}» ✓',
    'modal.completeSessionBtn': 'Completar sessió (+{xp} XP i desbloquejar insígnia)',
    'modal.fillMinFields': 'Ompli almenys els punts 1 i 2 per a completar',

    // Lab C-R-O-F
    'lab.title': 'Laboratori guiat de prompts (C-R-O-F)',
    'lab.subtitleHtml':
      "Genera en segons encàrrecs llestos per a <strong>Antigravity</strong>, guies d'IA per a l'alumnat o <strong>rúbriques observables</strong>, tant per a adults a distància com per a adolescents.",
    'lab.c': 'Context i modalitat',
    'lab.r': 'Rol pedagògic',
    'lab.o': 'Objectiu concret',
    'lab.f': "Format d'eixida",
    'lab.q1': '1. Quin recurs vols generar? (Objectiu)',
    'lab.optAntigravity': 'Antigravity · Material interactiu sense programar',
    'lab.optAlumnadoGuia': "IA amb alumnat · Guia + 3 prompts socràtics",
    'lab.optCazaError': "IA amb alumnat · Activitat «Caça els 3 errors de la IA»",
    'lab.optRubrica': "Rúbriques · Rúbrica observable (4×4) + llista «Abans d'entregar»",
    'lab.optFeedback': 'Rúbriques · Banc de 9 comentaris de feedback formatiu',
    'lab.optDual': 'Enfocament dual · Doble versió: Adults a distància + Adolescents ordinària',
    'lab.q2': '2. Modalitat i alumnat (Context)',
    'lab.modOptAdultos': 'Formació a distància · Adults',
    'lab.modOptAdolescentes': 'Educació ordinària · Adolescents',
    'lab.q3': '3. Matèria / Àrea',
    'lab.q3Placeholder': 'Ex.: Matemàtiques, Història, Biologia, Valencià...',
    'lab.q4': '4. Tema o tasca concreta',
    'lab.q4Placeholder': 'Ex.: Equacions, comentaris de text, ecosistemes, presentació oral...',
    'lab.q5': '5. Dedicació estimada',
    'lab.dur15': '15 min (micropràctica)',
    'lab.dur25': '20–25 min (taller / unitat)',
    'lab.dur50': '50 min (1 sessió ordinària)',
    'lab.dur1page': '1 pàgina per a aula virtual',
    'lab.q6': "6. Format d'eixida",
    'lab.fmtWeb': 'Web interactiva (Antigravity)',
    'lab.fmtTable': 'Taula clara per a aula virtual',
    'lab.fmtPrintable': "Full imprimible per a l'alumnat",
    'lab.fmtGuide': 'Guia amb criteris al final',
    'lab.q7': '7. Detalls del teu grup o necessitats DUA (opcional)',
    'lab.q7Placeholder':
      "Ex.: Alumnat adult que estudia des del mòbil a la nit / grup d'ESO amb ritmes diversos...",
    'lab.resultTag': 'Resultat llest per a copiar',
    'lab.resultTitle': 'El teu prompt pedagògic',
    'lab.copyBtn': 'Copiar prompt',
    'lab.saveBtn': 'Guardar al meu quadern',
    'lab.downloadBtn': 'Descarregar .txt',
    'lab.privacyHtml':
      "<span><strong>Regla d'or del centre (RGPD):</strong> Mai apegues noms reals, entregues identificables ni dades personals de l'alumnat en cap ferramenta d'IA. Revisa sempre el resultat amb el teu criteri docent.</span>",
    'lab.savedTitle': 'El meu quadern de prompts guardats',
    'lab.savedSubtitle': 'Es guarden al teu navegador per a reutilitzar-los durant el curs.',
    'lab.savedEmpty':
      'Encara no has guardat prompts propis. Usa «Guardar al meu quadern» dalt per a conservar els teus favorits del curs.',
    'lab.deleteBtn': 'Eliminar',
    'lab.copyShort': 'Copiar',
    'lab.defaultTopicTitle': "Recurs d'aula",

    // Library
    'lib.title': 'Biblioteca de targetes de prompts',
    'lib.subtitlePrefix': '15 plantilles llestes per a aplicar a classe, ja adaptades a ',
    'lib.searchPlaceholder': 'Buscar (ex. Antigravity, socràtic, rúbrica, adults)...',
    'lib.empty':
      'No hi ha targetes que coincidisquen amb aquest filtre. Prova una altra categoria o neteja el cercador.',
    'lib.favRemove': 'Traure de favorites',
    'lib.favAdd': 'Marcar com a favorita',
    'lib.favTitleOn': 'En favorites',
    'lib.favTitleOff': 'Guardar en favorites',
    'lib.copyBtn': 'Copiar prompt',

    // Downloads & Sync
    'dl.title': 'Guies del mòdul i còpia de progrés',
    'dl.subtitle':
      "Materials lleugers d'1 full llestos per a imprimir en PDF o pujar a l'aula virtual.",
    'dl.c1Tag': 'Guia imprimible · 1 full',
    'dl.c1Title': 'Resum de butxaca de les sessions',
    'dl.c1Desc':
      "Tot l'essencial en una pàgina: fórmula M-O-I-E per a Antigravity, Semàfor d'IA per a l'alumnat i claus per a rúbriques observables.",
    'dl.c2Tag': 'Pack personalitzat · Markdown',
    'dl.c2Title': 'Pack de 15 prompts per a la teua modalitat',
    'dl.c2Desc':
      'Descarrega tota la biblioteca ja adaptada al teu enfocament actual (Adults a distància o Adolescents ordinària) i la teua matèria.',
    'dl.c3Tag': 'Ètica i RGPD · Docents + Alumnat',
    'dl.c3Title': "Semàfor d'ús segur al centre",
    'dl.c3Desc':
      "Llista clara Verd/Ambre/Roig per a professorat i estudiants sobre privacitat, verificació d'errors i avaluació humana.",
    'dl.c4Tag': 'Reconeixement gamificat',
    'dl.c4Title': 'Constància de participació i progrés',
    'dl.c4Desc':
      'Genera un full imprimible amb el teu nom, nivell assolit, punts XP i insígnies desbloquejades durant les sessions.',
    'dl.btnPrint': 'Obrir per a imprimir / PDF',
    'dl.btnMd': 'Descarregar .md',
    'dl.btnPackMd': 'Descarregar pack .md',
    'dl.btnDiploma': 'Generar constància',
    'sync.title': 'Porta el teu progrés de casa al centre (sense comptes)',
    'sync.subtitle':
      'Aquesta web funciona 100 % al teu navegador sense enviar dades a cap servidor. Pots exportar el teu progrés en `.json` i importar-lo en un altre ordinador si canvies d’equip entre sessions.',
    'sync.export': 'Exportar progrés (.json)',
    'sync.import': 'Importar progrés (.json)',
    'sync.reset': 'Reiniciar progrés',

    // Trainer Mode
    'trainer.badge': 'Mode Formador · Sergio',
    'trainer.showScript': 'Vore guió pas a pas',
    'trainer.hideScript': 'Ocultar guió',
    'trainer.demoSteps': 'Desbloquejar passos (demo)',
    'trainer.printPdf': 'Guió PDF',
    'trainer.exit': 'Eixir',
    'trainer.kicker': 'Guió privat · Només visible per a tu',
    'trainer.lockTitle': "🔒 Control d'obertura de sessions",
    'trainer.openStatus': 'Oberta',
    'trainer.copyLink': 'Copiar enllaç',
    'trainer.previewToggle': 'Vore sessions bloquejades a la meua pantalla (vista prèvia)',
    'trainer.overviewLabel': 'Enfocament general:',
    'trainer.nowPrefix': '● ARA · ',
    'trainer.sayLabel': 'Què dir:',
    'trainer.askLabel': 'Llança al grup:',
    'trainer.watchLabel': 'Ull / dubtes:',
    'trainer.step1': 'Pas 1 · Idea clau i Antigravity',
    'trainer.step2': 'Pas 2 · Repte guiat',
    'trainer.step3': 'Pas 3 · Pràctica en Antigravity',
    'trainer.step4': 'Pas 4 · Producte entregable',
    'trainer.promptLogin': "Introdueix la clau privada del formador per a obrir el teu guió i el control de sessions.",
    'trainer.wrongPass': 'Clau incorrecta.',
    'dialog.cancel': 'Cancel·lar',
    'dialog.confirm': 'Acceptar',
    'dialog.trainerTitle': 'Accés formador',
    'dialog.trainerPlaceholder': 'Escriu la clau...',
    'dialog.unlockTitle': 'Desbloquejar sessió',
    'dialog.unlockPlaceholder': '',
    'dialog.resetTitle': 'Reiniciar progrés',
    'dialog.resetConfirmBtn': 'Sí, reiniciar',

    // Companion
    'companion.nextStep': 'Què faig ara?',
    'companion.nextTip': 'Un altre truc',
    'companion.restore': 'Cridar Mini-Sergio',
    'companion.minTitle': 'Plegar bafarada',
    'companion.hideTitle': 'Amagar Mini-Sergio',
    'companion.stageTitle': 'Clic per a consells · Arrossega’m on vulgues',

    // Footer
    'footer.leftHtml':
      '<strong>Aula IA Quest</strong> — Formació pràctica i guiada (Antigravity · IA amb alumnat · Rúbriques).',
    'footer.right': '100% local al teu navegador · Sense comptes · Privacitat primer.',
    'footer.trainerBtn': 'Accés formador',

    // Toasts & prompts
    'toast.antigravityBlocked':
      'El teu navegador ha bloquejat la finestra automàtica: polsa «Obrir Antigravity ↗» dalt.',
    'toast.antigravityOpened': "Google Antigravity obert en una finestra nova per a anar practicant.",
    'toast.sessionLocked': "Aquesta sessió encara està bloquejada fins que Sergio l'habilite.",
    'toast.trainerOn': 'Mode Formador activat (només visible al teu navegador).',
    'toast.trainerOff': 'Mode Formador ocultat.',
    'toast.labBonus': '+25 XP i insígnia «Tallerista C-R-O-F» desbloquejada!',
    'toast.modalityChanged': 'Mode canviat a: {mod}',
    'toast.profileSaved': 'Perfil docent aplicat a totes les sessions i targetes.',
    'toast.unlockPrompt':
      "Introdueix la clau d'obertura que t'ha donat Sergio per a «{title}»:",
    'toast.unlockedOne': 'Sessió «{title}» desbloquejada!',
    'toast.unlockedLink': 'Sessió desbloquejada: «{names}»!',
    'toast.wrongUnlockCode':
      "Clau no vàlida per a aquesta sessió. Demana-la a Sergio quan l'òbriga.",
    'toast.completePrevStep':
      "Completa primer el Pas {step} per a seguir l'orde de la sessió.",
    'toast.challengeXp': 'Repte superat! +{xp} XP · Pas 3 desbloquejat',
    'toast.promptCopied': 'Prompt copiat. Apega’l ara en Google Antigravity.',
    'toast.copyFailed': "No s'ha pogut copiar.",
    'toast.popupBlockedDeliv':
      'Finestra bloquejada. Usa «Descarregar entrega (.md)» o «Copiar text».',
    'toast.delivDownloaded': 'Entrega de «{short}» descarregada (.md).',
    'toast.delivCopied': "Resum d'entrega copiat per a apegar a l'aula virtual.",
    'toast.sessionCompleted': '«{title}» completada! +{xp} XP · Insígnia «{badge}»',
    'toast.demoOn': 'Mode demo actiu: pots navegar lliurement pels 4 passos.',
    'toast.demoOff': "Mode demo desactivat: es restaura l'orde seqüencial.",
    'toast.popupBlockedScript':
      'Permet les finestres emergents per a obrir el guió imprimible.',
    'toast.linkCopied': "Enllaç d'obertura copiat per a «{short}» (clau: {code}).",
    'toast.codeCopied': 'Clau «{code}» copiada per a «{short}».',
    'toast.codeFallback': "Clau d'obertura: {code}",
    'toast.previewOn':
      'Vista prèvia activa: pots obrir les sessions bloquejades a la teua pantalla.',
    'toast.previewOff':
      'Vista prèvia desactivada: veus les sessions igual que qui participa.',
    'toast.labPromptCopied': 'Prompt copiat i llest per a usar.',
    'toast.labSaved': 'Prompt guardat al teu quadern personal.',
    'toast.txtDownloaded': 'Arxiu .txt descarregat.',
    'toast.savedCopied': 'Prompt guardat copiat.',
    'toast.savedDeleted': 'Prompt eliminat del teu quadern.',
    'toast.cardCopied': 'Copiada: «{title}»',
    'toast.popupBlockedGuide':
      'El teu navegador ha bloquejat la finestra emergent. Pots usar Descarregar .md.',
    'toast.guideDownloaded': 'Guia de butxaca descarregada (.md).',
    'toast.packDownloaded': 'Pack personalitzat de 15 prompts descarregat.',
    'toast.popupBlockedPrivacy':
      'Finestra emergent bloquejada. Usa Descarregar .md com a alternativa.',
    'toast.privacyDownloaded': "Semàfor d'ús segur descarregat (.md).",
    'toast.popupBlockedDiploma':
      'Permet les finestres emergents per a vore i imprimir la teua constància.',
    'toast.progressExported': 'Còpia de progrés exportada (.json).',
    'toast.progressImported': 'Progrés importat correctament.',
    'toast.progressInvalid':
      "L'arxiu seleccionat no és una còpia vàlida d'Aula IA Quest.",
    'toast.resetConfirm':
      'Segur que vols reiniciar els teus punts XP, sessions, entregues i insígnies guardades en aquest navegador?',
    'toast.progressReset': 'Progrés reiniciat.',

    // Dynamic companion messages from app.js
    'comp.allOpenDone':
      'Genial! Ja has completat les sessions habilitades per ara. Mentre Sergio òbri les següents, pots practicar al Laboratori C-R-O-F.',
    'comp.allBlockDone':
      "Ja has completat totes les sessions d'aquest bloc! Usa el Laboratori C-R-O-F per a preparar el teu pròxim recurs real.",
    'comp.labBonus':
      'Genial! Has creat el teu primer prompt al Laboratori (+25 XP) i insígnia «Tallerista C-R-O-F».',
    'comp.modalityChanged':
      'Canviat! Tots els exemples, reptes i targetes ja estan adaptats a «{mod}».',
    'comp.profileSaved': 'Genial! Tot adaptat a {mod} en {subject}.',
    'comp.unlockedManual': 'Oberta! Ja pots entrar en «{title}» quan vulgues.',
    'comp.unlockedLink': 'Sessió desbloquejada! Ja tens disponible «{names}».',
    'comp.practiceDone':
      'Pràctica completada! Ja tens desbloquejat el Pas 4 per a generar el teu producte entregable.',
    'comp.challengeCorrect':
      'Clavat! Has sumat +{xp} XP. Ara passa al Pas 3 per a provar-ho en Antigravity.',
    'comp.challengeWrong':
      'Bon intent! Fixa’t en el matís pedagògic de la pista i prova una altra opció.',
    'comp.promptCopied':
      "Copiat! Apega'l a la finestra d'Antigravity, prova el resultat i demana almenys 1 millora.",
    'comp.sessionCompleted':
      'Sessió «{title}» entregada i superada! Has guanyat +{xp} XP i la insígnia «{badge}».',
  },
};

export function t(lang, key, vars = {}) {
  const safeLang = normalizeLang(lang);
  const dict = UI_COPY[safeLang] || UI_COPY.es;
  let text = dict[key] ?? UI_COPY.es[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    text = text.replaceAll(`{${k}}`, String(v));
  }
  return text;
}

export function applyStaticI18n(lang) {
  const safeLang = normalizeLang(lang);
  document.documentElement.lang = t(safeLang, 'htmlLang');
  document.title = t(safeLang, 'pageTitle');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(safeLang, key);
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (key) el.innerHTML = t(safeLang, key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (key) el.placeholder = t(safeLang, key);
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.dataset.i18nTitle;
    if (key) el.title = t(safeLang, key);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (key) el.setAttribute('aria-label', t(safeLang, key));
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.dataset.i18nAlt;
    if (key) el.alt = t(safeLang, key);
  });
}
