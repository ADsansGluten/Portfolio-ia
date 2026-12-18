/**
 * ============================================================
 *  CONTENU DU SITE — le seul fichier à modifier pour tes textes
 * ============================================================
 *  - Tout ce qui est marqué [À COMPLÉTER] est une info que tu ne m'as pas donnée.
 *  - Les textes dynamiques (projets, parcours, compétences, terminal) vivent ici.
 *  - i18n : `fr` est complet. Copie la structure dans `en` pour ajouter l'anglais ;
 *    toute clé absente de `en` retombe automatiquement sur `fr`.
 */

import { isEn } from '../utils/i18n.js';
import { EN_DATA } from './en.js';

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/adrien-lavigne-93197a381/',
  github: 'https://github.com/ADsansGluten',
  email: 'adrien.lavigne@ynov.com',
  cv: 'cv-adrien-lavigne.pdf', // [À COMPLÉTER] dépose ton CV dans /public avec ce nom
  // [À COMPLÉTER] crée un formulaire sur formspree.io puis colle l'URL ici (ex: https://formspree.io/f/xxxxxxx)
  formEndpoint: 'https://formspree.io/f/mzeegbbp',
};

/** Compétences : level = niveau annoncé dans ton CV / tes messages. Rien d'inventé. */
export const SKILLS = {
  categories: {
    ai: { label: 'IA / ML', angle: -2.2 },
    data: { label: 'Data', angle: -0.6 },
    dev: { label: 'Dev', angle: 0.7 },
    infra: { label: 'Cyber / Infra', angle: 2.0 },
    tools: { label: 'Outils', angle: 3.1 },
  },
  nodes: [
    { id: 'llm', label: 'LLM & prompts', cat: 'ai', level: 'en apprentissage', projects: ['recrutia'] },
    { id: 'biais', label: 'Biais algorithmiques', cat: 'ai', level: 'sensibilisation (projet RecrutIA)', projects: ['recrutia'] },
    { id: 'algo', label: 'Algorithmique', cat: 'data', level: 'débutant', projects: [] },
    { id: 'excel', label: 'Excel', cat: 'data', level: 'intermédiaire', projects: [] },
    { id: 'backtest', label: 'Back-testing (XAUUSD)', cat: 'data', level: 'pratique personnelle', projects: [] },
    { id: 'html', label: 'HTML / CSS', cat: 'dev', level: 'débutant', projects: ['recrutia', 'portfolio'] },
    { id: 'js', label: 'JavaScript', cat: 'dev', level: 'débutant', projects: ['recrutia', 'portfolio'] },
    { id: 'go', label: 'Go', cat: 'dev', level: 'débutant', projects: ['projet-red-ybot'] },
    { id: 'git', label: 'Git / GitHub', cat: 'dev', level: 'en pratique', projects: ['recrutia', 'shieldwall', 'portfolio', 'projet-red-ybot', 'briefing-aws'] },
    { id: 'aws', label: 'AWS (Lambda, S3, SES)', cat: 'infra', level: 'en pratique (briefing finance)', projects: ['briefing-aws'] },
    { id: 'bedrock', label: 'Amazon Bedrock', cat: 'ai', level: 'en apprentissage', projects: ['briefing-aws'] },
    { id: 'ad', label: 'Active Directory', cat: 'infra', level: 'en cours (Shieldwall)', projects: ['shieldwall'] },
    { id: 'vmware', label: 'VMware Workstation', cat: 'infra', level: 'en pratique (Shieldwall, poste Windows 11)', projects: ['shieldwall', 'windows-hardening'] },
    { id: 'win11', label: 'Windows 11 (administration)', cat: 'infra', level: 'en pratique (poste sécurisé)', projects: ['windows-hardening'] },
    { id: 'powershell', label: 'PowerShell', cat: 'infra', level: 'en pratique (administration, scripts)', projects: ['windows-hardening'] },
    { id: 'ntfs', label: 'Permissions NTFS / UAC', cat: 'infra', level: 'en pratique (poste sécurisé)', projects: ['windows-hardening'] },
    { id: 'bitlocker', label: 'BitLocker / pare-feu', cat: 'infra', level: 'en pratique (poste sécurisé)', projects: ['windows-hardening'] },
    { id: 'ptracer', label: 'Packet Tracer / VLAN', cat: 'infra', level: 'en cours (Shieldwall)', projects: ['shieldwall'] },
    { id: 'canva', label: 'Canva', cat: 'tools', level: 'avancé', projects: [] },
    { id: 'office', label: 'Word / Excel', cat: 'tools', level: 'intermédiaire', projects: [] },
    { id: 'pix', label: 'Certification Pix', cat: 'tools', level: 'certifié', projects: [] },
    { id: 'claude', label: 'Claude (assistant IA)', cat: 'tools', level: 'usage quotidien', projects: ['portfolio'] },
  ],
};

