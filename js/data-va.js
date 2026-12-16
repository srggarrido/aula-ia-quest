/**
 * Aula IA Quest — Dades completes en valencià (normativa AVL).
 * Inclou les 3 sessions guiades, entregables, guió privat del formador i 15 targetes de prompts.
 */

export const MODALITIES_VA = {
  distancia_adultos: {
    id: 'distancia_adultos',
    shortLabel: 'A distància · Adults',
    fullLabel: 'Formació a distància per a persones adultes',
    audience: 'alumnat adult en formació a distància',
    environment: "l'aula virtual i l'estudi autònom asincrònic",
    keyNeeds:
      "instruccions autocontingudes molt clares, exemples connectats amb la vida quotidiana/laboral, flexibilitat i autoavaluació per a avançar sense dependre d'una classe presencial",
    typicalTask: "una tasca avaluable que s'entrega a través de l'aula virtual",
  },
  ordinaria_adolescentes: {
    id: 'ordinaria_adolescentes',
    shortLabel: 'Ordinària · Adolescents',
    fullLabel: 'Educació ordinària amb adolescents (ESO / Batxillerat / FP)',
    audience: 'alumnat adolescent en educació ordinària',
    environment: 'una sessió presencial a classe',
    keyNeeds:
      'activitats dinàmiques i visuals, ritme variat, motivació pròxima a la seua realitat, suports DUA per a diferents ritmes i treball actiu a classe',
    typicalTask: 'un projecte o activitat avaluable realitzada a classe',
  },
};

export const LEVELS_VA = [
  { level: 1, minXp: 0, title: 'Explorador/a del Claustre' },
  { level: 2, minXp: 150, title: 'Creador/a amb Antigravity' },
  { level: 3, minXp: 300, title: "Guia d'IA Crítica" },
  { level: 4, minXp: 450, title: 'Docent IA Complet/a' },
];

export const BADGES_VA = [
  {
    id: 's1',
    name: 'Creador/a Antigravity',
    caption: 'Antigravity · Has creat i entregat el teu primer recurs interactiu',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  },
  {
    id: 's2',
    name: "Guia d'IA Crítica",
    caption: 'IA amb alumnat · Has dissenyat la teua miniguia i prompts socràtics',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  },
  {
    id: 's3',
    name: 'Arquitecte/a de Rúbriques',
    caption: 'Rúbriques · Has construït la teua rúbrica observable, llista de comprovació i feedback',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  },
  {
    id: 'lab',
    name: 'Tallerista C-R-O-F',
    caption: 'Bonus · Has construït i guardat un prompt propi al Laboratori',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  },
];

