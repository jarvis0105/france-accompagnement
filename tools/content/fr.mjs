// Contenus — FRANÇAIS (langue de référence)
const todo = (s) => `<span class="todo">${s}</span>`;
const ANEF = "https://administration-etrangers-en-france.interieur.gouv.fr";
const SP = { label: "Service-Public.fr — Titres et cartes de séjour", url: "https://www.service-public.fr/particuliers/vosdroits/N110" };
const SP_NAT = { label: "Service-Public.fr — Naturalisation par décret", url: "https://www.service-public.fr/particuliers/vosdroits/F2213" };
const SP_RF = { label: "Service-Public.fr — Regroupement familial", url: "https://www.service-public.fr/particuliers/vosdroits/F11166" };
const SP_HOME = { label: "Service-Public.fr", url: "https://www.service-public.fr" };
const ANEF_SRC = { label: "Administration numérique pour les étrangers en France (ANEF)", url: ANEF };

export default {
  meta: {
    langName: "Français",
    dir: "ltr",
    locale: "fr_FR",
    slogan: "Vos démarches en France, notre accompagnement à chaque étape",
  },

  ui: {
    skip: "Aller au contenu",
    noticeLabel: "Information importante",
    privateNotice: `<strong>Service privé, indépendant de l'administration.</strong> Les démarches officielles sont gratuites sur les sites de l'État (ex. <a href="${ANEF}" rel="noopener">administration-etrangers-en-france.interieur.gouv.fr</a>).`,
    noLegalAdvice: "Nous ne délivrons pas de conseil juridique ; pour toute question de droit, consultez un avocat.",
    home: "Accueil",
    brandTag: "Assistance administrative",
    menu: "Menu",
    navLabel: "Navigation principale",
    navServices: "Démarches",
    langLabel: "Choisir la langue",
    ctaRdv: "Prendre rendez-vous",
    ctaContact: "Nous écrire",
    ctaQuote: "Demander un devis",
    ctaTitle: "Parlons de votre démarche",
    ctaText: "Décrivez votre situation : nous vous indiquons si et comment nous pouvons vous aider.",
    footerFirm: "Le cabinet",
    footerLegal: "Informations légales",
    toReplace: "numéro factice à remplacer",
    legalEntityTodo: "forme juridique et SIRET à compléter",
    quickActions: "Actions rapides",
    call: "Appeler",
    rdvShort: "Rendez-vous",
    breadcrumb: "Fil d'Ariane",
    learnMore: "En savoir plus",
    newTab: "(nouvel onglet)",
    asideLabel: "Informations complémentaires",
    directContact: "Nous joindre",
    emailTodo: "Adresse e-mail à définir",
    hoursTodo: "Horaires à définir",
    addressTodo: "Adresse à définir",
    draftBanner: "Modèle à compléter et à faire valider par un professionnel du droit avant toute mise en ligne.",
    frenchPrevails: null,
    notFoundTitle: "Cette page n'existe pas",
    notFoundText: "L'adresse est peut-être erronée ou la page a été déplacée.",
    backHome: "Retour à l'accueil",
    photoCreditTitle: "Crédits photographiques",
    photoCredit: "Photographies issues d'Unsplash, utilisées conformément à la licence Unsplash (unsplash.com/license). Les personnes représentées ne sont ni des clients ni des membres du cabinet.",
    step: "Étape",
    pickQuestion: "Une question avant de prendre rendez-vous ? Appelez le",
    svc: {
      audience: "À qui s'adresse cet accompagnement ?",
      cases: "Les situations accompagnées",
      scope: "Notre rôle",
      do: "Ce que nous faisons",
      dont: "Ce que nous ne faisons pas",
      docs: "Documents généralement demandés",
      docsNoteTitle: "Liste indicative",
      docsNote: "Les pièces exigées dépendent de votre situation et évoluent. Seule la liste fournie par l'administration pour votre démarche fait foi.",
      sources: "Sources officielles",
      sourcesText: "Avant toute démarche, vérifiez les conditions et la liste des pièces sur les sites officiels :",
      asideTitle: "Être accompagné",
      asideText: "Un premier échange permet de vérifier que votre demande relève bien de notre activité.",
      freeTitle: "Bon à savoir",
      freeText: "Les démarches sur les sites de l'État sont gratuites. Vous pouvez toujours les effectuer vous-même.",
    },
    form: {
      choose: "Sélectionnez…",
      other: "Autre demande",
      name: "Nom et prénom",
      email: "Adresse e-mail",
      phone: "Téléphone",
      optional: "Facultatif",
      language: "Langue souhaitée pour l'échange",
      languages: ["Français", "Arabe", "Anglais"],
      message: "Votre message",
      messageHint: "Décrivez brièvement votre demande, sans données sensibles.",
      procedure: "Démarche concernée",
      mode: "Mode d'échange souhaité",
      modes: ["Téléphone", "Visioconférence", "Sans préférence"],
      availability: "Vos disponibilités",
      availabilityHint: "Par exemple : mardi après-midi, jeudi matin",
      situation: "Quelques mots sur votre situation",
      quoteDescription: "Description de votre besoin",
      subjects: { contact: "Nouveau message", rdv: "Demande de rendez-vous", devis: "Demande de devis" },
      requiredNote: "Les champs marqués d'un astérisque (*) sont obligatoires.",
      sensitiveTitle: "Protégez vos données",
      sensitiveText: "N'indiquez ici ni numéro de titre de séjour ou de passeport, ni information médicale, et ne joignez aucun document. Un espace de dépôt sécurisé est prévu dans une évolution future du site.",
      consent: 'J\'accepte que les informations saisies soient utilisées pour répondre à ma demande, conformément à la <a href="{privacy}">politique de confidentialité</a>.',
      submit: { contact: "Envoyer le message", rdv: "Envoyer la demande", devis: "Demander un devis" },
    },
  },

  pages: {
    /* ------------------------------------------------------------ */
    home: {
      title: "France Accompagnement — Assistance administrative aux étrangers",
      description: "Cabinet privé d'assistance administrative pour les personnes étrangères en France : dossiers, plateformes en ligne, rendez-vous, courriers. En français, arabe et anglais.",
      eyebrow: "Assistance administrative privée",
      h1: "Vos démarches en France, notre accompagnement à chaque étape",
      lead: "Titre de séjour, naturalisation, regroupement familial, CAF, CPAM, logement : nous vous aidons à comprendre ce qui est demandé, à réunir un dossier complet et à utiliser les plateformes en ligne, en français, en arabe ou en anglais.",
      ctaServices: "Voir les démarches",
      stepsTitle: "Un accompagnement en quatre temps",
      steps: [
        { title: "Premier échange", text: "Nous faisons le point sur votre situation et la démarche concernée." },
        { title: "Liste des pièces", text: "Vous recevez une liste claire, établie d'après les sources officielles." },
        { title: "Vérification", text: "Nous relisons vos pièces et signalons ce qui manque." },
        { title: "Dépôt et suivi", text: "Nous vous aidons à déposer en ligne et à suivre l'avancement." },
      ],
      servicesEyebrow: "Nos domaines",
      servicesTitle: "Les démarches que nous accompagnons",
      servicesText: "Chaque page précise à qui s'adresse l'accompagnement, ce que nous faisons et ce qui relève d'autres professionnels.",
      scopeEyebrow: "Un cadre clair",
      scopeTitle: "Une assistance administrative, rien de plus, rien de moins",
      scopeText: "Nous vous aidons à accomplir vos démarches ; nous ne nous substituons ni à vous, ni à l'administration, ni à un avocat.",
      do: [
        "Constitution et vérification de dossiers",
        "Aide à l'utilisation des plateformes en ligne (ANEF, CAF, ameli, France Travail…)",
        "Prise de rendez-vous auprès des services concernés",
        "Rédaction de courriers administratifs",
        "Explication des étapes telles que décrites par l'administration",
      ],
      dont: [
        "Conseil ou consultation juridique, réservés aux avocats et aux professions habilitées",
        "Représentation devant l'administration ou les juridictions",
        "Garantie d'obtention d'un titre, d'une nationalité ou d'une prestation",
        "Intervention pour « accélérer » un dossier",
        "Traduction assermentée, confiée à un traducteur assermenté",
      ],
      freeTitle: "Les démarches officielles sont gratuites",
      freeText: `Les téléprocédures de l'État sont accessibles gratuitement, notamment sur <a href="${ANEF}" rel="noopener">administration-etrangers-en-france.interieur.gouv.fr</a> et <a href="https://www.service-public.fr" rel="noopener">service-public.fr</a>. Nos honoraires rémunèrent uniquement le temps d'accompagnement. Les taxes ou droits de timbre éventuels sont fixés par l'État et distincts de nos honoraires.`,
      valuesEyebrow: "Nos engagements",
      valuesTitle: "Ce qui guide notre travail",
      values: [
        { icon: "lock", title: "Confidentialité", text: "Vos informations sont traitées avec discrétion et uniquement pour votre demande." },
        { icon: "eye", title: "Transparence", text: "Le contenu de chaque prestation et son tarif sont présentés avant tout engagement." },
        { icon: "book", title: "Pédagogie", text: "Nous expliquons chaque étape pour que vous restiez maître de votre dossier." },
        { icon: "scale", title: "Honnêteté", text: "La décision appartient toujours à l'administration : nous ne promettons aucun résultat." },
      ],
      langEyebrow: "Trois langues",
      langTitle: "Un accompagnement dans votre langue",
      langText: "Nous échangeons avec vous en français, en arabe ou en anglais. Lorsque des documents doivent être traduits officiellement, nous vous orientons vers un traducteur assermenté.",
      langLink: "Traduction et interprétariat",
    },

    /* ------------------------------------------------------------ */
    sejour: {
      title: "Titre de séjour : demande, renouvellement | France Accompagnement",
      description: "Assistance pour votre titre de séjour : préparation et vérification du dossier, aide sur la plateforme ANEF, prise de rendez-vous. Service privé, sans conseil juridique.",
      h1: "Séjour en France",
      summary: "Première demande, renouvellement, changement de statut : préparation et dépôt du dossier.",
      lead: "Première demande, renouvellement ou changement de statut : nous vous aidons à préparer un dossier complet et à le déposer sur la plateforme en ligne.",
      audience: [
        "Personnes qui demandent un premier titre de séjour en France",
        "Titulaires d'un titre de séjour qui arrive à échéance",
        "Étudiants, salariés, conjoints ou parents d'enfant français dont la situation évolue",
        "Personnes en difficulté avec la plateforme en ligne de l'ANEF",
      ],
      cases: [
        { title: "Première demande", text: "Identification de la démarche correspondant à votre situation, liste des pièces, préparation du dépôt en ligne ou du rendez-vous selon les cas." },
        { title: "Renouvellement", text: "La demande doit être déposée dans le délai fixé par la réglementation, avant l'expiration du titre : vérifiez-le sur le site officiel. Nous vous aidons à réunir des justificatifs à jour." },
        { title: "Changement de statut", text: "Par exemple d'étudiant à salarié : vérification que le dossier correspond au nouveau motif de séjour et aide au dépôt de la demande." },
      ],
      do: [
        "Identifier la téléprocédure ou le service correspondant à votre situation",
        "Établir la liste des pièces à partir des informations officielles",
        "Vérifier la complétude et la lisibilité de vos pièces",
        "Vous aider à créer votre compte et à remplir la demande sur l'ANEF",
        "Suivre avec vous l'avancement de la demande et les messages reçus",
        "Rédiger les courriers d'accompagnement ou de relance",
      ],
      dont: [
        "Analyser vos droits au séjour ou choisir à votre place le fondement de votre demande",
        "Contester un refus ou une obligation de quitter le territoire (OQTF) : consultez un avocat sans attendre, les délais de recours peuvent être très courts",
        "Garantir la délivrance d'un titre",
        "Déposer une demande en votre nom sans votre participation",
      ],
      docs: [
        "Passeport en cours de validité (pages d'identité et visas)",
        "Justificatif de domicile récent",
        "Photographies d'identité aux normes, selon la démarche",
        "Acte de naissance, traduit par un traducteur assermenté si nécessaire",
        "Justificatifs liés au motif du séjour (études, travail, vie familiale…)",
        "Titre de séjour actuel, pour un renouvellement",
      ],
      sources: [ANEF_SRC, SP],
    },

    /* ------------------------------------------------------------ */
    naturalisation: {
      title: "Naturalisation : préparer son dossier | France Accompagnement",
      description: "Assistance administrative pour votre demande de naturalisation par décret : liste des pièces, vérification et classement du dossier, aide au dépôt en ligne.",
      h1: "Naturalisation",
      summary: "Préparation méthodique du dossier de naturalisation par décret et aide au dépôt en ligne.",
      lead: "La demande de nationalité française par décret exige un dossier particulièrement complet. Nous vous aidons à le préparer avec méthode.",
      intro: "Les conditions (durée de résidence, niveau de langue, intégration…) sont fixées par la loi et appréciées par l'administration. Nous ne nous prononçons pas sur votre éligibilité : pour une analyse juridique de votre situation, consultez un avocat.",
      audience: [
        "Personnes résidant en France qui envisagent une demande de naturalisation par décret",
        "Personnes qui souhaitent faire vérifier leur dossier avant le dépôt",
        "Personnes qui ont besoin d'aide pour la téléprocédure",
      ],
      do: [
        "Établir la liste des pièces à partir de la liste officielle",
        "Classer vos pièces et vérifier leur cohérence (dates, orthographe des noms, traductions)",
        "Vous aider à déposer la demande en ligne",
        "Vous orienter vers un traducteur assermenté pour les actes étrangers",
        "Préparer avec vous les courriers éventuellement demandés",
      ],
      dont: [
        "Évaluer vos chances d'obtenir la nationalité française",
        "Vous représenter lors de l'entretien ou auprès de l'administration",
        "Contester une décision défavorable : cette démarche relève d'un avocat",
      ],
      docs: [
        "Pièce d'identité et titre de séjour",
        "Acte de naissance, traduit par un traducteur assermenté si nécessaire",
        "Justificatifs de résidence et de ressources sur la période demandée",
        "Diplôme ou attestation de niveau de langue française reconnus",
        "Actes d'état civil de la famille (mariage, naissance des enfants…)",
        "Avis d'imposition",
      ],
      sources: [SP_NAT, ANEF_SRC],
    },

    /* ------------------------------------------------------------ */
    regroupement: {
      title: "Regroupement familial : constituer le dossier | France Accompagnement",
      description: "Assistance administrative pour le regroupement familial : liste des pièces, justificatifs de ressources et de logement, dépôt et suivi de la demande.",
      h1: "Regroupement familial",
      summary: "Constitution du dossier pour faire venir votre conjoint et vos enfants mineurs.",
      lead: "Faire venir votre conjoint et vos enfants mineurs en France suppose de réunir de nombreux justificatifs. Nous vous aidons à constituer un dossier ordonné.",
      intro: "Certaines nationalités relèvent de règles particulières prévues par des accords bilatéraux (par exemple l'accord franco-algérien). Vérifiez toujours les règles applicables à votre situation sur les sites officiels.",
      audience: [
        "Personnes étrangères résidant régulièrement en France qui souhaitent faire venir leur famille",
        "Demandeurs qui ont besoin d'aide pour réunir les justificatifs de ressources et de logement",
        "Familles qui doivent suivre les étapes après le dépôt (enquête logement, visas…)",
      ],
      do: [
        "Expliquer les étapes de la procédure telles que décrites par l'administration",
        "Établir la liste des pièces et vérifier leur complétude",
        "Vous aider à déposer la demande auprès du service compétent",
        "Préparer avec vous les courriers et le suivi du dossier",
      ],
      dont: [
        "Apprécier si vos ressources ou votre logement remplissent les conditions légales",
        "Intervenir en votre nom auprès des consulats ou de l'OFII",
        "Contester un refus : consultez un avocat",
      ],
      docs: [
        "Titre de séjour du demandeur",
        "Actes d'état civil (mariage, naissance des enfants), avec traduction assermentée si nécessaire",
        "Justificatifs de ressources (contrats, bulletins de salaire, avis d'imposition…)",
        "Justificatifs de logement (bail ou titre de propriété, quittances…)",
        "Pièces d'identité des membres de la famille",
      ],
      sources: [SP_RF, { label: "Office français de l'immigration et de l'intégration (OFII)", url: "https://www.ofii.fr" }, ANEF_SRC],
    },

    /* ------------------------------------------------------------ */
    cafcpam: {
      title: "CAF et CPAM : vos démarches | France Accompagnement",
      description: "Aide administrative pour vos démarches CAF et Assurance maladie : espaces en ligne, ouverture de droits, déclarations, courriers.",
      h1: "CAF et CPAM",
      summary: "Ouverture de droits, espaces en ligne, déclarations et courriers auprès de la CAF et de l'Assurance maladie.",
      lead: "Ouverture de droits, déclarations, attestations, carte Vitale : nous vous aidons à vous repérer dans vos démarches auprès de la Caisse d'allocations familiales et de l'Assurance maladie.",
      audience: [
        "Personnes nouvellement installées en France qui doivent ouvrir leurs droits",
        "Allocataires qui doivent déclarer un changement de situation",
        "Personnes qui ont besoin d'aide avec les espaces en ligne caf.fr et ameli.fr",
      ],
      do: [
        "Vous aider à créer et utiliser vos espaces personnels en ligne",
        "Préparer les pièces d'une demande de prestation ou d'affiliation",
        "Vous aider à remplir les déclarations (ressources, changement de situation)",
        "Rédiger un courrier de demande d'information ou de réclamation amiable",
      ],
      dont: [
        "Calculer ou garantir le montant d'une prestation",
        "Exercer à votre place un recours contre une décision",
        "Effectuer des déclarations sans votre validation",
      ],
      docs: [
        "Pièce d'identité et titre de séjour en cours de validité",
        "Relevé d'identité bancaire (RIB)",
        "Justificatif de domicile",
        "Actes de naissance des enfants, le cas échéant",
        "Justificatifs de ressources",
      ],
      sources: [{ label: "Caisse d'allocations familiales", url: "https://www.caf.fr" }, { label: "Assurance maladie (ameli)", url: "https://www.ameli.fr" }],
    },

    /* ------------------------------------------------------------ */
    logement: {
      title: "Logement : demande de logement social | France Accompagnement",
      description: "Aide administrative pour vos démarches de logement : demande de logement social, dossier de location, aide au logement, courriers au bailleur.",
      h1: "Logement",
      summary: "Demande de logement social, dossier de location et demande d'aide au logement.",
      lead: "Demande de logement social, dossier de location, aide au logement : nous vous aidons à constituer des dossiers complets et à suivre vos demandes.",
      audience: [
        "Personnes qui souhaitent déposer ou renouveler une demande de logement social",
        "Locataires qui constituent un dossier de location",
        "Personnes qui demandent une aide au logement auprès de la CAF",
      ],
      do: [
        "Vous aider à déposer et renouveler votre demande de logement social en ligne",
        "Constituer un dossier de location clair et complet",
        "Préparer la demande d'aide au logement",
        "Rédiger vos courriers au bailleur (demande de quittance, signalement…)",
      ],
      dont: [
        "Rechercher ou attribuer un logement : nous ne sommes pas une agence immobilière",
        "Garantir l'attribution d'un logement social",
        "Gérer un litige locatif : adressez-vous à l'ADIL de votre département ou à un avocat",
      ],
      docs: [
        "Pièce d'identité et titre de séjour",
        "Avis d'imposition",
        "Justificatifs de ressources récents",
        "Justificatifs de situation familiale",
        "Pour une location : justificatifs d'activité et, le cas échéant, d'un garant",
      ],
      sources: [{ label: "Demande de logement social en ligne", url: "https://www.demande-logement-social.gouv.fr" }, { label: "Caisse d'allocations familiales", url: "https://www.caf.fr" }, SP_HOME],
    },

    /* ------------------------------------------------------------ */
    emploi: {
      title: "Emploi et intégration : vos formalités | France Accompagnement",
      description: "Aide administrative : inscription France Travail, formalités du contrat d'intégration républicaine, reconnaissance de diplômes étrangers, CV en français.",
      h1: "Emploi et intégration",
      summary: "France Travail, contrat d'intégration républicaine, reconnaissance de diplômes étrangers.",
      lead: "Inscription auprès de France Travail, formalités du contrat d'intégration républicaine, reconnaissance de diplômes : nous vous aidons à accomplir les démarches.",
      audience: [
        "Personnes qui s'inscrivent auprès de France Travail ou mettent à jour leur situation",
        "Signataires du contrat d'intégration républicaine (CIR) qui ont des formalités à accomplir",
        "Personnes qui souhaitent faire reconnaître un diplôme obtenu à l'étranger",
      ],
      do: [
        "Vous aider à créer et utiliser votre espace France Travail",
        "Préparer les pièces demandées dans le cadre du CIR",
        "Constituer une demande d'attestation de comparabilité de diplôme",
        "Mettre en forme un CV et une lettre de motivation en français",
      ],
      dont: [
        "Rechercher un emploi à votre place ou agir comme agence de recrutement",
        "Effectuer les démarches d'autorisation de travail qui incombent à l'employeur",
        "Donner un avis juridique sur un contrat de travail : consultez un avocat ou une organisation syndicale",
      ],
      docs: [
        "Pièce d'identité et titre de séjour",
        "CV et diplômes, traduits si nécessaire",
        "Convocations et documents remis par l'OFII",
        "Numéro de sécurité sociale, le cas échéant",
      ],
      sources: [{ label: "France Travail", url: "https://www.francetravail.fr" }, { label: "Office français de l'immigration et de l'intégration (OFII)", url: "https://www.ofii.fr" }, { label: "France Éducation international (reconnaissance des diplômes)", url: "https://www.france-education-international.fr" }],
    },

    /* ------------------------------------------------------------ */
    traduction: {
      title: "Traduction assermentée et interprétariat | France Accompagnement",
      description: "Vos démarches exigent des traductions assermentées : nous vous orientons vers un traducteur assermenté et intégrons les traductions à votre dossier.",
      h1: "Traduction et interprétariat",
      summary: "Orientation vers un traducteur assermenté pour vos actes et documents officiels.",
      lead: "De nombreuses démarches exigent des traductions réalisées par un traducteur assermenté. Nous ne réalisons pas ces traductions : nous vous orientons vers un professionnel qualifié.",
      audience: [
        "Personnes dont les actes d'état civil, diplômes ou jugements sont rédigés en langue étrangère",
        "Personnes qui ont besoin d'un interprète pour un rendez-vous",
      ],
      partner: {
        title: "Partenaire recommandé",
        name: "ABDI Traduction & Interprétariat",
        text: "Traductrice assermentée près la cour d'appel d'Angers, pour la combinaison arabe-français.",
        url: "https://abdi-traduction.fr",
        note: "Recommandation à titre indicatif : vous restez entièrement libre de faire appel au traducteur de votre choix. Les listes officielles des traducteurs experts sont tenues par chaque cour d'appel.",
      },
      do: [
        "Identifier les documents de votre dossier qui doivent être traduits",
        "Vous orienter vers un traducteur assermenté",
        "Intégrer les traductions à votre dossier et vérifier leur cohérence (noms, dates)",
      ],
      dont: [
        "Réaliser des traductions assermentées : seul un traducteur expert inscrit auprès d'une cour d'appel peut les certifier",
        "Vous imposer un prestataire : le choix du traducteur vous appartient",
      ],
      docsTitle: "Documents souvent concernés",
      docs: [
        "Actes de naissance, de mariage, de divorce",
        "Jugements et décisions de justice",
        "Diplômes et relevés de notes",
        "Permis de conduire, dans certains cas",
      ],
      docsNote: "L'administration précise, pour chaque démarche, si une traduction assermentée est exigée et si une légalisation ou une apostille est nécessaire.",
      sources: [SP_HOME],
    },

    /* ------------------------------------------------------------ */
    tarifs: {
      title: "Nos tarifs | France Accompagnement",
      description: "Forfaits d'assistance administrative : premier échange, vérification de dossier, accompagnement complet, courriers. Tarifs en cours de définition.",
      h1: "Nos tarifs",
      lead: "Des forfaits clairs, présentés avant tout engagement, avec un devis écrit.",
      todoNotice: "Tarifs en cours de définition : aucun montant n'est encore arrêté. Compléter chaque forfait (prix TTC, durée, modalités) avant la mise en ligne.",
      plansTitle: "Nos forfaits",
      priceTodo: "Tarif à définir",
      plans: [
        { title: "Premier échange", text: "Pour faire le point sur votre situation et identifier la démarche.", features: ["Échange par téléphone ou en visioconférence", "Identification de la démarche concernée", "Indication des pièces généralement demandées"] },
        { title: "Vérification de dossier", text: "Pour faire relire un dossier que vous avez préparé vous-même.", features: ["Contrôle de la complétude et de la cohérence des pièces", "Liste écrite des éléments manquants", "Recommandations de classement"] },
        { title: "Accompagnement complet", text: "De la constitution du dossier jusqu'au dépôt.", features: ["Liste personnalisée des pièces", "Vérification et classement du dossier", "Aide au dépôt sur la plateforme en ligne", "Suivi de l'avancement de la demande"] },
        { title: "Rédaction de courrier", text: "Pour un courrier administratif clair et adapté.", features: ["Courrier de demande, de relance ou d'information", "Relecture avec vous avant envoi"] },
        { title: "Aide ponctuelle en ligne", text: "Pour une difficulté précise sur une plateforme.", features: ["Création de compte", "Aide au remplissage d'un formulaire en ligne", "Prise de rendez-vous"] },
      ],
      goodTitle: "Bon à savoir",
      good: [
        "Les démarches sur les sites officiels de l'État sont gratuites. Nos honoraires rémunèrent uniquement notre accompagnement.",
        "Les taxes, droits de timbre et frais de traduction éventuels sont distincts de nos honoraires et réglés directement à l'organisme ou au prestataire concerné.",
        "Le recours à nos services n'a aucune incidence sur la décision de l'administration.",
        "Un devis écrit vous est remis avant toute prestation. Les prix seront indiqués toutes taxes comprises (TTC).",
        `Modalités de paiement : ${todo("à définir")}`,
      ],
      quoteTitle: "Demander un devis",
      quoteText: "Décrivez votre besoin : nous vous répondons avec une proposition adaptée.",
    },

    /* ------------------------------------------------------------ */
    about: {
      title: "Qui sommes-nous | France Accompagnement",
      description: "France Accompagnement, cabinet privé d'assistance administrative pour les personnes étrangères en France : notre mission, notre cadre d'intervention, nos engagements.",
      h1: "Qui sommes-nous",
      lead: "Un cabinet privé d'assistance administrative pour les personnes étrangères qui vivent ou s'installent en France.",
      sections: [
        { title: "Notre mission", html: "<p>Les démarches administratives en France sont largement dématérialisées et peuvent sembler complexes, surtout lorsque l'on ne maîtrise pas encore la langue ou le fonctionnement des administrations. Notre rôle est de vous aider à comprendre ce qui est demandé, à réunir un dossier complet et à utiliser les plateformes en ligne, sans jamais nous substituer à vous ni à l'administration.</p>" },
        { title: "Qui vous accompagne", html: `<p class="todo todo-block">À compléter : présentation du ou des fondateurs (parcours, formation, langues parlées). Uniquement des informations exactes et vérifiables.</p>` },
        { title: "Un cadre clair", html: "<p>Nous exerçons une activité d'assistance administrative. Nous ne sommes ni avocats ni un service de l'État, et nous ne délivrons pas de conseil juridique.</p><p>Lorsque votre situation appelle une analyse juridique (refus, recours, obligation de quitter le territoire, situation complexe), nous vous invitons à consulter un avocat. Vous pouvez aussi obtenir une information juridique gratuite dans un point-justice.</p>" },
        { title: "Statut et garanties", html: `<p class="todo todo-block">À compléter : forme juridique, numéro SIRET, assurance responsabilité civile professionnelle (assureur et numéro de contrat).</p>` },
      ],
    },

    /* ------------------------------------------------------------ */
    rdv: {
      title: "Prendre rendez-vous | France Accompagnement",
      description: "Demandez un premier échange avec France Accompagnement : indiquez votre démarche et vos disponibilités, nous vous recontactons.",
      h1: "Prendre rendez-vous",
      lead: "Indiquez votre démarche et vos disponibilités : nous vous recontactons pour convenir d'un premier échange.",
      howTitle: "Comment se déroule le premier échange ?",
      how: [
        "Nous vous recontactons pour confirmer le créneau.",
        "Nous faisons le point sur votre situation et les pièces dont vous disposez.",
        "Nous vous indiquons si nous pouvons vous aider et vous remettons un devis.",
      ],
      howTodo: "À préciser : délai de réponse, rendez-vous en présentiel (lieu) ou à distance uniquement.",
    },

    /* ------------------------------------------------------------ */
    contact: {
      title: "Contact | France Accompagnement",
      description: "Contactez France Accompagnement par formulaire, téléphone ou WhatsApp pour toute question sur nos prestations d'assistance administrative.",
      h1: "Contact",
      lead: "Une question sur nos prestations ? Écrivez-nous ou appelez-nous.",
      rdvTitle: "Vous souhaitez être accompagné ?",
      rdvText: "Pour un premier échange sur votre démarche, utilisez le formulaire de rendez-vous.",
    },

    /* ------------------------------------------------------------ */
    mentions: {
      title: "Mentions légales | France Accompagnement",
      description: "Mentions légales du site France Accompagnement : éditeur, hébergeur, nature de l'activité, propriété intellectuelle.",
      h1: "Mentions légales",
      body: `
<h2>Éditeur du site</h2>
<dl class="def-list">
  <dt>Dénomination</dt><dd>${todo("À compléter")}</dd>
  <dt>Forme juridique</dt><dd>${todo("À compléter (et capital social le cas échéant)")}</dd>
  <dt>Siège</dt><dd>${todo("Adresse à compléter")}</dd>
  <dt>SIRET / RCS ou RNE</dt><dd>${todo("À compléter")}</dd>
  <dt>TVA intracommunautaire</dt><dd>${todo("À compléter le cas échéant")}</dd>
  <dt>Directeur de la publication</dt><dd>${todo("À compléter")}</dd>
  <dt>Contact</dt><dd>${todo("Téléphone et e-mail à compléter")}</dd>
</dl>
<h2>Hébergement</h2>
<p>Vercel Inc. — <a href="https://vercel.com" rel="noopener">vercel.com</a> — ${todo("adresse postale à vérifier sur le site de l'hébergeur")}</p>
<h2>Nature de l'activité</h2>
<p>France Accompagnement est un service privé d'assistance administrative, indépendant de l'administration. Il ne représente aucun organisme public et n'est mandaté par aucun d'entre eux. Les démarches officielles sont gratuites sur les sites de l'État.</p>
<p>L'activité exclut toute consultation juridique et toute rédaction d'actes sous seing privé à titre de conseil, réservées aux professions habilitées par la loi n° 71-1130 du 31 décembre 1971. Pour toute question de droit, consultez un avocat.</p>
<h2>Assurance professionnelle</h2>
<p>${todo("Assureur et couverture géographique de l'assurance responsabilité civile professionnelle, si applicable")}</p>
<h2>Propriété intellectuelle</h2>
<p>Les textes, la mise en page et les éléments graphiques de ce site sont protégés. Toute reproduction sans autorisation est interdite. Les polices de caractères utilisées (Newsreader, IBM Plex Sans, IBM Plex Sans Arabic, Noto Naskh Arabic) sont distribuées sous licence SIL Open Font License 1.1.</p>
<h2>Responsabilité</h2>
<p>Les informations publiées sur ce site sont générales et peuvent évoluer. Elles ne remplacent ni les informations des sites officiels, ni un conseil juridique personnalisé.</p>
<h2>Liens externes</h2>
<p>Les liens vers des sites tiers, notamment officiels, sont fournis pour information. Nous ne sommes pas responsables de leur contenu.</p>`,
    },

    /* ------------------------------------------------------------ */
    confidentialite: {
      title: "Politique de confidentialité | France Accompagnement",
      description: "Comment France Accompagnement collecte, utilise et protège vos données personnelles, et comment exercer vos droits (RGPD).",
      h1: "Politique de confidentialité",
      body: `
<p>Nous accompagnons des personnes dans des démarches qui impliquent des données personnelles importantes : identité, état civil, titre de séjour, situation familiale et financière. Leur protection est une priorité.</p>
<h2>Responsable du traitement</h2>
<p>${todo("Dénomination, adresse et e-mail de contact du responsable du traitement à compléter")}</p>
<h2>Données collectées</h2>
<h3>Via les formulaires du site</h3>
<p>Nom, adresse e-mail, téléphone, langue souhaitée, démarche concernée, disponibilités et contenu de votre message. Merci de ne pas y indiquer de numéro de titre de séjour ou de passeport, ni d'information de santé.</p>
<h3>Lors d'un accompagnement</h3>
<p>Les pièces nécessaires à votre démarche : documents d'identité, titre de séjour, actes d'état civil, justificatifs de domicile et de ressources. Ces données peuvent révéler des informations sensibles (nationalité, situation familiale, parfois santé). Les données de santé ne sont traitées que si la démarche l'exige, avec votre consentement explicite. ${todo("Base légale et modalités à faire valider")}</p>
<p>Le site ne permet pas, dans sa version actuelle, le dépôt de documents. Un espace de dépôt sécurisé est prévu dans une évolution future.</p>
<h2>Finalités et bases légales</h2>
<ul>
  <li>Répondre à vos demandes de contact, de rendez-vous ou de devis : mesures précontractuelles prises à votre demande (art. 6.1.b du RGPD).</li>
  <li>Réaliser la prestation d'accompagnement : exécution du contrat (art. 6.1.b).</li>
  <li>Respecter nos obligations comptables et fiscales : obligation légale (art. 6.1.c).</li>
</ul>
<h2>Destinataires et sous-traitants</h2>
<p>Vos données sont accessibles aux seules personnes chargées de votre demande. Elles ne sont ni vendues ni cédées. Interviennent techniquement :</p>
<ul>
  <li>Vercel Inc. (hébergement du site) ;</li>
  <li>Web3Forms (acheminement des messages envoyés par les formulaires) ${todo("— vérifier conditions, localisation des données et accord de sous-traitance")} ;</li>
  <li>${todo("Messagerie électronique et outils internes à compléter")}.</li>
</ul>
<h2>Transferts hors de l'Union européenne</h2>
<p>Certains prestataires techniques peuvent traiter des données hors de l'Union européenne. ${todo("Préciser les pays et les garanties applicables (clauses contractuelles types, décision d'adéquation)")}</p>
<h2>Durées de conservation</h2>
<ul>
  <li>Demandes sans suite : ${todo("durée à définir (référence CNIL pour les prospects : 3 ans après le dernier contact)")}</li>
  <li>Dossiers d'accompagnement : ${todo("durée à définir, limitée à la prestation et aux obligations légales")}</li>
  <li>Pièces comptables : durée légale applicable (10 ans).</li>
</ul>
<h2>Sécurité</h2>
<p>Nous mettons en œuvre des mesures adaptées pour protéger vos données (accès restreints, connexion chiffrée HTTPS). ${todo("Mesures organisationnelles à détailler")}</p>
<h2>Vos droits</h2>
<p>Vous disposez des droits d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité, ainsi que du droit de définir des directives relatives au sort de vos données après votre décès. Pour les exercer : ${todo("adresse e-mail ou postale à compléter")}.</p>
<p>Vous pouvez introduire une réclamation auprès de la CNIL (<a href="https://www.cnil.fr" rel="noopener">cnil.fr</a>).</p>
<h2>Cookies et traceurs</h2>
<p>Ce site n'utilise ni cookie publicitaire ni outil de mesure d'audience. Les polices de caractères sont hébergées sur le site lui-même : aucune donnée n'est transmise à un service de polices tiers. ${todo("À mettre à jour en cas d'ajout d'un outil de mesure d'audience")}</p>`,
    },

    /* ------------------------------------------------------------ */
    cgv: {
      title: "Conditions générales de vente | France Accompagnement",
      description: "Conditions générales de vente des prestations d'assistance administrative de France Accompagnement.",
      h1: "Conditions générales de vente",
      body: `
<h2>1. Objet</h2>
<p>Les présentes conditions régissent les prestations d'assistance administrative proposées par ${todo("dénomination de l'entreprise")} (ci-après « le Prestataire ») à ses clients (ci-après « le Client »).</p>
<h2>2. Nature des prestations</h2>
<p>Le Prestataire propose une aide à la constitution et à la vérification de dossiers, une aide à l'utilisation des plateformes en ligne, la prise de rendez-vous et la rédaction de courriers administratifs.</p>
<p>Sont exclus : la consultation juridique et la rédaction d'actes à titre de conseil (loi n° 71-1130 du 31 décembre 1971), la représentation devant l'administration ou les juridictions, la traduction assermentée.</p>
<h2>3. Obligation de moyens</h2>
<p>Le Prestataire est tenu à une obligation de moyens. La décision appartient exclusivement à l'administration ou à l'organisme concerné : aucun résultat n'est garanti.</p>
<h2>4. Devis et commande</h2>
<p>Toute prestation fait l'objet d'un devis écrit précisant son contenu et son prix. La commande est formée par l'acceptation écrite du devis par le Client. ${todo("Modalités d'acceptation à préciser")}</p>
<h2>5. Prix et paiement</h2>
<p>Les prix sont indiqués en euros toutes taxes comprises. ${todo("Modalités, échéances et moyens de paiement à définir")} Les taxes, droits de timbre et frais de traduction sont à la charge du Client et distincts des honoraires.</p>
<h2>6. Droit de rétractation</h2>
<p>Le Client consommateur qui conclut un contrat à distance ou hors établissement dispose d'un délai de 14 jours pour se rétracter, sans motif (art. L221-18 du Code de la consommation). S'il demande expressément que la prestation commence avant la fin de ce délai, il reste redevable d'un montant proportionnel au service fourni jusqu'à sa rétractation (art. L221-25). ${todo("Formulaire de rétractation à joindre")}</p>
<h2>7. Obligations du Client</h2>
<p>Le Client fournit des informations exactes et complètes et des documents authentiques. Il reste seul responsable des déclarations faites et des demandes déposées en son nom.</p>
<h2>8. Confidentialité et données personnelles</h2>
<p>Le Prestataire est tenu à la confidentialité des informations confiées. Le traitement des données est décrit dans la politique de confidentialité.</p>
<h2>9. Responsabilité</h2>
<p>${todo("Clause de responsabilité à rédiger et faire valider (sans limiter les droits du consommateur)")}</p>
<h2>10. Médiation de la consommation</h2>
<p>En cas de litige, le Client consommateur peut recourir gratuitement à un médiateur de la consommation (art. L612-1 du Code de la consommation) : ${todo("nom et coordonnées du médiateur à compléter")}.</p>
<h2>11. Droit applicable</h2>
<p>Les présentes conditions sont soumises au droit français. ${todo("Juridiction compétente à préciser, dans le respect des règles protectrices du consommateur")}</p>`,
    },
  },
};