export const PROJECTS = [
  {
    slug: 'windows-hardening',
    index: '01',
    title: 'Déployer et sécuriser un poste Windows 11',
    short: 'Poste Windows 11 sécurisé',
    kicker: 'Administration Windows · sécurité du poste · VMware',
    year: '2026',
    status: 'Terminé',
    summary:
      "D'une machine virtuelle Windows 11 vierge à un poste conforme : 19 points de sécurité, chacun prouvé par une capture commentée.",
    context:
      "Évaluation finale du module « Virtualisation et Administration Poste Client » (Bachelor 1, Ynov Sophia). Scénario : préparer le poste CTS-COM-03 de l'entreprise fictive Contoso pour un service commercial, dans une VM VMware.",
    problem:
      "Comment livrer un poste que l'on peut réellement défendre : droits limités par métier, traces des tentatives d'intrusion, disque chiffré, réseau fermé par défaut, et surtout une preuve vérifiable pour chaque réglage ?",
    solution:
      "Dossier C:\\Commercial protégé en NTFS (héritage coupé, contrôle total pour SYSTEM et Administrateurs, modification pour le groupe local commerciaux). Comptes standard séparés d'un compte administrateur : le contrôle de compte d'utilisateur (UAC) demande bien les identifiants. Pare-feu Windows actif sur les trois profils avec une règle de blocage Telnet, serveur web IIS installé en PowerShell avec une page d'intranet, audit des échecs d'ouverture de session (événement 4625) et chiffrement BitLocker de C: avec TPM et clé de récupération gardée hors de la VM.",
    result:
      "Checklist de conformité : 19 points sur 19 validés, avec un contrôle global refait après redémarrage : pare-feu en Block, IIS et Defender relancés seuls, BitLocker en FullyEncrypted, ACL inchangées. Un test de moindre privilège (accès refusé à un utilisateur hors groupe) et un échec de connexion volontaire visible dans les journaux complètent le dossier.",
    stack: ['Windows 11', 'VMware', 'NTFS / icacls', 'UAC', 'Pare-feu', 'IIS', 'Audit', 'BitLocker', 'PowerShell'],
    links: [{ label: 'Code, scripts et checklist', href: 'https://github.com/ADsansGluten/windows11-poste-securise' }],
    image: 'ybot/windows-hardening-cover.webp',
    imageCaption: 'le projet en une image : ACL, moindre privilège, UAC, intranet IIS, audit 4625 et BitLocker',
    imageAlt: 'Montage de captures PowerShell : permissions NTFS, accès refusé, invite UAC, intranet IIS, événement 4625 et BitLocker sur le poste CTS-COM-03',
    image2: 'ybot/windows-hardening-controle.webp',
    image2Caption: 'le contrôle global après redémarrage, commenté point par point',
    image2Alt: 'Contrôle après redémarrage : pare-feu en Block sur les trois profils, IIS et Defender démarrés, C: chiffré par BitLocker, ACL de C:\\Commercial inchangée',
    hue: 215,
  },
  {
    slug: 'briefing-aws',
    index: '02',
    title: 'Briefing finance quotidien',
    kicker: 'Cloud AWS · serverless · IA générative',
    year: '2026',
    status: 'En ligne',
    summary:
      "Chaque matin en semaine, un e-mail résume l'actualité financière : flux RSS publics, résumé en français par Amazon Bedrock, sources citées.",
    context:
      "Projet personnel lancé après mon badge AWS Educate (Introduction to Cloud 101), pour passer de la théorie à un vrai déploiement. J'ai configuré moi-même la console AWS, étape par étape, dans la région Europe (Irlande).",
    problem:
      "Suivre l'actualité financière prend du temps. Comment obtenir chaque matin un résumé fiable, avec ses sources, sans rien lancer à la main, pour des centimes par mois ?",
    solution:
      "EventBridge Scheduler déclenche à 7 h une fonction Lambda qui lit les flux RSS, écarte les articles sans information, puis demande à Amazon Bedrock (Nova 2 Lite) un résumé avec sources. La page est écrite dans S3 et l'e-mail part via SES. Une seconde Lambda (Function URL, rôle IAM limité à la lecture) sert la dernière version sur une page web publique. Une alarme CloudWatch prévient par SNS si la fonction échoue, et AWS Budgets surveille les coûts.",
    result:
      "Briefing automatique en semaine à 7 h, page publique, alerte en cas d'échec. Un filtre en code avant l'IA et un prompt cadré ont nettement amélioré la qualité (comparaison avant / après dans le dépôt). Guide complet en 11 étapes, avec captures, dans le README.",
    stack: ['AWS Lambda', 'Amazon Bedrock', 'EventBridge', 'S3', 'SES', 'SNS', 'CloudWatch', 'IAM', 'Python'],
    links: [{ label: 'Code, guide et captures', href: 'https://github.com/ADsansGluten/daily-finance-briefing-aws' }],
    image: 'ybot/aws-briefing-architecture.webp',
    imageCaption: "l'architecture serverless du briefing (AWS, Irlande)",
    imageAlt: "Schéma d'architecture AWS : flux RSS, EventBridge Scheduler, Lambda, Amazon Bedrock, SES, S3, SNS et CloudWatch",
    image2: 'ybot/aws-badge-cloud-101.webp',
    image2Caption: 'mon badge AWS Educate « Introduction to Cloud 101 », délivré le 4 novembre 2026',
    image2Alt: 'Badge AWS Educate Introduction to Cloud 101 décerné à Adrien Lavigne le 4 novembre 2026',
    hue: 35,
  },
  {
    slug: 'recrutia',
    index: '03',
    title: 'RecrutIA',
    kicker: 'Jeu narratif · HTML / CSS / JS',
    year: '2026',
    status: 'En ligne',
    summary:
      "Un mini-jeu de décisions de 15 pages où tu incarnes un·e data scientist qui entraîne une IA de tri de CV.",
    context:
      "Projet HTML/CSS réalisé à Ynov Campus. L'idée d'orienter le jeu vers l'entraînement d'un modèle de langage vient de moi, avec l'aide de mon mentor Firas.",
    problem:
      "Comment faire comprendre, sans jargon, qu'une IA de recrutement peut reproduire des biais si ses données d'entraînement sont biaisées ?",
    solution:
      "Des pages HTML/CSS connectées façon « livre dont vous êtes le héros » : chaque choix du joueur influence les données, donc le comportement de l'IA fictive de l'entreprise RecrutIA. Trois fins possibles. Deux thèmes : v1 clair avec bouton jour/nuit (petit script JS), v2 sombre « console de données ».",
    result:
      "Jeu publié sur GitHub Pages. Prochaine étape envisagée : un portage en Go, jouable dans le terminal.",
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    links: [
      { label: 'Jouer', href: 'https://adsansgluten.github.io/Jeu-LLM-Projet-HTML/' },
      { label: 'Code source', href: 'https://github.com/ADsansGluten/Jeu-LLM-Projet-HTML' },
    ],
    image: 'ybot/recrutia-shot.webp',
    imageCaption: "l'étape « Le jeu de données » (mode nuit)",
    imageAlt: "Capture de RecrutIA : l'étape Le jeu de données, avec un tableau de candidats et deux choix",
    hue: 268,
  },
  {
    slug: 'shieldwall',
    index: '04',
    title: 'Opération Shieldwall',
    kicker: 'Infra & cybersécurité · Ynov B1',
    year: '2026',
    status: 'En cours',
    summary:
      "Sécuriser l'infrastructure d'une PME fictive (Azuria) : annuaire, serveur de fichiers, segmentation réseau.",
    context:
      "Projet de cybersécurité du B1 Ynov, réalisé seul. Parcours A — Windows (Active Directory + serveur de fichiers).",
    problem:
      "Je partais sans connaissances en réseau : il fallait monter une infrastructure cohérente et la défendre (approche Blue Team).",
    solution:
      "Hyperviseur VMware Workstation pour la partie Windows, maquette Packet Tracer pour la segmentation (cœur de réseau, pare-feu, un switch par zone, VLAN). Dépôt GitHub privé structuré (docs, configs, scripts, preuves) et roadmap suivie case par case.",
    result: 'Projet en cours : je travaille actuellement sur la maquette.',
    stack: ['Active Directory', 'VMware Workstation', 'Packet Tracer', 'VLAN', 'GitHub'],
    links: [{ label: 'Dépôt privé — accès sur demande', href: '' }],
    hue: 200,
  },
  {
    slug: 'portfolio',
    index: '05',
    title: 'Ce portfolio',
    kicker: 'Creative dev · Vite · WebGL',
    year: '2026',
    status: 'En ligne',
    summary:
      "Le site que tu consultes : un champ d'embeddings WebGL, un terminal « Ask me anything » et beaucoup trop d'easter eggs.",
    context: "Conçu pour présenter mon parcours de reconversion vers l'IA et la data.",
    problem: 'Se démarquer avec un portfolio qui raconte le métier visé plutôt que de se contenter de le lister.',
    solution:
      "Vite + JavaScript natif, GSAP et Lenis pour le mouvement, Three.js pour le hero, canvas 2D pour le graphe de compétences. Réalisé avec l'aide de Claude.",
    result: 'Voir la section Contact pour me dire ce que tu en penses.',
    stack: ['Vite', 'JavaScript', 'GSAP', 'Three.js', 'Canvas 2D'],
    links: [{ label: 'Code source', href: 'https://github.com/ADsansGluten' }],
    hue: 285,
  },
  {
    slug: 'projet-red-ybot',
    play: 'ybot',
    image: 'ybot/ybot-shot.webp',
    imageCaption: 'un combat dans Mr Ybot',
    imageAlt: 'Capture du jeu Mr Ybot : un combat au tour par tour contre un Training Malware, dans le terminal',
    index: '06',
    title: 'Projet RED — Mr Ybot',
    kicker: 'Jeu en terminal · Go',
    year: '2026',
    status: 'Terminé',
    summary:
      "Un jeu de rôle en ligne de commande, thème cybersécurité : crée ton opérateur, équipe-le, fabrique du matériel et affronte des malwares au tour par tour.",
    context:
      "Projet final des 3 semaines d'Ymmersion à Ynov Sophia, en 1re année : un projet de développement réalisé en équipe de 3, le Projet RED. Ma part : le système de combat, les actions, les compétences et les ennemis. Le code est hébergé sur le GitHub d'un coéquipier (ItsForTheVibes).",
    problem:
      "Concevoir à trois, en trois semaines, un jeu complet jouable dans le terminal, inspiré du hacking et du cyberpunk.",
    solution:
      "Création d'opérateur avec affiliation et points de vie, inventaire (capacité 10, extensible), marchand en Ethereum, atelier de craft (Neural Visor, Firewall Jacket, Proxy Boots), compétences (Packet Punch, Zero-Day Blast), consommables et combat au tour par tour contre des malwares. Code découpé en packages : character, combat, economy, items, utils. Mon périmètre : le combat au tour par tour, les actions du joueur, les compétences (Packet Punch, Zero-Day Blast) et les ennemis (malwares avec leur propre comportement).",
    result: "Mr Ybot est jouable avec « go run . » (environ 1 500 lignes de Go). Une expérience qui m'a permis de mettre en pratique mes bases en programmation et de découvrir le travail en équipe sur un projet concret.",
    stack: ['Go', 'CLI', 'Git'],
    links: [{ label: 'Code source', href: 'https://github.com/ItsForTheVibes/Projet-Red-Mr-Ybot' }],
    hue: 150,
  },
];