export const MISSIONS_VA = [
  {
    id: 's1',
    slug: 'antigravity',
    shortTitle: 'Antigravity',
    badgeId: 's1',
    title: 'Disseny de materials amb IA: Antigravity',
    shortDesc:
      "Passa de demanar text pla a crear activitats interactives, fitxes autoavaluables o miniwebs llestes per a l'aula virtual o presencial, sense saber programar.",
    duration: 'Sessió guiada',
    deliverableBadge: 'Producte: 1 recurs interactiu + fitxa breu',
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      generalTitle: "1. En general: què és Google Antigravity i com s'utilitza?",
      generalIntro:
        "Google Antigravity és un entorn de creació assistit per agents d'IA. A diferència d'un xat tradicional que només et retorna text pla, en Antigravity descrius en llenguatge natural allò que necessites i la IA planifica, construeix els arxius reals, els mostra funcionant i els va ajustant amb tu. En el dia a dia serveix, per exemple, per a crear un planificador interactiu de viatges o pressupost familiar, un receptari amb llista de la compra automàtica o una pàgina web personal / invitació interactiva per a un esdeveniment.",
      flowSteps: [
        {
          label: '1. Descrius què necessites',
          detail: 'Escrius en el teu idioma quin recurs vols, per a qui i amb quin objectiu (sense codi).',
        },
        {
          label: '2. Antigravity el construeix',
          detail: 'Crea el material interactiu real i te l’ensenya funcionant al moment.',
        },
        {
          label: '3. Demanes ajustos curts',
          detail: 'Converses per a polir-lo («lletra més gran», «afig pistes») fins a deixar-lo llest.',
        },
      ],
      teachingTitle: '2. Enfocament immediat en la docència',
      intro:
        'Portat a les nostres classes, això significa deixar de barallar-te amb formats o programació: descrius el recurs que imagines per a {{audience}} en {{subject}} i ixes amb una activitat interactiva real (targetes de repàs, exercicis amb pistes immediates o guies visuals) llesta per a l’aula virtual o presencial.',
      bullets: [
        "Fórmula ràpida de 4 peces (M-O-I-E): 1) Modalitat i públic ({{modalityLabel}}), 2) Objectiu concret de {{subject}}, 3) Interacció desitjada (autocomprovació, pistes, targetes o passos guiats), 4) Estil net i llegible.",
        "Regla antisaturació: demana UN recurs menut i útil per a la teua pròxima unitat (per exemple, 5 preguntes amb explicació), mai una plataforma gegant el primer dia.",
        "En adults a distància, demana sempre instruccions autocontingudes i botó de «Vore pista»; en adolescents en ordinària, demana reptes breus, progrés visual i exemples pròxims.",
        "Conversar per a polir forma part del mètode: després de la primera versió, demana 1 o 2 millores curtes («afig un botó per a repetir les fallades», «simplifica l'enunciat»).",
      ],
      beforePrompt:
        'Antigravity, crea una web completa per a tot el curs de {{subject}} amb molts jocs i exàmens.',
      afterPrompt:
        'Crea una pàgina web interactiva senzilla (un sol arxiu HTML sense servidor) per a {{audience}} en {{subject}} sobre [TEMA]. Inclou 1 resum visual inicial i 5 exercicis interactius amb pistes pas a pas i correcció immediata. Prioritza {{keyNeeds}}.',
    },
    challenge: {
      scenario:
        "Al teu departament voleu usar Antigravity per primera vegada per a crear un material útil de {{subject}} dirigit a {{audience}}. Quin d'aquests encàrrecs donarà un recurs pràctic sense aclaparar-se?",
      options: [
        {
          text: 'Demanar-li: «Fes-me una plataforma completa amb registre d’alumnat, base de dades, notes i tots els temes del curs».',
          correct: false,
          feedback:
            "Massa complex per a començar: afig fricció tècnica, comptes innecessaris i problemes de privacitat (RGPD). Millor un recurs lleuger sense registre.",
        },
        {
          text: 'Demanar-li: «Crea una activitat interactiva en una sola pàgina sobre [TEMA] per a {{audience}} amb 5 reptes pràctics, pista opcional, feedback immediat i disseny net sense comptes».',
          correct: true,
          feedback:
            'Clavat! És concret, lleuger, 100 % útil per a demà mateix, respecta la privacitat (sense comptes) i permet iterar en un moment si vols canviar alguna cosa.',
        },
        {
          text: 'Escriure únicament: «Fes-me alguna cosa bonica de {{subject}}».',
          correct: false,
          feedback:
            "En no indicar modalitat ({{modalityLabel}}), tema ni tipus d'interacció, el resultat serà genèric i hauràs de refer-lo quasi sencer.",
        },
      ],
    },
    practice: {
      goal: "Ara que ja s'ha obert Google Antigravity en una finestra nova, copia aquest prompt guiat, substitueix [TEMA] per un contingut real teu i demana una millora breu després de vore la primera versió.",
      promptTemplate: `Vull crear un material educatiu interactiu lleuger (un sol arxiu HTML autocontingut, sense comptes ni servidor) per a {{audience}} en {{subject}}.

Tema concret: [ESCRIU ACÍ UN TEMA REAL DE LA TEUA PRÒXIMA UNITAT]
Context d'ús: {{environment}}.
Prioritats pedagògiques: {{keyNeeds}}.

Què ha d'incloure el material:
1. Una introducció molt clara en 4 línies amb l'essencial del tema.
2. Una pràctica interactiva de 5 activitats o casos progressius amb botó «Vore pista» i explicació breu quan l'alumnat respon (tant si encerta com si falla).
3. Un resum final de «Què has dominat hui» amb botó per a repetir les preguntes fallades.
4. Disseny net, càlid, molt llegible en ordinador i mòbil, sense sobrecarregar la pantalla.`,
      checklist: [
        'He obert Google Antigravity i apegat el prompt amb un tema concret de la meua matèria.',
        "He provat la primera versió interactiva que m'ha generat Antigravity.",
        'He demanat almenys 1 ajust de millora (ex.: canviar el nivell, afegir pistes o millorar la llegibilitat).',
      ],
    },
    deliverable: {
      title: 'Producte final · Disseny de materials amb IA: Antigravity',
      description:
        "Ompli aquestes 3 dades breus sobre el recurs interactiu que acabes de crear i descarrega o copia la teua fitxa d'entrega per a enviar-la a Sergio (juntament amb el teu arxiu HTML o una captura si vols).",
      fields: [
        {
          id: 'topic',
          label: '1. Títol i tema del recurs que has creat',
          placeholder: 'Ex.: Repàs interactiu de percentatges i regla de tres — Matemàtiques (Adults a distància)',
          multiline: false,
        },
        {
          id: 'output',
          label: "2. Quin tipus d'activitat interactiva t'ha generat Antigravity? (pots apegar enllaç o nom de l'arxiu)",
          placeholder: "Ex.: Una fitxa HTML de 5 preguntes amb botó de pista, explicació immediata i repàs d'errors.",
          multiline: true,
        },
        {
          id: 'reflection',
          label: "3. Quina millora li has demanat després de la primera versió i com l'usaràs?",
          placeholder: "Ex.: Li he demanat lletra més gran i exemples quotidians; el pujaré a l'aula virtual com a repàs voluntari.",
          multiline: true,
        },
      ],
    },
    trainerScript: {
      overview:
        "Ritme de la sessió: 1) Explica breument què és Google Antigravity i com funciona en general → 2) Aterra de seguida en la docència (aquesta mateixa web està feta així) → 3) Repte breu per a fixar criteri → 4) Al Pas 3 se'ls obri la finestra flotant d'Antigravity per a practicar → 5) Fitxa entregable.",
      steps: {
        guia: {
          say: "«Abans de tocar res, anem en dos temps ràpids. Primer, en general: què és Google Antigravity? A diferència d'un xat que només et dona text, ací descrius en llenguatge natural allò que vols construir i els seus agents d'IA ho fabriquen i t'ho ensenyen funcionant (Descriure → Vore funcionant → Demanar ajustos). En la vida diària serveix per a fer-se un planificador de viatges o pressupost familiar, un receptari amb llista de la compra o una web d'invitació per a un esdeveniment. Segon, portat de seguida a la nostra docència: aquesta mateixa web està feta així, sense programar. Obrirem un moment el botó “Vore 20 idees amb demo en directe per assignatura” perquè cada departament veja quines coses pot construir en minuts, tancant amb les 3 “Idees brillants” del final.»",
          ask: "«Quina activitat repetitiva de la vostra matèria vos agradaria tindre en versió interactiva perquè l'alumnat practique sol amb pistes?»",
          watchOut:
            "Antigravity encara NO s'obri en aquest Pas 1 perquè puguen atendre la teua explicació sense distraccions; s'obrirà automàticament en una finestra nova en passar al Pas 3. Aclareix que no cal entendre res de codi.",
        },
        reto: {
          say: '«Abans que s’òbriga Antigravity, fem el repte ràpid del Pas 2. Fixeu-vos per què demanar "tot el curs amb comptes i base de dades" és el parany més comú en començar.»',
          ask: '«Per què creieu que un arxiu únic sense registre és molt més pràctic per al nostre alumnat adult a distància?»',
          watchOut:
            'Si algú falla el repte, normalitza-ho amb humor: «Per a això està el repte, millor equivocar-nos ací en 10 segons que perdre mitja vesprada!».',
        },
        aula: {
          say: "«En entrar en aquest Pas 3 voreu que s'obri Google Antigravity en una finestra nova flotant (sense tapar del tot aquesta guia). Copieu el prompt, canvieu només el que està entre claudàtors per un tema real que hàgeu de donar prompte i apegeu-lo allí. Quan vos ensenye el resultat, proveu de demanar-li un canvi en una sola frase, com si parlàreu amb un dissenyador.»",
          ask: '«Algú vol compartir en 30 segons quin canvi li ha demanat a Antigravity?»',
          watchOut:
            "Si a algú el navegador li ha bloquejat la finestra emergent, digues-li que polse «Obrir Antigravity ↗» dalt. Recorda que NO posen noms reals ni dades personals.",
        },
        entrega: {
          say: "«Per a tancar i que vos quede constància real sense deures per a casa: completeu les 3 línies del Pas 4, descarregueu o copieu la vostra fitxa d'entrega i pugeu-la a l'espai del curs. Així ja teniu el vostre primer producte acabat i la primera insígnia.»",
          ask: '«Vos imaginàveu fa una estona eixir d’ací amb una activitat interactiva pròpia funcionant?»',
          watchOut:
            'Assegura’t que tothom polse «Completar sessió» al final per a guardar els seus +100 XP i insígnia abans de tancar el navegador.',
        },
      },
    },
  },
  {
    id: 's2',
    slug: 'ia-alumnado',
    shortTitle: 'IA amb alumnat',
    badgeId: 's2',
    title: "Ensenyar l'alumnat a usar la IA",
    shortDesc:
      "Converteix la IA en tutora d'estudi i pensament crític: semàfor d'ús ètic, prompts socràtics i com evitar el copia-apega buit tant en adults com en adolescents.",
    duration: 'Sessió guiada',
    deliverableBadge: "Producte: Miniguia d'IA + 3 prompts per al teu alumnat",
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      generalTitle: '1. En general: què fa bé la IA i on falla',
      generalIntro:
        "La IA generativa és extraordinària per a explicar amb exemples, proposar preguntes de pràctica o revisar esborranys, però no «comprén» la veritat: prediu text versemblant i pot inventar-se dades o cites amb total seguretat (al·lucinacions). Si substitueix l'esforç de pensar, l'aprenentatge desapareix.",
      flowSteps: [
        {
          label: '1. Substitució (risc)',
          detail: 'Demanar la tasca feta i copiar sense entendre ni comprovar res.',
        },
        {
          label: '2. Regles clares (Semàfor)',
          detail: 'Acordar quins usos sumen (Verd), quins exigeixen revisió (Ambre) i què és línia roja (Roig).',
        },
        {
          label: '3. Tutoria socràtica',
          detail: 'Usar la IA per a rebre pistes, exemples i preguntes guia, no la resposta final.',
        },
      ],
      teachingTitle: '2. Enfocament immediat en la docència',
      intro:
        "Tant l'alumnat adult a distància (que sovint estudia sol a la nit) com els adolescents en ordinària ja tenen accés a la IA. El nostre paper no és convertir-nos en «detectius del copia-apega», sinó donar-los regles transparents i prompts concrets per a estudiar millor.",
      bullets: [
        'Canvi de pregunta clau: passar de «Fes-me aquest exercici» (substitució) a «Explica’m el meu error i fes-me 2 preguntes guia sense donar-me la solució» (tutoria socràtica).',
        "Semàfor visual d'aula: VERD (demanar exemples quotidians, practicar preguntes d'examen, repassar vocabulari), AMBRE (demanar suggeriments de millora sobre un esborrany propi), ROIG (entregar text generat com a propi o pujar dades personals).",
        "Entrenar l'ull crític («Caça-al·lucinacions»): ensenyar-los que la IA inventa cites, dates o passos matemàtics amb molta seguretat aparent, i que verificar fonts és obligatori.",
        "Declaració breu de transparència: demanar 2 línies al final d'una tasca («He usat IA per a... / No l'he usada») redueix la picaresca i normalitza el bon ús, especialment en educació a distància.",
      ],
      beforePrompt:
        'Prohibit usar Intel·ligència Artificial en aquesta assignatura sota sanció.',
      afterPrompt:
        "Redacta una guia breu i motivadora (1 pàgina) per a {{audience}} en {{subject}} explicant amb un semàfor (Verd/Ambre/Roig) com usar la IA com a suport d'estudi, incloent 3 prompts socràtics llestos per a copiar i un avís clar de privacitat.",
    },
    challenge: {
      scenario:
        'En {{subject}} amb {{audience}}, notes que diversos estudiants usen la IA per a generar respostes completes sense comprendre-les. Quina mesura didàctica funciona millor sense multiplicar la teua càrrega de correcció?',
      options: [
        {
          text: 'Passar totes les entregues per un «detector automàtic d’IA» i suspendre directament si marca un percentatge alt.',
          correct: false,
          feedback:
            "Els detectors d'IA cometen molts falsos positius (especialment amb textos ben estructurats o estudiants no natius) i no són fiables per a sancionar.",
        },
        {
          text: "Compartir un Semàfor d'Ús clar, donar-los 3 prompts de tutor socràtic per a estudiar i demanar una breu nota de procés («què he dubtat, què he comprovat o què he canviat del meu esborrany»).",
          correct: true,
          feedback:
            "Exacte! Aclareix les regles, ensenya un ús valuós per a la seua autonomia i et permet avaluar la comprensió real sense convertir-te en policia digital.",
        },
        {
          text: "Ignorar el tema i no mencionar la IA ni a classe ni a l'aula virtual.",
          correct: false,
          feedback:
            "L'alumnat la farà servir igualment, però sense criteris ètics, sense saber detectar errors i amb més risc de dependència o mal ús.",
        },
      ],
    },
    practice: {
      goal: "Amb Google Antigravity obert a la finestra nova, genera en 1 pas la «Miniguia d'ús intel·ligent de la IA» llesta per a pujar a la teua aula virtual o entregar a classe.",
      promptTemplate: `Actua com a docent expert/a en alfabetització en IA i didàctica de {{subject}}.
Redacta una «Guia ràpida d'ús intel·ligent de la IA» (màxim 1 pàgina, llenguatge pròxim i respectuós) dirigida directament a {{audience}} per a usar en {{environment}}.

Inclou exactament aquests 4 blocs clars:
1. Semàfor d'ús en la nostra matèria:
   - VERD (usos recomanats per a aprendre millor).
   - AMBRE (usos vàlids només si parteixes del teu propi esborrany i el revises).
   - ROIG (què no compta com a treball propi i quines dades personals mai has d'escriure).
2. Tres «prompts d'estudi» llestos perquè l'alumnat els copie:
   - Un per a demanar explicacions amb exemples senzills sobre un tema difícil.
   - Un en mode «tutor socràtic» que faça preguntes guia sense regalar la solució.
   - Un per a preparar un repàs autoavaluable abans d'una prova.
3. Regla de verificació en 30 segons (com detectar si la IA s'ha inventat una dada).
4. Plantilla breu de 2 línies de «Transparència d'ús» per a afegir opcionalment a les tasques.`,
      checklist: [
        'He generat la miniguia adaptada a la meua matèria i modalitat (adults a distància o adolescents).',
        'He revisat el Semàfor Verd/Ambre/Roig perquè encaixe amb les normes reals de la meua assignatura.',
        "He comprovat que els 3 prompts d'estudi guien l'estudiant sense donar-li la tasca resolta.",
      ],
    },
    deliverable: {
      title: "Producte final · Ensenyar l'alumnat a usar la IA",
      description:
        "Guarda el més útil que acabes de crear (el teu Semàfor o els teus 3 prompts socràtics) en aquesta fitxa breu i descarrega-la o copia-la per a entregar-la a Sergio — et quedarà llesta també per al teu alumnat!",
      fields: [
        {
          id: 'topic',
          label: '1. Matèria i grup destinatari',
          placeholder: 'Ex.: Valencià: Llengua i Literatura — Adults a distància (i adaptable a 4t ESO)',
          multiline: false,
        },
        {
          id: 'output',
          label: "2. Apega ací el teu Semàfor resumit o els teus 3 prompts socràtics per a l'alumnat",
          placeholder: 'Ex.: VERD: repassar amb tutor socràtic · AMBRE: feedback sobre esborrany propi · ROIG: entregar text copiat...',
          multiline: true,
        },
        {
          id: 'reflection',
          label: '3. Com presentaràs aquesta guia als teus estudiants?',
          placeholder: "Ex.: Penjar-la fixada a l'inici de l'aula virtual i fer 1 exercici curt de «Caça l'error» a la unitat 2.",
          multiline: true,
        },
      ],
    },
    trainerScript: {
      overview:
        "Ritme de la sessió: 1) Què fa bé la IA i per què falla (al·lucinacions / substitució) → 2) Aterratge docent: Semàfor + tutor socràtic per a baixar l'ansietat sobre el copia-apega → 3) Repte sobre detectors vs. procés → 4) Al Pas 3 s'obri Antigravity per a crear la miniguia d'1 pàgina → 5) Fitxa entregable.",
      steps: {
        guia: {
          say: "«Comencem igual, en dos temps. Primer, en general: la IA és boníssima per a explicar amb exemples i practicar, però pot inventar-se dades amb total convicció i, si fa el treball per tu, no aprens. Segon, portat de seguida a la nostra docència: tant en adults a distància a les 11 de la nit com en adolescents en ordinària, l'alumnat ja la usa. Per això passem de prohibir a donar-los un Semàfor clar i prompts de tutor socràtic.»",
          ask: "«Vos heu trobat ja entregues sospitoses d'IA? Com vos vau sentir en corregir-les?»",
          watchOut:
            "Insisteix en la dada clau que voran al Pas 2: els detectors d'IA fallen moltíssim i poden acusar injustament un alumne adult que redacta de manera formal. Millor transparència i procés.",
        },
        reto: {
          say: '«Obriu el Pas 2 i resoleu el repte en parella o individualment. Fixeu-vos en el matís entre sancionar a cegues i demanar una nota breu de procés.»',
          ask: '«Quina diferència noteu si en compte de prohibir demanem 2 línies explicant com han usat (o no) la IA?»',
          watchOut:
            "Si sorgeix el debat sobre exàmens a distància, recorda que el focus de hui és com ensenyar-los a estudiar millor i deixar clares les regles del joc.",
        },
        aula: {
          say: "«En entrar al Pas 3 s'obri Antigravity a la seua finestra flotant. Generareu el vostre propi full d'1 pàgina per a l'alumnat; si voleu donar-li un plus, podeu demanar-li fins i tot que vos la convertisca en una targeta visual imprimible o pàgina web neta per a l'aula virtual.»",
          ask: '«En llegir els 3 prompts que vos ha proposat, n’hi ha algun que canviaríeu per a fer-lo més clar per al vostre grup?»',
          watchOut:
            "Anima a provar un dels 3 prompts socràtics fent ells mateixos d'«alumne que falla a posta» per a comprovar si realment guia sense soltar la resposta.",
        },
        entrega: {
          say: "«Apegeu al Pas 4 el vostre Semàfor o els 3 prompts i descarregueu la fitxa. Vos emporteu el document ja fet per a la vostra assignatura i a mi em queda constància del vostre treball de hui.»",
          ask: '«Ens animem a consensuar un Semàfor comú per a tot el centre partint del que heu creat hui?»',
          watchOut:
            'Recorda polsar «Completar sessió» per a desbloquejar la insígnia «Guia d’IA Crítica».',
        },
      },
    },
  },
  {
    id: 's3',
    slug: 'rubricas',
    shortTitle: 'Rúbriques',
    badgeId: 's3',
    title: 'Dissenyar materials amb IA: rúbriques',
    shortDesc:
      "Crea ràpidament rúbriques amb criteris observables, llistes de comprovació abans d'entregar i bancs de feedback formatiu, conservant sempre el judici humà.",
    duration: 'Sessió guiada',
    deliverableBadge: "Producte: Rúbrica 4×4 + Llista «Abans d'entregar»",
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      generalTitle: '1. En general: per què la IA ajuda tant a estructurar criteris',
      generalIntro:
        "Els models d'IA destaquen especialment en transformar una idea general en estructures ordenades: taules, nivells progressius i redacció clara. Et lleven el bloqueig del full en blanc en segons, mentre tu conserves sempre el criteri i la decisió final.",
      flowSteps: [
        {
          label: '1. Esborrany en segons',
          detail: 'Converteix la teua tasca en una matriu de criteris i 4 nivells progressius al moment.',
        },
        {
          label: '2. Filtre humà docent',
          detail: 'Elimines adjectius vagues, ajustes pesos i adaptes l’exigència a la teua programació.',
        },
        {
          label: '3. Claredat en entregar',
          detail: "Sumes una llista «Abans d'entregar» i frases de feedback per a avaluar més ràpid.",
        },
      ],
      teachingTitle: '2. Enfocament immediat en la docència',
      intro:
        "Aplicat a les nostres matèries, no es tracta només d'estalviar temps corregint: una rúbrica amb conductes observables i una llista prèvia redueixen dràsticament els dubtes repetitius en formació a distància i donen autonomia a l'alumnat adolescent en ordinària.",
      bullets: [
        "Regla d'or de redacció: demana 4 criteris clau × 4 nivells d'acompliment amb conductes observables (què mostra el treball) i prohibeix adjectius vagues com «regular», «adequat» o «molt bé».",
        "En formació a distància amb adults, acompanya sempre la rúbrica d'una «Llista de comprovació abans de pujar la tasca»: redueix dubtes repetitius i eleva la qualitat de les entregues.",
        'En educació ordinària amb adolescents, demana una versió simplificada en llenguatge pròxim per a fer autoavaluació o coavaluació ràpida a classe.',
        "Límit ètic i RGPD: mai puges treballs amb noms de l'alumnat a una IA ni delegues en ella la qualificació definitiva.",
      ],
      beforePrompt:
        'Fes-me una rúbrica per a avaluar una tasca de {{subject}}.',
      afterPrompt:
        "Crea una rúbrica en taula (4 criteris × 4 nivells: En inici, En procés, Assolit, Destacat) per a avaluar {{typicalTask}} de {{subject}} per a {{audience}} sobre [TEMA]. Usa descriptors observables sense paraules vagues. Afig una llista de comprovació de 5 punts «Abans d'entregar» i 6 frases breus de feedback constructiu.",
    },
    challenge: {
      scenario:
        "Estàs revisant l'esborrany de rúbrica que t'ha donat la IA per a {{typicalTask}} de {{subject}}. Quin descriptor és realment útil i formatiu per a {{audience}}?",
      options: [
        {
          text: 'Nivell Assolit: «El treball està prou ben fet i demostra un coneixement acceptable del tema».',
          correct: false,
          feedback:
            "Massa vague: «prou ben fet» i «acceptable» no aclareixen a l'estudiant què ha d'incloure ni et faciliten corregir de manera homogènia.",
        },
        {
          text: 'Nivell Assolit: «Explica les 3 idees principals amb les seues pròpies paraules, aporta almenys 1 exemple pertinent i organitza el text en apartats clars sense errors greus».',
          correct: true,
          feedback:
            "Perfecte! És concret, observable i transparent: tant l'estudiant abans d'entregar com tu en corregir sabeu exactament què s'espera.",
        },
        {
          text: "Pujar els treballs amb nom i cognoms a la IA i demanar-li que aplique la rúbrica i pose la nota final.",
          correct: false,
          feedback:
            "Mai puges dades identificables de l'alumnat (RGPD) ni delegues l'avaluació final en la IA: la qualificació és sempre decisió docent.",
        },
      ],
    },
    practice: {
      goal: "Amb Google Antigravity obert a la finestra nova, genera el teu kit complet d'avaluació per a una tasca real (Rúbrica 4×4 + Llista «Abans d'entregar» + 6 frases de feedback) i revisa els descriptors amb el teu criteri docent.",
      promptTemplate: `Actua com a especialista en avaluació formativa en {{subject}} per a {{audience}}.
Crea un kit complet d'avaluació per a {{typicalTask}} sobre [ESCRIU ACÍ LA TEUA TASCA O TEMA].

Entrega el resultat en 3 blocs llestos per a usar (si el genere en Antigravity, pots donar-me també una versió HTML imprimible neta):
1. Rúbrica en format taula:
   - 4 criteris rellevants i equilibrats (inclou ponderació suggerida que sume 100 %).
   - 4 nivells d'assoliment (En inici, En procés, Assolit, Destacat) amb descriptors concrets i observables (sense adjectius vagues com «bé», «regular» o «suficient»).
2. Llista de comprovació «Abans d'entregar» (5 ítems en primera persona: «He comprovat que...») redactada per a {{environment}}.
3. Banc ràpid de 6 comentaris de feedback constructiu (2 per a nivell alt, 2 en procés, 2 amb suport) seguint la fórmula: assoliment concret + pas pràctic de millora.`,
      checklist: [
        'He creat la rúbrica 4×4 per a una tasca real de la meua matèria.',
        'He revisat i corregit qualsevol adjectiu vague perquè tots els criteris siguen observables.',
        "Tinc llesta la llista «Abans d'entregar» i el banc de feedback per a usar-los a la pròxima entrega.",
      ],
    },
    deliverable: {
      title: 'Producte final · Dissenyar materials amb IA: rúbriques',
      description:
        'Resumeix o apega la teua rúbrica i llista d’autoavaluació en aquesta fitxa breu per a entregar-la a Sergio i deixar-la llesta per a la teua pròxima tasca avaluable.',
      fields: [
        {
          id: 'topic',
          label: '1. Tasca avaluable i matèria',
          placeholder: 'Ex.: Comentari de text històric o informe pràctic (Unitat 3) — Geografia i Història',
          multiline: false,
        },
        {
          id: 'output',
          label: "2. Apega ací la teua rúbrica (o els 4 criteris amb percentatges + llista «Abans d'entregar»)",
          placeholder: 'Ex.: 1) Contingut 30%, 2) Organització 25%, 3) Vocabulari 25%, 4) Correcció 20% + 5 ítems de comprovació.',
          multiline: true,
        },
        {
          id: 'reflection',
          label: "3. Quin ajust has fet tu com a docent sobre l'esborrany inicial de la IA?",
          placeholder: 'Ex.: He ajustat els percentatges a la meua programació i he concretat el nombre mínim d’exemples en cada nivell.',
          multiline: true,
        },
      ],
    },
    trainerScript: {
      overview:
        "Ritme de la sessió: 1) Per què la IA brilla estructurant taules i nivells (sense substituir el judici humà) → 2) Focus docent: rúbrica observable + llista «Abans d'entregar» + feedback → 3) Repte de descriptors observables vs. vagues → 4) Al Pas 3 s'obri Antigravity per a crear el kit real → 5) Entrega i tancament.",
      steps: {
        guia: {
          say: '«De nou en dos temps ràpids. Primer, en general: la IA és excel·lent per a llevar el full en blanc quan toca ordenar criteris en taules i progressions, mantenint sempre el judici final en mans humanes. Segon, portat a la nostra docència: li demanarem no només una rúbrica sense paraules vagues, sinó dos extres que estalvien moltíssim temps: la llista "Abans d’entregar" per a l’alumnat i 6 frases de feedback per a nosaltres.»',
          ask: '«Quants correus de "profe, què exactament he de posar a la tasca?" vos arriben abans d’una data d’entrega?»',
          watchOut:
            "Recalca la línia roja ètica i legal: la IA crea la ferramenta d'avaluació, però mai fiquem treballs amb noms reals de l'alumnat ni deixem que pose la nota.",
        },
        reto: {
          say: '«Feu el repte del Pas 2. Mireu com canvia la claredat entre "està prou bé" i un descriptor observable amb evidències concretes.»',
          ask: '«Si un estudiant llig aquest descriptor abans de començar la tasca, creieu que entrega un treball millor des del principi?»',
          watchOut:
            'Si algú pregunta com passar la taula a Moodle/Aules, comenta que demanant-la en taula clara o fins i tot en CSV/HTML des d’Antigravity es copia o importa en segons.',
        },
        aula: {
          say: "«En passar al Pas 3 s'obri Antigravity a la seua finestra nova. Trieu una tasca real que hàgeu d'avaluar prompte i llanceu el prompt. Quan isca la taula, la vostra missió docent és retocar almenys un criteri o percentatge perquè siga 100 % vostra.»",
          ask: "«Què vos ha semblat el banc de 6 frases de feedback? Estalvia temps en corregir a l'aula virtual?»",
          watchOut:
            'Convida a provar també l’interruptor «Ordinària · Adolescents» per a vore com canvia el to de la llista d’autoavaluació cap a coavaluació a classe.',
        },
        entrega: {
          say: '«Completeu la fitxa final del Pas 4, descarregueu la vostra entrega i polseu "Completar sessió". I si passeu per la pestanya "Guies i progrés" podeu traure la vostra constància amb totes les insígnies aconseguides!»',
          ask: '«Entre «Disseny de materials amb IA: Antigravity», «Ensenyar l’alumnat a usar la IA» i «Dissenyar materials amb IA: rúbriques», quina idea aplicareu primer aquesta mateixa setmana?»',
          watchOut:
            "Recorda'ls que poden exportar el seu `.json` o descarregar les guies de butxaca d'1 full a l'última pestanya per a emportar-s'ho tot.",
        },
      },
    },
  },
];

