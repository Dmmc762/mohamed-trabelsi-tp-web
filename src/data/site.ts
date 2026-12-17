// Toute l'information du portfolio vit ici. Les pages lisent ce fichier.

export const site = {
  name: 'Mohamed Trabelsi',
  role: 'Étudiant en cybersécurité & informatique de gestion',
  location: 'Manouba, Tunisie',
  email: 'mtrabelsi729@gmail.com',
  github: 'https://github.com/Dmmc762',
  githubHandle: 'Dmmc762',
  linkedin: 'https://www.linkedin.com/in/trabelsi-mohammed-503227415/',
  phone: '+216 95 936 127',
  phoneHref: '+21695936127',
  address: '1114 El Battan, Manouba',
  available: true,
  mobility: 'Permis B · véhicule personnel',
  intro:
    'Polyvalent, rigoureux et ponctuel, je suis étudiant en informatique de gestion et titulaire de dix certifications en cybersécurité — Red Team, Purple Team, Python et prévention de la fraude. Disponible immédiatement.',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/trabelsi-mohammed-503227415/' },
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

export interface Project {
  name: string
  kicker: string
  description: string
  tags: string[]
  href: string
  image: string
  imageAlt: string
}

export const projects: Project[] = [
  {
    name: 'BENA',
    kicker: 'Ferme familiale · Cap Bon',
    description:
      'Une boutique pour une ferme familiale du Cap Bon : harissa, huile d’olive, conserves et agrumes frais, chaque prix en dinar tunisien. La page d’accueil s’ouvre sur un carrousel de bocaux qui dérivent au-dessus d’une colline marron, avec un anneau de typographie serif courbe derrière eux. En dessous : la déclaration de la ferme, les best-sellers, les rayons de la boutique, l’histoire de la ferme, les recettes et les promesses.',
    tags: ['Boutique en ligne', 'Harissa', 'Huile d’olive', 'Agrumes', 'Dinar tunisien'],
    href: 'https://bena-tunisian-farm-shop-qancsa.freebuff.site/',
    image: '/images/bena-shop-2.webp',
    imageAlt:
      'Affiche BENA : quatre bocaux de harissa, d’orange et de confiture sur une table en bois, sous le logo BENA et la devise en arabe',
  },
]

export interface Certification {
  title: string
  org: string
  date: string
  id?: string
  verify?: string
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
    verify: 'https://courses.redteamleaders.com/completion/c5498304b63609ef',
    summary:
      'Programmation noyau Linux et développement de rootkits : modules, appels système, discrétion et persistance.',
    tags: ['Linux', 'Kernel', 'Rootkits'],
  },
  {
    title: 'Introduction to Python for Defensive Security',
    org: 'Red Team Leaders',
    date: '15 févr. 2026',
    verify: 'https://courses.redteamleaders.com/completion/9e15b1823f210eaa',
    summary:
      'Automatisation en Python au service de la défense : scripts de collecte, d’analyse et de surveillance.',
    tags: ['Python', 'Défense'],
  },
  {
    title: 'Introduction to Offensive Security with AI',
    org: 'Red Team Leaders',
    date: '15 févr. 2026',
    verify: 'https://courses.redteamleaders.com/completion/67c77e15f9008b60',
    summary:
      'Usage de l’intelligence artificielle dans les opérations offensives : reconnaissance, génération d’outils et aide à la décision.',
    tags: ['IA', 'Offensive'],
  },
  {
    title: 'Purple Team Active Directory and AzureAD v1',
    org: 'Red Team Leaders',
    date: '8 févr. 2026',
    verify: 'https://courses.redteamleaders.com/completion/0cd61e902622b1ed',
    summary:
      'Attaque et défense des environnements Active Directory et Azure AD, du point de vue purple team : chemins d’attaque, détection, durcissement.',
    tags: ['Active Directory', 'Azure AD'],
  },
  {
    title: 'Advanced C2 Development',
    org: 'Red Team Leaders',
    date: '18 janv. 2026',
    verify: 'https://courses.redteamleaders.com/completion/c7ffed542e2c3dce',
    summary:
      'Conception de serveurs de commande et contrôle avancés : canaux de communication, gestion des opérateurs et des implants.',
    tags: ['C2', 'Red Team'],
  },
  {
    title: 'Cyber Security Architecture v1',
    org: 'Red Team Leaders',
    date: '18 janv. 2026',
    verify: 'https://courses.redteamleaders.com/completion/72cd6bef14582bef',
    summary:
      'Architecture de sécurité : segmentation, défense en profondeur et conception de systèmes résilients.',
    tags: ['Architecture', 'Défense'],
  },
  {
    title: 'Python Coding with Minecraft for Kids',
    org: 'Red Team Leaders',
    date: '18 janv. 2026',
    verify: 'https://courses.redteamleaders.com/completion/0703172d53c15c92',
    summary:
      'Initiation au code en Python par le jeu : pédagogie, logique de programmation et premiers programmes.',
    tags: ['Python', 'Pédagogie'],
  },
  {
    title: 'AV/EDR Evasion Practical Techniques',
    org: 'Red Team Leaders',
    date: '4 janv. 2026',
    verify: 'https://courses.redteamleaders.com/completion/bcb209110226d850',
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