/** Parcours, du plus récent au plus ancien. kind: study | work | intern | project */
/** Badges et certifications : « done » = obtenu, « wip » = en cours, « soon » = à venir (pas encore commencé). Les noms propres restent identiques en anglais. */
export const CERTS = [
  { title: 'AWS Partner : Cloud Economics Essentials', issuer: 'AWS Skill Builder', date: '26 nov. 2026', status: 'done', image: 'ybot/aws-cloud-economics.webp', imageAlt: 'Certificat de réussite AWS Partner : Cloud Economics Essentials (Français), décerné à Adrien Lavigne le 26 novembre 2026' },
  { title: 'Claude Code in Action', issuer: 'Claude Academy', date: '16 nov. 2026', status: 'done', href: 'https://academy.claude.com/verify/517ab702af0c60e3061f2c983f11a75a' },
  { title: 'Claude Code 101', issuer: 'Claude Academy', date: '14 nov. 2026', status: 'done', href: 'https://academy.claude.com/verify/e8d9c14470d21a366ed61327bb42b291' },
  { title: 'Claude 101', issuer: 'Claude Academy', date: '14 nov. 2026', status: 'done', href: 'https://academy.claude.com/verify/f5d03876f63d7222d5da19e352236b68' },
  { title: 'AWS Educate : Introduction to Cloud 101', issuer: 'Amazon Web Services', date: '4 nov. 2026', status: 'done', href: 'https://www.credly.com/badges/69e14a09-8d54-4f2c-ac82-ce54328f7d9f/linked_in_profile' },
  { title: 'Certification Pix', issuer: 'Pix', date: '', status: 'done' },
  { title: 'HTB CJCA : Certified Junior Cybersecurity Associate', issuer: 'Hack The Box Academy', date: 'Parcours Junior Cybersecurity Analyst', status: 'wip' },
  { title: 'Oracle OCI AI Foundations Associate', issuer: 'Oracle MyLearn', date: 'Examen 1Z0-1122-26', status: 'wip' },
  { title: 'Fortinet NSE 1', issuer: 'Fortinet Training Institute', date: '', status: 'soon' },
  { title: 'Fortinet NSE 2', issuer: 'Fortinet Training Institute', date: '', status: 'soon' },
  { title: 'Fortinet NSE 3', issuer: 'Fortinet Training Institute', date: '', status: 'soon' },
  { title: 'Building with the Claude API', issuer: 'Claude Academy', date: '', status: 'soon' },
  { title: 'Kaggle : Python', issuer: 'Kaggle Learn', date: '', status: 'soon' },
  { title: 'Kaggle : Intro to Machine Learning', issuer: 'Kaggle Learn', date: '', status: 'soon' },
];

