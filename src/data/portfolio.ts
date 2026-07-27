// ============================================================================
//  DONNÉES DU PORTFOLIO — Modifiez tout votre contenu ici.
//  Les images se trouvent dans /public/images/ (projects, companies, profile).
//  Remplacez les fichiers .png en gardant les mêmes noms, ou changez les
//  chemins ci-dessous.
// ============================================================================

export const profile = {
  name: "Badre Elmouden",
  role: "Ingénieur Data & IA",
  tagline:
    "Je conçois des systèmes de données et d'IA prêts pour la production — du pipeline ML au produit full-stack.",
  location: "Casablanca, Maroc",
  status: "Disponible pour missions & stage PFA",
  email: "badre.elmouden04@gmail.com",
  phone: "+212 684 388 341",
  photo: "/images/profile/badre.png",
  socials: {
    github: "https://github.com/Badrejdkd",
    linkedin: "https://www.linkedin.com/in/badre-elmouden",
    email: "mailto:badre.elmouden04@gmail.com",
  },
  // Petites statistiques affichées dans le hero
  stats: [
    { value: "15+", label: "projets Data & IA livrés" },
    { value: "3", label: "expériences en entreprise" },
    { value: "7", label: "certifications" },
  ],
};

export const about = {
  paragraphs: [
    "Étudiant en 4ᵉ année d'Ingénierie Informatique et Réseaux, option Data & IA, à l'École Marocaine des Sciences de l'Ingénieur (EMSI). Je me spécialise dans la construction d'applications ML/LLM orientées production pour des contextes métiers réels.",
    "Mon terrain de jeu couvre toute la chaîne : ingénierie de données (architecture médaillon, entrepôts, pipelines), machine learning (scoring, prévision, CLV) et systèmes d'IA générative (RAG, agents LangChain / LangGraph), le tout servi via des interfaces full-stack (FastAPI, Django, React / TypeScript).",
  ],
  // Le motif « médaillon » (bronze → argent → or) illustre l'architecture
  // médaillon présente dans mon travail d'ingénierie de données.
  medallion: [
    { tier: "Bronze", label: "Ingestion & données brutes", tone: "bronze" },
    { tier: "Argent", label: "Nettoyage & modélisation", tone: "silver" },
    { tier: "Or", label: "ML, IA & décision", tone: "gold" },
  ],
  languages: [
    { name: "Arabe", level: "Langue maternelle" },
    { name: "Français", level: "Courant" },
    { name: "Anglais", level: "Courant" },
  ],
  interests: ["Photographie", "Gaming"],
};

export type Experience = {
  company: string;
  logo: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    company: "LabelVie",
    logo: "/images/companies/labelvie.png",
    role: "Stage Data Science — Customer Lifetime Value",
    period: "Juillet – Août 2026",
    location: "Casablanca",
    summary:
      "Modélisation de la valeur vie client (CLV) et outillage d'analyse pour le retail.",
    bullets: [
      "Développement d'un pipeline CLV avec scikit-learn et lifetimes (BG/NBD + Gamma-Gamma).",
      "Dashboard interactif Streamlit avec horizon de prévision configurable.",
      "Chatbot d'analyse basé sur LangChain / OpenAI branché sur les résultats du modèle.",
    ],
    stack: ["Python", "scikit-learn", "lifetimes", "Streamlit", "LangChain", "OpenAI"],
  },
  {
    company: "CNSS",
    logo: "/images/companies/cnss.png",
    role: "Direction Data & Décisionnel",
    period: "Juillet 2025",
    location: "Casablanca",
    summary:
      "Automatisation et reporting au sein de la direction data & décisionnel.",
    bullets: [
      "Conception et développement de scripts d'automatisation des requêtes SQL.",
      "Contribution aux processus d'analyse et de reporting pour l'aide à la décision.",
    ],
    stack: ["SQL", "SQL Server", "Reporting", "Data Analysis"],
  },
];

export type Project = {
  slug: string;
  title: string;
  image: string;
  /** Optional logo/mark shown on the home page card instead of a screenshot. */
  thumbnail?: string;
  category: string;
  description: string;
  longDescription?: string[];
  highlights?: string[];
  gallery?: { src: string; caption: string }[];
  role?: string;
  year?: string;
  duration?: string;
  tags: string[];
  featured?: boolean;
  links?: { github?: string; demo?: string };
};

