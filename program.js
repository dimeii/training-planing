/* ====================================================================
   PROGRAMME — fichier de stockage dédié (exos, phases, objectifs…)
   ====================================================================
   C'est ICI qu'on modifie le contenu du programme, sans toucher à
   l'application (index.html). Le contenu est un objet JSON assigné à
   window.PROGRAM, avec des commentaires pour se repérer (permis car
   le fichier est du JavaScript). Après une modif, recharge simplement
   la page : si le carnet affiche une erreur, c'est qu'il manque une
   virgule, un guillemet ou un crochet.

   Structure :
   - startDate : date du lundi de la semaine 1 (format "AAAA-MM-JJ")
   - phases    : blocs du programme (start/end = numéros de semaine)
   - goals     : vignettes d'objectifs affichées en haut du carnet
   - metrics   : métriques suivies en graphique (départ, objectif, sens)
   - warmup    : échauffement obligatoire
   - notes     : rappels affichés en bas du carnet
   - weeks     : 1 entrée par semaine, chaque séance = { day, type, title, ex }
       day  : 0=Lun, 1=Mar, 2=Mer, 3=Jeu, 4=Ven, 5=Sam, 6=Dim
       type : "force" | "jambes" | "volume" | "explo" | "deload" | "test" | "course"
       ex   : liste des exercices (une ligne par exercice)

   Flèches : mets le caractère ↗ dans une ligne dont la charge/intensité
   monte vs la semaine précédente, ↘ dans une ligne allégée (deload).
   L'appli les affiche en couleur (vert / bleu).
   ==================================================================== */