export const TIMELINE = [
  { date: 'Nov 2026 – Janv 2027', kind: 'intern', title: 'Assistant Mentor IT', place: 'Ynov Campus — Sophia Antipolis', text: "Stage de mentorat : tutorat en peer-to-peer de la promotion précédente, conception de cours et animation de modules Cloud AWS." },
  { date: 'Nov 2026', kind: 'study', title: 'Badge AWS Educate — Introduction to Cloud 101', place: 'Amazon Web Services — Training Badge', text: "Bases du cloud AWS validées (4 novembre 2026), mises en pratique dans le projet Briefing finance quotidien." },
  { date: 'Sep 2026 →', kind: 'study', title: 'Bachelor 1 IA / Data', place: 'Ynov Campus Sophia — Sophia Antipolis', text: "Je rejoins le cursus Data Ingénieur / Développement IA. Mastère visé : Expert en intelligence artificielle." },
  { date: 'Oct 2025 – Sep 2026', kind: 'work', title: 'Social Media Video Creator', place: 'El Nacho — Station du Val Joly', text: "Média du restaurant pour optimiser le CTR ; prises de vue et montage vidéo pour les événements." },
  { date: 'Fév – Juin 2026', kind: 'work', title: 'Vendeur polyvalent (CDD)', place: 'MR.Bricolage / MY INVEST — Le Rouret', text: "Réapprovisionnement via le stock inter-franchisé, vente sur toute la surface, objectifs de CA." },
  { date: 'Sep 2025 – Juin 2026', kind: 'study', title: 'Licence 1 Droit', place: 'Paris 1 Panthéon-Sorbonne', text: "Une année de droit, sans la poursuivre, avant la réorientation vers l'IA et la data." },
  { date: 'Sep – Nov 2025', kind: 'work', title: 'Défourneur (intérim)', place: 'Maison Menissez — Maubeuge', text: "Responsable du défournement principal sur des commandes importantes (CROUS notamment), 5 fours rotatifs." },
  { date: 'Juil – Août 2025', kind: 'work', title: 'Barman / Cuisinier', place: 'Station du Val Joly — Camping', text: "Prise de commande, caisse, gestion de la salle ; cuisinier autonome dans un foodtruck." },
  { date: 'Fév 2024 – Juil 2025', kind: 'study', title: 'Baccalauréat Général (mention)', place: 'CNED — Rennes', text: "Spécialités Mathématiques et SES, option Mathématiques Expertes." },
  { date: 'Juil 2023', kind: 'intern', title: 'Stage en agence immobilière', place: 'HOME-IMMO — Antibes', text: 'Réalisation de deux rendez-vous pour une visite.' },
  { date: 'Juin 2023', kind: 'intern', title: 'Stage en gestion de patrimoine privé', place: 'Olifan Group — Cannes', text: "Accompagnement d'un rendez-vous client pour un nouveau produit structuré." },
  { date: 'Sep 2021 – Juin 2023', kind: 'work', title: 'Arbitre national UNSS / départemental FFBB', place: 'Basketball — Paris', text: "Application rigoureuse des règlements, gestion des situations conflictuelles pendant les matchs." },
];