export const projects: Project[] = [
  {
    slug: "salaf-scoring-credit",
    title: "Salaf — Scoring de Risque de Crédit",
    image: "/images/projects/salaf/login.png",
    thumbnail: "/images/projects/salaf/logo.png",
    category: "Machine Learning · PFA",
    description:
      "Plateforme intelligente de scoring de risque de crédit : modèle XGBoost (AUC ≈ 0.86), explicabilité SHAP et assistant conversationnel local, pensée pour un déploiement on-premise.",
    longDescription: [
      "Salaf est une plateforme intelligente de scoring de risque de crédit conçue pour un déploiement on-premise, sans dépendance à des API cloud externes — un impératif dans un contexte financier où les données sont sensibles.",
      "Le moteur de scoring s'appuie sur un modèle XGBoost entraîné sur des données de crédit, atteignant une AUC d'environ 0.86. Chaque décision est accompagnée d'une explication SHAP par variable, pour garantir la transparence auprès des analystes crédit.",
      "Un assistant conversationnel local, propulsé par Ollama, permet aux utilisateurs métier d'interroger les résultats du modèle en langage naturel, sans que la moindre donnée sensible ne quitte l'infrastructure. Un rapport PDF est généré automatiquement pour chaque dossier analysé.",
    ],
    highlights: [
      "Modèle XGBoost avec AUC ≈ 0.86 sur les données de test",
      "Explicabilité des prédictions via SHAP (importance par variable)",
      "Assistant conversationnel local basé sur Ollama (LLM on-premise)",
      "Interface Django connectée à SQL Server pour la gestion des dossiers",
      "Génération automatique de rapports PDF par dossier",
    ],
    gallery: [
      { src: "/images/projects/salaf/dashboard.png", caption: "Dashboard — vue d'ensemble des dossiers" },
      { src: "/images/projects/salaf/nouveau-dossier.png", caption: "Création d'un nouveau dossier client" },
      { src: "/images/projects/salaf/shap.png", caption: "Explicabilité SHAP du score de crédit" },
      { src: "/images/projects/salaf/chatbot.png", caption: "Assistant conversationnel local (LLM)" },
      { src: "/images/projects/salaf/rapport.png", caption: "Rapport PDF généré automatiquement" },
    ],
    role: "Développeur ML & Full-Stack — Projet de Fin d'Année",
    year: "2026",
    duration: "4 mois",
    tags: ["Django", "XGBoost", "SHAP", "Ollama", "SQL Server"],
    featured: true,
    links: { github: "https://github.com/Badrejdkd" },
  },
  {
    slug: "retailmind-horizon-clv",
    title: "RetailMind Horizon — CLV",
    image: "/images/projects/retailmind/forecast.png",
    thumbnail: "/images/projects/retailmind/logo.png",
    category: "Data Science",
    description:
      "Tableau de bord d'analyse de la valeur vie client pour LabelVie : modèles probabilistes BG/NBD + Gamma-Gamma, horizon de prévision configurable et assistant IA branché sur le portefeuille.",
    longDescription: [
      "RetailMind Horizon est un tableau de bord d'analyse de la valeur vie client (CLV) développé pour un contexte retail, dans le cadre de mon stage chez LabelVie. L'utilisateur importe un fichier CSV de transactions puis choisit un horizon de prévision (en mois ou en jours) appliqué à l'ensemble du tableau de bord.",
      "Les modèles probabilistes BG/NBD et Gamma-Gamma (librairie lifetimes) estiment, pour chaque client, la fréquence d'achat future et le montant prévu, avec un portefeuille détaillé triable et filtrable. Un module dédié compare les clients en croissance, stables et en baisse de rythme d'achat par rapport à leur historique.",
      "Un comparateur d'horizons visualise l'évolution du montant total prévu selon la durée choisie, tandis qu'un module de risque d'attrition estime la probabilité qu'un client achète au moins une fois sur la période, avec un seuil de probabilité active réglable. Une fiche client permet de rechercher un client précis et de visualiser sa trajectoire prévue, et un module de segmentation regroupe automatiquement les clients en profils (Fidèles, Champions, À risque).",
      "Enfin, RetailMind Advisor est un assistant conversationnel (gpt-4o-mini via LangChain) connecté en direct aux prévisions du portefeuille, permettant aux équipes marketing de poser des questions métier en langage naturel et d'obtenir des recommandations CRM.",
    ],
    highlights: [
      "Modèles BG/NBD + Gamma-Gamma (librairie lifetimes) sur import CSV",
      "Horizon de prévision configurable (mois ou jours) appliqué à tout le dashboard",
      "Analyse de croissance et comparateur d'horizons de prévision",
      "Estimation du risque d'attrition avec seuil de probabilité active réglable",
      "Segmentation automatique des clients (Fidèles, Champions, À risque)",
      "Assistant IA RetailMind Advisor (LangChain, gpt-4o-mini) pour des recommandations CRM",
    ],
    gallery: [
      { src: "/images/projects/retailmind/growth.png", caption: "Analyse de croissance — clients en hausse vs en baisse" },
      { src: "/images/projects/retailmind/horizon-comparator.png", caption: "Comparateur d'horizons de prévision" },
      { src: "/images/projects/retailmind/churn-risk.png", caption: "Risque d'attrition — clients actifs prévus" },
      { src: "/images/projects/retailmind/client-sheet.png", caption: "Fiche client — trajectoire sur la durée" },
      { src: "/images/projects/retailmind/segmentation.png", caption: "Segmentation clients (Fidèles, Champions, À risque)" },
      { src: "/images/projects/retailmind/ai-advisor.png", caption: "RetailMind Advisor — assistant IA pour recommandations CRM" },
    ],
    role: "Data Scientist — Stage",
    year: "2026",
    duration: "en cours",
    tags: ["Python", "lifetimes", "Streamlit", "LangChain"],
    featured: true,
    links: { github: "https://github.com/Badrejdkd" },
  },
  {
    slug: "multi-agent-data-quality",
    title: "MultiAgent — Data Intelligence Platform",
    image: "/images/projects/multiagent/dashboard.png",
    thumbnail: "/images/projects/multiagent/logo.png",
    category: "Data Engineering",
    description:
      "Plateforme d'intégration et de contrôle qualité des données orchestrée par 4 agents spécialisés, avec un assistant LLM pour piloter l'extraction en langage naturel.",
    longDescription: [
      "MultiAgent est une plateforme d'intégration et de contrôle qualité des données organisée autour de 4 agents spécialisés : ExtractionAgent (connexion à une base de données réelle via SQLAlchemy et export CSV), CleaningAgent (suppression des doublons, remplissage des valeurs manquantes, normalisation du texte), QualityAgent (score de qualité, détection d'outliers, génération de rapport JSON) et StorageAgent (organisation des fichiers Raw / Cleaned / Reports).",
      "Un Agent LLM Intelligent vient compléter le dispositif : à partir d'un prompt en langage naturel, il sélectionne les tables les plus pertinentes pour une analyse donnée et peut générer des filtres, avant de lancer lui-même la sélection et l'extraction.",
      "Un orchestrateur de pipeline connecte automatiquement les 4 agents (Extraction → Qualité → Nettoyage → Sauvegarde) et affiche la progression étape par étape, avec un module Logs & Monitoring pour suivre l'activité du système.",
    ],
    highlights: [
      "Architecture à 4 agents spécialisés (Extraction, Cleaning, Quality, Storage)",
      "Connexion à une base de données réelle via SQLAlchemy (SQLite, etc.)",
      "Assistant LLM pour sélectionner tables et générer des filtres en langage naturel",
      "Pipeline orchestré en un clic avec suivi de progression",
      "Score de qualité, détection d'outliers et rapports JSON générés automatiquement",
    ],
    gallery: [
      { src: "/images/projects/multiagent/extraction.png", caption: "ExtractionAgent — connexion BDD et export CSV" },
      { src: "/images/projects/multiagent/cleaning.png", caption: "CleaningAgent — nettoyage et normalisation" },
      { src: "/images/projects/multiagent/quality.png", caption: "QualityAgent — score de qualité des données" },
      { src: "/images/projects/multiagent/llm-assistant.png", caption: "Assistant LLM — sélection intelligente des tables et filtres" },
      { src: "/images/projects/multiagent/pipeline.png", caption: "Orchestrateur — pipeline complet automatisé" },
    ],
    role: "Développeur Data Engineering",
    year: "2024",
    tags: ["Python", "SQLAlchemy", "Pandas", "LLM"],
    links: { github: "https://github.com/Badrejdkd" },
  },
  {
    slug: "bookflow-pipeline-bigdata",
    title: "BookFlow — Pipeline Big Data",
    image: "/images/projects/bookflow/architecture.png",
    thumbnail: "/images/projects/bookflow/logo.png",
    category: "Big Data",
    description:
      "Pipeline de collecte et d'analyse de données de livres suivant une architecture médaillon, de l'ingestion temps réel à la visualisation.",
    longDescription: [
      "BookFlow est un pipeline de collecte et d'analyse de données de livres, construit selon une architecture médaillon (bronze → argent → or) de bout en bout, entièrement conteneurisé avec Docker.",
      "Les données sont scrapées depuis Open Library et Books to Scrape, puis ingérées en temps réel via Kafka. Elles transitent ensuite dans un data lake MinIO organisé en trois couches : bronze (JSON brut), argent (tables normalisées 3NF) et or (vues matérialisées prêtes pour l'analyse), le tout orchestré par Airflow.",
      "La couche or alimente un entrepôt de données MySQL, exposé à deux outils de visualisation : un dashboard Streamlit et un rapport Power BI multi-pages (vue d'ensemble, analyse par catégorie, analyse par auteur).",
    ],
    highlights: [
      "Scraping de deux sources (Open Library, Books to Scrape)",
      "Ingestion temps réel avec Apache Kafka",
      "Orchestration des workflows avec Airflow",
      "Data lake MinIO organisé en architecture médaillon (bronze → argent → or)",
      "Entrepôt MySQL + dashboards Streamlit et Power BI",
      "Environnement entièrement conteneurisé avec Docker",
    ],
    gallery: [
      {
        src: "/images/projects/bookflow/dashboard-overview.png",
        caption: "Power BI — vue d'ensemble (KPIs & catalogue des livres)",
      },
      {
        src: "/images/projects/bookflow/by-category.png",
        caption: "Power BI — analyse par catégorie (notes, prix, répartition)",
      },
      {
        src: "/images/projects/bookflow/by-author.png",
        caption: "Power BI — analyse par auteur (nombre de livres, avis)",
      },
    ],
    role: "Data Engineer",
    year: "2024",
    tags: ["Airflow", "Kafka", "MinIO", "Docker", "MySQL", "Power BI", "Streamlit"],
    links: { github: "https://github.com/Badrejdkd" },
  },
  {
    slug: "airport-analytics",
    title: "AirportGraph — Où Mon Airport ?",
    image: "/images/projects/airport-analytics/home.jpg",
    thumbnail: "/images/projects/airport-analytics/logo.png",
    category: "Full-Stack · Graph",
    description:
      "Application web d'analyse des aéroports exploitant une base de données orientée graphe (Neo4j) : réseau de routes, comparaison, proximité et statistiques.",
    longDescription: [
      "AirportGraph est une application web qui explore le réseau aérien mondial à partir d'une base de données orientée graphe (Neo4j), où aéroports, villes, régions, pays et continents sont reliés par des relations de type in_city, in_region, in_country, in_continent et Route.",
      "Le module Aéroports permet de rechercher et filtrer plus de 7 000 aéroports, puis d'afficher pour chacun sa fiche détaillée : routes actives, internationales, et top destinations. Le module Réseau visualise sur une carte interactive les routes entre deux aéroports, tandis que le module Proximité localise les aéroports les plus proches d'un point donné.",
      "Un module de comparaison met deux aéroports côte à côte (pistes, coordonnées, altitude, description), et les modules Statistiques et Analyse exploitent des requêtes Cypher pour visualiser la répartition des aéroports par pays et identifier les hubs les plus connectés du réseau.",
    ],
    highlights: [
      "Modélisation graphe des aéroports et routes aériennes avec Neo4j",
      "Requêtes Cypher pour l'analyse du réseau (hubs les plus connectés, répartition par pays)",
      "Cartes interactives (routes, proximité) avec Leaflet / OpenStreetMap",
      "Comparaison détaillée de deux aéroports (pistes, coordonnées, altitude)",
      "Fiche aéroport avec routes, destinations principales et statut par liaison",
    ],
    gallery: [
      { src: "/images/projects/airport-analytics/airports-list.jpg", caption: "Aéroports — recherche et filtres" },
      { src: "/images/projects/airport-analytics/airport-detail.jpg", caption: "Fiche aéroport — routes et top destinations" },
      { src: "/images/projects/airport-analytics/routes-map.jpg", caption: "Réseau — carte des routes entre aéroports" },
      { src: "/images/projects/airport-analytics/comparison.jpg", caption: "Comparaison de deux aéroports" },
      { src: "/images/projects/airport-analytics/proximity.jpg", caption: "Proximité — aéroports les plus proches" },
      { src: "/images/projects/airport-analytics/stats-by-country.jpg", caption: "Statistiques — aéroports par pays" },
      { src: "/images/projects/airport-analytics/most-connected.jpg", caption: "Analyse — aéroports les plus connectés" },
      { src: "/images/projects/airport-analytics/graph-model.png", caption: "Modèle de graphe Neo4j" },
    ],
    role: "Développeur Full-Stack",
    year: "2023",
    tags: ["React", "Python", "Neo4j", "Cypher", "Leaflet"],
    links: { github: "https://github.com/Badrejdkd" },
  },
  {
    slug: "ecommerce-mobile",
    title: "ShopAddiction — E-commerce Mobile",
    image: "/images/projects/ecommerce-mobile/login.jpg",
    thumbnail: "/images/projects/ecommerce-mobile/logo.png",
    category: "Mobile",
    description:
      "Application mobile e-commerce complète (React Native / Expo) avec authentification, catalogue, panier, suivi de commandes, assistance et back-office admin.",
    longDescription: [
      "ShopAddiction est une application mobile e-commerce complète, de l'authentification jusqu'au back-office administrateur, développée en React Native / Expo.",
      "Côté client : connexion par email ou via Google / Facebook, catalogue filtrable par catégories, fiche produit détaillée, panier, suivi des commandes (en attente, confirmées, annulées) avec détail par commande, et un espace de contact/assistance intégré.",
      "Côté back-office, un dashboard administrateur permet de gérer les produits, de valider ou annuler les commandes en un clic et de gérer les comptes clients, le tout connecté à un backend temps réel Supabase pour une synchronisation instantanée entre les appareils.",
    ],
    highlights: [
      "Application cross-platform avec React Native / Expo",
      "Authentification email + Google / Facebook",
      "Catalogue par catégories, panier et suivi des commandes en temps réel",
      "Espace de contact / assistance intégré à l'application",
      "Back-office admin : gestion des produits, commandes et utilisateurs",
      "Backend temps réel avec Supabase (PostgreSQL)",
    ],
    gallery: [
      { src: "/images/projects/ecommerce-mobile/signup.jpg", caption: "Création de compte" },
      { src: "/images/projects/ecommerce-mobile/home.jpg", caption: "Catalogue — accueil par catégories" },
      { src: "/images/projects/ecommerce-mobile/product-detail.jpg", caption: "Fiche produit détaillée" },
      { src: "/images/projects/ecommerce-mobile/cart.jpg", caption: "Panier" },
      { src: "/images/projects/ecommerce-mobile/orders-list.jpg", caption: "Suivi des commandes" },
      { src: "/images/projects/ecommerce-mobile/order-detail.jpg", caption: "Détail d'une commande" },
      { src: "/images/projects/ecommerce-mobile/profile.jpg", caption: "Profil utilisateur" },
      { src: "/images/projects/ecommerce-mobile/contact.jpg", caption: "Contact / assistance" },
      { src: "/images/projects/ecommerce-mobile/admin-dashboard.jpg", caption: "Back-office — dashboard admin" },
      { src: "/images/projects/ecommerce-mobile/admin-orders.jpg", caption: "Back-office — gestion des commandes" },
    ],
    role: "Développeur Mobile",
    year: "2023",
    tags: ["React Native", "Expo", "Supabase"],
    links: { github: "https://github.com/Badrejdkd" },
  },
  {
    slug: "bmw-deep-learning-dashboard",
    title: "BMW Deep Learning Dashboard",
    image: "/images/projects/bmw-dl/home.png",
    thumbnail: "/images/projects/bmw-dl/logo.png",
    category: "Deep Learning · Projet de Module",
    description:
      "Dashboard Streamlit regroupant trois architectures de deep learning appliquées à l'univers BMW : MLP, CNN et RNN/LSTM/GRU.",
    longDescription: [
      "Ce dashboard PyTorch réunit trois modules de deep learning autour d'un même thème, la marque BMW, dans le cadre d'un projet de fin de module.",
      "La partie MLP prédit le prix d'un véhicule (ou classe son type de carburant) à partir de ses caractéristiques tabulaires (kilométrage, année, MPG, taxe, taille moteur, transmission), avec deux variantes de modèle : MLP Sequential et MLP Custom.",
      "La partie CNN identifie le modèle BMW à partir d'une photo grâce à une architecture FastCNN à convolutions séparables en profondeur, entraînée sur plus de 10 700 images réparties en 31 classes.",
      "La partie RNN analyse le sentiment de reviews clients BMW en anglais, en comparant trois architectures récurrentes (RNN, LSTM, GRU) sur un vocabulaire de plus de 10 000 mots.",
    ],
    highlights: [
      "3 architectures de deep learning (MLP, CNN, RNN) dans un seul dashboard",
      "CNN : reconnaissance de modèle BMW sur 31 classes, 10 700+ images",
      "RNN : comparaison RNN / LSTM / GRU pour l'analyse de sentiment",
      "MLP : prédiction du prix et classification du carburant sur données tabulaires",
      "Framework PyTorch, interface Streamlit multipage",
    ],
    gallery: [
      { src: "/images/projects/bmw-dl/cnn.png", caption: "CNN — reconnaissance de modèle BMW à partir d'une photo" },
      { src: "/images/projects/bmw-dl/mlp.png", caption: "MLP — prédiction du prix à partir des caractéristiques du véhicule" },
      { src: "/images/projects/bmw-dl/rnn.png", caption: "RNN / LSTM / GRU — analyse de sentiment des reviews BMW" },
    ],
    role: "Développeur Deep Learning — Projet de Fin de Module",
    year: "2025 – 2026",
    tags: ["PyTorch", "CNN", "MLP", "RNN", "LSTM", "GRU", "Streamlit"],
    links: { github: "https://github.com/Badrejdkd" },
  },
  {
    slug: "eshop-gestion-multinationale",
    title: "e Shop — E-Commerce & Gestion Multinationale",
    image: "/images/projects/eshop/home.png",
    thumbnail: "/images/projects/eshop/logo.png",
    category: "Full-Stack · Business Intelligence",
    description:
      "Plateforme e-commerce Django avec back-office et un module de gestion de compagnies multinationales couplé à un dashboard Power BI (RH, stock, commandes, chiffre d'affaires).",
    longDescription: [
      "e Shop est une plateforme e-commerce développée en Django, de la boutique publique jusqu'à l'administration du site, avec en plus un module de gestion de compagnies multinationales et un reporting Power BI.",
      "Côté boutique : catalogue de produits avec recherche, fiche produit détaillée, tunnel de commande (informations client), authentification (connexion / inscription) et une page de contact. Un module « Nos compagnies » présente les filiales du groupe (Medicorp, NextGen Ventures, GlobalTech, ...).",
      "Le back-office s'appuie sur l'admin Django pour gérer clients, compagnies, produits et commandes. Une page Statistique donne accès à un rapport Power BI interactif de pilotage : masse salariale, nombre d'employés et de commandes, chiffre d'affaires, valeur du stock, ainsi qu'une carte de couverture et d'imposition par pays et par compagnie.",
    ],
    highlights: [
      "Boutique en ligne Django complète (catalogue, panier de commande, authentification)",
      "Module de gestion de compagnies multinationales (filiales, couverture par pays)",
      "Back-office via l'admin Django (clients, compagnies, produits, commandes)",
      "Dashboard Power BI intégré : KPIs RH, stock, commandes et chiffre d'affaires",
      "Carte interactive de couverture et d'imposition par pays",
    ],
    gallery: [
      { src: "/images/projects/eshop/login.png", caption: "Connexion" },
      { src: "/images/projects/eshop/signup.png", caption: "Création de compte" },
      { src: "/images/projects/eshop/products.png", caption: "Catalogue produits" },
      { src: "/images/projects/eshop/product-detail.png", caption: "Fiche produit" },
      { src: "/images/projects/eshop/checkout.jpg", caption: "Informations client — commande" },
      { src: "/images/projects/eshop/companies.png", caption: "Nos compagnies — filiales du groupe" },
      { src: "/images/projects/eshop/contact.jpg", caption: "Contact" },
      { src: "/images/projects/eshop/admin.jpg", caption: "Back-office — administration Django" },
      { src: "/images/projects/eshop/statistique.png", caption: "Accès au rapport Power BI" },
      { src: "/images/projects/eshop/powerbi-overview.png", caption: "Power BI — vue d'ensemble (RH, stock, commandes)" },
      { src: "/images/projects/eshop/powerbi-map.png", caption: "Power BI — couverture et impôts par pays" },
    ],
    role: "Développeur Full-Stack",
    year: "2025",
    tags: ["Django", "Python", "Power BI", "SQL"],
    links: { github: "https://github.com/Badrejdkd" },
  },
  {
    slug: "bibliotheque-management-system",
    title: "Bibliothèque Management System",
    image: "/images/projects/bibliotheque/login.png",
    thumbnail: "/images/projects/bibliotheque/logo.png",
    category: "Application Desktop",
    description:
      "Application desktop de gestion de bibliothèque avec accès par rôle (administrateur, bibliothécaire, membre) : livres, emprunts, utilisateurs et statistiques.",
    longDescription: [
      "Ce système de gestion de bibliothèque est une application desktop couvrant l'ensemble du cycle de vie d'une bibliothèque : catalogue de livres, gestion des emprunts et des retours, gestion des utilisateurs et statistiques.",
      "L'accès est protégé par authentification (connexion et inscription) puis adapté selon trois rôles : l'administrateur dispose de tous les droits, le bibliothécaire gère livres, emprunts et statistiques, et le membre consulte le catalogue et ses propres emprunts — chaque rôle voit un menu latéral différent.",
      "Le module Gestion des Emprunts permet d'enregistrer un nouvel emprunt avec date de retour prévue, de gérer les retours et les prolongations, et de suivre les pénalités. Le module Statistiques et Rapports offre une vue d'ensemble (livres, utilisateurs, emprunts actifs, retards, membres actifs) avec des graphiques de répartition par genre et par statut, exportables en PDF.",
    ],
    highlights: [
      "Gestion complète des livres (CRUD, recherche, disponibilité)",
      "Gestion des emprunts avec dates de retour, retours et prolongations",
      "Accès par rôle : Administrateur, Bibliothécaire, Membre",
      "Tableau de bord avec statistiques, graphiques et export PDF",
      "Authentification avec connexion et inscription",
    ],
    gallery: [
      { src: "/images/projects/bibliotheque/signup.png", caption: "Inscription" },
      { src: "/images/projects/bibliotheque/dashboard.png", caption: "Tableau de bord — vue Administrateur" },
      { src: "/images/projects/bibliotheque/books.png", caption: "Gestion des livres" },
      { src: "/images/projects/bibliotheque/loans.png", caption: "Gestion des emprunts" },
      { src: "/images/projects/bibliotheque/users.png", caption: "Gestion des utilisateurs" },
      { src: "/images/projects/bibliotheque/stats.png", caption: "Statistiques et rapports" },
      { src: "/images/projects/bibliotheque/role-membre.png", caption: "Vue Membre — accès restreint" },
      { src: "/images/projects/bibliotheque/role-bibliothecaire.png", caption: "Vue Bibliothécaire — accès restreint" },
    ],
    role: "Développeur Desktop",
    year: "2023",
    tags: ["Java", "Desktop", "MySQL"],
    links: { github: "https://github.com/Badrejdkd" },
  },
  {
    slug: "k-beauty-bloom",
    title: "K-Beauty Bloom — Boutique Skincare Coréen",
    image: "/images/projects/k-beauty-bloom/home.png",
    thumbnail: "/images/projects/k-beauty-bloom/logo.jpg",
    category: "Site Web · E-Commerce",
    description:
      "Boutique en ligne de skincare coréen avec catalogue, panier interactif et commande finalisée directement sur WhatsApp.",
    longDescription: [
      "K-Beauty Bloom est un site e-commerce dédié à la vente de skincare coréen authentique (Anua, Beauty of Joseon, Centella, Anencia...), livré partout au Maroc. La page d'accueil met en avant les marques phares dans un hero au design floral, suivi d'un catalogue de produits avec badges promotionnels.",
      "Le panier affiche chaque article avec sa marque, son prix et un contrôle de quantité, ainsi qu'un récapitulatif en temps réel (sous-total, livraison offerte, total). Un formulaire collecte les informations du client (nom, téléphone, adresse de livraison).",
      "Le tunnel de commande évite tout paiement en ligne : un clic sur « Commander sur WhatsApp » ouvre directement une conversation WhatsApp pré-remplie avec le détail du panier et les informations du client, pour une confirmation manuelle simple et rapide.",
    ],
    highlights: [
      "Catalogue produits avec badges Promo et fiches par marque",
      "Panier dynamique : quantités, sous-total et total recalculés en direct",
      "Formulaire client (nom, téléphone, adresse) intégré au tunnel de commande",
      "Commande finalisée via un message WhatsApp pré-rempli, sans paiement en ligne",
      "Design sur-mesure aux couleurs de la marque (rose, floral japonais)",
    ],
    gallery: [
      { src: "/images/projects/k-beauty-bloom/cart.png", caption: "Panier et récapitulatif de commande" },
    ],
    role: "Développeur Full-Stack",
    year: "2026",
    tags: ["Next.js", "React", "Tailwind CSS", "WhatsApp API"],
    links: { github: "https://github.com/Badrejdkd" },
  },
  {
    slug: "jobz-plateforme-emploi",
    title: "Jobz — Plateforme d'Offres d'Emploi",
    image: "/images/projects/jobz/home.png",
    thumbnail: "/images/projects/jobz/logo.png",
    category: "Full-Stack · .NET",
    description:
      "Plateforme de recrutement en ASP.NET avec espaces Candidat et Entreprise, publication d'offres, candidatures et profils utilisateurs.",
    longDescription: [
      "Jobz est une plateforme web de mise en relation entre candidats et entreprises, développée en ASP.NET / C# avec HTML et CSS pour l'interface. La page d'accueil met en avant la recherche d'offres par mot-clé ainsi que les statistiques de la plateforme (offres publiées, entreprises inscrites, taux de satisfaction).",
      "L'inscription et la connexion distinguent deux types de comptes, Candidat et Entreprise, chacun redirigé vers un espace dédié. Côté candidat, l'utilisateur retrouve un tableau de bord avec la liste des offres d'emploi disponibles, un bouton Postuler par offre, un suivi de « Mes candidatures » et un accès à la messagerie intégrée pour échanger avec les recruteurs.",
      "Le profil candidat centralise les informations personnelles (photo, email, date d'inscription), une section « À propos », ainsi que des formulaires pour ajouter formations et compétences, construisant progressivement un profil complet consultable par les entreprises.",
    ],
    highlights: [
      "Double espace Candidat / Entreprise avec inscription et connexion dédiées",
      "Publication et consultation d'offres d'emploi avec candidature en un clic",
      "Suivi des candidatures et messagerie intégrée entre candidats et recruteurs",
      "Profil candidat enrichi : formations, compétences et informations de contact",
      "Interface développée en ASP.NET / C# avec HTML et CSS",
    ],
    gallery: [
      { src: "/images/projects/jobz/login.png", caption: "Connexion — choix du type de compte" },
      { src: "/images/projects/jobz/offres.png", caption: "Espace Candidat — offres d'emploi" },
      { src: "/images/projects/jobz/profil.png", caption: "Profil Candidat — formations et compétences" },
    ],
    role: "Développeur Full-Stack",
    year: "2026",
    tags: [".NET", "C#", "HTML", "CSS"],
    links: { github: "https://github.com/Badrejdkd" },
  },
];