window.PROGRAM = {
  "startDate": "2026-07-20",

  "phases": [
    { "id": 1, "name": "Base & technique", "start": 1, "end": 4, "color": "#3E5F8A" },
    { "id": 2, "name": "Force maximale", "start": 5, "end": 9, "color": "#B3402E" },
    { "id": 3, "name": "Muscle-up & bascule course", "start": 10, "end": 13, "color": "#C77F00" },
    { "id": 4, "name": "Semi-marathon & hyrox", "start": 14, "end": 18, "color": "#2E7D7B" },
    { "id": 5, "name": "Street — explosivité & volume", "start": 19, "end": 27, "color": "#8A3E6B" }
  ],

  "goals": [
    { "label": "Max reps", "value": "23 → 30 · test 18 janv" },
    { "label": "1RM lesté", "value": "47,5 → 50 kg · test 23 janv" },
    { "label": "Explosivité", "value": "MU 3 → 5 · claquées 0 → 3" },
    { "label": "Full body", "value": "chrono du 4 déc à battre" }
  ],

  "metrics": [
    { "key": "reps",    "label": "Max reps tractions",  "unit": "reps", "color": "#3E5F8A", "start": 17,   "target": 30, "dir": "up" },
    { "key": "mu",      "label": "Muscle-ups d'affilée", "unit": "reps", "color": "#7A4FA3", "start": 3, "target": 5, "dir": "up" },
    { "key": "clap",    "label": "Tractions claquées d'affilée", "unit": "reps", "color": "#8A3E6B", "start": 0, "target": 3, "dir": "up" },
    { "key": "pull1rm", "label": "1RM lesté tractions", "unit": "kg",   "color": "#B3402E", "start": 35,   "target": 50, "dir": "up" },
    { "key": "dip1rm",  "label": "1RM lesté dips",      "unit": "kg",   "color": "#C77F00", "start": 47,   "target": 70, "dir": "up" },
    { "key": "bw",      "label": "Poids de corps",      "unit": "kg",   "color": "#2E7D7B", "start": 83.8, "target": 80, "dir": "down" }
  ],
  "warmup": [
    "Rotations externes épaule à l'élastique 2x15",
    "Tractions scapulaires 2x10",
    "Dead hang décontracté 2x30s",
    "Montée en charge progressive avant le lesté",
    "Jour jambes : 5 min cardio léger + squats au poids de corps 2x10 + mobilité hanches/chevilles"
  ],

  "notes": [
    { "label": "Bloc street (30 novembre → 24 janvier)", "text": "CE QUE TU AS DEMANDÉ LE 28 NOVEMBRE, une semaine après le semi (1h44) : plus de course à préparer, retour au street. Être plus explosif en traction, faire plus de volume, et une séance full body façon hyrox avec un petit focus jambes, en gardant la même répartition de la semaine. Puis, le soir même : « pas de force en tractions ? ». QUATRE OBJECTIFS, TESTÉS DEUX FOIS : max reps 23 → 30 · 1RM lesté 47,5 → 50 kg · muscle-up 3 → 5 d'affilée sans kick des genoux · traction claquée 0 → 3 d'affilée. Plus un chrono full body à battre (4 tours du circuit du vendredi). TESTS DE DÉPART : mardi 1er décembre (max reps), vendredi 4 décembre (chrono), samedi 5 décembre (muscle-up, claquées, puis 1RM lesté). TESTS FINAUX aux mêmes jours de la S27 : 18, 22 et 23 janvier. Mêmes jours, même ordre : c'est ce qui rend les deux chiffres comparables. Une exception : le max reps de départ a glissé du lundi midi au mardi soir, à ta demande (escalade le dimanche 29). Celui du 18 janvier reste au lundi midi, un meilleur créneau : à garder en tête en comparant. LES CHARGES DE LA S21 SONT ÉCRITES SUR TES DERNIERS CHIFFRES CONNUS : 23 au max reps (16 septembre), 3 muscle-ups (18 septembre), 47,5 kg au 1RM (16 octobre), mais 35 kg x3 « limite » et 40 kg raté le 2 novembre, en pleine préparation du semi. Elles se recalent au bilan de la S20. LA RÈGLE DE L'EXPLOSIVITÉ : chaque rep à vitesse max, et une rep qui ralentit termine la série. L'explosivité se travaille frais, jamais fatigué : c'est pour ça qu'elle ouvre la semaine le lundi midi, ton meilleur créneau, et que le volume attend le samedi. LA FORCE DU LUNDI : tractions lestées de 4x3 @30 kg (S21) à 4x2 @37,5 kg (S25), puis 3 singles @40 kg en S26. Ce n'est pas un objectif concurrent de l'explosivité, c'est sa base : on ne peut pas être plus rapide qu'on n'est fort. LE CONTRASTE : 20 s après chaque série lourde, 3 tractions explosives au poids du corps. Après les lourdes, les explosives sortent plus vite : c'est l'outil classique pour transformer de la force en vitesse. L'ORDRE DU LUNDI NE BOUGE PAS : muscle-up et claquées d'abord, frais, puis la force. Le 1RM se teste le samedi, après le muscle-up, et pas en ouverture de séance comme le 16 octobre : il peut y perdre 2,5 kg, mais le même ordre les deux fois rend les deux chiffres comparables. LA PRISE : le 2 novembre, ce sont les doigts qui ont glissé, pas le dos qui a lâché (séance sans magnésie). Magnésie à chaque séance lourde et à chaque test (note « Prise & avant-bras »). L'ADDUCTEUR, blessé fin octobre et muet au semi : les fentes et les bulgares du vendredi sont ce qui le sollicite le plus. Une gêne → elles sautent, le squat reste. LES FÊTES : Noël et le jour de l'an tombent un vendredi (S23 et S24). Décale la séance jambes dans le carnet si la salle est fermée. La S24 est une décharge, placée exprès sur les fêtes. SI FATIGUE OU DOULEUR, ON COUPE DANS CET ORDRE : (1) la pyramide du jeudi, (2) la course du mardi, (3) le circuit du vendredi. Ce qui ne saute pas : le lundi." },
    { "label": "Traction claquée — la progression", "text": "TROIS ÉTAPES, DANS L'ORDRE. (1) LÂCHER DE BARRE (S21-S22) : traction explosive, les mains quittent la barre une fraction de seconde en haut, puis la rattrapent. (2) CLAQUÉES EN SINGLES (S23) : une rep, 90 s de repos, seulement si le lâcher de barre passe proprement, mains décollées à hauteur de poitrine. (3) CLAQUÉES PAR 2 (S25), puis le test du 23 janvier. LA SÉCURITÉ : rattrape la barre BRAS FLÉCHIS, jamais bras tendus. Un rattrapage bras tendus, c'est le coude et l'épaule qui encaissent le choc, et les deux ont déjà parlé dans ce carnet. Magnésie, et jamais de claquée en fin de séance, quand la prise est fatiguée. LE LIEN AVEC LE MUSCLE-UP : pour claquer, il faut monter la poitrine à la barre et au-delà. C'est exactement la hauteur de tirage qui manque à ton muscle-up sans kick (note « Muscle-up ») : les deux objectifs se travaillent avec le même geste." },
    { "label": "Structure de semaine", "text": "CE QUI CONTRAINT, inchangé : télétravail LUN et VEN · bureau MAR-JEU, 1 h de trajet, retour vers 18h30 · cours sur site le MER 19h30-22h30 · visio 1 h le JEU soir · révisions LUN, MAR, VEN soir et une partie du week-end. LA SEMAINE DU BLOC STREET, même répartition qu'avant le semi, à ta demande : LUN midi — SALLE 1, explosivité et force (muscle-up, lâcher de barre puis claquées, force lestée + contraste, push), 75 min · MAR — course courte avec accélérations, 30-35 min · MER — repos (cours) · JEU — pyramide légère OU footing, un seul des deux, optionnel · VEN midi — SALLE 2, jambes puis circuit full body · SAM — SALLE 3, volume tractions (EMOM, dips, rowing) · DIM — course en groupe, facile, distance libre. POURQUOI CET ORDRE. (1) L'explosivité est le LUNDI : frais après le week-end, et c'est le jour le plus fiable du carnet. (2) Le volume est le SAMEDI, assez loin du lundi pour que sa fatigue ne mange pas la vitesse. (3) La course n'a plus d'objectif : elle garde le cardio dont le circuit du vendredi a besoin, rien de plus. Il n'y a plus de sortie longue à protéger, donc plus de règle des 40 h entre les jambes et le dimanche. (4) Le JEUDI reste ta pire soirée : tout y est optionnel." },
    { "label": "Hyrox — stations et substitutions", "text": "LE FORMAT : 8 fois (1 km de course + une station), dans cet ordre — 1000 m ski erg · 50 m sled push · 50 m sled pull · 80 m burpee broad jump · 1000 m rameur · 200 m farmers carry 2x24 kg · 100 m fentes sandbag 20 kg · 100 wall balls 6 kg. LA QUALITÉ QUI DÉCIDE DU CHRONO, ce n'est aucune des stations prises isolément : c'est la CAPACITÉ À COURIR AVEC LE CARDIO DÉJÀ EN L'AIR. C'est pour ça que le plan contient une simulation « course compromise » (mardi de la S15 : 4 tours de 800 m + une station de 2 min enchaînés) plutôt que des stations travaillées séparément. SUBSTITUTIONS quand le matériel n'est pas libre : ski erg → rameur, corde à sauter 3 min, ou tirage poulie haute debout · sled push → fentes marchées lestées, presse à cuisses en séries longues, ou pousser une plaque sur le sol · sled pull → tirage poulie basse lourd en continu, ou rowing · burpee broad jump → burpees + saut en longueur, faisable partout · rameur → vélo, assault bike, ou tapis · farmers carry → 2 kettlebells 20-24 kg · fentes sandbag → fentes barre sur le dos ou 2 kettlebells · wall balls → medecine ball contre un mur, ou thrusters haltère. CE QUE TU AS DÉJÀ : ton squat à 80 kg, tes fentes à 2x20 kg et ton soulevé de terre à 100 kg couvrent largement la partie force des stations. Ce qui te manque n'est pas la force, c'est la filière — et c'est la course qui la construit. DEPUIS LE 30 NOVEMBRE, c'est la séance du vendredi : les jambes d'abord (squat, fentes bulgares, soulevé de terre roumain), le circuit full body ensuite. Le circuit du bloc : 250 m rameur · 20 wall balls · 20 m fentes lestées · 40 m farmers carry · 10 burpee broad jumps. Chrono de 4 tours d'affilée le 4 décembre et le 22 janvier, avec le même matériel." },
    { "label": "Épaule gauche", "text": "Signalée trois fois en S5 (mercredi 19 dès l'échauffement, vendredi 21 séance écourtée, samedi 22 sur un upper chest flight). RÉSOLU EN S6 : bloc épaule complet remonté en échauffement du lundi → aucune douleur de la semaine, un simple titillement aux dips le mercredi, « c'est vite parti ». CONFIRMÉ EN S7 : deuxième semaine complète sans la moindre mention de douleur, y compris sur les dips lestés à 40 kg et sur du développé incliné ajouté deux fois. La cause était la place du renfo, pas la charge. Ça ne bouge plus : le renfo épaule est EN PREMIER dans les séances du haut, point. Le code couleur reste valable si ça revient. VERT — rien à l'échauffement : séance normale. ORANGE — ça tire à l'échauffement ou sur un mouvement : tu supprimes CE mouvement (dips, straight bar dips, écarté / pec deck / upper chest flight, développé) et tu gardes le tirage, qui ne l'irrite pas ; le renfo coiffe se fait quand même. ROUGE — ça réveille la nuit, ça tire au repos, ou tu perds de l'amplitude : kiné avant de continuer le bloc, il reste 6 semaines, une épaule ne se rattrape pas." },
    { "label": "Pectoral gauche (19 septembre)", "text": "NOUVEAU SIGNAL, et il ne se confond pas avec l'épaule : après le Cindy du samedi 19 septembre (20 min de 5 tractions / 10 pompes / 15 squats, ressenti « Dur »), tu notes « peut-être douleur au pectoraux gauche ou grosse courbature ». Un Cindy, c'est 150 à 250 pompes en vingt minutes quand tu n'en fais jamais : la courbature est de loin l'explication la plus probable. LE TEST EN DIX SECONDES, à faire avant la séance du lundi. COURBATURE : gêne diffuse sur tout le muscle, sensible à la palpation large, à peu près symétrique, et elle DIMINUE quand tu t'échauffes — partie sous 72 h. LÉSION : douleur POINTUE et localisée, le plus souvent près de l'aisselle ou du sternum, réveillée par l'étirement bras écarté en arrière et par une contraction résistée, et que l'échauffement n'améliore pas. SI C'EST UNE COURBATURE : séance normale, tu ne changes rien. SI C'EST POINTU : niveau ORANGE de la note « Épaule gauche » appliqué aux mêmes mouvements — développé incliné et dips SUPPRIMÉS, tirage et tractions GARDÉS (ils ne mettent pas le pectoral en tension), et tu revérifies le samedi. SI C'EST ENCORE POINTU LE SAMEDI 26 : les dips sautent aussi, et deux semaines de suite relèvent d'un avis médical, pas d'une adaptation de programme. Ce qui ne se discute pas : un pectoral douloureux ne se teste pas en chargeant « pour voir ». BILAN S10 : plus aucune mention du pectoral de la semaine, et les dips du vendredi ont sauté faute de temps (un groupe à gérer), pas à cause de lui → classé courbature. La note reste pour mémoire." },
    { "label": "Coude droit (21 septembre — ÉTEINT le 5 octobre)", "text": "CE QUI S'EST PASSÉ : lundi 21, « douleur énorme au coude droit » à la DESCENTE d'un développé incliné à la barre, à seulement 40 kg. Il arrivait en fin d'une séance qui avait déjà beaucoup chargé le coude : 14 muscle-ups (5x2 puis 4 singles), false grip, 4x4 @30 kg. Tu soupçonnes aussi de le pincer en dormant. La suite de la semaine dit qu'il n'est PAS passé : EMOM à 73 reps et rowing sans souci le vendredi, mais le samedi 26 la séance push est volontairement légère « pour pas insister sur la douleur au coude » — donc encore présente cinq jours après. Puis 2 h d'escalade le dimanche 27. RÉPONSE DU 5 OCTOBRE : PLUS AUCUNE DOULEUR. Le point de contrôle est levé, pas de kiné, et le développé incliné aux haltères reprend normalement — à 11 jours du 1RM, c'est la meilleure nouvelle de la quinzaine. CE QUI L'A ÉTEINTE, ET QUI NE SE DÉFAIT PAS AVANT LE 16 : plus de barre au développé (haltères, prise neutre), curl marteau, muscle-up en singles à la place du 5x2, dips limités, et zéro escalade depuis le 27 septembre. Les trois feux ci-dessous restent écrits tels quels : ils ne coûtent rien à garder et c'est la semaine du test qui s'en servira. C'ÉTAIT LE RISQUE N°1 DU CYCLE : le 1RM est le 16 octobre, et muscle-up, false grip, tractions lourdes et escalade chargent tous le coude. LA RÈGLE DE LA DOULEUR, celle qu'on applique aux tendons : pendant l'effort, jusqu'à 3/10 et stable → on continue ; au-delà, ou si elle monte de série en série → la ligne s'arrête ; le LENDEMAIN MATIN elle doit être revenue à son niveau habituel, sinon la séance suivante baisse d'un cran. VERT — rien au quotidien ni à l'échauffement : séance normale, mais le développé se fait AUX HALTÈRES PRISE NEUTRE (la barre fige l'angle du poignet et du coude, c'est elle qui a fait mal). ORANGE — gêne au quotidien ou à l'échauffement : développé, curl et dips SUPPRIMÉS, muscle-up réduit à 3-4 singles, tractions lestées gardées tant qu'elles restent sous 3/10 (lundi 21 elles n'ont rien réveillé). ROUGE — douleur au repos, qui réveille la nuit, gonflement, perte de force pour serrer, ou FOURMILLEMENTS dans l'annulaire et l'auriculaire : médecin ou kiné AVANT le test, pas après. SUR LE PINCEMENT LA NUIT : si ça fourmille dans les deux derniers doigts, c'est le nerf ulnaire, qui n'aime pas le coude plié longtemps — dormir le bras plus tendu (une serviette enroulée autour du coude) règle souvent ça en quelques nuits. ESCALADE : aucune avant les tests. C'est la séance qui charge le plus le coude, et la règle « une semaine sur deux » plus la fenêtre fermée du 10-11 octobre la repoussaient déjà après le 19." },
    { "label": "Deload & taper", "text": "LE PRINCIPE, valable pour les deux échéances de ce carnet : un taper coupe le VOLUME de 40 à 60 %, il ne coupe PAS l'intensité. Dix jours sans rien toucher de lourd (ou de rapide) et on arrive plat — le système nerveux se désamorce et la performance baisse au lieu de monter. CE QUI A ÉTÉ VÉRIFIÉ EN SEPTEMBRE : la décharge de la S8 a très bien marché côté volume (les trois séances notées « Facile ») et le 1RM a pris +5 kg derrière — mais le rappel d'intensité du vendredi 11 n'a PAS été fait, ce qui a laissé 14 jours sans rien au-dessus de 88 % devant le test. Leçon appliquée deux fois : un rappel d'intensité posé en fin de semaine a une chance sur deux de sauter, donc il se place en DÉBUT de semaine (lundi 12 octobre pour le test de tractions, lundi 16 novembre pour le semi). TAPER TRACTIONS (S12-S13) : dernier contact lourd le lundi 5 octobre, jambes allégées et EMOM coupé de moitié le 9-10, rappel à 92 % le lundi 12, premier test le vendredi 16. TAPER SEMI (S17-S18) : le volume de course baisse de 40 % en S17 et de 65 % en S18, mais les allures restent — 4x1000 à allure 10 km le mardi 10 novembre, 8 km à allure course le dimanche 15, des rappels de 1 min à 5:12 le 17 et le 21. Zéro séance de salle dure en semaine 18, plus de circuit hyrox à partir du 13 novembre, et plus aucune courbature possible à partir du 9. Repères généraux : une décharge toutes les 4 à 6 semaines de charge, une semaine pleine, et 10 à 14 jours entre le dernier gros volume et un test — la dernière grosse sortie longue est le 8 novembre, soit 14 jours avant le semi." },
    { "label": "Pourcentages", "text": "Sur les tractions et les dips, un % se calcule sur la charge TOTALE (poids de corps + lest), jamais sur le lest seul. 1RM total = poids de corps + lest max. Lest à mettre = (% × 1RM total) − poids de corps. Exemple avec les chiffres à jour : 82,5 kg de corps + 45 kg de lest = 127,5 kg de total ; 92 % = 117,3 kg → 35 kg de lest à la ceinture. Même calcul aux dips : 82,5 + 65 = 147,5 kg ; 78 % = 115 kg → 32,5 kg de lest. C'est ce qui a été corrigé après la S3 : les charges de la phase 2 calculées sur le lest seul valaient 95-98 % du total, infaisables en 5x3." },
    { "label": "Barème phase 3 (mesuré les 14 et 16 septembre)", "text": "TRACTIONS — 45 kg de lest, lundi 14 septembre, à froid et en ouverture de séance. Déroulé : 3 @15 · 1 @25 · 1 @32 · 1 @42,5 (palier sauté par erreur de comptage, la rep passe quand même) · 1 @45 avec un petit appel en haut · puis 1 @45 et encore 1 @45 PROPRES · 1 @47,5 raté de quelques centimètres · 1 @47,5 en échec. Trois singles à 45 kg dans la même séance, ce n'est pas un maximum arraché : c'est une charge tenue. Le 1RM réel est probablement entre 46 et 47, mais on programme sur 45, la valeur validée. PROGRESSION : 35 kg au départ (20 juillet, estimation), 37,5 le 12 août, 40 le 24 août, 45 le 14 septembre — +10 kg en huit semaines, dont +5 sur un bloc de force max suivi d'une décharge complète. L'objectif du cycle (43 kg) est dépassé avec quatre semaines d'avance, la cible du graphique est passée à 50 kg à ta demande pour le test final du VENDREDI 16 OCTOBRE (47,5 reste le chiffre attendu, 50 le pari). POIDS DE CORPS ENFIN REPESÉ : 82,5 kg le 15 septembre (c'est lui qui rend le calcul juste) → 1RM TOTAL 127,5 kg. Lest correspondant : 80 % → 19,5 kg · 85 % → 26 kg · 88 % → 30 kg · 90 % → 32 kg · 92 % → 35 kg · 95 % → 38,5 kg · 100 % → 45 kg. Repère concret : le 5x3 @30 kg de la S7, qui était ton 92 %, est devenu ton 88 % — la même séance est désormais du travail de maintenance, et c'est exactement ce qu'elle est en S10. DIPS — RETESTÉS LE 16 SEPTEMBRE, en même temps que le max reps : 57,5 puis 60 puis 65 kg validés, échec à 70. Le barème d'août (57,5 kg) est périmé de 7,5 kg. Nouveau 1RM lesté 65 kg → 1RM TOTAL 147,5 kg. Lest correspondant : 78 % → 32,5 kg · 80 % → 35,5 kg · 84 % → 41,5 kg · 87 % → 46 kg · 90 % → 50 kg · 95 % → 57,5 kg. Toutes les lignes de dips de la phase 3 sont recalées là-dessus : l'ancien « 4x8 à 78 % » valait 27,5 kg, il vaut maintenant 32,5. Si le poids de corps bouge de plus de 2 kg, tout se recalcule (le lest baisse quand le corps monte, et inversement)." },
    { "label": "Mesures", "text": "À SAISIR DANS CE BLOC, dans « 📈 Ma progression » : max reps (1er décembre et 18 janvier), muscle-ups d'affilée, tractions claquées d'affilée et 1RM lesté (5 décembre et 23 janvier), poids de corps une fois par mois. À RATTRAPER : le 47,5 kg du 16 octobre n'est toujours pas dans le graphique du 1RM. LE CHRONO FULL BODY du 4 décembre va dans le commentaire de la séance : il deviendra un graphique au bilan de la S20, quand son point de départ sera connu. LE GRAPHIQUE « SORTIE LONGUE » EST RETIRÉ : le semi est couru, et ses points restent dans tes données. DERNIÈRES VALEURS CONNUES : max reps 23 (16/09) · muscle-up 3 (18/09, test jamais refait depuis) · 1RM lesté 47,5 kg (16/10), puis 35 kg x3 « limite » le 2 novembre · 1RM dips 65 kg (16/09) · poids 82,4 kg (21/09) · semi 1h44 (22/11). Rien n'est saisi dans le carnet depuis le 3 novembre : les semaines 16 à 19 n'y sont pas." },
    { "label": "Ce qui est en dernier ne se fait pas", "text": "Sept semaines d'observation, aucune exception : gainage et étirements de la séance jambes, transitions MU reportées en fin de test, renfo épaule et false grip du vendredi, circuit abdos du mercredi — tout ce qui est placé en dernier saute, tout ce qui remonte en tête se fait. Puis le constat a changé d'échelle : ce n'était plus seulement la fin de séance, c'était LE VENDREDI — écourté ou annulé une semaine sur deux depuis la S5, celui du 11 septembre annulé en entier. LA RÈGLE QUI EN SORT, et elle a résisté à trois réorganisations en deux jours : CE QUI DÉCIDE DU CYCLE SE MET SUR LE JOUR LE PLUS FIABLE ET SUR LE MEILLEUR CRÉNEAU. Aujourd'hui c'est le LUNDI MIDI, en télétravail : muscle-up, false grip, tractions lourdes. Le reste est réparti selon ce que chaque jour peut vraiment absorber — course sur les jours de bureau (aucune logistique), salle sur les jours de télétravail et le samedi, footing optionnel sur la soirée la plus chargée. Ce n'est plus une question d'ordre dans la séance, c'est une question de créneau. Le corollaire tient toujours : dans une séance, les lignes sont numérotées par ordre d'importance et ce sont les dernières qui sautent — c'est prévu. Vérifié en S7 : la séance jambes ramenée à 5 lignes a été faite EN ENTIER, avec du dépassement partout, après un abandon en cours de séance en S6 sur le format à 7 lignes. ET CE QUI EST LONG NE SE LIT PAS : lundi 21, les tractions explosives lestées n'ont pas été faites — « j'ai pas lu ce paragraphe ». Elles étaient noyées dans cinq lignes d'explication. Depuis la S11 : une ligne = un exercice, une charge, une consigne. Le pourquoi est dans les notes." },
    { "label": "Face pulls", "text": "Déplacés du mardi au lundi (S4) : ils partent en ÉCHAUFFEMENT du jour force, avant les tractions lestées, + 1 série le vendredi. VALIDÉ EN S6 : bloc en tête de séance = zéro douleur d'épaule de la semaine, contre trois séances douloureuses en S5 avec le même bloc relégué en fin de séance. Charge LÉGÈRE, coudes hauts, aucun haussement d'épaules, la 15e rep doit rester facile — c'est de la prévention, pas un tirage. Si un face pull fatigue, il est trop lourd." },
    { "label": "Tests", "text": "Les tests ne se font plus le même jour — un max reps fait 15 min après des singles lourds coûte 2 à 4 reps. CE QUI S'EST PASSÉ EN S9, et qui sert de modèle : le 1RM lesté pris SEUL le lundi 14 (45 kg), puis le max reps ET le 1RM dips ENSEMBLE le mercredi 16 (23 reps et 65 kg, deux records). Tractions et dips ne partagent pas la musculature, ils ne se gênent pas ; ce qui ne se regroupe pas, c'est tirage max + tirage max, et le muscle-up ne se mesure jamais derrière une série à l'échec. TEST FINAL DU CYCLE TRACTIONS, calé sur tes créneaux réels : VENDREDI 16 OCTOBRE le 1RM lesté seul, sur un jour de télétravail — pas de trajet, pas d'horaire subi, quatre jours pleins depuis le rappel d'intensité du lundi 12 (cible 47,5, pari 50) · SAMEDI 17 le muscle-up seul, 20 minutes · LUNDI 19 le max reps en ouverture PUIS les dips, encore un jour de télétravail. POURQUOI LE MAX REPS EST REPOUSSÉ AU LUNDI : c'est l'objectif principal du carnet (17 → 25 reps), il mérite le meilleur créneau — 48 h après le muscle-up, prise et épaules reposées. Trois tests en trois jours d'affilée lui auraient coûté deux ou trois reps. LE QUATRIÈME TEST DU CARNET EST LE SEMI LUI-MÊME, le dimanche 22 novembre, et la répétition générale est le dimanche 15 novembre (14 km dont 8 à allure course), qui vaut validation ou non de la cible sub 1h50. Consigne héritée de la S4 : un test posé un jour épuisant mesure la fatigue, pas la forme." },
    { "label": "Muscle-up", "text": "Diagnostic S3 : le MU passait bras après bras parce que le gainage lâchait à la bascule — le facteur limitant n'a jamais été la force de tirage. Le diagnostic était le bon : négatifs + tractions explosives jambes bloquées + hollow → 2 MU LES DEUX BRAS ENSEMBLE le 21 août, un premier MU propre en S6, puis 3 D'AFFILÉE le 4 septembre. En sept semaines la ligne est passée de « bras après bras » à un enchaînement de trois. TA FORME EXACTE : ce n'est pas un MU strict — il y a un LÉGER APPEL DES DEUX GENOUX et une rotation des poignets par-dessus la barre. Deux choses très différentes. (1) La ROTATION DES POIGNETS n'est pas de la triche, c'est la technique : sans false grip, le poignet est sous la barre et il DOIT tourner. Le false grip est l'autre chemin — poignet déjà au-dessus au départ, plus rien à tourner ; c'est ce qui rend le strict possible. (2) Le LÉGER APPEL DE GENOUX est bien une assistance, un kip minimal : muscle-up légitime, le plus répandu, mais pas le strict. TA FORCE N'EST PAS LE FREIN, les tests de septembre l'ont confirmé : 45 kg de lest en traction = 55 % de ton poids de corps ajouté, 65 kg aux dips = 79 %, les deux très au-dessus du seuil habituellement admis pour un MU strict (~40-50 % en traction). Ce qui manque n'est ni le dos ni les triceps : c'est la HAUTEUR DE TIRAGE et la transition. SA PLACE DANS LA SEMAINE, depuis le 17 septembre : EN OUVERTURE DU LUNDI, à froid, avant les tractions lourdes — c'est le jour le plus fiable du carnet et c'est le bon ordre physiologique (explosif puis force max). Le false grip le suit immédiatement. LE CHEMIN VERS LE STRICT, dans cet ordre : le false grip d'abord (c'est LA ligne qui sautait systématiquement quand elle était le vendredi), puis la hauteur de tirage (tractions sternum à la barre), puis les négatifs lents, puis réduire l'appel en serrant un objet entre les genoux. CRITÈRE DE MESURE, inchangé depuis le 7 septembre : on ne compte pas des reps « strictes » mais TA forme tant qu'elle reste CONSTANTE — arrêt à la première rep où l'appel augmente, où les bras passent l'un après l'autre, ou où la transition cale. RÉSULTAT DU TEST DU 18 SEPTEMBRE : 3 MU en forme constante avec un léger appel, puis 3 à 4 séries de 2-3 reps où « plus on avançait plus je kickais ». DEUX LECTURES. (1) LE CHIFFRE : 3 reps le 4 septembre, 3 reps le 18 — la série max plafonne depuis quinze jours, et c'est normal : entre les deux il y a eu une décharge complète puis une semaine de test, donc zéro travail spécifique. Ce n'est pas un plateau, c'est une absence de stimulus. (2) LE DÉROULÉ : les séries qui ont suivi le max ont dérivé rep après rep, exactement ce que la règle d'arrêt interdit — et un appel de genoux répété quinze fois, c'est un pattern qui s'ancre. CONSÉQUENCE POUR LA S10 : aucune série max, 5 séries de 2. CE QUE LA S10 A MONTRÉ : le 5x2 ne tient pas non plus — kick dès les premières séries, dernière rep ratée. Puis 4 singles, dont 2-3 sans kick, et un constat précis de ta part : « je ne garde pas le gainage, j'ai les jambes qui partent en avant quand je suis en haut ». Le problème n'est plus seulement la montée, c'est la SORTIE : le gainage lâche au-dessus de la barre. JUSQU'AU TEST, DONC : des SINGLES, un toutes les 90 s (6 en S11, 4 en S12), avec une seule consigne — jambes serrées, fessiers serrés, gainé jusqu'en haut. Le hollow du vendredi et les abdos du samedi servent exactement à ça. La série max revient le 17 octobre, en test, et pas avant. CE QUI DÉCIDE LA SUITE reste la hauteur de tirage et le false grip : avec 45 kg de lest en traction, la force ne peut plus être l'explication. Et tu as ajouté de toi-même, le 18, des tractions explosives lestées à 2,5 puis 5 kg — c'est précisément le bon outil, il entre officiellement au lundi." },
    { "label": "Prise & avant-bras", "text": "Le facteur limitant récurrent du carnet, et il n'a jamais été les dorsaux ni les jambes. Soulevé de terre : série coupée par la prise en S2, en S6 (sangles oubliées) et à moitié en S7 — réglé le 1er septembre avec des gants, 100 kg passés. Tractions lourdes : les 2x2 @34 kg du lundi de la S7 en échec sur les avant-bras, au lendemain d'une séance d'escalade. LA CONSIGNE A PAYÉ EN S9 : dix jours sans dead hang lourd, sans false grip et sans soulevé de terre devant la semaine de test, et les trois chiffres sont tombés — 45 kg, 23 reps, 65 kg aux dips, aucune mention d'avant-bras dans les trois bilans. Les trois règles restent écrites dans le programme : (1) la semaine de test protège la prise — rien qui la crame dans les dix jours qui précèdent ; (2) la montée du 1RM est ÉCONOME EN REPS, parce que chaque rep de palier bas se paye au palier haut ; (3) magnésie ou craie au test, systématiquement. En phase 3 la prise redevient libre (SDT @100 kg avec gants dès la S10), puis elle se reverrouille à partir du lundi de la S12 : plus de soulevé de terre, plus de dead hang lourd jusqu'au test final. Et en positif : l'escalade et le false grip DÉVELOPPENT cette prise — le problème n'est pas de les faire, c'est de les faire la veille d'un jour lourd." },
    { "label": "EMOM tractions — le format du samedi", "text": "LE PRINCIPE, établi en S10 : sur un EMOM, le repos est ce qui reste de la minute. La bonne charge est 30-40 % du max, pas 70 % : à 70 % de 23 reps, tu es en échec à la deuxième minute. LE FORMAT : X reps au top de chaque minute, et LA DERNIÈRE MINUTE EN SÉRIE LIBRE. Le max sort à la fin, à la fatigue, sans en faire un test. SI UNE MINUTE NE PASSE PAS : tu descends d'une rep et tu finis. Note à quelle minute ça a lâché : c'est elle qui mesure la progression d'une semaine sur l'autre. HISTORIQUE : 7 x 10 en S10 (~73 reps), 8 x 10 en S11 (échec au 9e round, ~75 reps). Hors EMOM, 100 tractions en pyramide 1-10-1 le 9 octobre et 144 en 1-12-1 le 27 octobre : la capacité de volume est là, c'est la densité que l'EMOM travaille. PROGRESSION DU BLOC STREET, vers les 30 reps : S21 8 x 10 · S22 8 x 12 · S23 9 x 10 · S24 6 x 8 (décharge) · S25 9 x 12 (pic, ~108 reps) · S26 7 x 8 sans série libre (affûtage avant le test du 18 janvier). Ces chiffres partent d'un max de 23 : le test du 1er décembre les recale (30-40 % du nouveau max). LE JEUDI, une pyramide légère 1 → 8 → 1 (64 reps) s'ajoute en option : c'est du volume sans fatigue, chaque série reste loin de l'échec. Elle saute en premier si quelque chose fatigue." },
    { "label": "Push ajouté", "text": "Il ajoute du push de lui-même depuis la S2, et le carnet a pour habitude d'officialiser ce qui se fait déjà plutôt que de le subir. Nouveauté de la S7 : le développé couché à plat a été remplacé de sa propre initiative par du DÉVELOPPÉ INCLINÉ (4x8-10 @40-50-60-60 le lundi, puis encore 10 @40-60-60 le mercredi), motif « développer le haut des pecs en retard ». C'est cohérent, et l'épaule n'a rien dit de la semaine. Deux réserves à tenir : l'incliné met l'épaule dans une position plus exposée que le plat — c'est la première ligne à couper si la douleur revient (note « Épaule gauche », niveau ORANGE) ; et deux séances de push par semaine s'ajoutent à quatre séances de haut du corps, donc l'incliné du mercredi reste léger. Toujours pas d'écarté / pec deck / upper chest flight : c'est le mouvement sur lequel l'épaule a lâché en S5. DEPUIS LE 21 SEPTEMBRE, PLUS DE BARRE : le coude droit a lâché à la descente d'un incliné barre à 40 kg. L'incliné passe aux HALTÈRES PRISE NEUTRE (le coude et le poignet trouvent leur angle), 3 séries, et seulement coude vert (note « Coude droit »). La séance push du samedi est suspendue jusqu'aux tests." },
    { "label": "Sports ajoutés", "text": "Badminton, tennis, escalade, séances avec des amis : il y en a toutes les semaines et c'est très bien, mais depuis que le samedi est devenu une séance de salle, il n'y a plus de créneau libre — ils REMPLACENT une séance, ils ne s'ajoutent pas (note « Charge totale »). Le meilleur échange : l'escalade à la place du SAMEDI (volume tractions), puisque c'est le même travail de tirage. L'ESCALADE est une séance de tirage complète (avant-bras, dorsaux, coudes) et elle laisse des courbatures 48 h : placée le samedi elle ne gêne pas la sortie longue du dimanche (jambes) mais elle tape sur le lundi, qui porte le muscle-up et les tractions lourdes. C'est arrivé deux fois, et la deuxième est chiffrée : les 2x2 @34 kg du lundi 31 août en échec, « avant-bras trop fatigué à cause de l'escalade ». RÈGLE : une semaine sur deux au maximum, et le lundi qui suit perd une série de tractions. FENÊTRES FERMÉES : le week-end des 10-11 octobre (test la semaine suivante) et celui des 14-15 novembre (semi à huit jours). ET JUSQU'AUX TESTS, AUCUNE : 2 h d'escalade le dimanche 27 septembre, six jours après la douleur au coude droit (note « Coude droit »). LA SÉANCE DE SPORT DU MIDI AU TRAVAIL (jeudis 10 et 24 septembre) remplace le footing du jeudi, elle ne s'y ajoute pas — et pas d'AMRAP à fond, le vendredi porte les jambes. LE BADMINTON ET LE TENNIS comptent comme du travail bras au-dessus de la tête (1h30 + 1h la semaine où l'épaule a lâché) et comme de l'impact sur les jambes : un seul par week-end, et jamais le samedi si la sortie longue du lendemain dépasse 15 km. LES FORMATS À FOND (Cindy, AMRAP, WOD entre amis, hyrox improvisé) sont un cas à part, et le week-end des 19-20 septembre en donne le prix exact : un Cindy le samedi, et le dimanche une sortie longue notée « Dur » avec les quadriceps qui tirent, plus un pectoral gauche douloureux. Ils comptent POUR la séance du samedi, jamais en plus, et ils ne se font pas à fond la veille d'une sortie longue de plus de 14 km : soit tu t'arrêtes volontairement deux tours avant la fin, soit la sortie du lendemain descend à 10 km vraiment faciles, et tu le notes dans le carnet." },
    { "label": "Charge totale (sport + cours + révisions)", "text": "FORMAT DU BLOC STREET : 3 séances de salle (lun midi, ven, sam) + 2 courses courtes (mar, dim) + un jeudi optionnel, le mercredi en repos. S'y ajoutent 3 h de cours le mercredi soir et quatre blocs de révisions. LES SPORTS AJOUTÉS (badminton, tennis, escalade, séance avec des amis) REMPLACENT une séance, ils ne s'ajoutent pas : en priorité le jeudi, puis la course du mardi. Jamais le lundi. LE PRÉCÉDENT : la semaine 5 faisait 4 séances de salle, une séance avec des amis, du badminton et du tennis. C'est la semaine où l'épaule a lâché. LE POINT DE VIGILANCE : trois heures de cours jusqu'à 22h30, c'est une nuit courte, et le sommeil passe devant tout le reste. Si le jeudi arrive fatigué, il saute : il est optionnel exprès. Et si tu ne tiens que quatre séances sur six, dis-le : un plan tenu à 100 % vaut mieux qu'un plan tenu à 70 %." },
    { "label": "GTG optionnel", "text": "Il sert à accumuler du volume de tractions SANS fatigue — 3 à 5 séries de 8-10 reps (soit ~40 % de tes 23), toujours 4-5 reps en réserve, jamais une série dure. SON CRÉNEAU EST LE MERCREDI, le jour de repos : quelques séries étalées dans la journée si tu as une barre à la maison, avant de partir au cours. Ça ne ressemble pas à une séance et ça ne fatigue pas. Conditions inchangées : zéro douleur d'épaule, zéro courbature, et il saute dès que la semaine est chargée — c'est du bonus, pas une ligne du plan. Il redeviendra un outil central dans le bloc d'après le semi, quand l'objectif sera les 30 reps." },
    { "label": "Nutrition & ravitaillement", "text": "LE POIDS : 83,8 kg au départ, 82,5 le 15 septembre — -1,3 kg en huit semaines pour un objectif à 80. Déficit léger ~2 300-2 400 kcal · 160-170 g de protéines/jour. L'arbitrage change avec le semi : un déficit franc pendant une montée de volume de course, c'est la recette des blessures et des sorties longues ratées. DONC : jusqu'au 22 novembre, on ne cherche plus les 80 kg, on mange assez pour courir — et le poids descendra de lui-même avec 30 km hebdo. Repère utile quand même : chaque kilo en moins vaut environ une demi-rep sur une série max de tractions, et ~3 s/km sur un semi. CE QU'IL FAUT AJOUTER MAINTENANT, et qui est nouveau dans ce carnet : les GLUCIDES AUTOUR DES SORTIES LONGUES. Au-delà de 14 km, un gel vers le 8e km et un autre vers le 14e — à tester à l'entraînement, jamais découvert le jour J. Eau dès 14 km. La veille du semi : repas riche en glucides, rien de nouveau, rien de gras. Le matin : petit-déjeuner testé au moins deux fois sur une sortie longue, 2h30 avant le départ." }
  ],

  "weeks": [

    /* ------ Semaine 1 — Phase 1 ------ */
    [
      { "day": 0, "type": "force", "title": "Force — tractions lestées", "ex": [
        "Tractions lestées 4x4 @25-26 kg — repos 2:30",
        "Tirage assisté / poulie 3x6",
        "Renfo épaule (rotations externes) 3x12"
      ]},
      { "day": 1, "type": "jambes", "title": "Jambes & renfo — base", "ex": [
        "Leg press 4x8 modéré — repos 2 min",
        "Soulevé de terre roumain 3x10",
        "Fentes marchées 3x10/jambe",
        "Mollets debout 3x15",
        "Face pulls 3x15 (santé d'épaule)",
        "Gainage latéral 3x30s/côté"
      ]},
      { "day": 2, "type": "volume", "title": "Volume + calibration dips", "ex": [
        "Tractions PDC 5x13 — repos 90s",
        "Rowing horizontal 4x10",
        "Dips lestés — calibration : paliers +10/+15/+20 kg jusqu'à 3-5 reps propres RPE9, puis 2x8 léger",
        "Gainage 3x30s"
      ]},
      { "day": 4, "type": "explo", "title": "Explosivité", "ex": [
        "Tractions explosives sans lest 4x3 — repos 2 min",
        "False grip hang 3x15s",
        "Russian dips 3x6",
        "Tirage explosif +2,5 kg 3x3"
      ]},
      { "day": 5, "type": "course", "title": "Course — sortie facile", "ex": [
        "6-8 km allure facile (conversation possible)"
      ]}
    ],

    /* ------ Semaine 2 — Phase 1 (adaptée après bilan S1) ------ */
    [
      { "day": 0, "type": "force", "title": "Force — consolidation", "ex": [
        "Tractions lestées 4x4 @23-24 kg ↘ — repos 3 min (S1 : échecs dès la 4e rep à 25-26 kg — consolider avant de remonter)",
        "Tirage assisté / poulie 3x6 @70 kg ↗ (S1 : 60-70 kg passés)",
        "Renfo épaule 3x12"
      ]},
      { "day": 1, "type": "jambes", "title": "Jambes & renfo — progression", "ex": [
        "Leg press 4x8 @200-210 kg ↗ (S1 : 8@200 passés)",
        "Soulevé de terre roumain 3x10 @85 kg ↗ (S1 : 90 limite grippe — sangles ou prise mixte)",
        "Fentes marchées 3x10/jambe @25 kg ↗",
        "Leg extension unilatérale (AVL) 3x5/jambe (ajout S1)",
        "Mollets debout 3x15",
        "Face pulls 3x15",
        "Gainage latéral 3x45s/côté ↗ (S1 : 30s trop facile)",
        "Étirements + mobilité ischios 10 min (courbatures S1)"
      ]},
      { "day": 2, "type": "volume", "title": "Volume — pyramide", "ex": [
        "Tractions PDC pyramide 13-11-9-7-5 + série max — repos 90s-2 min (S1 : 5x13 irréaliste, ~41 reps réalisées — la pyramide garde le volume en finissant les séries)",
        "Rowing horizontal 4x10 @60-65 kg ↗ (S1 : trop facile à 50-60)",
        "Dips lestés 4x8 @25 kg (~55% du 1RM estimé ≈ 47 kg — calibration S1 : 4@45)",
        "Circuit abdos x2 : crunch poulie 6-8 @32 kg · obliques poulie 8-10 @40 kg · gainage 1 min"
      ]},
      { "day": 4, "type": "explo", "title": "Explosivité", "ex": [
        "Tractions explosives 4x3",
        "False grip hang 3x18s",
        "Russian dips 3x7"
      ]},
      { "day": 5, "type": "course", "title": "Course — fractionné", "ex": [
        "Échauffement 10 min + 6x400 m allure 5 km, récup 200 m trot"
      ]}
    ],

    /* ------ Semaine 3 — Phase 1 (adaptée après bilan S1) ------ */
    [
      { "day": 0, "type": "force", "title": "Force — petite montée", "ex": [
        "Tractions lestées 4x4 @23-24 kg ↗ — repos 3 min (S2 : 4x4 @22,5 kg au max des reps — on monte par petits pas, le test S4 donnera le vrai niveau)",
        "Tirage assisté / poulie 3x6 à RPE 8-9 (S2 : les kg varient trop d'une machine à l'autre — 40 dur ici, 70 là-bas — règle la charge pour que la 6e rep soit difficile)",
        "Renfo épaule 3x12 (rotations externes + élévations frontales unilat. @8 kg — S2)",
        "Développé couché haltères 3x8-10 @30 kg (adopté en S2 : 10/9/7)",
        "Écarté poulie 2x10 @26 kg (adopté en S2)",
        "Superset curl unilat. + extension triceps 2-3 séries @14 kg (adopté en S2)"
      ]},
      { "day": 1, "type": "jambes", "title": "Jambes & renfo — reprise", "ex": [
        "Leg press 4x8 @200-210 kg (S2 : séance jambes sautée — on refait le plan prévu en S2 avant de charger, pas de saut de charge après 2 semaines sans jambes)",
        "Soulevé de terre roumain 3x10 @85 kg (sangles si la grippe lâche)",
        "Fentes marchées 3x10/jambe @25 kg",
        "Leg extension unilatérale (AVL) 3x5/jambe",
        "Mollets debout 3x15",
        "Face pulls 3x15",
        "Gainage latéral 3x45s/côté",
        "Étirements + mobilité ischios 10 min"
      ]},
      { "day": 2, "type": "volume", "title": "Volume — pyramide, série max ↗", "ex": [
        "Tractions PDC pyramide 13-11-9-7-5 + série max cible 10-11 ↗ — repos 90s-2 min, 2 min pleines après le 11 et le 9 (S2 : 54 reps, max 9 avec de la réserve — pyramide inchangée tant que les séries de 11 et 9 finissent à 2-3 reps de l'échec, on allonge la série max d'abord)",
        "Rowing horizontal 4x10 @60 kg, passe à 65 si les 4 séries sont propres (S2 : échec à ~70 en 1re série, forme dégradée en fin — priorité à la propreté, pas à la charge)",
        "Dips lestés 4x8 @27,5-30 kg ↗ (~60% du 1RM estimé — S2 : 4x8 @25 valides avec 1-2 reps de réserve)",
        "Circuit abdos x3 : crunch poulie 8-10 @36 kg · obliques 8-10 @36-38 kg · gainage 3x30-40s (format adopté en S2)",
        "Curl biceps unilat. 4 séries 5-9 @14-16 kg (adopté en S2)"
      ]},
      { "day": 4, "type": "explo", "title": "Explosivité & muscle-up", "ex": [
        "Tractions explosives 4x4 ↗ (S2 : 4x3 facile — et premier muscle-up passé bras après bras !)",
        "Transitions muscle-up 3x2-3 en début de séance, frais (objectif : un MU de moins en moins décalé)",
        "False grip hang 3x20s — non négociable (S2 : sauté — c'est la prise du muscle-up strict)",
        "Russian dips 3x8 — non négociable (S2 : sauté — c'est la sortie du muscle-up)",
        "Développé couché 4x5 @75-80 kg (S2 : 5@80 facile — on cadre le push que tu ajoutes déjà ; pas de max assisté en semaine de charge)",
        "Renfo épaule : élévations frontales 3x10 @6 kg unilat. · tirage arrière 3x10 @8 kg · coiffe des rotateurs 2x10 @6 kg (adopté en S2)"
      ]},
      { "day": 5, "type": "course", "title": "Course — sortie facile", "ex": [
        "7-9 km allure facile"
      ]}
    ],

    /* ------ Semaine 4 — Phase 1 (deload complet + test, adaptée après bilan S3) ------ */
    [
      { "day": 0, "type": "deload", "title": "Force légère — pré-test", "ex": [
        "Face pulls 3x15 LÉGERS — en échauffement, avant les tractions (déplacés du mardi : avant du tirage ils préparent l'épaule, voir la note « Face pulls »)",
        "Tractions lestées 3x3 @22 kg ↘ loin de l'échec, repos 2 min (S3 : 4x4 @24 kg validés — on ne cherche rien, la semaine sert à arriver frais au test de mercredi)",
        "Muscle-up négatif 3x1 : départ en appui haut, descente LENTE à travers la transition, les deux bras ensemble (nouveau — c'est le seul exercice où le passage bras après bras est impossible)",
        "Renfo épaule léger 2x12 + coiffe des rotateurs 2x10 @6 kg",
        "Optionnel : développé couché haltères 2x10 @24-26 kg ↘ (S3 : 3x10 @30 kg propres — semaine de test, rien au max)"
      ]},
      { "day": 1, "type": "deload", "title": "Jambes — deload & mobilité", "ex": [
        "Gainage latéral 2x45s/côté + hollow hold 3x20s — EN PREMIER (S1→S3 : toujours sautés en fin de séance ; le hollow est le gainage du muscle-up)",
        "Leg press léger 3x10 @120-130 kg ↘ (~60% des charges habituelles)",
        "Fentes au poids de corps 2x10/jambe",
        "Mobilité hanches + chevilles 10 min",
        "Étirements ischios 10 min (S3 : sautés)",
        "Face pulls retirés de cette séance — ils sont passés au lundi (voir note « Face pulls »)"
      ]},
      { "day": 2, "type": "test", "title": "Test 1/2 — 1RM lesté", "ex": [
        "ORDRE : échauffement complet (le long, celui de la S3 qui marche) → 1RM lesté, et RIEN d'autre à l'échec. Le max reps et les dips, c'est vendredi (voir la note « Tests »).",
        "Test 1RM lesté tractions : 5 à vide · 3 @20 · 2 @28 · 1 @34 · 1 @38 · puis +2,5 kg jusqu'à l'échec — repos 3-4 min entre les tentatives (S3 : 4x4 @24 kg annoncés 'OK' → la vraie valeur est plutôt 40-43 kg que les 35 de départ)",
        "C'est LA mesure du cycle : elle règle toutes les charges de la phase 2. D'où sa place le mercredi, le plus frais possible, et à l'abri d'un vendredi décalé.",
        "Résultat + poids de corps du matin à jeun → à saisir dans « 📈 Ma progression » le soir même.",
        "Si le 1RM lesté dépasse 43 kg, l'objectif des 12 semaines est déjà atteint → on relèvera la cible pour la phase 2.",
        "Fin de séance : gainage 3x30s, rien de plus."
      ]},
      { "day": 4, "type": "test", "title": "Test 2/2 — max reps, dips & muscle-up", "ex": [
        "ORDRE (revu le 13/08) : échauffement complet → max reps → dips → transitions muscle-up en fin de séance. Les tentatives de MU ne sont plus en ouverture : 3-5 singles de MU coûtent 2-3 reps sur le max reps qui suit, et le max reps est la métrique jamais mesurée du carnet. Le repère MU du bloc existe déjà (S3 : 3 MU en séance ; S4 lundi : 3 puis 2 négatifs), le test MU à froid revient en S8.",
        "1) Test max reps tractions PDC : une seule série, strict, bras tendus en bas, jambes immobiles (S3 : 11 reps APRÈS la pyramide complète — frais et seul, la cible est 18-22). C'est la seule des 3 métriques du carnet encore sans aucune mesure depuis le 20 juillet.",
        "2) Test 1RM dips lestés : 3 @20 · 2 @35 · 1 @45 · puis +2,5 kg par tentative (S3 : 4x8 @30 avec réserve + 40 reps à vide → l'estimation à 47 kg est trop basse, et c'est elle qui règle les dips de toute la phase 2)",
        "3) Transitions muscle-up 3-4x2-3 en FIN de séance — travail technique, chercher les deux bras ensemble sur la bascule. AUCUNE tentative de MU complet ici : à la fatigue, le passage redevient décalé et c'est ce pattern-là que tu ancres (voir la note « Muscle-up »). Tu t'arrêtes dès que la transition part de travers.",
        "LEÇON DU TEST DE MERCREDI, à appliquer ici : les sauts étaient trop gros en haut (35 → 40, raté de 3-4 cm, puis 38,5 raté par fatigue). Près du max, on monte de 2,5 kg maximum, et on s'arrête au 2e échec — le 3e essai ne mesure plus que la fatigue.",
        "4) Les 3 résultats → « 📈 Ma progression », avec celui de mercredi (1RM lesté 37,5 kg, poids 83 kg). Sans ces chiffres, la phase 2 se règle à l'aveugle."
      ]},
      { "day": 5, "type": "course", "title": "Course — sortie facile", "ex": [
        "6-8 km allure VRAIMENT facile, conversation possible (S3 : les sorties 'faciles' partent en allure soutenue — cette semaine c'est de la récup, tu testes vendredi)"
      ]}
    ],

    /* ------ Semaine 5 — Phase 2 (adaptée après bilan S3) ------ */
    [
      { "day": 0, "type": "force", "title": "Force max", "ex": [
        "Face pulls 3x15 LÉGERS — en échauffement, avant les tractions (S4 : 13,5 puis 16 kg — si la 15e rep tire ou fait hausser l'épaule, redescends, c'est de la prévention)",
        "Tractions lestées 5x3 @25 kg ↗ — repos 3 min, 4 si besoin (= 90% du total mesuré au test S4 : 37,5 kg de lest, 83 kg de corps → voir la note « Barème phase 2 ». S3 : 4x4 @24 kg validés). Première séance après le fractionné de dimanche : si la 3e rep de la série 2 est déjà dure, tu passes à 4 séries plutôt que de finir à l'échec — le bloc dure 3 semaines, rien ne se joue aujourd'hui.",
        "Tirage vertical lourd 4x5 à RPE 8-9, pas en kg (S2/S3 : les machines ne sont pas comparables d'une salle à l'autre)",
        "Renfo épaule 3x12 (rotations externes + internes) + coiffe 2x10 @6 kg",
        "Développé couché haltères 4x8 @32 kg ↗ (S3 : 3x10 @30 kg par haltère, propres — le bloc push reste au lundi puisque tu le fais de toute façon)",
        "Curl biceps 3x8-10 @14-16 kg"
      ]},
      { "day": 1, "type": "jambes", "title": "Jambes lourdes & renfo", "ex": [
        "Gainage latéral 3x45s/côté + hollow hold 3x30s — EN PREMIER (S1→S3 : systématiquement sautés en fin de séance ; le hollow est le gainage qui manque au muscle-up)",
        "Face pulls retirés de cette séance — passés au lundi en échauffement (S4 : le mardi fatiguait le mercredi)",
        "Leg press 5x5 @230-240 kg ↗ — repos 2 min chrono (S3 : 4x8 @200-210 'OK avec un peu trop de pause')",
        "Soulevé de terre roumain 4x6 @95-100 kg ↗ AVEC SANGLES (S3 : 100 kg passés en dernière série, la grippe a lâché — les sangles enlèvent le facteur limitant)",
        "Fentes marchées 3x10/jambe @32 kg ↗ (S3 : 3x10-12 @32 kg avec 2 kettlebells de 16 — 25 kg était trop léger)",
        "Leg extension 3x10-12 (S3 : version classique, pas l'AVL — on garde le format que tu fais vraiment)",
        "Mollets 3x15 si le temps le permet — c'est la seule ligne facultative de la séance"
      ]},
      { "day": 2, "type": "volume", "title": "Volume — pyramide ↗", "ex": [
        "Tractions PDC pyramide 14-12-10-8-6 ↗ + série max cible 12-13 ↗ — repos 90s-2 min (S4 : 20 reps au test, donc la 1re série de 14 = 70% de ton max, c'est calibré ; garde l'échauffement long de la S3, c'est lui qui a supprimé la congestion)",
        "Rowing horizontal 4x10 @60 kg — la machine plafonne, ajoute 1s de pause en contraction au lieu de chercher des kg (S3 : pas de cran au-dessus de 60)",
        "Dips lestés 4x8 @35 kg ↗ (84% du total — test S4 : 55 kg validés, 60 ratés de peu → 1RM ≈ 57,5 kg, bien au-dessus des 47 estimés). Si les 8 sortent à 3 reps de la réserve, monte à 37,5 dès la 3e série.",
        "Circuit abdos x3 : crunch poulie 8-10 @36 kg · obliques 8-10 @36-38 kg · gainage 3x30-40s"
      ]},
      { "day": 4, "type": "explo", "title": "Muscle-up & explosivité", "ex": [
        "Transitions muscle-up 4-5x2-3 en TOUT DÉBUT de séance, frais (S3 : très bonnes sensations, tu es monté à 4-5 séries de toi-même — mais en S4 elles étaient placées en fin de séance test et elles ont sauté ; en ouverture, jamais ailleurs)",
        "Muscle-up : 3-5 tentatives, 1 seule par série, en cherchant les deux bras ensemble — on s'arrête à 5, fatigué le passage redevient décalé (S3 : 1 MU aux séries 2, 3 et 4, bras après bras)",
        "Muscle-up négatif 4x2 ↗ — descente LENTE (3-4s) à travers la transition, les deux bras ensemble. LIGNE PRIORITAIRE du bloc (S4 : 3 reps puis 2 en semaine de deload, dont une propre — tu as déjà dépassé les 3x1 prévus, on passe à 2 reps par série)",
        "Tractions explosives 4x4 — sternum à la barre, JAMBES STRICTEMENT IMMOBILES : serre un petit objet entre les genoux, si ça balance la série ne compte pas (S3 : le gainage lâche à la bascule, c'est ce qui bloque le 2e MU)",
        "False grip hang 3x25s ↗ (S3 : 3x20s faits — c'est la prise du MU strict, ça continue)",
        "Straight bar dips 3x8 — REMPLACE les russian dips (S3 : impossibles sans barres parallèles ; le dip sur barre droite est en plus la vraie sortie du muscle-up)",
        "Renfo épaule : élévations frontales 3x10 @6 kg unilat. · tirage arrière 3x10 @8 kg · coiffe 2x10 @6 kg + face pulls 1x15 (S3 : sauté — c'est l'assurance épaule de tout le bloc explosif)"
      ]},
      { "day": 5, "type": "course", "title": "Course — sortie longue", "ex": [
        "10 km allure facile (base semi-marathon), 5:45-6:15/km, conversation possible",
        "Si tu veux de l'intensité cette semaine, c'est ICI le samedi, pas le dimanche : 10 min d'échauffement + 5x600 m + retour au calme, et on oublie les 10 km. Une seule des deux (voir la note « Course » — 3 semaines de suite que la sortie facile du dimanche part en fractionné, la veille du jour force)."
      ]}
    ],

    /* ------ Semaine 6 — Phase 2 (adaptée après bilan S3) ------ */
    [
      { "day": 0, "type": "force", "title": "Force max — montée, épaule d'abord", "ex": [
        "1) Face pulls 3x15 LÉGERS + coiffe des rotateurs 2x10 @6 kg + renfo épaule 3x12 (rotations externes et internes) — EN ÉCHAUFFEMENT, avant les tractions. Bloc entier remonté en tête (S5 : « exercice épaule tiré fin de séance » le lundi, puis douleur épaule gauche mercredi, vendredi ET samedi)",
        "2) Tractions lestées 5x3 @27,5 kg ↗ (92% du total) — repos 3 min (S5 : 5x3 @25 kg = 90 %, « je me suis pas senti à ma limite, j'ai jamais douté de ma capacité » — la montée à 92 % est confirmée par le ressenti)",
        "3) Puis 2x2 @31,5 kg ↗ (95% du total — 30 kg + un petit disque, ou 32,5 si tu n'as pas mieux). La 2e rep doit être dure, jamais d'échec",
        "4) Tirage vertical lourd 4x5 à RPE 8-9 — le tirage lourd n'irrite pas l'épaule, il ne bouge pas",
        "5) Développé couché haltères 4x8 @32 kg — charge MAINTENUE, pas de montée cette semaine (S5 : 3x8 + 1x6 @32 kg, et l'épaule a lâché dans la foulée)",
        "PAS d'écarté / pec deck / upper chest flight tant que l'épaule tire — c'est le mouvement exact sur lequel la douleur est apparue le samedi 22",
        "Curl biceps 3x8-10 @16 kg (S5 : 3x8 @16 + 1x8 @14)"
      ]},
      { "day": 1, "type": "jambes", "title": "Jambes & renfo", "ex": [
        "Gainage latéral 3x45s/côté + hollow hold 3x30s — EN PREMIER (face pulls passés au lundi)",
        "Squat barre 4x8 @60-70 kg ↗ (S5 : 3x8 @50 + 1x8 @60, exécution propre — le squat est revenu de toi-même, il reste au programme)",
        "Leg press 4x8 @200-210 kg (S5 : la séance a été celle d'un ami, 4x8 @100-140 — on repart du niveau S3 avant de viser 240-250, un 5x5 lourd après deux semaines légères ne se rattrape pas)",
        "Soulevé de terre roumain 4x6 @100-105 kg ↗ avec sangles",
        "Hip thrust 3x8 @80 kg (adopté en S5)",
        "Leg extension 3x10-12 · mollets 4x10 @30 kg si le temps le permet",
        "SÉANCE COURTE OU À PLUSIEURS : squat + SDT + gainage, et c'est déjà une vraie séance jambes — 3 lignes faites valent mieux que 6 lignes prévues"
      ]},
      { "day": 2, "type": "volume", "title": "Volume — pyramide", "ex": [
        "1) Tractions PDC pyramide 14-12-10-8-6 + série max cible 13-14 ↗ — même échauffement long qu'en S3/S5, c'est lui qui supprime la congestion",
        "2) Circuit abdos x3 : crunch poulie 8-10 @36 kg · obliques 8-10 @36-38 kg · gainage 3x40s — REMONTÉ avant le rowing et les dips (S3 et S5 : « pas le temps de faire » chaque fois qu'il est en dernier)",
        "3) Rowing horizontal 4x10 @55 kg avec pause 1s en contraction, tu remontes à 60 seulement si la 4e série reste propre (S5 : parti à 60, redescendu à 51 dès la 2e série)",
        "4) Dips lestés 4x6 @35-37,5 kg ↘ par rapport aux 40 prévus (S5 : 4x8 @35 kg = 84 % → échec à la 8e rep de la 3e série puis à la 6e de la 4e, dans une séance déjà marquée par l'épaule. On garde 6 reps et on ne monte le lest que si les 4 séries sortent avec une rep de réserve)",
        "Si l'épaule tire à l'échauffement : dips supprimés cette semaine, pompes lestées 3x12 à la place"
      ]},
      { "day": 4, "type": "explo", "title": "Muscle-up & explosivité — ordre imposé", "ex": [
        "1) Renfo épaule complet EN PREMIER : coiffe 2x10 @6 kg · élévations frontales 2x10 @6 kg unilat. · tirage arrière 2x10 @8 kg · face pulls 1x15 (S3 et S5 : « pas eu le temps » — placé en dernier il ne se fait jamais, et c'est l'assurance épaule de tout le bloc)",
        "2) False grip hang 3x25s — juste après, tant que la prise est fraîche",
        "3) Transitions muscle-up 4x3, frais",
        "4) Muscle-up : 3 tentatives MAXIMUM, 1 par série, arrêt à la première rep « cassée » (S5 : 2 MU les deux bras ensemble, 3e cassée, tu t'es arrêté — c'était juste, ça devient la règle). L'objectif n'est plus le premier MU mais le deuxième d'affilée",
        "5) Muscle-up négatif 4x2, descente 4-5s ↗ (S5 : 4x2 en 3-4s — on ralentit la descente avant d'ajouter des reps)",
        "6) Tractions explosives 4x4 jambes immobiles (objet serré entre les genoux) · tirage explosif +5 kg 3x3 (S5 : les 2 dernières séries n'arrivaient plus au pec — c'est le signal d'arrêt de la série, pas une série à finir)",
        "7) Straight bar dips 3x8-10 AU POIDS DE CORPS, sans descendre sous 90° — première ligne supprimée si l'épaule parle"
      ]},
      { "day": 5, "type": "course", "title": "Course ou sport — un seul", "ex": [
        "UN seul créneau ce week-end, le SAMEDI : soit fractionné (échauffement + 5x800 m allure 10 km, récup 400 m), soit un sport (badminton, tennis) — pas les deux (S5 : 1h30 de badminton + 1h de tennis dans la semaine où l'épaule a lâché)",
        "Dimanche : vrai facile ou rien, jamais d'intensité la veille du jour force (voir la note « Course »)"
      ]}
    ],

    /* ------ Semaine 7 — Phase 2 (recalée après bilan S6) ------ */
    [
      { "day": 0, "type": "force", "title": "Force max — dernière semaine lourde", "ex": [
        "CONTEXTE : escalade samedi → grosses courbatures dimanche et lundi. Si les dorsaux ou les avant-bras sont encore chargés : 4 séries au lieu de 5 au point 2, et pas de single au point 4. Le test est mercredi prochain, rien ne se joue aujourd'hui.",
        "1) Face pulls 3x15 LÉGERS + coiffe 2x10 @6 kg + rotations externes/internes 3x12 — EN ÉCHAUFFEMENT, avant les tractions. C'est ce déplacement qui a supprimé la douleur d'épaule entre la S5 et la S6 : il ne bouge plus.",
        "2) Tractions lestées 5x3 @30 kg ↗ (92% du NOUVEAU barème, recalé sur les 40 kg du 24 août — S6 : 5x3 @27,5 kg, « pas atteint ma limite ») — repos 3 min, et déborder à 3:30 comme en S6 n'est pas un défaut",
        "3) Puis 2x2 @34 kg ↗ (95% — S6 : 2x2 @31,5 kg, montée lente mais « j'ai pas douté de ma réussite »)",
        "4) Single OPTIONNEL @40 kg — une seule tentative, seulement si les doubles sortent vite. Tu les as passés le 24 août en fin de séance : ici c'est pour les confirmer à froid, pas pour chercher 42,5. Le record se joue au test de mercredi prochain, pas aujourd'hui.",
        "5) Tirage vertical lourd 3x8-10 à RPE 8-9 (format adopté en S6)",
        "6) Développé couché haltères 4x8 @32-34 kg — 34 si l'épaule est muette, 32 sinon. Toujours pas d'écarté / pec deck. (S6 : 4x8 @32 propres, descente contrôlée à gauche — on garde cette exécution.)",
        "7) Curl biceps 3x8 @16 kg prise marteau (S6)"
      ]},
      { "day": 1, "type": "jambes", "title": "Jambes — version courte (45 min)", "ex": [
        "Séance ramenée à 5 lignes : en S6 tu t'es arrêté au soulevé de terre, « trop fatigué et saoulé pour continuer ». Une séance jambes de 45 min se fait en entier ; celle de 7 lignes se fait à moitié depuis la S1.",
        "1) Hollow hold 3x30s + gainage latéral 3x45s/côté — EN PREMIER",
        "2) Squat barre 4x8 @65-70 kg ↗ (S6 : 4x8 @60-65 kg, exécution propre — les 70-75 écrits ici sautaient une marche)",
        "3) Fentes marchées 3x12/jambe @2x16 kg ↗ — REMPLACENT le leg press, qui doublonnait avec le squat (même mouvement bilatéral, même dominante quadriceps). Les fentes apportent ce qui manquait : de l'unilatéral, de la stabilité de hanche et du transfert direct sur la course. S3 : 3x10-12 @32 kg en 2 kettlebells de 16 — c'est la seule ligne jambes que tu aies fait progresser toi-même. Variante plus dure si tu veux : fentes bulgares 3x8/jambe.",
        "4) Soulevé de terre roumain 4x6 @95-100 kg ↗ AVEC SANGLES — sangles dans le sac la veille (S6 : redescendu à 90 kg, sangles oubliées ; c'est la 3e fois que la prise limite la série, jamais les jambes)",
        "5) Leg extension 3x10-12 · mollets 3x15 seulement s'il reste du temps"
      ]},
      { "day": 2, "type": "volume", "title": "Volume — série max en ouverture", "ex": [
        "1) Échauffement long — c'est lui qui supprime la congestion entre les séries (vérifié en S3, S5 et S6)",
        "2) SÉRIE MAX en ouverture, cible 22+ ↗ — tu l'as fait de toi-même en S6 (21 reps avant les séries, contre 13 en fin de pyramide) et c'est la bonne place : un max en fin de pyramide mesure ta fatigue, pas ta force. C'est aussi la répétition générale du test de S8. → CHIFFRE À SAISIR dans « 📈 Ma progression ».",
        "3) Circuit abdos x3 : crunch poulie 10 @39-42 kg · courbures kettlebell 10 @32-40 kg (format adopté en S6)",
        "4) Pyramide 12-10-8-6 ↘ derrière le max — le volume total de la séance reste celui de la S6 (~70 reps), il est juste réparti autrement",
        "5) Rowing horizontal 4x10 @60 kg avec pause 1s en contraction (S6 : 4x10 @55 kg propres)",
        "6) Dips lestés 4x5 @40 kg ↗ (87% du total — S6 : 4x6 @35-37,5 kg puis 5 reps @40 sur la dernière série). L'équilibre à la remontée est le point limitant, pas la force : c'est lui qui a coupé ta 4e série en S6. Supprimés si l'épaule tire à l'échauffement."
      ]},
      { "day": 4, "type": "explo", "title": "Muscle-up & explosivité — 6 lignes, dans l'ordre", "ex": [
        "Séance raccourcie. En S6, les négatifs de MU — ligne prioritaire du bloc — ont sauté (« pas le temps ») alors qu'ils étaient en 5e position. Ils remontent en 3, les transitions sortent (tu passes des MU complets, elles ne servent plus), le renfo épaule est réduit à sa version courte puisqu'il est fait en entier le lundi.",
        "1) Face pulls 1x15 + coiffe 2x10 @6 kg — 5 min d'assurance épaule, pas plus",
        "2) Muscle-up : 3-4 tentatives à froid, 1 par série, ARRÊT à la première rep cassée (S6 : 4-5 séries, 1er MU propre avec une simple flexion de jambes, 2e « de plus en plus cassé »). L'objectif est DEUX propres d'affilée — il ne s'obtient pas en accumulant des reps sales.",
        "3) Muscle-up négatif 3x3 ↗ descente 5s pleines — LIGNE PRIORITAIRE, juste après les tentatives et plus jamais en fin de séance (S5 : 4x2 en 4-5s · S6 : « pas le temps »)",
        "4) False grip hang 3x30s (S6 : faite, mais en fin de séance)",
        "5) Tractions explosives 4x4, jambes strictement immobiles (objet serré entre les genoux) — une série qui balance ne compte pas",
        "6) Straight bar dips 3x10 au poids de corps, sans descendre sous 90° — la seule ligne qu'on supprime si le temps manque ou si l'épaule parle"
      ]},
      { "day": 5, "type": "course", "title": "Course ou sport — un seul", "ex": [
        "Un seul créneau : 8 km allure facile, ou un sport — jamais les deux le même week-end",
        "Si c'est l'escalade : c'est une séance de tirage, elle laisse des courbatures jusqu'au lundi (note « Sports ajoutés »). Semaine de pré-test — si tu veux un lundi intact, garde-la pour après le test de S8."
      ]}
    ],

    /* ------ Semaine 8 — Phase 2 (DELOAD COMPLET — tests décalés en S9, décision du 7 septembre) ------ */
    [
      { "day": 0, "type": "deload", "title": "Deload force — protéger la prise jusqu'à mercredi", "ex": [
        "CONTEXTE : le lundi de la S7 a été raté sur les avant-bras (2x2 @34 kg en échec) après l'escalade du samedi. Ce week-end il n'y a eu qu'une séance jambes légère : tu arrives avec des avant-bras frais, et le vrai enjeu de la semaine est de les amener intacts au test de mercredi. Tout ce qui tire fort sur la prise saute jusque-là.",
        "1) Face pulls 2x15 légers + coiffe 2x10 @6 kg + rotations externes/internes 2x12 — en échauffement, comme depuis la S6 (deux semaines de suite sans aucune douleur d'épaule : ça ne bouge pas)",
        "2) Tractions lestées 3x3 @15,5 kg ↘ (80% du barème) — volume -40%, aucune recherche, tu sors des séries en te disant que c'était facile",
        "3) PAS de dead hang lourd, PAS de false grip, PAS de soulevé de terre cette semaine avant vendredi — la prise est le facteur limitant du test",
        "4) Si tu ajoutes du push (tu en fais de toute façon) : développé incliné 3x10 léger, RPE 6 max — pas de série lourde la veille du test"
      ]},
      { "day": 1, "type": "deload", "title": "Jambes — deload & mobilité", "ex": [
        "1) Hollow hold 3x20s + mobilité hanches/chevilles 10 min — EN PREMIER",
        "2) Squat barre léger 3x10 ↘ (~60% des charges habituelles, soit 40-50 kg — S7 : 4x8 @65-70 avec 1-2 séries à 80, la progression jambes est repartie, elle ne se joue pas cette semaine)",
        "3) Fentes au poids de corps 2x10/jambe ↘ (S7 : 3x10/jambe @2x20 kg)",
        "4) Étirements ischios 10 min (S7 : « courbatures méchantes aux ischios » après le SDT à 100 kg)",
        "Pas de soulevé de terre de toute la semaine : c'est la ligne qui crame la prise, et la prise sert au test du 16 septembre"
      ]},
      { "day": 2, "type": "deload", "title": "Volume léger — galop d'essai de la pyramide", "ex": [
        "SEMAINE MODIFIÉE LE 7 SEPTEMBRE : les tests partent en S9 (mer 16 et ven 18). Cette semaine ne mesure rien, elle décharge — voir la note « Deload & taper ». Aucune série max, aucun record : tu dois sortir de chaque séance en te disant que c'était court.",
        "1) Pyramide montante-descendante 5-7-9-7-5 au poids de corps ↘ — soit 33 reps, la moitié du volume habituel. Repos 2 min, la série de 9 doit rester à 3-4 reps de l'échec. C'est le galop d'essai du format qui devient la norme en phase 3 (note « Volume »).",
        "2) Circuit abdos x2 ↘ (crunch 8-10 @36 kg · obliques @36 kg · gainage 30s)",
        "3) Rowing horizontal 3x10 @50 kg ↘ (S7 : 54-61-68-68 — on ne cherche rien cette semaine)",
        "4) Dips lestés 3x8 @20 kg ↘ (78 % du barème = 27,5 kg d'habitude ; là c'est du mouvement, pas de la charge)",
        "PAS de série max : la prochaine est le vendredi 18 septembre, et c'est la dernière avant le test final de la S13"
      ]},
      { "day": 4, "type": "deload", "title": "Muscle-up technique + rappel d'intensité", "ex": [
        "Séance courte, et c'est la seule de la semaine qui touche du lourd : deux singles, pas un de plus.",
        "1) Face pulls 2x15 légers + coiffe 2x10 @6 kg — en échauffement, comme depuis la S6",
        "2) Muscle-up : 3-4 SINGLES techniques à froid, dans TA forme habituelle (léger appel de genoux + rotation des poignets, c'est une forme légitime — voir la note « Muscle-up »). Arrêt dès que l'appel augmente ou que les bras passent l'un après l'autre. Pas de série max cette semaine : elle est mesurée le vendredi 18.",
        "3) RAPPEL D'INTENSITÉ — tractions lestées 2x1 @30 kg (92 %), repos 4 min, VITESSE, jamais à l'échec. Ces deux singles sont le cœur du deload rallongé : un taper coupe le volume mais GARDE l'intensité, sinon on arrive plat au test (note « Deload & taper »).",
        "4) Muscle-up négatif 3x2 — descente lente 4-5s à travers la transition, les deux bras ensemble",
        "Toujours PAS de false grip, PAS de dead hang lourd, PAS de soulevé de terre : la prise doit arriver intacte au 16 septembre"
      ]},
      { "day": 5, "type": "course", "title": "Course ou sport — facile, et pas d'escalade", "ex": [
        "6-8 km allure vraiment facile, ou un sport — un seul créneau",
        "PAS D'ESCALADE ce week-end : elle a coûté le lundi force deux semaines de suite (note « Sports ajoutés ») et le test 1RM est mercredi prochain. Elle redevient possible après le vendredi 18."
      ]}
    ],

    /* ------ Semaine 9 — Phase 2 (semaine de TEST, décalée depuis la S8) ------ */
    [
      { "day": 0, "type": "test", "title": "Test 1/2 — 1RM lesté tractions (avancé au lundi)", "ex": [
        "TEST AVANCÉ DU MERCREDI 16 AU LUNDI 14, à ta demande. Deux raisons de dire oui : tu sors d'une semaine de décharge entièrement notée « Facile » avec cinq jours sans tirage, et surtout ça met QUATRE jours entre ce test et celui du vendredi au lieu de deux — l'écart joue en faveur du max reps du 18.",
        "Du coup l'activation prévue aujourd'hui (3x2 @25 + single @30) SAUTE : la montée du test EST le rappel d'intensité, tu ne la payes pas deux fois. Échauffement complet, puis la montée, et rien d'autre.",
        "MAGNÉSIE / craie dans le sac. En S7 les doubles à 34 kg sont tombés sur les avant-bras, pas sur le dos : si la prise lâche avant les dorsaux, le chiffre mesuré n'est pas ta force.",
        "Test 1RM lesté — cible 42,5-45 kg. Référence : 40 kg passés le 24 août EN FIN DE SÉANCE, donc à froid et reposé tu dois les dépasser.",
        "Montée ÉCONOME EN PRISE (chaque rep basse coûte au palier haut) : 5 à vide · 3 @15 · 1 @25 · 1 @32 · 1 @37 · 1 @40 · puis +2,5 kg par palier — repos 3-4 min, arrêt au 2e échec",
        "14 JOURS SANS RIEN AU-DESSUS DE 88 % (le rappel du vendredi 11 n'a pas été fait) : les premiers singles lourds, 32 et 37, peuvent sortir LENTS sans que ce soit ton plafond. C'est la réacclimatation, ça se débloque au palier suivant — ne redescends pas la charge pour ça.",
        "Si 40 kg montent franchement : tu continues par +2,5. Si 40 kg sortent limite : tu t'arrêtes là et tu notes 40 — un 1RM honnête vaut mieux qu'un chiffre arraché qui faussera tout le barème de la phase 3.",
        "Rien après le test : pas d'explosives, pas de push, pas de false grip. Le vendredi doit rester intact.",
        "Résultat + poids de corps → « 📈 Ma progression » le soir même : c'est ce chiffre qui règle toutes les charges de la phase 3",
        "Si le résultat dépasse 43 kg, l'objectif du cycle est atteint avec quatre semaines d'avance → on relève la cible pour la phase 3"
      ]},
      { "day": 1, "type": "deload", "title": "Jambes — mobilité seulement (entre deux tests)", "ex": [
        "1) Mobilité hanches/chevilles 10 min + hollow hold 3x20s",
        "2) Squat barre léger 2x8 ↘ (40-50 kg, technique)",
        "3) Étirements 10 min",
        "PAS DE SOULEVÉ DE TERRE : le 1RM et les dips sont derrière toi, mais il reste le muscle-up de vendredi et la prise y sert encore. Rappel utile — le mardi de la S8 a vu un deadlift 4x10 @60 kg ajouté (« très facile ») alors que la semaine l'interdisait déjà."
      ]},
      { "day": 2, "type": "test", "title": "Test max reps + volume (avancé du vendredi)", "ex": [
        "LE MAX REPS EST AVANCÉ À CE SOIR, à ta demande, et il compte comme test officiel. Contexte favorable : 48 h après le 1RM, deux semaines sans séance de volume, et la série part en OUVERTURE — c'est sa bonne place, démontrée en S6 (21 reps avant les séries contre 13 en fin de pyramide). Le vendredi garde le muscle-up et les dips.",
        "1) ÉCHAUFFEMENT LONG, celui des S3/S5/S6 — c'est lui qui supprime la congestion, et c'est le seul luxe de la séance.",
        "2) TEST MAX REPS tractions PDC — UNE série, cible 22+. Repères : 20 le 14/08, 21 le 26/08, 20 le 02/09. Le chiffre stagne depuis un mois pendant que le lesté monte : c'est le comportement normal d'un bloc de force max, et c'est exactement ce que ce test doit constater. → CHIFFRE À SAISIR dans « 📈 Ma progression » le soir même : c'est LE graphique vide du carnet depuis le 20 juillet. C'est aussi le dernier max du cycle, le prochain est celui du test final de la S13.",
        "3) Pyramide montante-descendante 6-8-10-8-6 ↘ derrière le max (38 reps au lieu des ~70 habituels : tu viens de sortir une série max et le muscle-up est dans 48 h). Premier vrai tour du format adopté pour la phase 3 — repos 2 min, et si la forme se dégrade au sommet tu coupes la série, elle n'est pas là pour être finie.",
        "4) Circuit abdos x3 : crunch poulie 8-10 @36-42 kg · obliques 8-10 @36-40 kg · gainage 3x40s",
        "5) Rowing horizontal 4x10 @60 kg, prise serrée, pause 1s en contraction (S7 : 54-61-68-68)",
        "PAS DE DIPS CE SOIR, ni lestés ni à vide : leur 1RM se teste vendredi, et des triceps de la veille ne mesurent rien. Pas de false grip ni de dead hang lourd non plus — la prise sert encore deux fois vendredi."
      ]},
      { "day": 4, "type": "test", "title": "Test 3/3 — muscle-up seul (25 min)", "ex": [
        "SÉANCE RÉDUITE À UNE LIGNE : tu as pris le 1RM dips en même temps que le max reps mercredi soir — 57,5, 60 et 65 kg validés, échec à 70. C'était le bon appel (musculatures différentes, deux records dans la même séance), et ça vide le vendredi. Il ne reste QUE le muscle-up.",
        "CETTE SÉANCE-LÀ NE SE SAUTE PAS, et elle tient en 25 minutes. C'est le seul chiffre du cycle qui manque encore, et c'est lui qui décide du format du bloc muscle-up de la phase 3, qui démarre lundi. Si le vendredi tombe à l'eau, tu la fais SAMEDI — jamais recollée à autre chose.",
        "1) MUSCLE-UP — UNE série max à froid, juste après l'échauffement. On ne mesure pas des reps « strictes » (tu passes avec un léger appel de genoux + rotation des poignets, c'est une forme légitime — note « Muscle-up »), on mesure TA forme tant qu'elle reste CONSTANTE. ARRÊT à la première rep où l'appel augmente — genoux plus hauts, hanches qui balancent —, où les bras passent l'un après l'autre, ou où la transition cale. → LE CHIFFRE, c'est le nombre de MU enchaînés AVANT cette rep-là.",
        "2) Puis 2 séries de rappel, pas plus : la première avec un objet serré entre les genoux (repère de progression vers le strict), la seconde libre.",
        "Rien d'autre. Pas de dips, pas de volume, pas de push : ils sont déjà faits cette semaine.",
        "LES TROIS CHIFFRES DU CYCLE sont à saisir dans « 📈 Ma progression » : 1RM 45 kg (lundi 14) ✅ déjà fait · MAX REPS 23 (mercredi 16) · 1RM DIPS 65 kg (mercredi 16 — un quatrième graphique vient d'être ajouté pour lui)."
      ]},
      { "day": 5, "type": "course", "title": "Course ou sport — les tests sont passés", "ex": [
        "8-10 km allure facile, ou un sport — un seul créneau",
        "L'escalade redevient possible dès que le muscle-up est mesuré : le lundi de la S10 est une séance de maintenance à 88 %, pas une séance lourde. C'est la bonne fenêtre du cycle."
      ]}
    ],

    /* ------ Semaine 10 — Phase 3 : le cycle tractions continue, la course démarre ------ */
    [
      { "day": 0, "type": "force", "title": "SALLE 1 — muscle-up & force lourde (midi, télétravail)", "ex": [
        "STRUCTURE ARRÊTÉE LE 18 SEPTEMBRE, sur tes créneaux et tes envies : tu prends du plaisir au lourd ET au volume, tu veux progresser en course, et tu as plus de temps que prévu (lundi midi en télétravail, samedi libre). LA SEMAINE : LUN midi SALLE 1 (lourd) · MAR course qualité · MER repos (cours) · JEU footing facile, optionnel · VEN SALLE 2 (jambes + hyrox) · SAM SALLE 3 (volume tractions) · DIM sortie longue. Trois séances de salle, deux à trois courses, un jour de repos.",
        "CELLE-CI EST LA PLUS IMPORTANTE, et elle est posée sur ton meilleur créneau : lundi midi, télétravail, pas de montre. 75 minutes, on ne la raccourcit pas.",
        "AUJOURD'HUI 21 SEPTEMBRE, TU ARRIVES ENTAMÉ : Cindy samedi, puis 16 km courus à 5:00/km hier, ressenti « Dur », quadriceps qui tirent. Aucune de ces deux fatigues ne touche le tirage — la séance se fait EN ENTIER, jambes fatiguées ou pas. Deux vérifications avant de commencer, pas une de plus : (1) le pectoral gauche, test de dix secondes dans la note « Pectoral gauche » ; (2) sur le muscle-up, si la toute première série part déjà déséquilibrée, tu descends à 4 séries de 2 et tu gardes les tractions lourdes intactes. Ce qui ne s'allège jamais pour cause de course : le lesté.",
        "1) Face pulls 3x15 LÉGERS + coiffe 2x10 @6 kg + rotations externes/internes 3x12 — en échauffement, avant tout le reste",
        "2) MUSCLE-UP à froid, 12-15 min : 5 SÉRIES DE 2, repos 2-3 min entre les séries. LE FORMAT EST TRANCHÉ PAR LE TEST DU 18 SEPTEMBRE (3 reps en forme constante, léger appel) — et le reste de ce test dit pourquoi : les 3-4 séries qui ont suivi ont dérivé, « plus on avançait plus je kickais ». Dix reps propres valent mieux que trois propres suivies de dix sales. AUCUNE SÉRIE MAX jusqu'au test du 17 octobre. ARRÊT à la première rep où l'appel de genoux augmente ou où les bras passent l'un après l'autre : une série s'arrête à 1 si la 2e n'est pas propre, et ce n'est pas un échec.",
        "3) False grip hang 3x30s — la ligne qui débloque le muscle-up strict",
        "4) Tractions explosives lestées 3x3 @5 kg — sternum à la barre, jambes strictement immobiles. TU LES AS AJOUTÉES TOI-MÊME LE 18 SEPTEMBRE (2x4 à vide, 2x4 @2,5 kg, 2x4 @5 kg) et c'est exactement le bon outil : le frein du muscle-up est la hauteur de tirage, pas la force. Elles servent aussi de montée en charge au lesté qui suit, donc elles ne coûtent pas une minute à la séance.",
        "5) Tractions lestées 4x4 @30 kg (88 % du barème : 45 kg de lest + 82,5 de corps = 127,5 de total). Repos 3 min. C'est le bloc qui va chercher les 50 kg du 16 octobre : la charge monte de semaine en semaine, jamais le nombre de reps.",
        "6) Tirage vertical lourd 3x8-10 à RPE 8-9 (en kg ça ne veut rien dire d'une machine à l'autre — règle la charge pour que la dernière rep soit difficile)",
        "7) Développé incliné 4x8-10 @50-60 kg — PREMIÈRE LIGNE COUPÉE si le pectoral gauche est pointu et pas seulement courbatu (note « Pectoral gauche ») ; si c'est une courbature de Cindy, tu fais la séance normalement.",
        "8) Curl biceps 3x8-10 @16 kg"
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions. Coche-le comme une séance et note en deux mots ce que tu as bossé : le carnet sert aussi à voir la CHARGE TOTALE de la semaine, et trois heures de cours plus quatre blocs de révisions en font partie (note « Charge totale »).",
        "Les jours de télétravail, l'ordre qui marche est : séance à midi ou en fin d'après-midi, révisions derrière. La salle ferme, pas tes cours."
      ]},
      { "day": 1, "type": "course", "title": "Course — qualité (seuil), depuis chez toi", "ex": [
        "CRÉNEAU SERRÉ ASSUMÉ : bureau, retour 18h30, révisions le soir. Une course ne demande aucune logistique — chaussures et dehors à 18h45, rentré à 19h35. C'est pour ça que la séance dure de course est ici et pas à la salle.",
        "VERSION COMPLÈTE (~9 km, 50 min) : 20 min d'échauffement à 5:45-6:00/km · 2 x 10 min à 4:55/km (allure seuil : trois mots, pas trois phrases) · récup 3 min en trottinant · 10 min de retour au calme",
        "VERSION COURTE (~7 km, 38 min) : 12 min d'échauffement · 2 x 8 min à 4:55 · récup 2 min · 8 min de retour au calme. Elle garde 80 % du bénéfice — un soir chargé, c'est elle qu'on fait, pas rien.",
        "Référence de calcul : 10 km en 47:00 = 4:42/km (note « Allures »). C'est LA séance qui fait progresser sur semi, avec la sortie longue."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site. AUCUN ENTRAÎNEMENT ce jour-là : c'est le jour de repos de la semaine, et il tombe au bon endroit — au milieu, entre le lundi lourd et le vendredi jambes.",
        "Seule chose possible dans la journée si tu as une barre chez toi : quelques séries de GTG (3-5 x 8-10 tractions, loin de l'échec, étalées). Facultatif, et ça ne doit jamais ressembler à une séance.",
        "La nuit sera courte : c'est la variable qui compte le plus pour la récupération. Si le jeudi arrive systématiquement fatigué, c'est le footing du jeudi qui saute — il est écrit comme optionnel pour ça."
      ]},
      { "day": 3, "type": "course", "title": "Footing facile — 5 km (optionnel)", "ex": [
        "LA JOURNÉE LA PLUS CONTRAINTE REÇOIT LA SÉANCE LA PLUS LÉGÈRE : bureau, 1 h de trajet, visio d'1 h. 30 minutes, 5 km à 6:00/km, avant ou après la visio.",
        "C'est la SEULE séance vraiment facultative du plan. Si la soirée ne le permet pas : repos, sans culpabilité."
      ]},
      { "day": 4, "type": "jambes", "title": "SALLE 2 — jambes & circuit hyrox (télétravail)", "ex": [
        "La séance jambes est de retour comme séance à part entière, et elle porte tout le travail hyrox. Elle est le VENDREDI et pas le samedi : il faut 40 h entre des jambes chargées et la sortie longue du dimanche matin.",
        "1) Hollow hold 3x30s + gainage latéral 3x40s — EN PREMIER (c'est le gainage du muscle-up)",
        "2) Squat jumps 3x5 — explosivité, transfert muscle-up et course",
        "3) Squat barre 4x6 @70-80 kg (S7 : 4x8 @65-70 avec des séries à 80)",
        "4) Fentes marchées 3x10/jambe @2x20 kg",
        "5) Soulevé de terre roumain 3x8 @90-100 kg AVEC GANTS — non négociable, la prise sert demain à l'EMOM (note « Prise & avant-bras »)",
        "6) CIRCUIT HYROX 3 tours, 90s entre les tours : 20 wall balls (ou goblet squat + press @20 kg) · 40 m farmers carry @2x20 kg · 12 burpees · 250 m rameur — substitutions dans la note « Hyrox »",
        "Le circuit est de la force-endurance, pas un metcon à fond. Si tu finis à quatre pattes, c'était trop : tu cours long dimanche."
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "volume", "title": "SALLE 3 — volume tractions (EMOM)", "ex": [
        "LA SÉANCE VOLUME QUE TU VOULAIS, et elle est au samedi pour une raison précise : c'est du HAUT DU CORPS, donc elle ne coûte rien à la sortie longue du lendemain. Les jambes, elles, ont été faites vendredi.",
        "1) EMOM TRACTIONS 10 minutes : 7 reps au début de chaque minute sur les 9 premières, puis la MINUTE 10 EN SÉRIE LIBRE. Soit ~70 reps, le volume de ton ancienne pyramide en 10 minutes au lieu de 35. Le repos, c'est ce qui reste de la minute. Voir la note « EMOM tractions » : 7-8 reps, c'est 30-40 % de ton max, et c'est LA référence — pas 70 %.",
        "2) Dips lestés 3x8 @32,5 kg (78 % du nouveau barème dips : 65 kg mesurés le 16/09) — À SUPPRIMER si le pectoral gauche est encore pointu samedi : dans ce cas EMOM + rowing + abdos, et rien d'autre. Le dip est le mouvement qui met le plus de tension sur le pectoral.",
        "3) Rowing horizontal 4x10 @60-68 kg, prise serrée, 1s de pause en contraction (S7 : 54-61-68-68, la machine ne plafonne plus)",
        "4) Circuit abdos x3 : crunch poulie 8-10 @36-42 kg · obliques 8-10 @36-40 kg · gainage 3x40s",
        "50 minutes. Puis révisions — c'est le meilleur enchaînement du week-end."
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "SORTIE LONGUE — 14 km (dimanche matin)", "ex": [
        "14 km à 5:45-6:00/km ↗. LA DISTANCE MONTE parce que tu as déjà couru 16 km le 20 septembre : repartir à 12 aurait été un recul. → CHIFFRE À SAISIR dans « 📈 Ma progression » (graphique « Sortie longue », de 12 à 20 km d'ici le 8 novembre).",
        "ET L'ALLURE, ELLE, DESCEND — c'est tout l'enjeu de la semaine. Dimanche dernier : 16 km à 5:00/km, ressenti « Dur ». Aujourd'hui la consigne est 5:50/km, et le critère de réussite n'est pas le chrono mais l'état d'arrivée : tu dois pouvoir repartir pour 3 km de plus. Si tu finis cuit, c'est que tu es encore allé trop vite — et une sortie longue trop rapide ne se rattrape pas, elle se paye le lundi.",
        "TON 5 KM DU DIMANCHE EN GROUPE SE FOND ICI, il ne s'ajoute pas : 9 km seul, puis tu rejoins le groupe pour les 5 derniers. ET TU PARS ASSEZ TÔT POUR ÇA : arriver en retard et accélérer pour les rattraper, c'est précisément ce qui a transformé la sortie du 20 septembre en séance de seuil. Si les horaires ne collent pas, tu pars avec eux et tu continues seul derrière — jamais l'inverse.",
        "C'est la séance qui décide de ton semi. Pas le fractionné : la sortie longue. Sub 1h50 se gagne sur la capacité à tenir 1h50, pas sur la vitesse — que tu as déjà.",
        "Puis révisions l'après-midi : tu sors d'une heure et demie dehors, c'est le meilleur moment de la semaine pour bosser."
      ]}
    ],

    /* ------ Semaine 11 — Phase 3 (recalée le 28/09 sur le bilan S10 : coude droit, MU en singles ;
       semaine échangée à sa demande : jambes lundi, lourd mardi, seuil jeudi, volume vendredi) ------ */
    [
      { "day": 0, "type": "jambes", "title": "SALLE 2 — jambes & circuit hyrox (échangée avec le lourd)", "ex": [
        "Jambes aujourd'hui, lourd demain : 48 h de repos pour le coude après l'escalade. Ta prise sert demain → pas de farmers, sangles au SDT.",
        "1) Hollow hold 3x30s + gainage latéral 3x40s — c'est le gainage qui lâche en haut du muscle-up",
        "2) Squat jumps 3x5",
        "3) Squat barre 4x6 @80-85 kg ↗ (S10 : 4x6 @80 passés)",
        "4) Fentes marchées 3x10/jambe @2x20 kg",
        "5) Soulevé de terre roumain 3x8 @100 kg AVEC SANGLES — le dernier avant le test",
        "6) CIRCUIT HYROX 3 tours, repos 2 min ↗ : 20 wall balls · 40 m fentes marchées sans charge (au lieu du farmers) · 12 burpees · 250 m rameur. Note le temps de chaque tour."
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "force", "title": "SALLE 1 — muscle-up en singles & force ↗ (mardi soir)", "ex": [
        "AVANT DE COMMENCER — coude droit (note « Coude droit ») : VERT → tout · ORANGE → MU à 3-4 singles, lignes 7 et 8 sautent · ROUGE → pas de séance lourde.",
        "Soirée serrée après le bureau : lignes 1 à 5, le reste saute.",
        "1) Face pulls 3x15 LÉGERS + coiffe 2x10 + rotations 3x12 — en échauffement",
        "2) MUSCLE-UP : 6 SINGLES ↘, un toutes les 90 s. Jambes serrées, fessiers serrés, gainé JUSQU'EN HAUT. Arrêt au premier qui kicke plus.",
        "3) False grip hang 3x30s — pas de hausse cette semaine",
        "4) Tractions explosives lestées 3x3 @5 kg — sternum à la barre, jambes immobiles",
        "5) Tractions lestées 5x3 @32 kg ↗ (90 %) — repos 3 min",
        "6) Tirage vertical lourd 3x8-10 à RPE 8-9",
        "7) Développé incliné AUX HALTÈRES, prise neutre, 3x8-10 @22-24 kg — plus de barre",
        "8) Curl marteau 3x8-10 @15-16 kg"
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Course — seuil 2x10 min (jeudi, autour de la visio)", "ex": [
        "Le seuil de la S10 n'a pas eu lieu : on le fait avant de monter. Pas de séance sport au travail ce jeudi.",
        "VERSION COMPLÈTE (~9 km, 50 min) : 20 min à 5:45-6:00 · 2 x 10 min à 4:50-4:55/km · récup 3 min trottinée · 10 min de retour au calme",
        "VERSION COURTE (38 min) : 12 min · 2 x 8 min à 4:55 · récup 2 min · 8 min. La visio serre → la courte, pas rien.",
        "Seuil = trois mots, pas trois phrases. Pas de 400 m à fond cette semaine."
      ]},
      { "day": 4, "type": "volume", "title": "SALLE 3 — volume tractions ↗ (vendredi)", "ex": [
        "Un groupe à gérer ? Lignes 1 et 2 d'abord, seul. Le reste peut se faire avec eux.",
        "1) EMOM TRACTIONS 10 min : 8 reps/min sur les 9 premières ↗, minute 10 en série libre (S10 : 7 x 9 + 10 = 73 reps)",
        "2) Dips lestés 3x8 @32,5 kg — sautés en S10 faute de temps, même charge. Coude orange → ligne supprimée.",
        "3) Rowing horizontal 4x10 @60-68 kg, prise serrée",
        "4) Abdos x3 : crunch poulie 8-10 · relevés de genoux suspendu 10 · gainage 40s — pas le circuit cardio cette fois"
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "course", "title": "Repos — veille des 14 km", "ex": [
        "Révisions, et rien d'autre : pas de push (coude), pas d'escalade, pas de 400 m. Les 14 km de demain sont la séance de la semaine."
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "SORTIE LONGUE — 14 km", "ex": [
        "14 km à 5:45-5:55/km. Tes 9 km à 5:44 « chill » étaient la bonne allure : même allure, 5 km de plus.",
        "Eau + un gel à tester vers le 10e km. → « 📈 Ma progression ».",
        "Pas d'escalade ce week-end ni le suivant (coude + test le 16)."
      ]}
    ],

    /* ------ Semaine 12 — Phase 3 (dernière semaine lourde avant le test ; recalée le 05/10 à sa
       demande : 10x400 le lundi soir, jambes avancées au mardi, volume au vendredi, samedi repos) ------ */
    [
      { "day": 0, "type": "force", "title": "SALLE 1 — dernier contact lourd", "ex": [
        "DERNIÈRE SÉANCE LOURDE AVANT LE TEST DU 16 OCTOBRE. Après elle le volume descend et l'intensité reste : c'est tout le principe du taper (note « Deload & taper »).",
        "AVANT DE COMMENCER — coude droit : même feu que lundi dernier (note « Coude droit »).",
        "1) Face pulls 3x15 LÉGERS + coiffe 2x10 — en échauffement",
        "2) MUSCLE-UP : 4 singles ↘, un toutes les 90 s, gainé jusqu'en haut",
        "3) Tractions lestées 4x3 @35 kg ↗ (92 % du barème) — repos 3-4 min, la 3e rep doit être dure, jamais d'échec",
        "4) Tirage vertical 3x8 à RPE 8",
        "5) Développé incliné haltères, prise neutre, 3x8 @22-24 kg — coude vert seulement",
        "PAS DE FALSE GRIP cette semaine ni la suivante : la prise est ton facteur limitant n°1 et elle sert trois fois au test."
      ]},
      { "day": 0, "type": "course", "title": "Course — 10 x 400 m en 1'45 / 4:22-km (soir)", "ex": [
        "DOUBLE SÉANCE : salle à midi, 400 le soir. L'ordre est le bon — la force d'abord, jamais l'inverse. Entre les deux, un VRAI repas glucides et 4-5 h d'écart : des 400 à jeun derrière du 92 %, c'est comme ça qu'on se claque un ischio.",
        "1) Échauffement 15-20 min à 5:45-6:00/km + 3 lignes droites progressives",
        "2) 10 x 400 m en 1'45 = ALLURE 4:22/km. Fourchette OK 1'43-1'48, soit 4:17 à 4:30/km. Récup 1'15 trottinée (~200 m à 6:00-6:30/km).",
        "L'INTENSITÉ QUE ÇA REPRÉSENTE : 4:22/km, c'est 4 s/km plus lent que ton 5 km actuel (21:30 = 4:18/km). Dur mais tenu : tu dois pouvoir lâcher 3-4 mots entre deux respirations. Si tu ne peux plus parler dès le 3e, tu es à 1'38 sans le savoir — regarde la montre et ralentis.",
        "3) Retour au calme 10 min à 6:00/km. ~9 km, 55 min, dont 4 km de qualité.",
        "SI LES 8 PREMIERS SONT À 1'45 SANS FORCER : les 2 derniers en 1'40 = 4:10/km. PLANCHER 1'38 = 4:05/km, rien en dessous — c'est de l'allure 1500 m, pas une bonne nouvelle (ton 400 en 1'09 du 26/09 était à 2:52/km).",
        "SI LE 8e DÉPASSE 1'50 (4:35/km) : tu arrêtes à 8, 4 km de qualité sont faits. Et le 1er ne part JAMAIS plus vite que le 10e — le premier doit te sembler trop facile, c'est le signe que la séance est bien partie.",
        "ÉCHELLE POUR SITUER LES 4:22 (note « Allures ») : 5:12 = 2'05 allure semi cible · 4:50 = 1'56 seuil · 4:42 = 1'53 allure 10 km · 4:22 = 1'45 CE SOIR · 4:18 = 1'43 ton 5 km · 4:00 = 1'36 allure sub-20, objectif après le 22 novembre et pas avant. CES 400 REMPLACENT le seuil 3x10 de mardi, ils ne s'y ajoutent pas.",
        "Sur piste, la montre va sauter de 4:05 à 4:40 dans le même tour : fie-toi au TEMPS AU TOUR. Sur route, à l'allure."
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "jambes", "title": "SALLE 2 — jambes allégé (avancé du vendredi)", "ex": [
        "AVANCÉ AU MARDI : 5 jours avant les 17 km de dimanche au lieu de 40 h — c'est mieux pour le juge de paix. Le prix à payer : tu es à 24 h des 400, donc UNE variable en moins, pas deux.",
        "JOUR DE BUREAU : si tu n'es pas à la salle vers 18h30, la séance repart au vendredi. 45 min suffisent — pas une séance à 21h après une heure de transport.",
        "1) Hollow hold 3x30s + mobilité 10 min",
        "2) Squat barre 3x6 @60 kg ↘ — 60 et pas 70 : tu sors des 400 de la veille",
        "3) CIRCUIT 3 tours ↘, SANS CHRONO : 15 wall balls · 40 m farmers carry · 250 m rameur",
        "PAS DE SOULEVÉ DE TERRE, plus de fentes lourdes : le 1RM est vendredi prochain et c'est la prise qui décide."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Footing facile — 6 km (ou repos)", "ex": [
        "6 km à 6:00/km, FACILE POUR DE VRAI. Deux séances dures en 48 h derrière toi (400 lundi, jambes mardi) : c'est le footing OU la séance de sport du travail OU rien, jamais deux, et aucune qualité."
      ]},
      { "day": 4, "type": "volume", "title": "SALLE 3 — volume ↘ (taper, remonté du samedi)", "ex": [
        "REMONTÉ AU VENDREDI : c'est ton meilleur créneau (télétravail, sans horaire), celui que les jambes ont libéré — et ça rend le samedi entièrement libre avant les 17 km.",
        "1) EMOM TRACTIONS 8 min : 6 reps/min ↘ (~48 reps, la moitié du pic). Pas de série libre cette semaine.",
        "2) Dips lestés 3x6 @35,5 kg ↘ — coude vert seulement (note « Coude droit »)",
        "3) Circuit abdos x3",
        "Pas de rowing. Le volume descend, la charge reste — c'est ce qui a fait +5 kg au 1RM entre le 24 août et le 14 septembre."
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "course", "title": "Repos — veille des 17 km", "ex": [
        "RIEN : pas de salle, pas d'escalade (coude + test le 16), pas de 400. Les 17 km de demain sont la séance de la semaine ET le juge de paix de ta cible semi — ils se méritent reposé.",
        "Révisions, et c'est tout."
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "SORTIE LONGUE — 17 km dont 5 à allure semi", "ex": [
        "17 km ↗ : pars avec le groupe sur les 5 premiers km (ils remplacent l'échauffement), puis 7 km à 5:40/km, puis 5 km à 4:45/km ↗ — RELEVÉ DEUX FOIS LE 5 OCTOBRE : 5:12, puis 4:55, puis 4:45.",
        "POURQUOI 4:45 : tu cours tes sorties longues à 5:00 sans que ce soit une séance (16 km le 20/09, 15 km le 02/10, les deux à 5:00 de moyenne), et tu as passé dix 400 sous 1'30 sur piste mesurée. À 4:55 tu ne mesurerais que 5 s/km de plus que ton allure spontanée : ça ne t'apprendrait rien. 4:45, c'est l'allure d'un semi en 1h40.",
        "LA CONDITION QUI REND LE TEST VALIDE, ET ELLE EST PLUS DURE QUE LE CHIFFRE : LES 12 PREMIERS KILOMÈTRES À 5:40, PAS À 5:00. Si tu arrives au 12e km déjà à 5:00 de moyenne, les 5 derniers ne mesurent plus ta capacité à tenir l'allure semi, ils mesurent ta fatigue — et la réponse sera fausse, dans un sens comme dans l'autre. Le test commence avant le test.",
        "ALLURE CONSTANTE sur les 5 km, pas en accélérant. Sur les 400 du 5 octobre l'accélération était gratuite ; ici elle fausse la mesure, et c'est la mesure qu'on vient chercher.",
        "LE VERDICT, selon ce que tu ressens à 4:45 : « je pourrais tenir ça longtemps » → cible 1h40-1h42 et tout le tableau d'allures est réécrit le soir même (note « Allures ») · tu finis entre 4:50 et 5:00 → cible 1h45, soit déjà le pari haut d'il y a trois semaines · ça casse avant le 3e km → tu finis à 5:10, on reste sur sub 1h50, et rien n'est perdu : c'est exactement ce que le test sert à savoir. → résultat à saisir dans « 📈 Ma progression »."
      ]}
    ],

    /* ------ Semaine 13 — Phase 3 (TEST FINAL du cycle tractions) ------ */
    [
      { "day": 0, "type": "deload", "title": "Rappel d'intensité — 25 min", "ex": [
        "CE RAPPEL EST EN DÉBUT DE SEMAINE ET C'EST UNE LEÇON PAYÉE : celui du vendredi 11 septembre n'a pas été fait, ce qui a laissé 14 jours sans rien au-dessus de 88 % devant le test.",
        "1) Face pulls 2x15 légers + coiffe 2x10 — en échauffement",
        "2) Tractions lestées 2x1 @35 kg (92 %) puis 1x2 @30 kg ↘ — repos 4 min, VITESSE à la montée, jamais à l'échec",
        "25 minutes, rien d'autre. Pas de muscle-up, pas de false grip, pas de dead hang lourd, pas de soulevé de terre de toute la semaine. C'est la seule séance de salle avant vendredi."
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "course", "title": "Course — seuil 2x10 min ↗ (à la place du footing)", "ex": [
        "20 min d'échauffement à 5:45-6:00/km, puis 2 x 10 min à 4:35-4:40/km ↗, récup 3 min trottinée, puis 10 min de retour au calme (~9 km, 55 min).",
        "POURQUOI ICI : le test de vendredi se joue sur la prise et les dorsaux, pas sur les jambes — et la semaine dernière n'a compté que 23 km. La course n'a pas à être en taper.",
        "4:35-4:40 EST UN REPÈRE, PAS UNE CIBLE : l'ancien seuil (4:50-4:55) venait du 10 km en 47:00, périmé depuis tes 400. Cale-toi à l'effort — des phrases courtes passent, pas une conversation — et note l'allure réelle des deux blocs : c'est elle qui réécrira le tableau.",
        "Allure CONSTANTE, le 2e bloc pas plus vite que le 1er."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Repos", "ex": [
        "Repos complet. Tu testes demain.",
        "Ni tractions, ni push, ni isométrie à la barre : les 100 tractions de vendredi dernier et la séance push de samedi sont déjà dans ce taper, il n'y a plus de marge."
      ]},
      { "day": 4, "type": "test", "title": "TEST FINAL 1/3 — 1RM lesté (télétravail)", "ex": [
        "LE TEST EST POSÉ UN VENDREDI DE TÉLÉTRAVAIL, le meilleur créneau de ta semaine : pas de trajet, pas d'horaire subi, et quatre jours pleins depuis le rappel du lundi. En fin de matinée si tu peux — un 1RM à 18h après une journée d'écran vaut moins.",
        "Échauffement complet, puis la montée, et RIEN D'AUTRE. MAGNÉSIE dans le sac.",
        "Montée ÉCONOME EN PRISE : 5 à vide · 3 @15 · 1 @25 · 1 @35 · 1 @42,5 · 1 @45 · 1 @47,5 · puis 50 — repos 3-4 min, arrêt au 2e échec.",
        "CIBLE : 47,5 kg, et tu as demandé 50. Le 14 septembre : trois singles à 45 dont deux propres, 47,5 raté de quelques centimètres. 47,5 est le chiffre attendu, 50 est le pari — et un 1RM honnête vaut mieux qu'un chiffre arraché.",
        "CE QUE DIT LA S12 : 4x3 @35 passés « limite de l'échec » le 5 octobre — ça confirme 47,5, ça ne promet pas 50. Et le taper a été plus chargé que prévu : 50 ne se tente que si 47,5 monte propre.",
        "Surveille l'APPEL DE GENOUX au-dessus de 90 % : s'il devient systématique, c'est la hauteur de tirage qui plafonne, pas la force.",
        "COUDE DROIT : la montée s'arrête au premier palier où il parle. Un 1RM ne se passe pas contre une douleur.",
        "Résultat + poids de corps du matin → « 📈 Ma progression » le soir même."
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "test", "title": "TEST FINAL 2/3 — muscle-up (20 min)", "ex": [
        "VINGT MINUTES, UNE SEULE LIGNE. Échauffement complet, puis UNE série max de muscle-ups à froid.",
        "Le muscle-up passe AVANT le max reps (lundi) et jamais après : mesuré derrière une série à l'échec, il mesurerait ta fatigue.",
        "Critère d'arrêt inchangé : on ne compte pas des reps « strictes » mais TA forme tant qu'elle reste CONSTANTE — arrêt à la première rep où l'appel de genoux augmente, où les bras passent l'un après l'autre, ou où la transition cale.",
        "LE CHEMIN PARCOURU : bras après bras le 7 août, les deux bras ensemble le 21 août, 3 d'affilée le 4 septembre. En trois mois.",
        "PAS DE SÉANCE PUSH DERRIÈRE cette semaine : le 1RM dips est lundi, et des triceps à RPE 9 l'avant-veille lui coûteraient le record. Elle revient samedi prochain."
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "SORTIE LONGUE — 16 km dont 5 à 4:45 ↗ (le juge de paix, reporté)", "ex": [
        "16 km ↗ : les 5 premiers avec le groupe, puis 6 km à 5:40/km, puis 5 km à 4:45/km. Dimanche dernier tu as fait passer quelqu'un avant le chrono : le test est simplement reporté ici, et la sortie longue arrête de raccourcir (16, 15, 14 km sur les trois dernières).",
        "LES 11 PREMIERS KM À 5:40, PAS À 5:00 — tu as tenu 5:38 sur 14 km dimanche, tu sais le faire. Sinon les 5 derniers mesurent ta fatigue.",
        "5 km à ALLURE CONSTANTE. Verdict : « je pourrais tenir ça longtemps » → cible semi 1h40-1h42 · tu finis entre 4:50 et 5:00 → 1h45 · ça casse avant le 3e km → tu finis à 5:10 et on reste sur sub 1h50. → « 📈 Ma progression ».",
        "SI TU ACCOMPAGNES ENCORE QUELQU'UN : 16 km à son allure, et les 5 km à 4:45 passent à mardi 20, seul, à la place du seuil.",
        "Elle ne gêne pas le test de demain — ce sont les jambes, pas la prise ni les dorsaux."
      ]}
    ],

    /* ------ Semaine 14 — Phase 4 : SEMI & HYROX ------ */
    [
      { "day": 0, "type": "test", "title": "TEST FINAL 3/3 — max reps & dips (télétravail)", "ex": [
        "DERNIER CHIFFRE DU CYCLE, ET IL EST POSÉ ICI EXPRÈS : c'est l'objectif principal du carnet (17 → 25 reps), il mérite le meilleur créneau — télétravail, 72 h après le 1RM de vendredi (47,5 kg validés), prise et épaules reposées. Le muscle-up, pas fait samedi, passe à samedi prochain : jamais derrière une série à l'échec.",
        "ORDRE IMPOSÉ : échauffement long → MAX REPS en ouverture → 15 min de repos → 1RM dips. C'est le couple qui a donné deux records le 16 septembre : musculatures différentes, ils ne se gênent pas.",
        "1) TEST MAX REPS tractions PDC — UNE série. CIBLE 25, et tu as demandé 25-30 : 25 est l'objectif du cycle (17 au départ, 20 le 14/08, 21 le 26/08, 23 le 16/09), 30 est l'objectif du bloc d'après le semi — c'est l'EMOM qui le construira.",
        "2) TEST 1RM DIPS lestés — cible > 65 kg. Montée 3 @30 · 2 @45 · 1 @57,5 · 1 @65 · puis +2,5 kg, arrêt au 2e échec.",
        "Les deux chiffres → « 📈 Ma progression » le soir même. À partir de demain, LE SEMI PREND LA MAIN : il est dans 5 semaines, les charges de salle ne montent plus, mais le volume reste — tu gardes tes trois séances."
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "course", "title": "Course — JUGE DE PAIX : 5 km à 4:45 (à la place du seuil)", "ex": [
        "LE REPLI PRÉVU DIMANCHE S'APPLIQUE : 12 km avec le groupe le 18, donc les 5 km à 4:45 n'ont toujours pas été courus — ils passent ici, seuls, et REMPLACENT le seuil 2x15. Trois semaines que la cible semi attend ce chiffre, à cinq semaines du 22 novembre.",
        "20 min d'échauffement à 5:45-6:00/km + 3 lignes droites, puis 5 km à 4:45/km À ALLURE CONSTANTE, puis 10 min de retour au calme (~10 km, 50 min).",
        "Pas de sortie longue devant cette fois : le test est plus facile qu'en fin de 16 km, donc le verdict se lit un cran plus sévère. « Je pourrais en faire encore 5 à ce rythme » → cible 1h40-1h42 · tu tiens 4:45 mais tu es à fond au 5e → 1h45 · ça casse avant le 3e km → tu finis à 5:10 et on reste sur sub 1h50.",
        "Note l'allure réelle et ce que tu as ressenti : c'est ce qui réécrira le tableau d'allures et la sortie de dimanche."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Footing facile — 6 km (optionnel)", "ex": [
        "6 km à 6:00/km, autour de la visio."
      ]},
      { "day": 4, "type": "jambes", "title": "TEST MAX REPS (reporté du lundi) + jambes & circuit hyrox", "ex": [
        "0) TEST MAX REPS tractions PDC — EN OUVERTURE, reporté de lundi (escalade la veille). Échauffement long, UNE série, cible 25. Prise HABITUELLE (strong grip) pour comparer aux 23 du 16/09 — note la prise dans le commentaire. → « 📈 Ma progression ». 15 min de repos, puis les jambes : musculatures différentes, ça ne se gêne pas.",
        "PHASE 4 : les charges ne montent plus jusqu'au 22 novembre, mais rien n'est supprimé. Entretenir, ce n'est pas arrêter.",
        "1) Gainage 3x40s + hollow 3x30s",
        "2) Squat barre 3x6 @70 kg (entretien, pas de record)",
        "3) Fentes marchées 3x10/jambe @2x20 kg",
        "4) CIRCUIT HYROX 4 tours, 2 min entre les tours : 20 wall balls · 50 m sled push (ou fentes lestées 20 m) · 40 m farmers carry @2x24 kg · 10 burpee broad jumps · 250 m rameur",
        "Plus de soulevé de terre à partir d'ici : la prise sert à l'EMOM du samedi, et le volume de course monte."
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "volume", "title": "SALLE 3 — volume tractions", "ex": [
        "1) MUSCLE-UP : 4 SINGLES à froid, un toutes les 90 s, en strong grip, gainé jusqu'en haut — PAS DE SÉRIE MAX : tu sors du max reps de la veille, il mesurerait ta fatigue. Le test passe au lundi 26, en ouverture.",
        "2) EMOM TRACTIONS 10 min : 8 reps/min sur les 9 premières, minute 10 en série libre",
        "3) Dips lestés 3x8 @32,5 kg",
        "4) Rowing horizontal 4x10 @68 kg, prise serrée",
        "5) Circuit abdos x3"
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "SORTIE LONGUE — 18 km dont 6 à allure semi", "ex": [
        "18 km ↗ : pars avec le groupe sur les 5 premiers km, puis 6 km à 5:45/km, puis 6 km à TON ALLURE SEMI, puis 1 km de retour au calme. L'allure semi sort du test de mardi : 4:45 tenu facilement → 4:45-4:50 · tenu à fond → 4:58-5:00 · cassé → 5:10. Plus 5:12 par défaut : ce chiffre venait du 10 km en 47:00, périmé.",
        "→ à saisir dans « 📈 Ma progression ». Teste ton ravitaillement : un gel vers le 8e km, un autre vers le 14e."
      ]}
    ],

    /* ------ Semaine 15 — Phase 4 (semaine d'absorption) ------ */
    [
      { "day": 0, "type": "volume", "title": "SALLE 1 — pyramide tractions & volume dips (midi)", "ex": [
        "1) Face pulls 3x15 + coiffe 2x10 — en échauffement",
        "2) TEST MUSCLE-UP (reporté trois fois) — 10 min, en OUVERTURE et à froid, AVANT la pyramide : une série max, strong grip, arrêt à la première rep où l'appel de genoux augmente ou où la transition cale. → « 📈 Ma progression ». Si tu n'as pas la tête à ça : 4 singles et on passe.",
        "3) PYRAMIDE TRACTIONS 6-8-10-12-10-8-6 (60 reps), 2 min de repos entre les paliers. Calée sur tes 21 reps : le sommet à 12 est à ~55 % du max. Si le 12 ne passe pas, tu redescends quand même — note le palier qui a lâché.",
        "4) DIPS VOLUME 4x10 @20 kg, 90 s de repos. Toutes les reps propres, rien à l'échec.",
        "5) Développé incliné haltères 3x8 @26-28 kg — si le temps le permet"
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "course", "title": "Course — 6x800 m", "ex": [
        "20 min d'échauffement, puis 6 x 800 m à 4:20-4:25/km, récup 90s, puis 10 min de retour au calme (~10 km). Version courte : 5 x 800 m.",
        "Allure 5 km, pas allure 1500 : si le dernier est nettement plus lent que le premier, tu es parti trop vite (ça t'est arrivé le 16 août avec des 600 m à 3:30)."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Footing facile — 6 km (optionnel)", "ex": [
        "6 km à 6:00/km."
      ]},
      { "day": 4, "type": "jambes", "title": "SALLE 2 — 4 séries à 80 % + simulation hyrox", "ex": [
        "0) EN OUVERTURE — 4 SÉRIES À 80 % DU MAX : 4 x 17 tractions PDC (80 % de tes 21), 3 min de repos, même prise que tes 21. Il est normal que la 3e ou la 4e ne fasse pas 17 : tu t'arrêtes à une rep de l'échec et tu notes les quatre chiffres (ex. 17-17-15-13). C'est ce total qui mesurera la progression. 10 min de pause, puis la simulation.",
        "SÉANCE PLAISIR ET SÉANCE UTILE : c'est le format hyrox en vrai, et « courir avec le cardio déjà en l'air » est la qualité n°1 de cette discipline — celle qui ne se travaille dans aucune de tes autres séances. Elle tombe dans une semaine d'absorption, avec une sortie longue allégée derrière : c'est la seule fenêtre du bloc où elle ne coûte rien.",
        "4 tours de : 800 m course (allure 5:00-5:10) + une station à fond pendant 2 min, enchaînés sans pause. Stations dans l'ordre : wall balls · farmers carry · sled push (ou fentes lestées) · rameur. Repos 2 min entre les tours. ~45 min.",
        "Pas de squat ni de fentes cette semaine : la simulation les remplace."
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "volume", "title": "SALLE 3 — volume tractions ↗", "ex": [
        "1) EMOM TRACTIONS 7 reps/min : 12 min visées, 10 min si les bras sont lourds des 4 séries d'hier. Ton 7 x 15 du week-end dernier était « très challengeant » : on reste à 7 reps, on ne monte à 8 que quand la durée passe proprement. Si une minute lâche, tu descends à 6 et tu notes laquelle.",
        "2) DIPS VOLUME 4x8 @30 kg, 2 min de repos",
        "3) Rowing horizontal 4x10 @68 kg",
        "4) Circuit abdos x3"
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "SORTIE LONGUE — 14 km ↘", "ex": [
        "14 km à 5:45-6:00/km ↘, tout en facile : 9 km seul + les 5 km du groupe. SEMAINE D'ABSORPTION — on recule d'un cran pour encaisser les trois semaines précédentes. Le pic arrive la semaine prochaine.",
        "→ à saisir dans « 📈 Ma progression »."
      ]}
    ],

    /* ------ Semaine 16 — Phase 4 (PIC DE VOLUME) ------ */
    [
      { "day": 0, "type": "force", "title": "SALLE 1 — top set + back-off tractions (midi)", "ex": [
        "1) Face pulls 2x15 + coiffe 2x10 — en échauffement",
        "2) MONTÉE (rien de dur) : 5 au poids de corps (1 min) · 3 @+10 kg (1'30) · 2 @+20 kg (2 min) · 1 @+27,5 kg (3 min). Si le single à 27,5 te paraît lourd, le top set sera plus léger aujourd'hui.",
        "3) TOP SET : 1 x 3 @37,5-40 kg, RPE 8-9 (1-2 reps en réserve, jamais l'échec), puis 4 min de repos complètes. Prise normale = pas de repère : monte par +2,5 kg et arrête-toi au premier triplé dur. Si le 3e rep passe trop facilement, on monte de 2,5 kg la prochaine fois — pas de 2e top set aujourd'hui. → note la charge, c'est elle qui progresse.",
        "4) BACK-OFF : 3 x 5 à −15 % du top set (ex. 40 → 34 kg), 2'30 de repos. Propre, 2-3 reps en réserve. Si la 3e perd des reps, le top set était trop lourd.",
        "5) Développé incliné haltères 3x8 @26-28 kg — si le temps le permet",
        "ADDUCTEUR : leste-toi à la CEINTURE (pas d'haltère serré entre les pieds), jambes immobiles, pas d'élan."
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "course", "title": "Footing facile — 8-10 km ↘", "ex": [
        "8-10 km à 5:45-6:00/km ↘, en pouvant parler en phrases complètes. PAS DE SEUIL cette semaine : l'adducteur (blessé le 24/10) ne supporte pas encore l'effort intense.",
        "Si l'adducteur tire, tu coupes et tu rentres."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Footing facile — 6 km (optionnel)", "ex": [
        "6 km à 6:00/km."
      ]},
      { "day": 4, "type": "jambes", "title": "SALLE 2 — jambes allégé (pic de course)", "ex": [
        "1) Gainage 3x40s + hollow 3x30s",
        "2) CIRCUIT 3 tours ↘ : 20 wall balls · 40 m farmers carry · 250 m rameur",
        "PAS DE SQUAT LOURD, PAS DE SLED, PAS DE FENTES cette semaine : la sortie longue de dimanche est le pic du plan, c'est elle qui compte."
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "volume", "title": "SALLE 3 — EMOM au pic", "ex": [
        "1) EMOM TRACTIONS 12 min : 8 reps/min sur les 11 premières ↗, minute 12 en série libre (~95 reps — pic de volume tractions du bloc)",
        "2) Dips lestés 3x8 @32,5 kg",
        "3) Circuit abdos x3",
        "Pas de rowing : 20 km demain matin, on ne finit pas la veille sur les tirages lourds."
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "SORTIE LONGUE — 20 km ↗ (PIC)", "ex": [
        "20 km à 5:40-5:55/km ↗ : 15 km seul, puis les 5 km du groupe pour finir. C'est le pic du plan, posé à 14 jours de la course — la dernière longue sortie qui apporte quelque chose le 22 novembre.",
        "Préviens le groupe que tu arriveras déjà entamé, et ne te laisse pas emmener plus vite que 5:30/km.",
        "Ravitaillement complet, comme le jour J : gel au 8e et au 16e km, eau régulière. Tu ne cherches pas l'allure, tu cherches à finir en pouvant encore parler.",
        "→ à saisir dans « 📈 Ma progression » : c'est la valeur cible du graphique."
      ]}
    ],

    /* ------ Semaine 17 — Phase 4 (affûtage) ------ */
    [
      { "day": 0, "type": "force", "title": "SALLE 1 — top set + back-off, tirage propre", "ex": [
        "1) Face pulls 2x15 + coiffe 2x10 — en échauffement",
        "2) MUSCLE-UP à froid : 3 singles, technique (optionnel)",
        "3) MONTÉE : 5 au poids de corps (1 min) · 3 @+10 kg (1'30) · 2 @+20 kg (2 min) · 1 @+25 kg (3 min)",
        "4) TOP SET ↘ : 1 x 3 @30-32,5 kg, MAGNÉSIE, menton nettement au-dessus de la barre, aucune rep limite. 4 min de repos. Référence du 02/11 en prise normale : 35 kg x 3, la 3e limite. On repart plus bas pour un tirage propre et on remonte de 2,5 kg seulement quand la séance d'avant est passée nickel.",
        "5) BACK-OFF : 3 x 5 @25 kg, 2'30 de repos, toutes propres",
        "6) GRIP : dead hang 3 x 30-45 s (lesté +10-20 kg quand c'est facile) · farmer's hold lourd 3 x 30 s — sans magnésie",
        "L'affûtage commence côté course : pas de volume de tirage en plus de ce qui est écrit ici."
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "course", "title": "Course — 4x1000 m allure 10 km", "ex": [
        "20 min d'échauffement, puis 4 x 1000 m à 4:35/km, récup 2 min, puis 10 min de retour au calme (~9 km)",
        "Volume réduit, allure conservée. C'est exactement ce qui fait qu'on arrive frais ET rapide."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Footing facile — 5 km", "ex": [
        "5 km à 6:00/km, décontracté."
      ]},
      { "day": 4, "type": "jambes", "title": "SALLE 2 — gainage & mobilité (25 min)", "ex": [
        "Gainage 3x40s + hollow 3x30s + mobilité hanches/chevilles 15 min",
        "PAS DE CIRCUIT, PAS DE SQUAT : plus rien qui laisse des courbatures à 9 jours de la course. L'hyrox reprend le 23 novembre."
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "volume", "title": "SALLE 3 — EMOM ↘ (30 min)", "ex": [
        "1) EMOM TRACTIONS 8 min : 6 reps/min ↘",
        "2) Dips lestés 2x8 @32,5 kg ↘",
        "Dernière séance de volume avant la course. Rien de dur, rien de nouveau."
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "RÉPÉTITION GÉNÉRALE — 14 km dont 8 à allure semi", "ex": [
        "14 km ↘ : 4 km à 5:45/km, puis 8 km à 5:12/km (allure semi), puis 2 km de retour au calme",
        "LES 8 KM À ALLURE COURSE SE COURENT SEUL ET D'UN SEUL TENANT : c'est la simulation du jour J, le groupe attendra la semaine d'après.",
        "Mêmes chaussures, même petit-déjeuner, même gel que le 22 novembre. Si les 8 km à 5:12 passent en restant sous contrôle, la cible sub 1h50 est validée — sinon on part sur 5:25/km et on avise au 15e km.",
        "→ à saisir dans « 📈 Ma progression »."
      ]}
    ],

    /* ------ Semaine 18 — Phase 4 (SEMAINE DU SEMI — dimanche 22 novembre) ------ */
    [
      { "day": 0, "type": "deload", "title": "Salle — très léger (25 min)", "ex": [
        "1) Face pulls 2x15 + coiffe 2x10",
        "2) Tractions lestées 2x3 @20 kg ↘ — juste pour ne pas perdre le contact, aucune série dure",
        "Rien d'autre de la semaine côté salle : pas de circuit, pas d'EMOM, pas de muscle-up. Tout reprend le lundi 23."
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "course", "title": "Course — 6 km avec rappels d'allure", "ex": [
        "6 km facile avec 4 x 1 min à 5:12/km (allure course) au milieu, récup 2 min",
        "Ces rappels servent à réveiller les jambes, pas à s'entraîner. Aucune fatigue ne doit rester."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Footing — 5 km + lignes droites", "ex": [
        "5 km très facile + 4 accélérations de 20 s en fin de sortie (cale-le autour de la visio)",
        "Dernière sortie avec un peu de rythme. Ensuite, du repos et des glucides."
      ]},
      { "day": 5, "type": "course", "title": "Déverrouillage — 20 min", "ex": [
        "20 min de footing + 2 x 1 min à allure course. C'est tout — pas de salle aujourd'hui.",
        "PRÉPARATION DE LA COURSE : dossard, épingles, gels (2, un au 8e et un au 15e km), chaussures déjà portées sur la répétition générale du 15 novembre. Repas de la veille riche en glucides, pas d'aliment nouveau.",
        "Rien de nouveau le jour J — ni chaussure, ni gel, ni petit-déjeuner."
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "test", "title": "SEMI-MARATHON — 21,1 km", "ex": [
        "PLAN DE COURSE SUB 1h50 (5:12/km) : les 3 premiers kilomètres à 5:20-5:25, volontairement trop lents — c'est là que se perdent tous les semis. Puis 5:10-5:12 jusqu'au 15e. À partir du 16e, tu accélères si tu en as, tu tiens si tu n'en as pas.",
        "Si tout passe facilement au 10e km, tu peux descendre à 5:00/km : 1h46 est dans tes cordes avec un 10 km à 47:00. Si c'est dur dès le 8e, tu bascules sur 5:30/km — sub 2h reste une belle course.",
        "Ravitaillement : gel au 8e et au 15e km, eau à chaque poste. Ne saute pas le premier gel parce que « ça va bien » : il agit 20 minutes plus tard.",
        "Repères de ce cycle, à relire sur la ligne de départ : 17 tractions le 20 juillet, 23 le 16 septembre · 35 kg de lest au départ, 45 le 14 septembre · une sortie par semaine en septembre, trois par semaine et 20 km en novembre — le tout avec un cours du soir et des révisions.",
        "Temps final → « 📈 Ma progression » (et le bilan complet s'exporte depuis « 📤 Export bilan pour relecture » : c'est lui qui servira à écrire le bloc suivant — hyrox, et les 30 tractions)."
      ]}
    ],

    /* ------ Semaine 19 — Phase 5 : REPRISE après le semi (écrite le 28/11 sur ce qui a été fait) ------ */
    [
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "volume", "title": "Reprise — tractions 5x10", "ex": [
        "Tractions PDC 5x10 — premier tirage après le semi, aucune série à l'échec"
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "volume", "title": "Reprise — pyramide & dips", "ex": [
        "Pyramide de tractions 1 → 10 → 1 (~100 reps)",
        "Dips lestés 4x4 @35 kg"
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "Course en groupe — facile", "ex": [
        "Allure du groupe, distance libre. Pas d'objectif chrono.",
        "Escalade aujourd'hui ? Elle remplace la course. Le test de max reps passe au mardi 1er décembre."
      ]}
    ],

    /* ------ Semaine 20 — Phase 5 : TESTS DE DÉPART du bloc street (max reps décalé au mardi : escalade le 29) ------ */
    [
      { "day": 0, "type": "course", "title": "Course — 35 min avec accélérations (avancée au lundi)", "ex": [
        "15 min facile · 6 x 1 min vite / 1 min lent · 8 min facile",
        "Vite = allure 5 km, pas un sprint. Pas de tractions aujourd'hui : le test est demain."
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "test", "title": "TEST 1/3 — max reps tractions (décalé au mardi)", "ex": [
        "Escalade dimanche 29 : 48 h pour les avant-bras avant le test.",
        "Échauffement complet, puis 2 séries de 5 faciles, 3 min de repos",
        "1) MAX REPS tractions PDC — UNE série, menton au-dessus de la barre, bras tendus en bas",
        "Record : 23 (16 septembre). Le chiffre → « 📈 Ma progression » le jour même.",
        "2) 15 min de repos, puis développé incliné haltères 3x8 à RPE 8 — coude vert",
        "3) Face pulls 2x15 + coiffe 2x10",
        "Pas de muscle-up aujourd'hui : il a son test samedi."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Footing facile — 5 km (optionnel)", "ex": [
        "5 km facile, ou repos. Pas de pyramide cette semaine : les tests passent avant."
      ]},
      { "day": 4, "type": "test", "title": "TEST 2/3 — chrono full body, puis jambes", "ex": [
        "Adducteur : une gêne aux fentes → elles sautent, note-le.",
        "1) Mobilité 5 min + 1 tour du circuit tranquille, puis 3 min de repos",
        "2) CHRONO : 4 tours d'affilée, sans pause imposée",
        "Un tour : 250 m rameur · 20 wall balls @6 kg · 20 m fentes @20 kg · 40 m farmers @2x24 kg · 10 burpee broad jumps",
        "Temps total dans le commentaire de la séance. Note le matériel : le 22 janvier refait le même circuit.",
        "3) Squat barre 3x6 @70 kg — calibrage, 2 reps en réserve",
        "4) Fentes bulgares 2x8/jambe @20 kg"
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "test", "title": "TEST 3/3 — muscle-up, claquée & 1RM lesté", "ex": [
        "Échauffement + hollow 2x20 s + 2 MU singles faciles, puis 4 min de repos",
        "1) MUSCLE-UP — série max en forme constante. 2 essais, 5 min entre. Record : 3 (18 septembre).",
        "Arrêt à la rep où le kick augmente, ou où les bras passent l'un après l'autre.",
        "2) TRACTION CLAQUÉE — 3 essais, 2 min entre, rattrape bras fléchis. Les mains décollent ? Elles claquent ?",
        "3) Filme une traction explosive de profil : jusqu'où monte la barre (menton, poitrine, sternum) ?",
        "4) 1RM LESTÉ tractions — record : 47,5 kg (16 octobre). Magnésie : le 2/11, les doigts ont glissé.",
        "Montée 3 @15 · 2 @25 · 1 @35 · 1 @40 kg, puis +2,5 kg, 4 min entre. Arrêt au 2e échec.",
        "Après le MU, pas en ouverture : le 23 janvier refait le même ordre.",
        "MU, claquées et 1RM → « 📈 Ma progression » (0 si aucune claquée)."
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "Course en groupe — facile", "ex": [
        "Allure du groupe, distance libre. Pas d'objectif chrono."
      ]}
    ],

    /* ------ Semaine 21 — Phase 5 (charges écrites sur les derniers chiffres connus, à recaler au bilan S20) ------ */
    [
      { "day": 0, "type": "explo", "title": "SALLE 1 — explosivité & force (lundi midi)", "ex": [
        "Chaque rep à vitesse max. Une rep qui ralentit = fin de la série.",
        "1) Face pulls 2x15 + coiffe 2x10 — en échauffement",
        "2) Hollow 2x20 s, puis MUSCLE-UP 6 singles ↘, un toutes les 90 s — S20 : 1 seul jeudi 3, fatigué. Les 6 propres ? La S22 garde ses séries de 2.",
        "3) Négatifs de muscle-up 3 x 1 : départ en appui, descente en 5 s",
        "4) Tractions lâcher de barre 5 x 3, 2 min — les mains décollent en haut, rattrape bras fléchis",
        "5) FORCE — TOP SET 1x3 @35 kg (RPE 8, rapide ? 37,5), 4 min, puis BACK-OFF 3x5 @27,5 kg, 3 min. 20 s après le top set : 3 explosives PDC.",
        "6) Développé incliné haltères 3x8 à RPE 8 — coude vert"
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "jambes", "title": "HYROX — lundi soir ou mardi (course + stations)", "ex": [
        "REMPLACE la course du mardi, ne s'y ajoute pas.",
        "1) Échauffement : 10 min de footing facile + mobilité hanches 3 min",
        "2) 4 tours, sans pause imposée : 1 km de course à ~4:50/km · 500 m SkiErg · 15 kettlebell swings @24 kg · 10 pompes",
        "Pas de tapis ? 1 km de rameur à la place. Pas de SkiErg ? 20 sit-ups.",
        "Lundi soir : toujours APRÈS la salle du midi, et jamais lundi + mardi.",
        "Allure régulière d'un tour à l'autre : le 4e km pas plus lent que le 1er de plus de 10 s.",
        "Pas de fentes ni de wall balls : vendredi les a, et les jambes doivent arriver fraîches au squat.",
        "3) Temps total dans le commentaire, avec le matériel utilisé."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "volume", "title": "Optionnel — pyramide légère OU footing", "ex": [
        "Pyramide 1 → 8 → 1 (64 reps), loin de l'échec",
        "OU footing 5 km facile. Un seul des deux, ou rien si la journée a été longue."
      ]},
      { "day": 4, "type": "jambes", "title": "SALLE 2 — full body hyrox, focus jambes", "ex": [
        "Adducteur : une gêne aux fentes → elles sautent, note-le.",
        "1) Mobilité hanches/chevilles 5 min + gainage 2x40 s",
        "2) Squat barre 4x6 @75 kg ↗",
        "3) Fentes bulgares 3x8/jambe @20 kg",
        "4) Soulevé de terre roumain 3x8 @70 kg — avec sangles, la prise sert demain",
        "5) CIRCUIT 4 tours, 2 min entre : 250 m rameur · 20 wall balls · 20 m fentes lestées · 40 m farmers · 10 burpee broad jumps"
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "volume", "title": "SALLE 3 — volume tractions (EMOM)", "ex": [
        "1) EMOM TRACTIONS 10 min : 8 reps/min, minute 10 en série libre",
        "Une minute ratée : -1 rep et tu finis. Note la minute.",
        "2) Dips lestés 4x6 @35 kg",
        "3) Rowing horizontal 4x10 @68 kg, prise serrée",
        "4) Relevés de jambes suspendu 3x10"
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "Course en groupe — facile", "ex": [
        "Allure du groupe, distance libre. Pas d'objectif chrono."
      ]}
    ],

    /* ------ Semaine 22 — Phase 5 ------ */
    [
      { "day": 0, "type": "explo", "title": "SALLE 1 — explosivité & force ↗", "ex": [
        "Chaque rep à vitesse max. Une rep qui ralentit = fin de la série.",
        "1) Face pulls 2x15 + coiffe 2x10 — en échauffement",
        "2) Hollow 2x20 s, puis MUSCLE-UP 6 x 2 ↗, 2 min de repos — objet serré entre les genoux",
        "3) Négatifs de muscle-up 3 x 1, descente en 5 s",
        "4) Tractions lâcher de barre 5 x 3 ↗ — lâche plus haut, rattrape bras fléchis",
        "5) FORCE — TOP SET 1x3 @37,5 kg ↗ (RPE 8-9), 4 min, puis BACK-OFF 3x5 @30 kg ↗, 3 min. 20 s après le top set : 3 explosives PDC.",
        "6) Développé incliné haltères 3x8 à RPE 8 — coude vert"
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "jambes", "title": "HYROX — lundi soir ou mardi ↗", "ex": [
        "REMPLACE la course de la semaine, ne s'y ajoute pas.",
        "1) 10 min de footing facile + mobilité hanches 3 min",
        "2) 4 tours : 1 km à ~4:50/km · 500 m SkiErg · 20 kettlebell swings @24 kg ↗ · 10 pompes",
        "Même matériel que la S21 : compare ton temps.",
        "Pas de tapis ? 1 km de rameur. Pas de SkiErg ? 20 sit-ups.",
        "Lundi soir : toujours APRÈS la salle du midi, et jamais lundi + mardi.",
        "Temps total et matériel dans le commentaire."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "volume", "title": "Optionnel — pyramide légère OU footing", "ex": [
        "Pyramide 1 → 8 → 1 (64 reps), loin de l'échec",
        "OU footing 5 km facile. Un seul des deux, ou rien si la journée a été longue."
      ]},
      { "day": 4, "type": "jambes", "title": "SALLE 2 — full body hyrox, focus jambes ↗", "ex": [
        "1) Mobilité hanches/chevilles 5 min + gainage 2x40 s",
        "2) Squat barre 4x6 @80 kg ↗",
        "3) Fentes bulgares 3x8/jambe @22 kg ↗",
        "4) Soulevé de terre roumain 3x8 @75 kg ↗ — avec sangles",
        "5) CIRCUIT 5 tours ↗, 2 min entre : 250 m rameur · 20 wall balls · 20 m fentes lestées · 40 m farmers · 10 burpee broad jumps"
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "volume", "title": "SALLE 3 — volume tractions ↗", "ex": [
        "1) EMOM TRACTIONS 12 min ↗ : 8 reps/min, minute 12 en série libre",
        "Une minute ratée : -1 rep et tu finis. Note la minute.",
        "2) Dips lestés 4x5 @37,5 kg ↗",
        "3) Rowing horizontal 4x10 @68 kg, prise serrée",
        "4) Relevés de jambes suspendu 3x10"
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "Course en groupe — facile", "ex": [
        "Allure du groupe, distance libre. Pas d'objectif chrono."
      ]}
    ],

    /* ------ Semaine 23 — Phase 5 (Noël le vendredi 25) ------ */
    [
      { "day": 0, "type": "explo", "title": "SALLE 1 — premières claquées ↗", "ex": [
        "Chaque rep à vitesse max. Une rep qui ralentit = fin de la série.",
        "1) Face pulls 2x15 + coiffe 2x10 — en échauffement",
        "2) Hollow 2x20 s, puis MUSCLE-UP 4 x 3 ↗, 2 min 30 — une série de 3 casse ? Finis en 2.",
        "3) Négatifs de muscle-up 3 x 1, descente en 5 s",
        "4) TRACTIONS CLAQUÉES 6 x 1 ↗, 90 s — rattrape bras fléchis",
        "Lâcher de barre pas encore propre ? Reste en 5 x 3 : les claquées attendront.",
        "5) FORCE — TOP SET 1x3 @40 kg ↗ (37,5 si la S22 était à RPE 9+), 4 min, puis BACK-OFF 3x5 @32,5 kg ↗, 3 min. 20 s après le top set : 3 explosives PDC.",
        "6) Développé incliné haltères 3x8 à RPE 8 — coude vert"
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "jambes", "title": "HYROX — lundi soir ou mardi ↗", "ex": [
        "REMPLACE la course de la semaine, ne s'y ajoute pas.",
        "1) 10 min de footing facile + mobilité hanches 3 min",
        "2) 5 tours ↗ : 1 km à ~4:50/km · 500 m SkiErg · 20 kettlebell swings @24 kg · 10 pompes",
        "Le 5e km pas plus lent que le 1er de plus de 10 s.",
        "Pas de tapis ? 1 km de rameur. Pas de SkiErg ? 20 sit-ups.",
        "Lundi soir : toujours APRÈS la salle du midi, et jamais lundi + mardi.",
        "Temps total et matériel dans le commentaire."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "volume", "title": "Optionnel — pyramide légère OU footing", "ex": [
        "Pyramide 1 → 8 → 1 (64 reps), loin de l'échec",
        "OU footing 5 km facile. Un seul des deux, ou rien si la journée a été longue."
      ]},
      { "day": 4, "type": "jambes", "title": "SALLE 2 — full body hyrox, focus jambes ↗", "ex": [
        "Vendredi 25 = Noël : salle fermée → décale la séance dans le carnet.",
        "1) Mobilité hanches/chevilles 5 min + gainage 2x40 s",
        "2) Squat barre 4x5 @85 kg ↗",
        "3) Fentes bulgares 3x8/jambe @22 kg",
        "4) Soulevé de terre roumain 3x8 @75 kg — avec sangles",
        "5) CIRCUIT 5 tours, 90 s entre ↗ : 250 m rameur · 20 wall balls · 20 m fentes lestées · 40 m farmers · 10 burpee broad jumps"
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "volume", "title": "SALLE 3 — volume tractions ↗", "ex": [
        "1) EMOM TRACTIONS 10 min : 9 reps/min ↗, minute 10 en série libre",
        "Une minute ratée : -1 rep et tu finis. Note la minute.",
        "2) Dips lestés 4x6 @37,5 kg ↗",
        "3) Rowing horizontal 4x10 @68 kg, prise serrée",
        "4) Relevés de jambes suspendu 3x10"
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "Course en groupe — facile", "ex": [
        "Allure du groupe, distance libre. Pas d'objectif chrono."
      ]}
    ],

    /* ------ Semaine 24 — Phase 5 (DÉCHARGE pendant les fêtes — jour de l'an le vendredi 1er) ------ */
    [
      { "day": 0, "type": "deload", "title": "SALLE 1 — décharge (45 min)", "ex": [
        "Volume divisé par deux, vitesse intacte. Aucune série dure.",
        "1) Face pulls 2x15",
        "2) Hollow 2x20 s, puis MUSCLE-UP 4 singles ↘, 2 min",
        "3) Tractions claquées 4 x 1 ↘ (ou lâcher de barre 3 x 2)",
        "4) Tractions lestées 3x3 @25 kg ↘ — pas de contraste",
        "5) Développé incliné haltères 2x8 ↘"
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "jambes", "title": "HYROX léger — lundi soir ou mardi ↘ (décharge)", "ex": [
        "Décharge : aucune minute dure.",
        "1) 10 min de footing facile",
        "2) 2 tours tranquilles ↘ : 1 km facile · 500 m SkiErg · 15 swings @24 kg · 10 pompes",
        "Envie de rien ? 30 min de footing facile à la place.",
        "Pas de tapis ? 1 km de rameur. Pas de SkiErg ? 20 sit-ups.",
        "Lundi soir : toujours APRÈS la salle du midi, et jamais lundi + mardi.",
        "Temps total et matériel dans le commentaire."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Footing facile — 5 km (optionnel)", "ex": [
        "5 km facile, ou repos. Pas de pyramide cette semaine."
      ]},
      { "day": 4, "type": "deload", "title": "SALLE 2 — décharge", "ex": [
        "Vendredi 1er janvier : salle fermée → décale la séance dans le carnet.",
        "1) Mobilité 10 min + gainage 2x40 s",
        "2) Squat barre 3x5 @70 kg ↘",
        "3) CIRCUIT 3 tours ↘, sans chrono : 250 m rameur · 20 wall balls · 20 m fentes lestées · 40 m farmers · 10 burpee broad jumps"
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "deload", "title": "SALLE 3 — décharge", "ex": [
        "1) EMOM TRACTIONS 8 min : 6 reps/min ↘, pas de série libre",
        "2) Dips lestés 3x5 @30 kg ↘"
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "Course en groupe — facile", "ex": [
        "Allure du groupe, distance libre. Pas d'objectif chrono."
      ]}
    ],

    /* ------ Semaine 25 — Phase 5 (PIC du bloc) ------ */
    [
      { "day": 0, "type": "explo", "title": "SALLE 1 — explosivité & force ↗ (pic)", "ex": [
        "Chaque rep à vitesse max. Une rep qui ralentit = fin de la série.",
        "1) Face pulls 2x15 + coiffe 2x10 — en échauffement",
        "2) Hollow 2x20 s, puis MUSCLE-UP 5 x 3 ↗, 2 min 30 — objet serré entre les genoux",
        "3) Négatifs de muscle-up 3 x 1, descente en 5 s",
        "4) TRACTIONS CLAQUÉES 4 x 2 ↗, 2 min — rattrape bras fléchis",
        "5) FORCE — TOP SET 1x2 @42,5 kg ↗, jamais d'échec, 4 min, puis BACK-OFF 3x3 @35 kg, 3 min. 20 s après le top set : 3 explosives PDC.",
        "6) Développé incliné haltères 3x8 à RPE 8 — coude vert"
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "jambes", "title": "HYROX — lundi soir ou mardi ↗ (pic)", "ex": [
        "REMPLACE la course de la semaine, ne s'y ajoute pas.",
        "1) 10 min de footing facile + mobilité hanches 3 min",
        "2) 5 tours : 1 km à ~4:40/km ↗ · 500 m SkiErg · 20 kettlebell swings @24 kg · 10 pompes",
        "Dernière grosse séance hyrox avant le chrono du 22 janvier.",
        "Pas de tapis ? 1 km de rameur. Pas de SkiErg ? 20 sit-ups.",
        "Lundi soir : toujours APRÈS la salle du midi, et jamais lundi + mardi.",
        "Temps total et matériel dans le commentaire."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "volume", "title": "Optionnel — pyramide légère OU footing", "ex": [
        "Pyramide 1 → 8 → 1 (64 reps), loin de l'échec",
        "OU footing 5 km facile. Un seul des deux, ou rien si la journée a été longue."
      ]},
      { "day": 4, "type": "jambes", "title": "SALLE 2 — full body hyrox, focus jambes ↗ (pic)", "ex": [
        "1) Mobilité hanches/chevilles 5 min + gainage 2x40 s",
        "2) Squat barre 4x5 @87,5 kg ↗",
        "3) Fentes bulgares 3x8/jambe @24 kg ↗",
        "4) Soulevé de terre roumain 3x8 @80 kg ↗ — avec sangles",
        "5) CIRCUIT 5 tours, 90 s entre : 250 m rameur · 20 wall balls · 20 m fentes lestées · 40 m farmers · 10 burpee broad jumps"
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "volume", "title": "SALLE 3 — volume tractions ↗ (pic)", "ex": [
        "1) EMOM TRACTIONS 12 min : 9 reps/min ↗, minute 12 en série libre (~108 reps)",
        "Une minute ratée : -1 rep et tu finis. Note la minute.",
        "2) Dips lestés 4x5 @40 kg ↗",
        "3) Rowing horizontal 4x10 @68 kg, prise serrée",
        "4) Relevés de jambes suspendu 3x10"
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "Course en groupe — facile", "ex": [
        "Allure du groupe, distance libre. Pas d'objectif chrono."
      ]}
    ],

    /* ------ Semaine 26 — Phase 5 (affûtage avant les tests) ------ */
    [
      { "day": 0, "type": "explo", "title": "SALLE 1 — explosivité ↘ (affûtage)", "ex": [
        "Dernière séance explosive avant les tests : moins de séries, même vitesse.",
        "1) Face pulls 2x15 + coiffe 2x10 — en échauffement",
        "2) Hollow 2x20 s, puis MUSCLE-UP 3 x 3 ↘, 2 min 30",
        "3) TRACTIONS CLAQUÉES 3 x 2 ↘, 2 min — rattrape bras fléchis",
        "4) FORCE — 3 singles @40 kg, repos 3 min. Rapides, aucun grind, pas de contraste.",
        "5) Développé incliné haltères 2x8 ↘"
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "jambes", "title": "HYROX — lundi soir ou mardi ↘ (affûtage)", "ex": [
        "Moins de tours, même allure : le chrono du 22 janvier arrive.",
        "1) 10 min de footing facile + mobilité hanches 3 min",
        "2) 3 tours ↘ : 1 km à ~4:40/km · 500 m SkiErg · 15 swings @24 kg · 10 pompes",
        "Pas de tapis ? 1 km de rameur. Pas de SkiErg ? 20 sit-ups.",
        "Lundi soir : toujours APRÈS la salle du midi, et jamais lundi + mardi.",
        "Temps total et matériel dans le commentaire."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Footing facile — 5 km (optionnel)", "ex": [
        "5 km facile, ou repos. Pas de pyramide : le max reps est lundi."
      ]},
      { "day": 4, "type": "jambes", "title": "SALLE 2 — jambes ↗, circuit ↘", "ex": [
        "1) Mobilité hanches/chevilles 5 min + gainage 2x40 s",
        "2) Squat barre 3x4 @90 kg ↗",
        "3) Fentes bulgares 2x8/jambe @24 kg ↘",
        "4) CIRCUIT 3 tours ↘, sans chrono : 250 m rameur · 20 wall balls · 20 m fentes lestées · 40 m farmers · 10 burpee broad jumps",
        "Le chrono, c'est vendredi prochain."
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "volume", "title": "SALLE 3 — volume ↘ (affûtage)", "ex": [
        "1) EMOM TRACTIONS 8 min : 7 reps/min ↘, pas de série libre",
        "2) Dips lestés 3x5 @37,5 kg ↘",
        "Pas de rowing : le max reps est dans 48 h."
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "Course en groupe — facile", "ex": [
        "Allure du groupe, distance libre. Pas d'objectif chrono."
      ]}
    ],

    /* ------ Semaine 27 — Phase 5 : TESTS FINAUX du bloc street ------ */
    [
      { "day": 0, "type": "test", "title": "TEST FINAL 1/3 — max reps tractions (lundi midi)", "ex": [
        "Échauffement complet, puis 2 séries de 5 faciles, 3 min de repos",
        "1) MAX REPS tractions PDC — UNE série, même standard que le 1er décembre. Cible : 30.",
        "Le chiffre → « 📈 Ma progression » le jour même.",
        "2) 15 min de repos, puis développé incliné haltères 3x8 à RPE 8 — coude vert",
        "3) Face pulls 2x15 + coiffe 2x10"
      ]},
      { "day": 0, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 1, "type": "course", "title": "Footing — 30 min facile", "ex": [
        "30 min facile + 4 lignes droites de 20 s."
      ]},
      { "day": 1, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 2, "type": "cours", "title": "Cours — 19h30-22h30 (sur site)", "ex": [
        "Trois heures de cours sur site — jour de repos, aucun entraînement."
      ]},
      { "day": 3, "type": "course", "title": "Footing facile — 5 km (optionnel)", "ex": [
        "5 km facile, ou repos. Pas de tractions : deux tests arrivent."
      ]},
      { "day": 4, "type": "test", "title": "TEST FINAL 2/3 — chrono full body, puis jambes", "ex": [
        "1) Mobilité 5 min + 1 tour du circuit tranquille, puis 3 min de repos",
        "2) CHRONO : 4 tours d'affilée, même circuit et même matériel que le 4 décembre",
        "Un tour : 250 m rameur · 20 wall balls @6 kg · 20 m fentes @20 kg · 40 m farmers @2x24 kg · 10 burpee broad jumps",
        "Temps total dans le commentaire. Le chrono du 4 décembre est à battre.",
        "3) Squat barre 3x5 @80 kg",
        "4) Fentes bulgares 2x8/jambe @22 kg"
      ]},
      { "day": 4, "type": "revisions", "title": "Révisions — soir", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 5, "type": "test", "title": "TEST FINAL 3/3 — muscle-up, claquée & 1RM lesté", "ex": [
        "Échauffement + hollow 2x20 s + 2 MU singles faciles, puis 4 min de repos",
        "1) MUSCLE-UP — série max en forme constante, 2 essais. Cible : 5 d'affilée, sans kick.",
        "2) TRACTIONS CLAQUÉES — série max, 2 essais, rattrape bras fléchis. Cible : 3 d'affilée.",
        "3) Filme une traction explosive de profil et compare avec la vidéo du 5 décembre",
        "4) 1RM LESTÉ tractions — même ordre que le 5 décembre, magnésie. Cible : 50 kg.",
        "Montée 3 @15 · 2 @25 · 1 @35 · 1 @40 kg, puis +2,5 kg, 4 min entre. Arrêt au 2e échec.",
        "MU, claquées et 1RM → « 📈 Ma progression »."
      ]},
      { "day": 5, "type": "revisions", "title": "Révisions — week-end", "ex": [
        "Bloc de révisions — note ce que tu as bossé."
      ]},
      { "day": 6, "type": "course", "title": "Course en groupe — facile", "ex": [
        "Allure du groupe, distance libre. Pas d'objectif chrono.",
        "Fin du bloc : exporte le bilan (« 📤 Export bilan pour relecture »), il servira à écrire la suite."
      ]}
    ]
  ]
};
