// Toute l'information du portfolio vit ici. Les pages lisent ce fichier.

export const site = {
  name: 'Mohamed Trabelsi',
  role: 'Étudiant en cybersécurité & informatique de gestion',
  location: 'Manouba, Tunisie',
  email: 'mtrabelsi729@gmail.com',
  github: 'https://github.com/Dmmc762',
  githubHandle: 'Dmmc762',
  phone: '+216 95 936 127',
  phoneHref: '+21695936127',
  address: '1114 El Battan, Manouba',
  available: true,
  mobility: 'Permis B · véhicule personnel',
  intro:
    'Polyvalent, rigoureux et ponctuel, je suis étudiant en informatique de gestion et titulaire de dix certifications en cybersécurité — Red Team, Purple Team, Python et prévention de la fraude. Disponible immédiatement.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Dmmc762' },
    { label: 'E-mail', href: 'mailto:mtrabelsi729@gmail.com' },
    { label: 'Téléphone', href: 'tel:+21695936127' },
  ],
  stats: [
    { value: '10', label: 'certifications' },
    { value: '6', label: 'domaines techniques' },
    { value: '3', label: 'langues parlées' },
  ],
  marquee: [
    'Red Team',
    'Purple Team',
    'Active Directory',
    'AV/EDR Evasion',
    'Développement C2',
    'Noyau Linux',
    'Python',
    'Prévention de la fraude',
  ],
}

export interface Certification {
  title: string
  org: string
  date: string
  id?: string
  summary: string
  tags: string[]
}

export const certifications: Certification[] = [
  {
    title: 'Certified Online Fraud Prevention Specialist (COFPS)',
    org: 'Hack & Fix Academy',
    date: '11 oct. 2026',
    id: '2211-3284-5345-5509',
    summary:
      'Détection et prévention de la fraude en ligne : typologies d’attaques, analyse de signaux faibles et bonnes pratiques de protection.',
    tags: ['Prévention fraude', 'Analyse'],
  },
  {
    title: 'Linux Kernel Programming and Rootkits',
    org: 'Red Team Leaders',
    date: '1 mars 2026',
    summary:
      'Programmation noyau Linux et développement de rootkits : modules, appels système, discrétion et persistance.',
    tags: ['Linux', 'Kernel', 'Rootkits'],
  },
  {
    title: 'Introduction to Python for Defensive Security',
    org: 'Red Team Leaders',
    date: '15 févr. 2026',
    summary:
      'Automatisation en Python au service de la défense : scripts de collecte, d’analyse et de surveillance.',
    tags: ['Python', 'Défense'],
  },
  {
    title: 'Introduction to Offensive Security with AI',
    org: 'Red Team Leaders',
    date: '15 févr. 2026',
    summary:
      'Usage de l’intelligence artificielle dans les opérations offensives : reconnaissance, génération d’outils et aide à la décision.',
    tags: ['IA', 'Offensive'],
  },
  {
    title: 'Purple Team Active Directory and AzureAD v1',
    org: 'Red Team Leaders',
    date: '8 févr. 2026',
    summary:
      'Attaque et défense des environnements Active Directory et Azure AD, du point de vue purple team : chemins d’attaque, détection, durcissement.',
    tags: ['Active Directory', 'Azure AD'],
  },
  {
    title: 'Advanced C2 Development',
    org: 'Red Team Leaders',
    date: '18 janv. 2026',
    summary:
      'Conception de serveurs de commande et contrôle avancés : canaux de communication, gestion des opérateurs et des implants.',
    tags: ['C2', 'Red Team'],
  },
  {
    title: 'Cyber Security Architecture v1',
    org: 'Red Team Leaders',
    date: '18 janv. 2026',
    summary:
      'Architecture de sécurité : segmentation, défense en profondeur et conception de systèmes résilients.',
    tags: ['Architecture', 'Défense'],
  },
  {
    title: 'Python Coding with Minecraft for Kids',
    org: 'Red Team Leaders',
    date: '18 janv. 2026',
    summary:
      'Initiation au code en Python par le jeu : pédagogie, logique de programmation et premiers programmes.',
    tags: ['Python', 'Pédagogie'],
  },
  {
    title: 'AV/EDR Evasion Practical Techniques',
    org: 'Red Team Leaders',
    date: '4 janv. 2026',
    summary:
      'Techniques pratiques d’évasion des antivirus et EDR : comportements détectés, contournement et discrétion.',
    tags: ['Évasion', 'EDR'],
  },
  {
    title: 'Cybersecurity Career Starter Certification (CCSC)',
    org: 'Hack & Fix Academy',
    date: '28 déc. 2025',
    id: '3444-4933-3363-2179',
    summary:
      'Fondamentaux du métier : panorama des menaces, hygiène numérique et premiers pas en sécurité offensive et défensive.',
    tags: ['Fondamentaux'],
  },
]

export const skills = [
  {
    title: 'Red Team & évasion',
    body: 'Contournement AV/EDR, développement de canaux C2 et chaînes d’attaque complètes, de la reconnaissance à la post-exploitation, dans un cadre strictement autorisé.',
    stack: ['Red Team', 'AV/EDR Evasion', 'C2', 'Post-exploitation'],
  },
  {
    title: 'Purple Team & Active Directory',
    body: 'Attaque et défense d’environnements Active Directory et Azure AD : énumération, chemins d’attaque, détection et durcissement.',
    stack: ['Purple Team', 'Active Directory', 'Azure AD', 'Détection'],
  },
  {
    title: 'Linux, Python & anti-fraude',
    body: 'Programmation noyau Linux, automatisation en Python et prévention de la fraude en ligne — de la compréhension d’un mécanisme à l’outil qui le teste.',
    stack: ['Noyau Linux', 'Python', 'Prévention fraude'],
  },
  {
    title: 'Données & algorithmique',
    body: 'Algorithmique et structures de données, programmation orientée objet en Java et C++, bases de données relationnelles et SQL.',
    stack: ['Algorithmique', 'POO · Java / C++', 'SQL'],
  },
  {
    title: 'Web & marketing digital',
    body: 'Développement web côté front et back, web analytics et marketing digital : construire un site et comprendre ce qu’il produit.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Web Analytics'],
  },
  {
    title: 'Gestion & économie numérique',
    body: 'Comptabilité, gestion et économie numérique : la dimension métier d’un système d’information, indispensable pour dialoguer avec les équipes.',
    stack: ['Comptabilité', 'Gestion', 'Économie numérique'],
  },
]

export const education = {
  degree: 'Baccalauréat professionnel',
  field: 'Informatique de gestion',
  school: 'ESEN Manouba',
  place: 'Manouba, Tunisie',
  note: 'Une formation qui relie le système d’information à l’entreprise : développement, bases de données, gestion et comptabilité.',
}

export const languages = [
  { name: 'Français', level: 'Intermédiaire supérieur', code: 'B2', value: 0.68 },
  { name: 'Anglais', level: 'Intermédiaire supérieur', code: 'B2', value: 0.68 },
  { name: 'Italien', level: 'Débutant', code: 'A1', value: 0.22 },
]

export const interests = [
  {
    title: 'Secourisme',
    detail: 'Engagé comme secouriste : réactivité, sang-froid et sens du collectif.',
  },
  {
    title: 'Vins & spiritueux',
    detail: 'Culture et passion : dégustation, terroirs et savoir-faire.',
  },
]