export const PROMPT_CATEGORIES_VA = [
  'Totes',
  'Antigravity',
  'IA amb Alumnat',
  'Rúbriques',
  'Distància · Adults',
  'Ordinària · Adolescents',
  'Favorites',
];

export const PROMPT_CARDS_VA = [
  {
    id: 'p1',
    category: 'Antigravity',
    title: 'Fitxa interactiva autoavaluable (1 arxiu HTML)',
    tip: "Ideal per a apegar en Antigravity i pujar després a l'aula virtual o obrir a classe.",
    template: `Crea en Antigravity una pàgina web interactiva autocontinguda (HTML/CSS/JS sense servidor ni comptes) per a {{audience}} en {{subject}} sobre [TEMA].
Inclou un resum breu de 4 punts, 6 preguntes pràctiques amb botó «Vore pista», feedback immediat en respondre i pantalla final amb resum d'encerts. Prioritza {{keyNeeds}}.`,
  },
  {
    id: 'p2',
    category: 'Antigravity',
    title: 'Targetes de repàs giratòries (Flashcards)',
    tip: 'Perfecte per a vocabulari, definicions, fórmules o conceptes clau en mòbil i ordinador.',
    template: `Crea amb Antigravity una aplicació web lleugera de targetes de repàs (flashcards) sobre [TEMA] de {{subject}} per a {{audience}}.
Inclou 12 targetes que giren en fer clic, botó «Ja me la sé / Repassar després», barra de progrés i disseny net i llegible en mòbil.`,
  },
  {
    id: 'p3',
    category: 'Antigravity',
    title: 'Simulador de casos pràctics pas a pas',
    tip: 'Converteix un tema teòric en 3 decisions reals amb conseqüències explicades.',
    template: `Dissenya amb Antigravity una miniactivitat interactiva de «Tria la teua decisió» amb 3 situacions pràctiques sobre [TEMA] en {{subject}} dirigides a {{audience}}.
En cada pas l'estudiant tria entre 3 opcions, rep feedback pedagògic immediat i al final obté un resum imprimible del que ha aprés.`,
  },
  {
    id: 'p4',
    category: 'Antigravity',
    title: 'Guia visual interactiva amb glossari i checklist',
    tip: 'Genial per a substituir PDFs llargs per una pàgina clara i agradable d’estudiar.',
    template: `Crea amb Antigravity una guia interactiva d'estudi en una sola pàgina sobre [TEMA] de {{subject}} per a {{audience}}.
Estructura: 3 blocs desplegables clars, miniglossari interactiu amb 6 termes clau, un exemple resolt pas a pas i una checklist final d'autocomprovació.`,
  },
  {
    id: 'p5',
    category: 'IA amb Alumnat',
    title: "Prompt de «Tutor Socràtic» per a entregar a l'alumnat",
    tip: 'Dona’l als teus estudiants perquè la IA els guie sense fer-los els deures.',
    template: `Copia i apega açò per a estudiar {{subject}} sobre [TEMA]:
«Actua com el meu tutor/a pacient de {{subject}}. Estic preparant [TEMA]. NO em dones la solució directa: fes-me preguntes d'una en una, dona'm pistes breus si m'encalle i felicita'm quan raone bé un pas. Comença amb una pregunta senzilla de comprovació.»`,
  },
  {
    id: 'p6',
    category: 'IA amb Alumnat',
    title: "Activitat «Caça l'error de la IA»",
    tip: 'Entrena el pensament crític demostrant que la IA pot equivocar-se amb total seguretat.',
    template: `Crea per a {{audience}} en {{subject}} un text breu (150 paraules) o 4 exercicis resolts sobre [TEMA] que pareguen molt convincents, però introdueix exactament 3 errors conceptuals subtils i realistes.
Afig al final una clau separada per al professorat explicant cada errada i quina pregunta fer a l'alumnat per a descobrir-la.`,
  },
  {
    id: 'p7',
    category: 'IA amb Alumnat',
    title: "Semàfor d'ús ètic d'IA per a l'aula virtual",
    tip: 'Deixar clares les regles des del dia 1 evita malentesos i fomenta la transparència.',
    template: `Redacta un avís breu i positiu (màxim 200 paraules) per a publicar en {{environment}} de {{subject}} dirigit a {{audience}} explicant el nostre Semàfor d'IA:
- Verd: quins usos fomente per a estudiar millor.
- Ambre: quins usos requereixen esborrany propi i revisió.
- Roig: què no està permés i recordatori de privacitat (no introduir dades personals).`,
  },
  {
    id: 'p8',
    category: 'IA amb Alumnat',
    title: "Prompt perquè l'alumnat demane feedback al seu esborrany",
    tip: 'Ensenya a millorar textos propis en compte de demanar que la IA els escriga sencers.',
    template: `Plantilla per a entregar a {{audience}} en {{subject}}:
«Llig el meu esborrany sobre [TEMA]. NO reescrigues el text per mi. Assenyala: 1) dos aspectes clars i ben assolits, 2) tres aspectes concrets que he de revisar (estructura, claredat o rigor) i 3) una pregunta que m'ajude a millorar el tancament per mi mateix/a.»`,
  },
  {
    id: 'p9',
    category: 'Rúbriques',
    title: 'Rúbrica observable (4×4) + ponderació en %',
    tip: 'Evita paraules vagues i deixa llestos els criteris per a aula virtual o paper.',
    template: `Crea una rúbrica en taula de 4 criteris (amb percentatge que sume 100 %) i 4 nivells (En inici, En procés, Assolit, Destacat) per a avaluar {{typicalTask}} de {{subject}} dirigida a {{audience}} sobre [TEMA].
Usa únicament conductes concretes i observables. Evita paraules vagues com «bé», «regular» o «adequat».`,
  },
  {
    id: 'p10',
    category: 'Rúbriques',
    title: "Traduir una rúbrica tècnica a llista «Abans d'entregar»",
    tip: 'Or pur per a adults a distància i adolescents: aclareix què revisar abans d’enviar.',
    template: `Transforma aquesta rúbrica de {{subject}} en una llista d'autoavaluació de 6 punts clars en primera persona («He comprovat que...») dirigida a {{audience}}, amb llenguatge pròxim i directe per a revisar abans d'entregar {{typicalTask}}.

Apega ací els teus criteris:
[APEGA ACÍ ELS CRITERIS O RÚBRICA]`,
  },
  {
    id: 'p11',
    category: 'Rúbriques',
    title: 'Banc de feedback formatiu per a corregir més ràpid',
    tip: "Agilitza les teues correccions a l'aula virtual mantenint un to pròxim i útil.",
    template: `Crea un banc de 9 missatges breus de feedback constructiu per a corregir {{typicalTask}} de {{subject}} en {{audience}}:
- 3 per a entregues excel·lents (reforç + repte d'ampliació).
- 3 per a entregues en procés (assoliment concret + què polir).
- 3 per a entregues amb dificultat (ànim + 1 pas menut assolible per a reintentar).`,
  },
  {
    id: 'p12',
    category: 'Rúbriques',
    title: 'Rúbrica ràpida de coavaluació entre iguals',
    tip: "Molt útil perquè l'alumnat aprenga a valorar treballs amb respecte i criteri.",
    template: `Dissenya una fitxa senzilla de coavaluació (3 criteris clars en escala de 3 nivells + un requadre «El millor del teu treball / Un suggeriment de millora») perquè {{audience}} valore una entrega de {{subject}} sobre [TEMA].`,
  },
  {
    id: 'p13',
    category: 'Distància · Adults',
    title: "Guia d'estudi setmanal autocontinguda (asincrònica)",
    tip: 'Pensada per a persones adultes que compaginen estudis amb treball i família.',
    template: `Prepara una guia setmanal d'estudi autònom de {{subject}} sobre [TEMA] per a alumnat adult en formació a distància repartida en 3 blocs curts i clars.
Inclou: quin objectiu assoliran, orde clar de passos, un exemple aplicat a la vida real/laboral i 3 preguntes d'autoavaluació amb solució explicada.`,
  },
  {
    id: 'p14',
    category: 'Distància · Adults',
    title: "Missatge motivador de seguiment per a l'aula virtual",
    tip: 'Pròxim, breu i sense dades personals (ompli els claudàtors fora de la IA).',
    template: `Redacta 2 plantilles breus i empàtiques per a publicar al fòrum o missatgeria d'un curs a distància per a adults de {{subject}}:
1) Recordatori amable a meitat d'unitat oferint orientació per a [TASCA].
2) Missatge d'ànim després de les entregues destacant punts forts comuns i 2 consells ràpids per a la unitat següent. Deixa buits [ENTRE CLAUDÀTORS].`,
  },
  {
    id: 'p15',
    category: 'Ordinària · Adolescents',
    title: 'Sessió presencial activa + adaptació DUA',
    tip: 'Estructura pràctica per a aula ordinària amb adolescents i diferents ritmes.',
    template: `Dissenya una sessió presencial activa de {{subject}} per a adolescents en educació ordinària sobre [TEMA] en una taula amb 4 fases: ganxo motivador, explicació breu amb analogia pròxima, pràctica cooperativa o per parelles i tiquet d'eixida.
Afig un suport ràpid DUA (lectura fàcil o passos guiats) i un repte breu per a qui acabe abans.`,
  },
];
