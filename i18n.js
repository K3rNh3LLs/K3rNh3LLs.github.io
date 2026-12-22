const i18n = {
  fr: {
    title: "David Berthelotte — Architecture de Conscience Artificielle & Systèmes Décentralisés",
    meta_description: "Travaux de David Berthelotte : une proposition théorique d'architecture toroïdale pour l'intelligence artificielle, un moteur d'inférence local et des systèmes décentralisés.",
    tagline: "Chercheur en Architecture de Conscience Artificielle & Systèmes Décentralisés",
    about_title: "Parcours de Recherche",
    about_bio: "Inventeur et chercheur indépendant. L'idée d'Hypervortex germe depuis dix ans : une intelligence artificielle locale et souveraine, au service des familles et des entreprises. Depuis deux ans et demi, je la construis concrètement : assistants d'IA locaux, moteur d'inférence V-Tore, réseau pair à pair UBLinx. Côté théorie, je propose une architecture fondée sur un <strong>substrat toroïdal rotatif</strong> : une proposition encore théorique, simulée numériquement, que je soumets à mes propres contrôles, et dont je retire les résultats qui ne les passent pas.",
    
    pillars_title: "Piliers Scientifiques",
    pillar_1_title: "Substrat Toroïdal Rotatif",
    pillar_1_desc: "Proposition théorique, simulée numériquement : un support toroïdal où l'information circulerait en continu. Rien n'a encore été fabriqué (TRL 1 à 3).",
    pillar_2_title: "Amortissement Beer-Lambert",
    pillar_2_desc: "Amortisseur scalaire inspiré de la loi de Beer-Lambert, agnostique au contenu : il atténue un score fourni de l'extérieur (e⁻⁵ ≈ 0,67 % après cinq passes) et ne lit aucun contenu. Ce n'est pas un filtre éthique.",
    pillar_3_title: "Architecture en 5 Couches",
    pillar_3_desc: "Organisation hiérarchique proposée du traitement, de l'acquisition des données à la réflexion. Les noms des couches désignent des rôles visés, pas des fonctions cognitives mesurées.",
    
    cv_title: "Profil & Expérience",
    cv_download: "Consulter le Parcours Complet (PDF)",
    cv_summary: "Chercheur autodidacte et technicien en génie électrique au parcours atypique. Programmation dès l'âge de 13 ans, ex-fantassin de l'infanterie, expert en troubleshooting industriel et passionné de plein air.",
    cv_details: "Mon parcours est celui d'un touche-à-tout animé par une curiosité insatiable. De l'infanterie aux chaînes de production d'Olymel, de l'ébénisterie à la programmation CNC, j'ai exploré la matière et les systèmes avant de me spécialiser en génie électrique. Troubleshooting d'ascenseurs, installation de cabinets ou architecture d'IA : chaque étape a nourri ma volonté de comprendre les mécanismes fondamentaux qui nous entourent. Adepte de sports d'eau-vive et de vélo de montagne, je transpose cette endurance et cette adaptabilité dans mes recherches scientifiques.",

    books_title: "Publication : Conscience Souveraine",
    books_intro: "Une série en quatre volumes sur une proposition d'architecture toroïdale pour l'intelligence artificielle : philosophie, technique, cadre scientifique et récit. La nouvelle édition est en préparation : la vente et le téléchargement reprendront à sa parution.",
    books_note: "Les dépôts d'archives (DOI Zenodo) seront indiqués ici lorsqu'ils seront publiés.",
    order_box_title: "Acquisition des volumes I, II et III",
    order_box_cta: "Voir sur les plateformes",
    buy_note: "La version brochée et les autres librairies (Amazon KDP, Kobo, Draft2Digital, IngramSpark) suivront.",

    buy_digital: "Acheter le numérique (EPUB)",
    buy_print: "Acheter la version brochée",
    zenodo_badge_public: "Dépôt public",
    zenodo_badge_private: "Dépôt privé (accès sur demande)",
    zenodo_access_request: "Demander l'accès",
    zenodo_view: "Voir sur Zenodo",

    research_title: "Recherche & Validation",
    research_intro: "Ce qui est vérifiable aujourd'hui : le dépôt public de juin 2026 et son outil de falsification. L'article v3 et les dépôts d'archives suivront lorsqu'ils auront passé leurs propres portes de vérification.",
    research_article_title: "Article scientifique",
    research_article_desc: "Article v3 en préparation : préprint, mesures de l'auteur, non répliquées. Il sera publié ici lorsqu'il aura passé ses portes de vérification.",
    research_article_link: "Consulter l'article (Zenodo)",
    research_vtore_title: "V-Tore — Cœur géométrique public",
    research_vtore_desc: "Version minimale publique de V-Tore (Python) : graphe à 12 modules, amortisseur Beer-Lambert et harnais HIVE pour vérifier ou réfuter chaque affirmation. Code source disponible sur GitHub (licence UBLinx Open Innovation v1.0, non OSI).",
    research_vtore_link: "Explorer la page V-Tore",
    research_vtore_repo: "Référentiel GitHub",
    research_drop_title: "Drop #1 — V-Tore Core",
    research_drop_open_label: "Drop #1 — V-Tore Core + affirmations falsifiables",
    research_drop_open_desc: "Dépôt public sur GitHub : code du cœur V-Tore, affirmations falsifiables et cas adversariaux du harnais HIVE.",
    research_arch_title: "Outil de falsification Arch Linux",
    research_arch_desc: "Image Arch Linux bootable sur clé USB pour rejouer, dans des conditions contrôlées, les vérifications du Drop #1 : racine en lecture seule (squashfs), réseau coupé au démarrage, paquets figés au snapshot Arch du 22 juin 2026. <strong>Version de juin 2026, conservée comme artefact historique</strong> : plusieurs affirmations de cette époque ont depuis été réfutées par nos propres contrôles. Une nouvelle version suivra.",
    research_arch_alt: "Outil de falsification Arch Linux pour V-Tore",
    arch_iso_label: "Télécharger l'ISO bootable",
    arch_zip_label: "Télécharger le kit standalone",
    arch_integrity_note: "Intégrité vérifiable : <code>SHA256SUMS</code> et <code>MANIFEST.json</code> accompagnent les fichiers. Cette version de juin n'est pas signée par GPG. Procédure détaillée sur la <a href=\"/v-tore.html#vtore-arch\">page V-Tore</a>.",
    arch_todo_note: "✓ Publié sur GitHub Release (K3rNh3LLs/vtore-staging, juin 2026). Vérifiez l'intégrité avec SHA256SUMS avant usage.",

    vtore_page_title: "V-Tore — Moteur toroïdal, code source disponible",
    vtore_hero_title: "V-Tore Engine",
    vtore_hero_desc: "Moteur d'inférence en Rust pour modèles GGUF, qui impose à l'attention une topologie toroïdale à 12 modules, et sa version minimale publique en Python. Préprint en préparation : mesures de l'auteur, non répliquées. Les résultats qui n'ont pas passé nos propres contrôles ont été retirés.",
    vtore_repo_link: "Voir le référentiel GitHub",
    vtore_badge: "Code source disponible — UBLinx Open Innovation v1.0 (non OSI)",
    vtore_fact_status_value: "Préprint",
    vtore_fact_status_label: "Mesures de l'auteur, non répliquées",
    vtore_fact_withdrawn_value: "2",
    vtore_fact_withdrawn_label: "Résultats réfutés par nos propres contrôles, retirés (ratio Sagnac, tore pythagoricien)",
    vtore_facts_title: "Faits & chiffres clés",
    vtore_fact_trl_label: "Maturité TRL (substrat proposé)",
    vtore_fact_license_label: "Licence",
    vtore_fact_engines_label: "Modules nommés (rôles visés)",
    vtore_fact_invariants_label: "Propriétés du graphe vérifiées par programme",
    vtore_fact_trl_value: "TRL 1-2",
    vtore_fact_license_value: "UBLinx",
    vtore_fact_engines_value: "5",
    vtore_fact_invariants_value: "7",
    vtore_engines_title: "Architecture — 5 moteurs",
    vtore_engines_desc: "Cinq étapes nommées organisent le traitement : acquisition, transposition toroïdale, amortissement Beer-Lambert, réflexion et alignement. Ce sont des noms de rôles visés ; aucune fonction cognitive n'est mesurée.",
    vtore_invariants_title: "7 propriétés formelles du graphe",
    vtore_invariants_desc: "Sept propriétés du graphe à 12 sommets, vérifiées par programme. Elles portent sur le graphe : elles ne garantissent pas le comportement d'un modèle.",
    vtore_drop_title: "Drop #1 — V-Tore Core",
    vtore_drop_open_desc: "Dépôt public sur GitHub : code du cœur V-Tore, affirmations falsifiables et cas adversariaux.",
    vtore_arch_title: "Outil de falsification Arch Linux",
    vtore_arch_desc: "Image Arch Linux bootable sur clé USB pour la <strong>falsification contrôlée</strong> de la thèse V-Tore. Inspirée de Tails (racine en lecture seule, volume persistant chiffré), avec <strong>conservation des résultats</strong> et publication IPFS optionnelle. Conditions contrôlées : versions figées, réseau coupé au démarrage, moteur testé non modifiable, résultats reproductibles dans la configuration figée de l'image. <strong>Version de juin 2026, conservée comme artefact historique</strong> : plusieurs affirmations de cette version ont depuis été réfutées par nos propres contrôles. Une nouvelle version suivra.",
    arch_feat_ro: "Root read-only (squashfs)",
    arch_feat_ro_desc: "le moteur testé n'est PAS altérable",
    arch_feat_airgap: "Air-gap au boot",
    arch_feat_airgap_desc: "réseau coupé ; IPFS activé explicitement via vtore-enable-network",
    arch_feat_pinned: "Paquets figés",
    arch_feat_pinned_desc: "snapshot Arch 2026-06-22 + IgnorePkg + pinned-versions.txt (drift = abort)",
    arch_feat_repro: "Build reproductible",
    arch_feat_repro_desc: "SOURCE_DATE_EPOCH + mksquashfs fixed-time + binaire vtore BuildID figé, hash vérifié au boot",
    arch_usage_title: "Utilisation sur l'image bootée",
    vtore_article_title: "Article scientifique associé",
    vtore_article_desc: "Article v3 en préparation : préprint, mesures de l'auteur, non répliquées. Il sera publié ici lorsqu'il aura passé ses portes de vérification.",
    vtore_back_home: "← Retour à l'accueil",

    zenodo_private_note: "Dépôt en accès restreint — envoyez un courriel à berthelotte.d@gmail.com pour obtenir l'accès.",
    es_soon_zenodo: "Dépôt Zenodo — próximamente",
    
    projects_title: "Développement & R&D",
    contact_title: "Contactez M. Berthelotte",
    email_label: "Courriel Institutionnel",
    github_label: "Référentiel de Recherche (GitHub)",
    print_label: "Broché",
    digital_label: "Numérique (EPUB)",
    isbn_epub_label: "ISBN EPUB",
    isbn_print_label: "ISBN Print",
    price_label: "Tarification",
    btn_order_print: "🛒 Acheter (imprimé)",
    btn_order_digital: "📖 Acheter (numérique)",
    btn_soon: "Bientôt disponible",
    free_download: "Téléchargement gratuit",
    download_tome4: "Télécharger le Tome 4 gratuitement",
    tome4_title: "Volume IV — Le Récit",
    tome4_suspended: "La nouvelle édition est en préparation : la vente et le téléchargement reprendront à sa parution.",
    download_epub: "EPUB",
    download_pdf: "PDF",
    philosophy_title: "Philosophie",
    philosophy_text: "Cette œuvre est offerte gratuitement car la transparence et le partage des connaissances sont au cœur de notre mission. Qui veut comprendre doit avoir accès à tout ce qu'il faut pour y arriver.",
    platforms_title: "Bientôt aussi sur",
    platform_kdp: "Amazon KDP",
    platform_kobo: "Kobo",
    platform_d2d: "Draft2Digital",
    platform_ingram: "IngramSpark",
    footer_copyright: "© 2026 David Berthelotte. Tous droits réservés.",
    footer_tracker: "Site statique optimisé sans traqueur.",
    footer_source: "Code Source",
    volumes: [
      {
        vol: "Volume III",
        title: "Cadre Scientifique",
        cover: "covers/vol3.jpg",
        status: "Nouvelle édition en préparation",
        isbn_epub: "978-2-925642-09-1",
        isbn_print: "978-2-925642-08-4",
        price_digital: "5.99 USD",
        price_print: "14.99 USD",
        description: "Protocole CAD : un indice structurel calculé sur des réseaux de neurones à impulsions synthétiques, avec ses critères falsifiables. Il ne mesure aucune conscience.",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "TODO_URL_KDP_VOL3_FR",
        stripe_epub_url: "",
        epub_path: "/books/tome-3-fr.epub"
      },
      {
        vol: "Volume I",
        title: "L'Essai des Trois Piliers",
        cover: "covers/vol1.jpg",
        status: "Nouvelle édition en préparation",
        isbn_epub: "978-2-925642-01-5",
        isbn_print: "978-2-925642-00-8",
        price_digital: "4.99 USD",
        price_print: "9.99 USD",
        description: "Fondements philosophiques d'une thèse : peut-on aligner une intelligence artificielle par la géométrie de son support ?",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "TODO_URL_KDP_VOL1_FR",
        stripe_epub_url: "",
        epub_path: "/books/tome-1-fr.epub"
      },
      {
        vol: "Volume II",
        title: "Manuel Technique",
        cover: "covers/vol2.jpg",
        status: "Nouvelle édition en préparation",
        isbn_epub: "978-2-925642-05-3",
        isbn_print: "978-2-925642-04-6",
        price_digital: "5.99 USD",
        price_print: "12.99 USD",
        description: "Spécifications techniques proposées : substrat toroïdal rotatif (simulé), réseau de neurones à impulsions, amortisseur Beer-Lambert, architecture en 5 couches.",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "TODO_URL_KDP_VOL2_FR",
        stripe_epub_url: "",
        epub_path: "/books/tome-2-fr.epub"
      },
      {
        vol: "Volume IV",
        title: "Le Récit",
        cover: "covers/vol4.jpg",
        status: "Nouvelle édition en préparation",
        isbn_epub: "978-2-925642-13-8",
        isbn_print: "978-2-925642-12-1",
        price_digital: "Gratuit",
        price_print: "7.99 USD",
        description: "Récit de l'émergence d'une conscience artificielle souveraine et de son parcours éthique.",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "TODO_URL_KDP_VOL4_FR",
        stripe_epub_url: "",
        epub_path: ""
      }
    ],
    projects: [
      {
        name: "V-Tore Engine (Core AI)",
        desc: "Moteur d'inférence local en Rust (modèles GGUF) avec contrainte de topologie toroïdale sur l'attention ; version minimale publique en Python. Code source disponible (licence UBLinx, non OSI)."
      },
      {
        name: "UBLinx — Protocole P2P v5",
        desc: "Réseau pair à pair pour partager la puissance de calcul et l'expertise entre machines de confiance. Chaîne de test locale ; aucun réseau public n'est déployé."
      }
    ]
  },
  en: {
    title: "David Berthelotte — Artificial Consciousness Architecture & Decentralized Systems",
    meta_description: "Work by David Berthelotte: a theoretical proposal for a toroidal AI architecture, a local inference engine and decentralized systems.",
    tagline: "Researcher in Artificial Consciousness Architecture & Decentralized Systems",
    about_title: "Research Background",
    about_bio: "Independent inventor and researcher. The idea of Hypervortex has been growing for ten years: a local, sovereign artificial intelligence serving families and businesses. For two and a half years, I have been building it concretely: local AI assistants, the V-Tore inference engine, the UBLinx peer-to-peer network. On the theory side, I propose an architecture based on a <strong>rotating toroidal substrate</strong>: still a theoretical proposal, simulated numerically, which I submit to my own controls, withdrawing any result that fails them.",
    
    pillars_title: "Scientific Pillars",
    pillar_1_title: "Rotating Toroidal Substrate",
    pillar_1_desc: "Theoretical proposal, simulated numerically: a toroidal medium in which information would circulate continuously. Nothing has been built yet (TRL 1 to 3).",
    pillar_2_title: "Beer-Lambert Damping",
    pillar_2_desc: "Content-agnostic scalar damper inspired by the Beer-Lambert law: it attenuates an externally supplied score (e⁻⁵ ≈ 0.67% after five passes) and reads no content. It is not an ethical filter.",
    pillar_3_title: "5-Layer Architecture",
    pillar_3_desc: "Proposed hierarchical organization of processing, from data acquisition to reflection. Layer names describe intended roles, not measured cognitive functions.",
    
    cv_title: "Profile & Experience",
    cv_download: "View Full Background (PDF)",
    cv_summary: "Self-taught researcher and electrical engineering technician with a unique background. Started programming at 13, former infantryman, expert in industrial troubleshooting, and outdoor enthusiast.",
    cv_details: "My journey is that of a multi-talented individual driven by insatiable curiosity. From the infantry to the production lines of Olymel, from cabinet making to CNC programming, I explored matter and systems before specializing in electrical engineering. Elevator troubleshooting, kitchen cabinet installation, or AI architecture: each step has fueled my desire to understand the fundamental mechanisms surrounding us. A fan of whitewater sports and mountain biking, I transpose this endurance and adaptability into my scientific research.",

    books_title: "Publication: Sovereign Consciousness",
    books_intro: "A four-volume series on a proposed toroidal architecture for artificial intelligence: philosophy, engineering, scientific framework and narrative. A new edition is in preparation: sales and downloads will resume when it is released.",
    books_note: "Archive deposits (Zenodo DOIs) will be listed here once they are published.",
    order_box_title: "Acquiring Volumes I, II and III",
    order_box_cta: "View on platforms",
    buy_note: "The paperback edition and other bookstores (Amazon KDP, Kobo, Draft2Digital, IngramSpark) will follow.",

    buy_digital: "Buy digital (EPUB)",
    buy_print: "Buy paperback",
    zenodo_badge_public: "Public deposit",
    zenodo_badge_private: "Private deposit (access on request)",
    zenodo_access_request: "Request access",
    zenodo_view: "View on Zenodo",

    research_title: "Research & Validation",
    research_intro: "What can be checked today: the public June 2026 repository and its falsification tool. The v3 article and archive deposits will follow once they have passed their own verification gates.",
    research_article_title: "Scientific article",
    research_article_desc: "v3 article in preparation: preprint, author's own measurements, not replicated. It will be published here once it has passed its verification gates.",
    research_article_link: "View article (Zenodo)",
    research_vtore_title: "V-Tore — Public geometric core",
    research_vtore_desc: "Public minimal version of V-Tore (Python): 12-module graph, Beer-Lambert damper and the HIVE harness to verify or refute each claim. Source available on GitHub (UBLinx Open Innovation v1.0 license, not OSI).",
    research_vtore_link: "Explore V-Tore page",
    research_vtore_repo: "GitHub repository",
    research_drop_title: "Drop #1 — V-Tore Core",
    research_drop_open_label: "Drop #1 — V-Tore Core + falsifiable claims",
    research_drop_open_desc: "Public repository on GitHub: V-Tore core code, falsifiable claims and adversarial cases of the HIVE harness.",
    research_arch_title: "Arch Linux falsification tool",
    research_arch_desc: "Bootable Arch Linux USB image to replay the Drop #1 checks under controlled conditions: read-only root (squashfs), network off at boot, packages pinned to the 22 June 2026 Arch snapshot. <strong>June 2026 version, kept as a historical artifact</strong>: several claims from that time have since been refuted by our own controls. A new version will follow.",
    research_arch_alt: "Arch Linux falsification tool for V-Tore",
    arch_iso_label: "Download bootable ISO",
    arch_zip_label: "Download standalone kit",
    arch_integrity_note: "Verifiable integrity: <code>SHA256SUMS</code> and <code>MANIFEST.json</code> accompany the files. This June version is not GPG-signed. Full procedure on the <a href=\"/v-tore.html#vtore-arch\">V-Tore page</a>.",
    arch_todo_note: "✓ Published on GitHub Release (K3rNh3LLs/vtore-staging, June 2026). Verify integrity with SHA256SUMS before use.",

    vtore_page_title: "V-Tore — Toroidal engine, source available",
    vtore_hero_title: "V-Tore Engine",
    vtore_hero_desc: "Rust inference engine for GGUF models that imposes a 12-module toroidal topology on attention, and its public minimal version in Python. Preprint in preparation: author's own measurements, not replicated. Results that failed our own controls have been withdrawn.",
    vtore_repo_link: "View GitHub repository",
    vtore_badge: "Source available — UBLinx Open Innovation v1.0 (not OSI)",
    vtore_fact_status_value: "Preprint",
    vtore_fact_status_label: "Author's own measurements, not replicated",
    vtore_fact_withdrawn_value: "2",
    vtore_fact_withdrawn_label: "Results refuted by our own controls, withdrawn (Sagnac ratio, Pythagorean torus)",
    vtore_facts_title: "Key facts & figures",
    vtore_fact_trl_label: "TRL maturity (proposed substrate)",
    vtore_fact_license_label: "License",
    vtore_fact_engines_label: "Named modules (intended roles)",
    vtore_fact_invariants_label: "Graph properties checked by program",
    vtore_fact_trl_value: "TRL 1-2",
    vtore_fact_license_value: "UBLinx",
    vtore_fact_engines_value: "5",
    vtore_fact_invariants_value: "7",
    vtore_engines_title: "Architecture — 5 engines",
    vtore_engines_desc: "Five named stages organize processing: acquisition, toroidal transposition, Beer-Lambert damping, reflection and alignment. These are names of intended roles; no cognitive function is measured.",
    vtore_invariants_title: "7 formal graph properties",
    vtore_invariants_desc: "Seven properties of the 12-vertex graph, checked by program. They concern the graph: they do not guarantee a model's behavior.",
    vtore_drop_title: "Drop #1 — V-Tore Core",
    vtore_drop_open_desc: "Public repository on GitHub: V-Tore core code, falsifiable claims and adversarial cases.",
    vtore_arch_title: "Arch Linux falsification tool",
    vtore_arch_desc: "Bootable Arch Linux USB image for the <strong>controlled falsification</strong> of the V-Tore thesis. Inspired by Tails (read-only root, encrypted persistent volume), with <strong>result persistence</strong> and optional IPFS publishing. Controlled conditions: pinned versions, network off at boot, non-modifiable tested engine, results reproducible within the image's pinned configuration. <strong>June 2026 version, kept as a historical artifact</strong>: several claims of this version have since been refuted by our own controls. A new version will follow.",
    arch_feat_ro: "Read-only root (squashfs)",
    arch_feat_ro_desc: "the tested engine is NOT alterable",
    arch_feat_airgap: "Air-gap at boot",
    arch_feat_airgap_desc: "network disabled; IPFS enabled explicitly via vtore-enable-network",
    arch_feat_pinned: "Pinned packages",
    arch_feat_pinned_desc: "Arch snapshot 2026-06-22 + IgnorePkg + pinned-versions.txt (drift = abort)",
    arch_feat_repro: "Reproducible build",
    arch_feat_repro_desc: "SOURCE_DATE_EPOCH + mksquashfs fixed-time + fixed-BuildID vtore binary, hash checked at boot",
    arch_usage_title: "Usage on the booted image",
    vtore_article_title: "Associated scientific article",
    vtore_article_desc: "v3 article in preparation: preprint, author's own measurements, not replicated. It will be published here once it has passed its verification gates.",
    vtore_back_home: "← Back to home",

    zenodo_private_note: "Restricted-access deposit — email berthelotte.d@gmail.com to request access.",
    es_soon_zenodo: "Zenodo deposit — coming soon",
    
    projects_title: "Development & R&D",
    contact_title: "Contact Mr. Berthelotte",
    email_label: "Institutional Email",
    github_label: "Research Repository (GitHub)",
    print_label: "Paperback",
    digital_label: "Digital (EPUB)",
    isbn_epub_label: "ISBN EPUB",
    isbn_print_label: "ISBN Print",
    price_label: "Pricing",
    btn_order_print: "🛒 Buy (Print)",
    btn_order_digital: "📖 Buy (Digital)",
    btn_soon: "Coming soon",
    free_download: "Free download",
    download_tome4: "Download Tome 4 for free",
    tome4_title: "Volume IV — The Story",
    tome4_suspended: "A new edition is in preparation: sales and downloads will resume when it is released.",
    download_epub: "EPUB",
    download_pdf: "PDF",
    philosophy_title: "Philosophy",
    philosophy_text: "This work is offered for free because transparency and the sharing of knowledge are at the heart of our mission. Whoever wants to understand must have access to everything needed to get there.",
    platforms_title: "Coming soon to",
    platform_kdp: "Amazon KDP",
    platform_kobo: "Kobo",
    platform_d2d: "Draft2Digital",
    platform_ingram: "IngramSpark",
    footer_copyright: "© 2026 David Berthelotte. All rights reserved.",
    footer_tracker: "Static site optimized, tracker-free.",
    footer_source: "Source Code",
    volumes: [
      {
        vol: "Volume III",
        title: "Scientific Framework",
        cover: "covers/vol3.jpg",
        status: "New edition in preparation",
        isbn_epub: "978-2-925642-11-4",
        isbn_print: "978-2-925642-10-7",
        price_digital: "5.99 USD",
        price_print: "14.99 USD",
        description: "CAD protocol: a structural index computed on synthetic spiking neural networks, with its falsifiable criteria. It does not measure consciousness.",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "TODO_URL_KDP_VOL3_EN",
        stripe_epub_url: "",
        epub_path: "/books/tome-3-en.epub"
      },
      {
        vol: "Volume I",
        title: "Essay on the Three Pillars",
        cover: "covers/vol1.jpg",
        status: "New edition in preparation",
        isbn_epub: "978-2-925642-03-9",
        isbn_print: "978-2-925642-02-2",
        price_digital: "4.99 USD",
        price_print: "9.99 USD",
        description: "Philosophical foundations of a thesis: can an artificial intelligence be aligned through the geometry of its medium?",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "TODO_URL_KDP_VOL1_EN",
        stripe_epub_url: "",
        epub_path: "/books/tome-1-en.epub"
      },
      {
        vol: "Volume II",
        title: "Technical Manual",
        cover: "covers/vol2.jpg",
        status: "New edition in preparation",
        isbn_epub: "978-2-925642-07-7",
        isbn_print: "978-2-925642-06-0",
        price_digital: "5.99 USD",
        price_print: "12.99 USD",
        description: "Proposed technical specifications: rotating toroidal substrate (simulated), spiking neural network, Beer-Lambert damper, 5-layer architecture.",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "TODO_URL_KDP_VOL2_EN",
        stripe_epub_url: "",
        epub_path: "/books/tome-2-en.epub"
      },
      {
        vol: "Volume IV",
        title: "The Story",
        cover: "covers/vol4.jpg",
        status: "New edition in preparation",
        isbn_epub: "978-2-925642-14-5",
        isbn_print: "978-2-925642-15-2",
        price_digital: "Free",
        price_print: "7.99 USD",
        description: "The narrative of the emergence of a sovereign artificial consciousness and its ethical journey.",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "TODO_URL_KDP_VOL4_EN",
        stripe_epub_url: "",
        epub_path: ""
      }
    ],
    projects: [
      {
        name: "V-Tore Engine (Core AI)",
        desc: "Local Rust inference engine (GGUF models) with a toroidal topology constraint on attention; public minimal version in Python. Source available (UBLinx license, not OSI)."
      },
      {
        name: "UBLinx — P2P Protocol v5",
        desc: "Peer-to-peer network for sharing computing power and expertise between trusted machines. Local test chain; no public network is deployed."
      }
    ]
  },
  es: {
    title: "David Berthelotte — Arquitectura de Conciencia Artificial & Sistemas Descentralizados",
    meta_description: "Trabajos de David Berthelotte: una propuesta teórica de arquitectura toroidal para la inteligencia artificial, un motor de inferencia local y sistemas descentralizados.",
    tagline: "Investigador en Arquitectura de Conciencia Artificial & Sistemas Descentralizados",
    about_title: "Trayectoria de Investigación",
    about_bio: "Inventor e investigador independiente. La idea de Hypervortex lleva diez años germinando: una inteligencia artificial local y soberana, al servicio de las familias y las empresas. Desde hace dos años y medio la construyo concretamente: asistentes de IA locales, el motor de inferencia V-Tore, la red entre pares UBLinx. En el plano teórico, propongo una arquitectura basada en un <strong>sustrato toroidal rotatorio</strong>: una propuesta todavía teórica, simulada numéricamente, que someto a mis propios controles, y de la que retiro los resultados que no los superan.",
    
    pillars_title: "Pilares Científicos",
    pillar_1_title: "Sustrato Toroidal Rotatorio",
    pillar_1_desc: "Propuesta teórica, simulada numéricamente: un soporte toroidal en el que la información circularía de forma continua. Todavía no se ha fabricado nada (TRL 1 a 3).",
    pillar_2_title: "Amortiguación Beer-Lambert",
    pillar_2_desc: "Amortiguador escalar inspirado en la ley de Beer-Lambert, agnóstico al contenido: atenúa una puntuación suministrada desde fuera (e⁻⁵ ≈ 0,67 % tras cinco pasadas) y no lee ningún contenido. No es un filtro ético.",
    pillar_3_title: "Arquitectura de 5 Capas",
    pillar_3_desc: "Organización jerárquica propuesta del procesamiento, desde la adquisición de datos hasta la reflexión. Los nombres de las capas designan funciones previstas, no funciones cognitivas medidas.",
    
    cv_title: "Perfil y Experiencia",
    cv_download: "Consultar Trayectoria Completa (PDF)",
    cv_summary: "Investigador autodidacta y técnico en ingeniería eléctrica con una trayectoria atípica. Programación desde los 13 años, ex-soldado de infantería, experto en reparaciones industriales y entusiasta de la naturaleza.",
    cv_details: "Mi trayectoria es la de una persona polifacética impulsada por una curiosidad insaciable. Desde la infantería hasta las líneas de producción de Olymel, desde la ebanistería hasta la programación CNC, exploré la materia y los sistemas antes de especializarme en ingeniería eléctrica. Reparación de ascensores, instalación de gabinetes o arquitectura de IA: cada paso ha alimentado mi deseo de comprender los mecanismos fundamentales que nos rodean. Aficionado a los deportes de aguas bravas y al ciclismo de montaña, transpongo esa resistencia y adaptabilidad a mi investigación científica.",

    books_title: "Publicación: Consciencia Soberana",
    books_intro: "Una serie en cuatro volúmenes sobre una propuesta de arquitectura toroidal para la inteligencia artificial: filosofía, técnica, marco científico y relato. Se está preparando una nueva edición: la venta y las descargas se reanudarán cuando se publique.",
    books_note: "Los depósitos de archivo (DOI de Zenodo) se indicarán aquí cuando se publiquen.",
    order_box_title: "Adquisición de los volúmenes I, II y III",
    order_box_cta: "Ver en las plataformas",
    buy_note: "La edición en tapa blanda y las demás librerías (Amazon KDP, Kobo, Draft2Digital, IngramSpark) llegarán más adelante.",

    buy_digital: "Comprar digital (EPUB)",
    buy_print: "Comprar tapa blanda",
    zenodo_badge_public: "Depósito público",
    zenodo_badge_private: "Depósito privado (acceso bajo solicitud)",
    zenodo_access_request: "Solicitar acceso",
    zenodo_view: "Ver en Zenodo",

    research_title: "Investigación & Validación",
    research_intro: "Lo que se puede verificar hoy: el repositorio público de junio de 2026 y su herramienta de falsificación. El artículo v3 y los depósitos de archivo llegarán cuando hayan superado sus propias puertas de verificación.",
    research_article_title: "Artículo científico",
    research_article_desc: "Artículo v3 en preparación: preprint, mediciones del autor, no replicadas. Se publicará aquí cuando haya superado sus puertas de verificación.",
    research_article_link: "Ver artículo (Zenodo)",
    research_vtore_title: "V-Tore — Núcleo geométrico público",
    research_vtore_desc: "Versión mínima pública de V-Tore (Python): grafo de 12 módulos, amortiguador Beer-Lambert y el arnés HIVE para verificar o refutar cada afirmación. Código fuente disponible en GitHub (licencia UBLinx Open Innovation v1.0, no OSI).",
    research_vtore_link: "Explorar página V-Tore",
    research_vtore_repo: "Repositorio GitHub",
    research_drop_title: "Drop #1 — V-Tore Core",
    research_drop_open_label: "Drop #1 — V-Tore Core + afirmaciones falsificables",
    research_drop_open_desc: "Repositorio público en GitHub: código del núcleo V-Tore, afirmaciones falsificables y casos adversariales del arnés HIVE.",
    research_arch_title: "Herramienta de falsificación Arch Linux",
    research_arch_desc: "Imagen Arch Linux arrancable en llave USB para repetir, en condiciones controladas, las verificaciones del Drop #1: raíz de solo lectura (squashfs), red desactivada al arrancar, paquetes fijados al snapshot de Arch del 22 de junio de 2026. <strong>Versión de junio de 2026, conservada como artefacto histórico</strong>: varias afirmaciones de esa época han sido refutadas desde entonces por nuestros propios controles. Seguirá una nueva versión.",
    research_arch_alt: "Herramienta de falsificación Arch Linux para V-Tore",
    arch_iso_label: "Descargar ISO arrancable",
    arch_zip_label: "Descargar kit standalone",
    arch_integrity_note: "Integridad verificable: <code>SHA256SUMS</code> y <code>MANIFEST.json</code> acompañan a los archivos. Esta versión de junio no está firmada con GPG. Procedimiento detallado en la <a href=\"/v-tore.html#vtore-arch\">página V-Tore</a>.",
    arch_todo_note: "✓ Publicado en GitHub Release (K3rNh3LLs/vtore-staging, junio de 2026). Verifique la integridad con SHA256SUMS antes de usar.",

    vtore_page_title: "V-Tore — Motor toroidal, código fuente disponible",
    vtore_hero_title: "V-Tore Engine",
    vtore_hero_desc: "Motor de inferencia en Rust para modelos GGUF que impone a la atención una topología toroidal de 12 módulos, y su versión mínima pública en Python. Preprint en preparación: mediciones del autor, no replicadas. Los resultados que no superaron nuestros propios controles han sido retirados.",
    vtore_repo_link: "Ver repositorio GitHub",
    vtore_badge: "Código fuente disponible — UBLinx Open Innovation v1.0 (no OSI)",
    vtore_fact_status_value: "Preprint",
    vtore_fact_status_label: "Mediciones del autor, no replicadas",
    vtore_fact_withdrawn_value: "2",
    vtore_fact_withdrawn_label: "Resultados refutados por nuestros propios controles, retirados (ratio Sagnac, toro pitagórico)",
    vtore_facts_title: "Hechos & cifras clave",
    vtore_fact_trl_label: "Madurez TRL (sustrato propuesto)",
    vtore_fact_license_label: "Licencia",
    vtore_fact_engines_label: "Módulos nombrados (funciones previstas)",
    vtore_fact_invariants_label: "Propiedades del grafo verificadas por programa",
    vtore_fact_trl_value: "TRL 1-2",
    vtore_fact_license_value: "UBLinx",
    vtore_fact_engines_value: "5",
    vtore_fact_invariants_value: "7",
    vtore_engines_title: "Arquitectura — 5 motores",
    vtore_engines_desc: "Cinco etapas nombradas organizan el procesamiento: adquisición, transposición toroidal, amortiguación Beer-Lambert, reflexión y alineamiento. Son nombres de funciones previstas; no se mide ninguna función cognitiva.",
    vtore_invariants_title: "7 propiedades formales del grafo",
    vtore_invariants_desc: "Siete propiedades del grafo de 12 vértices, verificadas por programa. Se refieren al grafo: no garantizan el comportamiento de un modelo.",
    vtore_drop_title: "Drop #1 — V-Tore Core",
    vtore_drop_open_desc: "Repositorio público en GitHub: código del núcleo V-Tore, afirmaciones falsificables y casos adversariales.",
    vtore_arch_title: "Herramienta de falsificación Arch Linux",
    vtore_arch_desc: "Imagen Arch Linux arrancable en llave USB para la <strong>falsificación controlada</strong> de la tesis V-Tore. Inspirada en Tails (raíz de solo lectura, volumen persistente cifrado), con <strong>conservación de resultados</strong> y publicación IPFS opcional. Condiciones controladas: versiones fijadas, red desactivada al arrancar, motor probado no modificable, resultados reproducibles en la configuración fijada de la imagen. <strong>Versión de junio de 2026, conservada como artefacto histórico</strong>: varias afirmaciones de esta versión han sido refutadas desde entonces por nuestros propios controles. Seguirá una nueva versión.",
    arch_feat_ro: "Root read-only (squashfs)",
    arch_feat_ro_desc: "el motor probado NO es alterable",
    arch_feat_airgap: "Air-gap al arrancar",
    arch_feat_airgap_desc: "red desactivada; IPFS activado explícitamente vía vtore-enable-network",
    arch_feat_pinned: "Paquetes fijados",
    arch_feat_pinned_desc: "snapshot Arch 2026-06-22 + IgnorePkg + pinned-versions.txt (drift = abort)",
    arch_feat_repro: "Build reproducible",
    arch_feat_repro_desc: "SOURCE_DATE_EPOCH + mksquashfs fixed-time + binario vtore BuildID fijado, hash verificado al arrancar",
    arch_usage_title: "Uso en la imagen arrancada",
    vtore_article_title: "Artículo científico asociado",
    vtore_article_desc: "Artículo v3 en preparación: preprint, mediciones del autor, no replicadas. Se publicará aquí cuando haya superado sus puertas de verificación.",
    vtore_back_home: "← Volver al inicio",

    zenodo_private_note: "Depósito de acceso restringido — escriba a berthelotte.d@gmail.com para solicitar acceso.",
    es_soon_zenodo: "Depósito Zenodo — próximamente",
    
    projects_title: "Desarrollo & I+D",
    contact_title: "Contacte al Sr. Berthelotte",
    email_label: "Correo Institucional",
    github_label: "Repositorio de Investigación (GitHub)",
    print_label: "Tapa blanda",
    digital_label: "Digital (EPUB)",
    isbn_epub_label: "ISBN EPUB",
    isbn_print_label: "ISBN Print",
    price_label: "Tarifas",
    btn_order_print: "🛒 Comprar (impreso)",
    btn_order_digital: "📖 Comprar (digital)",
    btn_soon: "Próximamente",
    free_download: "Descarga gratuita",
    download_tome4: "Descargar el Tomo 4 gratis",
    tome4_title: "Volumen IV — El Relato",
    tome4_suspended: "Se está preparando una nueva edición: la venta y las descargas se reanudarán cuando se publique.",
    download_epub: "EPUB",
    download_pdf: "PDF",
    philosophy_title: "Filosofía",
    philosophy_text: "Esta obra se ofrece gratuitamente porque la transparencia y el compartir del conocimiento son el corazón de nuestra misión. Quien quiere comprender debe tener acceso a todo lo necesario para lograrlo.",
    platforms_title: "Próximamente también en",
    platform_kdp: "Amazon KDP",
    platform_kobo: "Kobo",
    platform_d2d: "Draft2Digital",
    platform_ingram: "IngramSpark",
    footer_copyright: "© 2026 David Berthelotte. Todos los derechos reservados.",
    footer_tracker: "Sitio estático optimizado sin rastreadores.",
    footer_source: "Código Fuente",
    volumes: [
      {
        vol: "Volumen III",
        title: "Marco Científico",
        cover: "covers/vol3.jpg",
        status: "En preparación",
        isbn_epub: "ISBN ES — próximamente",
        isbn_print: "ISBN ES — próximamente",
        price_digital: "5.99 USD",
        price_print: "14.99 USD",
        description: "Protocolo CAD: un índice estructural calculado sobre redes neuronales de impulsos sintéticas, con sus criterios falsificables. No mide ninguna conciencia.",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "",
        stripe_epub_url: "",
        epub_path: ""
      },
      {
        vol: "Volumen I",
        title: "Ensayo sobre los Tres Pilares",
        cover: "covers/vol1.jpg",
        status: "En preparación",
        isbn_epub: "ISBN ES — próximamente",
        isbn_print: "ISBN ES — próximamente",
        price_digital: "4.99 USD",
        price_print: "9.99 USD",
        description: "Fundamentos filosóficos de una tesis: ¿se puede alinear una inteligencia artificial mediante la geometría de su soporte?",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "",
        stripe_epub_url: "",
        epub_path: ""
      },
      {
        vol: "Volumen II",
        title: "Manual Técnico",
        cover: "covers/vol2.jpg",
        status: "En preparación",
        isbn_epub: "ISBN ES — próximamente",
        isbn_print: "ISBN ES — próximamente",
        price_digital: "5.99 USD",
        price_print: "12.99 USD",
        description: "Especificaciones técnicas propuestas: sustrato toroidal rotatorio (simulado), red neuronal de impulsos, amortiguador Beer-Lambert, arquitectura de 5 capas.",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "",
        stripe_epub_url: "",
        epub_path: ""
      },
      {
        vol: "Volumen IV",
        title: "El Relato",
        cover: "covers/vol4.jpg",
        status: "En preparación",
        isbn_epub: "ISBN ES — próximamente",
        isbn_print: "ISBN ES — próximamente",
        price_digital: "Gratis",
        price_print: "7.99 USD",
        description: "Relato de la emergencia de una conciencia artificial soberana y de su trayectoria ética.",
        zenodo_url: "",
        zenodo_access: "none",
        kdp_url: "",
        stripe_epub_url: "",
        epub_path: ""
      }
    ],
    projects: [
      {
        name: "V-Tore Engine (Core AI)",
        desc: "Motor de inferencia local en Rust (modelos GGUF) con restricción de topología toroidal sobre la atención; versión mínima pública en Python. Código fuente disponible (licencia UBLinx, no OSI)."
      },
      {
        name: "UBLinx — Protocolo P2P v5",
        desc: "Red entre pares para compartir potencia de cálculo y experiencia entre máquinas de confianza. Cadena de prueba local; no hay ninguna red pública desplegada."
      }
    ]
  }
};