/** Base de connaissances du terminal. `k` = mots-clés (sans accents, minuscules). */
export const KB = [
  { id: 'about', k: ['qui', 'about', 'presente', 'presentation', 'adrien', 'toi', 'profil'], a: "Adrien Lavigne. Étudiant en Bachelor 1 IA / Data à Ynov Campus Sophia depuis septembre 2026. Je viens du droit (Paris 1 Panthéon-Sorbonne) et je me reconvertis vers l'IA et la data. Mastère visé : Expert en intelligence artificielle." },
  { id: 'path', k: ['parcours', 'droit', 'reconversion', 'pourquoi', 'histoire', 'bac', 'cned'], a: "Bac général au CNED (maths expertes, SES, mention), puis une L1 de droit à Paris 1. Cette année, je me réoriente vers l'IA et la data, par vision d'avenir : je me suis projeté et j'ai estimé que c'était ce domaine qui correspondait à mon idéal." },
  { id: 'now', k: ['actuellement', 'currently', 'now', 'formation', 'etudes', 'ynov', 'ecole'], a: "En formation à Ynov Campus Sophia (B1 IA / Data). Je suis à la recherche d'un stage ou d'une alternance, et j'apprends en parallèle Go, le développement web et les bases de l'infrastructure sécurisée." },
  { id: 'skills', k: ['competences', 'skills', 'techno', 'stack', 'langage', 'savoir'], a: "Je suis encore en début de parcours, donc voici mon niveau réel : Canva (avancé), Word/Excel (intermédiaire), HTML/CSS, JavaScript, Go et algorithmique (débutant), Active Directory et réseau (en cours via Shieldwall). Pas de baratin : j'apprends vite et je le montre en projet." },
  { id: 'projects', k: ['projet', 'projets', 'projects', 'realise', 'portfolio', 'github', 'code'], a: "Cinq projets à voir : Briefing finance quotidien (cloud AWS, e-mail automatique chaque matin), RecrutIA (jeu narratif sur les biais d'une IA de tri de CV, en ligne), Opération Shieldwall (infra & cybersécurité, en cours), Projet RED – Mr Ybot (jeu en terminal en Go) et ce portfolio. Tape « aws », « recrutia » ou « shieldwall » pour le détail." },
  { id: 'windows', k: ['windows', 'windows 11', 'durcissement', 'hardening', 'bitlocker', 'uac', 'ntfs', 'iis', 'pare-feu', 'firewall', 'poste', 'vmware', 'audit', '4625'], a: "Projet « Déployer et sécuriser un poste Windows 11 » (Ynov B1) : une VM VMware transformée en poste conforme, 19 points de sécurité avec une preuve pour chacun : permissions NTFS par groupe, moindre privilège, UAC, pare-feu, IIS, audit des échecs de connexion (événement 4625) et BitLocker avec TPM." },
  { id: 'aws', k: ['aws', 'cloud', 'briefing', 'finance', 'bedrock', 'lambda', 'badge', 'educate', 'serverless'], a: "Badge AWS Educate « Introduction to Cloud 101 » obtenu le 4 novembre 2026, puis projet Briefing finance quotidien : chaque matin en semaine, une Lambda lit des flux RSS, Amazon Bedrock résume, et l'e-mail part via SES (EventBridge, S3, SNS et CloudWatch autour). Code et guide sur mon GitHub." },
  { id: 'badges', k: ['badge', 'badges', 'certif', 'certification', 'certifications', 'claude academy', 'pix', 'cjca', 'oracle'], a: "Obtenus : AWS Educate Cloud 101, AWS Partner Cloud Economics Essentials, trois badges Claude Academy (Claude 101, Claude Code 101, Claude Code in Action) et la certification Pix. En cours : HTB CJCA et Oracle OCI AI Foundations Associate." },
  { id: 'recrutia', k: ['recrutia', 'jeu', 'biais', 'game'], a: "RecrutIA : un jeu de 15 pages en HTML/CSS/JS où tu es data scientist et entraînes une IA de tri de CV. Trois fins, deux thèmes. Jouable sur GitHub Pages. Idée : montrer comment des données biaisées donnent une IA biaisée." },
  { id: 'shieldwall', k: ['shieldwall', 'cyber', 'cybersecurite', 'securite', 'azuria', 'reseau', 'infra', 'active', 'directory'], a: "Opération Shieldwall : projet B1 de cybersécurité, réalisé seul. Active Directory + serveur de fichiers sur VMware Workstation, maquette Packet Tracer avec VLAN. Je partais de zéro en réseau. Projet toujours en cours." },
  { id: 'exp', k: ['experience', 'experiences', 'travail', 'job', 'stage', 'stages', 'alternance'], a: "Expériences : création vidéo pour le restaurant El Nacho, vendeur CDD chez MR.Bricolage, défourneur en intérim, barman/cuisinier, arbitre national UNSS, et deux stages de découverte (immobilier à Antibes, gestion de patrimoine à Cannes)." },
  { id: 'lang', k: ['langue', 'langues', 'anglais', 'espagnol', 'francais'], a: "Français (natif), espagnol (B1+), anglais (B1-)." },
  { id: 'hobby', k: ['loisir', 'loisirs', 'hobby', 'interet', 'interets', 'echecs', 'sport', 'muscu', 'trading'], a: "Musculation, échecs (1400 elo), back-testing de trading sur XAUUSD, parfumerie et horlogerie." },
  { id: 'linkedin', k: ['linkedin', 'reseau social'], a: `Mon LinkedIn : ${LINKS.linkedin}` },
  { id: 'contact', k: ['contact', 'contacter', 'mail', 'email', 'joindre', 'recruter', 'embaucher'], a: `Le plus simple : ${LINKS.email} ou LinkedIn (${LINKS.linkedin}). Tu peux aussi utiliser le formulaire plus bas.` },
];