export type Skill = { name: string; level: number };
export type SkillGroup = { title: string; items: Skill[] };

export const skills: SkillGroup[] = [
  {
    title: "Science des données",
    items: [
      { name: "Python", level: 90 },
      { name: "Pandas", level: 88 },
      { name: "NumPy", level: 85 },
      { name: "scikit-learn", level: 85 },
      { name: "PyTorch", level: 70 },
      { name: "Matplotlib / Seaborn", level: 75 },
    ],
  },
  {
    title: "IA & LLM",
    items: [
      { name: "LangChain", level: 80 },
      { name: "OpenAI API", level: 80 },
      { name: "RAG", level: 75 },
      { name: "Ollama", level: 75 },
      { name: "LangGraph", level: 70 },
      { name: "FAISS", level: 65 },
    ],
  },
  {
    title: "Langages & Frameworks",
    items: [
      { name: "SQL", level: 85 },
      { name: "Django", level: 80 },
      { name: "Java", level: 70 },
      { name: "C / C++", level: 65 },
      { name: "React / React Native", level: 65 },
      { name: "FastAPI", level: 65 },
    ],
  },
  {
    title: "Bases de données (SGBD)",
    items: [
      { name: "SQL Server", level: 80 },
      { name: "MySQL", level: 78 },
      { name: "PostgreSQL", level: 75 },
      { name: "Oracle", level: 60 },
      { name: "MongoDB", level: 55 },
      { name: "Cassandra", level: 45 },
    ],
  },
  {
    title: "Cloud & Big Data",
    items: [
      { name: "Data Warehousing", level: 75 },
      { name: "Kafka", level: 65 },
      { name: "Microsoft Azure", level: 60 },
      { name: "Hadoop", level: 55 },
      { name: "Google Cloud", level: 55 },
    ],
  },
  {
    title: "Data Viz & ETL",
    items: [
      { name: "Streamlit", level: 85 },
      { name: "Power BI", level: 80 },
      { name: "Tableau", level: 60 },
      { name: "SQL Server SSIS", level: 60 },
      { name: "Talend", level: 55 },
    ],
  },
];

export type EducationItem = {
  school: string;
  logo?: string;
  degree: string;
  detail?: string;
  period: string;
};

export const education: EducationItem[] = [
  {
    school: "École Marocaine des Sciences de l'Ingénieur (EMSI)",
    logo: "/images/companies/emsi.png",
    degree: "Cycle Ingénieur — Informatique & Réseaux (Data & IA)",
    detail: "4ᵉ année, option Ingénierie Informatique et Réseaux (Data & AI).",
    period: "2022 – en cours",
  },
  {
    school: "Groupe scolaire Misbah",
    degree: "Baccalauréat Sciences Expérimentales",
    detail: "Option sciences physiques — Mention Bien.",
    period: "2021 – 2022",
  },
];

export const certifications: string[] = [
  "NVIDIA Certified — Applications of AI for Anomaly Detection",
  "Développement Web (4 mois) — Centre Atlantique",
  "Successful Presentation — University of Colorado Boulder",
  "Programming for Everybody (Getting Started with Python)",
  "SQL for Data Science",
  "Excel Basics for Data Analysis",
  "Python and Pandas for Data Engineering",
];