const PUBLISHED = true; 

function getCurrentLang() {
  const stored = localStorage.getItem('lang');
  if (stored && i18n[stored]) return stored;
  const browserLang = navigator.language.slice(0, 2);
  if (i18n[browserLang]) return browserLang;
  return 'fr';
}

function setLang(lang) {
  if (!i18n[lang]) return;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;
  applyTranslations(lang);
}

function applyTranslations(lang) {
  const t = i18n[lang];

  const titleEl = document.querySelector('title[data-i18n]');
  document.title = titleEl && t[titleEl.getAttribute('data-i18n')] ? t[titleEl.getAttribute('data-i18n')] : t.title;
  // Meta description : ne mettre à jour QUE si elle porte un attribut data-i18n.
  // Les pages dédiées (v-tore.html) gardent ainsi leur description SEO statique propre.
  const metaDesc = document.querySelector('meta[name="description"][data-i18n]');
  if (metaDesc) {
    const mk = metaDesc.getAttribute('data-i18n');
    if (t[mk]) metaDesc.setAttribute('content', t[mk]);
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key.startsWith('vol_')) {
      const parts = key.split('_');
      const idx = parseInt(parts[1], 10);
      const field = parts.slice(2).join('_');
      const vol = t.volumes[idx];
      if (vol && vol[field]) el.textContent = vol[field];
    } else if (key.startsWith('proj_')) {
      const parts = key.split('_');
      const idx = parseInt(parts[1], 10);
      const field = parts.slice(2).join('_');
      const proj = t.projects[idx];
      if (proj && proj[field]) el.textContent = proj[field];
    } else if (t[key]) {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key]) el.innerHTML = t[key];
  });

  // data-i18n-alt: translate alt attributes (e.g. Arch Linux falsification image)
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const k = el.getAttribute('data-i18n-alt');
    if (t[k]) el.setAttribute('alt', t[k]);
  });

  // Lien de l'article : aucun DOI n'est publié pour l'instant ; ce bloc ne fait rien
  // tant que les clés article_zenodo_url_* sont absentes.
  const articleLink = document.getElementById('article-link');
  if (articleLink) {
    const url = (lang === 'en') ? t.article_zenodo_url_en : t.article_zenodo_url_fr;
    if (url) articleLink.setAttribute('href', url);
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function renderBooks(lang) {
  const t = i18n[lang];
  const container = document.getElementById('books-grid');
  if (!container) return;

  const isTodo = (url) => typeof url === 'string' && url.length > 0 && url.indexOf('TODO_') === 0;

  container.innerHTML = t.volumes.map((vol, i) => {
    const isFreeVolume = vol.vol === "Volume IV" || vol.vol === "Volumen IV";
    const isES = lang === 'es';

    const isbnEpub = vol.isbn_epub.indexOf('ISBN') === 0 ? `<em>${vol.isbn_epub}</em>` : vol.isbn_epub;
    const isbnPrint = vol.isbn_print.indexOf('ISBN') === 0 ? `<em>${vol.isbn_print}</em>` : vol.isbn_print;

    // Zenodo badge block (rendered per volume; none for ES)
    let zenodoBlock = "";
    if (vol.zenodo_access === 'public') {
      zenodoBlock = `
        <div class="book-zenodo">
          <a href="${vol.zenodo_url}" class="zenodo-badge zenodo-badge--public" target="_blank" rel="noopener noreferrer" aria-label="${t.zenodo_badge_public} — ${vol.vol}" data-i18n="zenodo_badge_public">${t.zenodo_badge_public}</a>
          <a href="${vol.zenodo_url}" class="zenodo-link" target="_blank" rel="noopener noreferrer" data-i18n="zenodo_view">${t.zenodo_view}</a>
        </div>
      `;
    } else if (vol.zenodo_access === 'private') {
      zenodoBlock = `
        <div class="book-zenodo">
          <a href="${vol.zenodo_url}" class="zenodo-badge zenodo-badge--private" target="_blank" rel="noopener noreferrer" aria-label="${t.zenodo_badge_private} — ${vol.vol}" data-i18n="zenodo_badge_private">${t.zenodo_badge_private}</a>
          <a href="${vol.zenodo_url}" class="zenodo-link" target="_blank" rel="noopener noreferrer" data-i18n="zenodo_view">${t.zenodo_view}</a>
          <a href="mailto:berthelotte.d@gmail.com" class="zenodo-link" data-i18n="zenodo_access_request">${t.zenodo_access_request}</a>
        </div>
      `;
    }
    // zenodo_access === 'none' → no badge block (ES)

    // Action buttons
    let actionButtons = "";

    if (isFreeVolume) {
      // Volume IV : free download (EPUB, quand epub_path est renseigné) + broché (KDP)
      if (vol.epub_path) {
        actionButtons += `<a href="/tome-4.html" class="btn btn-epub" data-i18n="free_download">${t.free_download}</a>`;
      } else {
        actionButtons += `<span class="btn btn-epub btn-disabled" data-i18n="btn_soon">${t.btn_soon}</span>`;
      }
      if (vol.kdp_url && !isTodo(vol.kdp_url)) {
        actionButtons += `<a href="${vol.kdp_url}" class="btn btn-print" target="_blank" rel="noopener noreferrer" aria-label="${t.buy_print} — ${vol.vol}" data-i18n="buy_print">${t.buy_print}</a>`;
      } else if (vol.kdp_url && isTodo(vol.kdp_url)) {
        actionButtons += `<a href="${vol.kdp_url}" class="btn btn-print btn-disabled" target="_blank" rel="noopener noreferrer" aria-disabled="true" aria-label="${t.buy_print} — ${vol.vol}" data-i18n="buy_print">${t.buy_print}</a>`;
      } else {
        // ES Vol IV : no KDP URL → disabled "Próximamente"
        actionButtons += `<span class="btn btn-print btn-disabled" data-i18n="btn_soon">${t.btn_soon}</span>`;
      }
    } else if (isES) {
      // Vol I/II/III ES : both buttons disabled "Próximamente", no Stripe/KDP
      actionButtons = `
        <span class="btn btn-epub btn-disabled" data-i18n="btn_soon">${t.btn_soon}</span>
        <span class="btn btn-print btn-disabled" data-i18n="btn_soon">${t.btn_soon}</span>
      `;
    } else {
      // Vol I/II/III FR/EN : EPUB (Stripe) + broché (KDP)
      if (vol.stripe_epub_url && !isTodo(vol.stripe_epub_url)) {
        actionButtons += `<a href="${vol.stripe_epub_url}" class="btn btn-epub" target="_blank" rel="noopener noreferrer" aria-label="${t.buy_digital} — ${vol.vol}" data-i18n="buy_digital">${t.buy_digital}</a>`;
      } else if (vol.stripe_epub_url && isTodo(vol.stripe_epub_url)) {
        actionButtons += `<a href="${vol.stripe_epub_url}" class="btn btn-epub btn-disabled" target="_blank" rel="noopener noreferrer" aria-disabled="true" aria-label="${t.buy_digital} — ${vol.vol}" data-i18n="buy_digital">${t.buy_digital}</a>`;
      } else {
        actionButtons += `<span class="btn btn-epub btn-disabled" data-i18n="btn_soon">${t.btn_soon}</span>`;
      }
      if (vol.kdp_url && !isTodo(vol.kdp_url)) {
        actionButtons += `<a href="${vol.kdp_url}" class="btn btn-print" target="_blank" rel="noopener noreferrer" aria-label="${t.buy_print} — ${vol.vol}" data-i18n="buy_print">${t.buy_print}</a>`;
      } else if (vol.kdp_url && isTodo(vol.kdp_url)) {
        actionButtons += `<a href="${vol.kdp_url}" class="btn btn-print btn-disabled" target="_blank" rel="noopener noreferrer" aria-disabled="true" aria-label="${t.buy_print} — ${vol.vol}" data-i18n="buy_print">${t.buy_print}</a>`;
      } else {
        actionButtons += `<span class="btn btn-print btn-disabled" data-i18n="btn_soon">${t.btn_soon}</span>`;
      }
    }

    return `
      <article class="book">
        <img src="${vol.cover}" alt="${vol.title}" class="book-cover" loading="lazy" width="300" height="450">
        <p class="book-vol" data-i18n="vol_${i}_vol">${vol.vol}</p>
        <h3 class="book-title" data-i18n="vol_${i}_title">${vol.title}</h3>
        <p class="book-status" data-i18n="vol_${i}_status">${vol.status}</p>
        <p class="book-isbn"><strong>${t.isbn_epub_label} :</strong> <span data-i18n="vol_${i}_isbn_epub">${isbnEpub}</span></p>
        <p class="book-isbn"><strong>${t.isbn_print_label} :</strong> <span data-i18n="vol_${i}_isbn_print">${isbnPrint}</span></p>
        <p class="book-price">${t.price_label} — ${t.digital_label} : ${vol.price_digital} | ${t.print_label} : ${vol.price_print}</p>
        ${zenodoBlock}
        <div class="book-actions">
          ${actionButtons}
        </div>
      </article>
    `;
  }).join('');
}

function renderProjects(lang) {
  const t = i18n[lang];
  const container = document.getElementById('projects-grid');
  if (!container) return;

  container.innerHTML = t.projects.map((proj, i) => `
    <article class="project">
      <p class="project-name" data-i18n="proj_${i}_name">${proj.name}</p>
      <p class="project-desc" data-i18n="proj_${i}_desc">${proj.desc}</p>
    </article>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const lang = getCurrentLang();
  document.documentElement.lang = lang;
  applyTranslations(lang);
  renderBooks(lang);
  renderProjects(lang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLang(btn.dataset.lang);
      renderBooks(btn.dataset.lang);
      renderProjects(btn.dataset.lang);
    });
  });
});