export const SUGGESTIONS = ['Qui es-tu ?', 'Tes projets', 'Tes compétences', 'Parcours', 'Contact'];

export const FALLBACK =
  "Je n'ai pas cette info dans ma base locale. Essaie : parcours, projets, compétences, contact, ou tape « help ».";

/* ───── Version anglaise : on superpose les traductions (par clé stable) aux données françaises ───── */
SKILLS.nodes.forEach((n) => { n.levelFr = n.level; }); // le calcul des niveaux s'appuie sur le français
PROJECTS.forEach((p) => { p.live = p.status === 'En ligne'; });

if (isEn) {
  const { projects, skills, timeline, kb, suggestions, fallback } = EN_DATA;
  Object.entries(skills.categories).forEach(([k, v]) => { SKILLS.categories[k].label = v; });
  SKILLS.nodes.forEach((n) => Object.assign(n, skills.nodes[n.id] || {}));
  PROJECTS.forEach((p) => {
    const { links, ...rest } = projects[p.slug] || {};
    Object.assign(p, rest);
    if (links) p.links.forEach((l, i) => { if (links[i]) l.label = links[i]; });
  });
  TIMELINE.forEach((t, i) => Object.assign(t, timeline[i] || {}));
  KB.forEach((item) => {
    const e = kb[item.id];
    if (!e) return;
    item.k = [...item.k, ...e.k];
    item.a = item.id === 'linkedin' ? `${e.a} ${LINKS.linkedin}`
      : item.id === 'contact' ? `${e.a} ${LINKS.email} or LinkedIn (${LINKS.linkedin}). You can also use the form below.`
      : e.a;
  });
  SUGGESTIONS.splice(0, SUGGESTIONS.length, ...suggestions);
}
export const FALLBACK_TEXT = isEn ? EN_DATA.fallback : FALLBACK;

