// Content — ENGLISH (translation of the French reference version)
const todo = (s) => `<span class="todo">${s}</span>`;
const ANEF = "https://administration-etrangers-en-france.interieur.gouv.fr";
const ANEF_SRC = { label: "Digital administration for foreign nationals in France (ANEF) — in French", url: ANEF };
const SP = { label: "Service-Public.fr — Residence permits (in French)", url: "https://www.service-public.fr/particuliers/vosdroits/N110" };
const SP_NAT = { label: "Service-Public.fr — Naturalisation by decree (in French)", url: "https://www.service-public.fr/particuliers/vosdroits/F2213" };
const SP_RF = { label: "Service-Public.fr — Family reunification (in French)", url: "https://www.service-public.fr/particuliers/vosdroits/F11166" };
const SP_HOME = { label: "Service-Public.fr (in French)", url: "https://www.service-public.fr" };
const OFII = { label: "French Office for Immigration and Integration (OFII)", url: "https://www.ofii.fr" };
const CAF = { label: "Family Allowance Fund (CAF) — in French", url: "https://www.caf.fr" };

export default {
  meta: {
    langName: "English",
    dir: "ltr",
    locale: "en_GB",
    slogan: "Your administrative procedures in France, supported every step of the way",
  },

  ui: {
    skip: "Skip to content",
    noticeLabel: "Important information",
    privateNotice: `<strong>Private service, independent of the French administration.</strong> Official procedures are free of charge on government websites (e.g. <a href="${ANEF}" rel="noopener">administration-etrangers-en-france.interieur.gouv.fr</a>).`,
    noLegalAdvice: "We do not provide legal advice; for any legal question, please consult a lawyer.",
    home: "Home",
    brandTag: "Administrative assistance",
    menu: "Menu",
    navLabel: "Main navigation",
    navServices: "Procedures",
    langLabel: "Choose language",
    ctaRdv: "Book an appointment",
    ctaContact: "Write to us",
    ctaQuote: "Request a quote",
    ctaTitle: "Let's talk about your procedure",
    ctaText: "Describe your situation and we will tell you whether and how we can help.",
    footerFirm: "The firm",
    footerLegal: "Legal information",
    toReplace: "placeholder number to be replaced",
    legalEntityTodo: "legal form and SIRET number to be completed",
    quickActions: "Quick actions",
    call: "Call",
    rdvShort: "Appointment",
    breadcrumb: "Breadcrumb",
    learnMore: "Learn more",
    newTab: "(opens in a new tab)",
    asideLabel: "Additional information",
    directContact: "Contact us",
    emailTodo: "Email address to be defined",
    hoursTodo: "Opening hours to be defined",
    addressTodo: "Address to be defined",
    draftBanner: "Template to be completed and validated by a legal professional before going live.",
    frenchPrevails: "This page is a translation provided for information. In case of discrepancy, the French version prevails.",
    notFoundTitle: "This page does not exist",
    notFoundText: "The address may be incorrect or the page may have moved.",
    backHome: "Back to home page",
    photoCreditTitle: "Photo credits",
    photoCredit: "Photographs from Unsplash, used under the Unsplash License (unsplash.com/license). The people shown are neither clients nor members of the firm.",
    step: "Step",
    pickQuestion: "A question before booking? Call",
    svc: {
      audience: "Who is this support for?",
      cases: "Situations we assist with",
      scope: "Our role",
      do: "What we do",
      dont: "What we do not do",
      docs: "Documents usually requested",
      docsNoteTitle: "Indicative list",
      docsNote: "The documents required depend on your situation and change over time. Only the list provided by the administration for your procedure is authoritative.",
      sources: "Official sources",
      sourcesText: "Before starting, check the conditions and the list of documents on the official websites:",
      asideTitle: "Get support",
      asideText: "A first conversation lets us check that your request falls within the scope of our services.",
      freeTitle: "Good to know",
      freeText: "Procedures on government websites are free. You can always complete them yourself.",
    },
    form: {
      choose: "Select…",
      other: "Other request",
      name: "Full name",
      email: "Email address",
      phone: "Phone",
      optional: "Optional",
      language: "Preferred language",
      languages: ["French", "Arabic", "English"],
      message: "Your message",
      messageHint: "Briefly describe your request, without sensitive data.",
      procedure: "Procedure concerned",
      mode: "Preferred way to talk",
      modes: ["Phone", "Video call", "No preference"],
      availability: "Your availability",
      availabilityHint: "For example: Tuesday afternoon, Thursday morning",
      situation: "A few words about your situation",
      quoteDescription: "Description of your needs",
      subjects: { contact: "New message", rdv: "Appointment request", devis: "Quote request" },
      requiredNote: "Fields marked with an asterisk (*) are required.",
      sensitiveTitle: "Protect your data",
      sensitiveText: "Do not enter any residence permit or passport number, or any medical information, and do not attach documents. A secure document upload area is planned for a future version of the site.",
      consent: 'I agree that the information entered may be used to respond to my request, in accordance with the <a href="{privacy}">privacy policy</a>.',
      submit: { contact: "Send message", rdv: "Send request", devis: "Request a quote" },
    },
  },

  pages: {
    home: {
      title: "France Accompagnement — Administrative assistance for foreigners",
      description: "Private administrative assistance for foreign nationals in France: files, online platforms, appointments, letters. Support in French, Arabic and English.",
      eyebrow: "Private administrative assistance",
      h1: "Your administrative procedures in France, supported every step of the way",
      lead: "Residence permits, naturalisation, family reunification, CAF, health insurance, housing: we help you understand what is required, put together a complete file and use the online platforms, in French, Arabic or English.",
      ctaServices: "See procedures",
      stepsTitle: "Support in four stages",
      steps: [
        { title: "First conversation", text: "We review your situation and the procedure concerned." },
        { title: "List of documents", text: "You receive a clear list based on official sources." },
        { title: "Review", text: "We check your documents and point out what is missing." },
        { title: "Submission and follow-up", text: "We help you submit online and track progress." },
      ],
      servicesEyebrow: "Our areas",
      servicesTitle: "The procedures we assist with",
      servicesText: "Each page explains who the support is for, what we do and what falls to other professionals.",
      scopeEyebrow: "A clear framework",
      scopeTitle: "Administrative assistance — nothing more, nothing less",
      scopeText: "We help you complete your procedures; we never act in place of you, the administration or a lawyer.",
      do: [
        "Preparing and checking files",
        "Help using online platforms (ANEF, CAF, ameli, France Travail…)",
        "Booking appointments with the relevant services",
        "Drafting administrative letters",
        "Explaining the steps as described by the administration",
      ],
      dont: [
        "Legal advice or consultation, reserved for lawyers and authorised professions",
        "Representation before the administration or the courts",
        "Guaranteeing that a permit, nationality or benefit will be granted",
        "Intervening to “speed up” a file",
        "Certified translation, which is carried out by a sworn translator",
      ],
      freeTitle: "Official procedures are free",
      freeText: `Government online services are free of charge, in particular on <a href="${ANEF}" rel="noopener">administration-etrangers-en-france.interieur.gouv.fr</a> and <a href="https://www.service-public.fr" rel="noopener">service-public.fr</a>. Our fees cover only the time spent supporting you. Any taxes or stamp duties are set by the State and are separate from our fees.`,
      valuesEyebrow: "Our commitments",
      valuesTitle: "What guides our work",
      values: [
        { icon: "lock", title: "Confidentiality", text: "Your information is handled discreetly and used only for your request." },
        { icon: "eye", title: "Transparency", text: "The content and price of each service are presented before any commitment." },
        { icon: "book", title: "Clarity", text: "We explain each step so that you remain in control of your file." },
        { icon: "scale", title: "Honesty", text: "The decision always rests with the administration: we promise no outcome." },
      ],
      langEyebrow: "Three languages",
      langTitle: "Support in your language",
      langText: "We can talk with you in French, Arabic or English. When documents need an official translation, we refer you to a sworn translator.",
      langLink: "Translation and interpreting",
    },

    sejour: {
      title: "Residence permits: application, renewal | France Accompagnement",
      description: "Assistance with your French residence permit: preparing and checking your file, help with the ANEF platform, booking appointments. Private service, no legal advice.",
      h1: "Residence in France",
      summary: "First application, renewal, change of status: preparing and submitting your file.",
      lead: "First application, renewal or change of status: we help you prepare a complete file and submit it on the online platform.",
      audience: [
        "People applying for a first residence permit in France",
        "Holders of a residence permit that is about to expire",
        "Students, employees, spouses or parents of French children whose situation is changing",
        "People having difficulties with the ANEF online platform",
      ],
      cases: [
        { title: "First application", text: "Identifying the procedure that matches your situation, listing the documents, preparing the online submission or appointment as applicable." },
        { title: "Renewal", text: "The application must be submitted within the time limit set by the regulations, before the permit expires: check it on the official website. We help you gather up-to-date supporting documents." },
        { title: "Change of status", text: "For example from student to employee: checking that the file matches the new reason for residence and helping you submit the application." },
      ],
      do: [
        "Identifying the online procedure or service that matches your situation",
        "Drawing up the list of documents from official information",
        "Checking that your documents are complete and legible",
        "Helping you create your account and fill in the application on ANEF",
        "Following the progress of the application and the messages received with you",
        "Drafting cover letters or follow-up letters",
      ],
      dont: [
        "Analysing your residence rights or choosing the legal basis of your application for you",
        "Challenging a refusal or an obligation to leave French territory (OQTF): consult a lawyer without delay, as appeal deadlines can be very short",
        "Guaranteeing that a permit will be issued",
        "Submitting an application in your name without your involvement",
      ],
      docs: [
        "Valid passport (identity pages and visas)",
        "Recent proof of address",
        "Compliant identity photographs, depending on the procedure",
        "Birth certificate, translated by a sworn translator if necessary",
        "Documents related to the reason for residence (studies, work, family life…)",
        "Current residence permit, for a renewal",
      ],
      sources: [ANEF_SRC, SP],
    },

    naturalisation: {
      title: "Naturalisation: preparing your file | France Accompagnement",
      description: "Administrative assistance with your application for French naturalisation by decree: list of documents, checking and organising your file, help with online submission.",
      h1: "Naturalisation",
      summary: "Methodical preparation of your naturalisation file and help with online submission.",
      lead: "Applying for French nationality by decree requires a particularly complete file. We help you prepare it methodically.",
      intro: "The conditions (length of residence, language level, integration…) are set by law and assessed by the administration. We do not give an opinion on your eligibility: for a legal analysis of your situation, consult a lawyer.",
      audience: [
        "People living in France who are considering applying for naturalisation by decree",
        "People who want their file checked before submission",
        "People who need help with the online procedure",
      ],
      do: [
        "Drawing up the list of documents from the official list",
        "Organising your documents and checking their consistency (dates, spelling of names, translations)",
        "Helping you submit the application online",
        "Referring you to a sworn translator for foreign certificates",
        "Preparing any letters requested with you",
      ],
      dont: [
        "Assessing your chances of obtaining French nationality",
        "Representing you at the interview or before the administration",
        "Challenging an unfavourable decision: this is a matter for a lawyer",
      ],
      docs: [
        "Identity document and residence permit",
        "Birth certificate, translated by a sworn translator if necessary",
        "Proof of residence and income for the period requested",
        "Recognised French language diploma or certificate",
        "Family civil status certificates (marriage, children's births…)",
        "Tax notices",
      ],
      sources: [SP_NAT, ANEF_SRC],
    },

    regroupement: {
      title: "Family reunification: preparing the file | France Accompagnement",
      description: "Administrative assistance with family reunification in France: list of documents, proof of income and housing, submission and follow-up of the application.",
      h1: "Family reunification",
      summary: "Preparing the file to bring your spouse and minor children to France.",
      lead: "Bringing your spouse and minor children to France requires many supporting documents. We help you put together a well-organised file.",
      intro: "Some nationalities are subject to specific rules under bilateral agreements (for example the Franco-Algerian agreement). Always check the rules that apply to your situation on the official websites.",
      audience: [
        "Foreign nationals legally residing in France who wish to bring their family",
        "Applicants who need help gathering proof of income and housing",
        "Families who need to follow the steps after submission (housing inspection, visas…)",
      ],
      do: [
        "Explaining the steps of the procedure as described by the administration",
        "Drawing up the list of documents and checking that it is complete",
        "Helping you submit the application to the competent service",
        "Preparing letters and following up the file with you",
      ],
      dont: [
        "Assessing whether your income or housing meets the legal requirements",
        "Acting on your behalf with consulates or the OFII",
        "Challenging a refusal: consult a lawyer",
      ],
      docs: [
        "Applicant's residence permit",
        "Civil status certificates (marriage, children's births), with sworn translation if necessary",
        "Proof of income (contracts, payslips, tax notices…)",
        "Proof of housing (lease or title deed, rent receipts…)",
        "Identity documents of family members",
      ],
      sources: [SP_RF, OFII, ANEF_SRC],
    },

    cafcpam: {
      title: "CAF and health insurance (CPAM) | France Accompagnement",
      description: "Administrative help with CAF and French health insurance procedures: online accounts, opening entitlements, declarations, letters.",
      h1: "CAF and CPAM",
      summary: "Opening entitlements, online accounts, declarations and letters with the CAF and health insurance.",
      lead: "Opening entitlements, declarations, certificates, Carte Vitale: we help you find your way through procedures with the Family Allowance Fund (CAF) and the Health Insurance Fund (CPAM).",
      audience: [
        "People who have recently settled in France and need to open their entitlements",
        "Beneficiaries who need to report a change in their situation",
        "People who need help with the caf.fr and ameli.fr online accounts",
      ],
      do: [
        "Helping you create and use your personal online accounts",
        "Preparing the documents for a benefit or registration application",
        "Helping you fill in declarations (income, change of situation)",
        "Drafting a letter requesting information or an informal complaint",
      ],
      dont: [
        "Calculating or guaranteeing the amount of a benefit",
        "Lodging an appeal against a decision on your behalf",
        "Making declarations without your approval",
      ],
      docs: [
        "Valid identity document and residence permit",
        "Bank details (RIB)",
        "Proof of address",
        "Children's birth certificates, where applicable",
        "Proof of income",
      ],
      sources: [CAF, { label: "Health Insurance (ameli) — in French", url: "https://www.ameli.fr" }],
    },

    logement: {
      title: "Housing: social housing applications | France Accompagnement",
      description: "Administrative help with housing procedures: social housing application, rental file, housing benefit, letters to your landlord.",
      h1: "Housing",
      summary: "Social housing application, rental file and housing benefit application.",
      lead: "Social housing application, rental file, housing benefit: we help you put together complete files and follow up your applications.",
      audience: [
        "People who wish to submit or renew a social housing application",
        "Tenants putting together a rental file",
        "People applying for housing benefit from the CAF",
      ],
      do: [
        "Helping you submit and renew your social housing application online",
        "Putting together a clear and complete rental file",
        "Preparing the housing benefit application",
        "Drafting letters to your landlord (rent receipt request, reporting an issue…)",
      ],
      dont: [
        "Finding or allocating housing: we are not an estate agency",
        "Guaranteeing the allocation of social housing",
        "Handling a rental dispute: contact the ADIL in your département or a lawyer",
      ],
      docs: [
        "Identity document and residence permit",
        "Tax notice",
        "Recent proof of income",
        "Proof of family situation",
        "For a rental: proof of employment and, where applicable, of a guarantor",
      ],
      sources: [{ label: "Online social housing application (in French)", url: "https://www.demande-logement-social.gouv.fr" }, CAF, SP_HOME],
    },

    emploi: {
      title: "Employment and integration formalities | France Accompagnement",
      description: "Administrative help: France Travail registration, Republican Integration Contract formalities, recognition of foreign diplomas, CV in French.",
      h1: "Employment and integration",
      summary: "France Travail, Republican Integration Contract, recognition of foreign diplomas.",
      lead: "Registering with France Travail, Republican Integration Contract formalities, diploma recognition: we help you complete the procedures.",
      audience: [
        "People registering with France Travail or updating their situation",
        "Signatories of the Republican Integration Contract (CIR) who have formalities to complete",
        "People who wish to have a diploma obtained abroad recognised",
      ],
      do: [
        "Helping you create and use your France Travail account",
        "Preparing the documents requested under the CIR",
        "Putting together an application for a diploma comparability certificate",
        "Formatting a CV and cover letter in French",
      ],
      dont: [
        "Looking for a job on your behalf or acting as a recruitment agency",
        "Handling work authorisation procedures, which are the employer's responsibility",
        "Giving a legal opinion on an employment contract: consult a lawyer or a trade union",
      ],
      docs: [
        "Identity document and residence permit",
        "CV and diplomas, translated if necessary",
        "Notices and documents issued by the OFII",
        "Social security number, where applicable",
      ],
      sources: [{ label: "France Travail (in French)", url: "https://www.francetravail.fr" }, OFII, { label: "France Éducation international (diploma recognition)", url: "https://www.france-education-international.fr" }],
    },

    traduction: {
      title: "Certified translation and interpreting | France Accompagnement",
      description: "Your procedures require certified translations: we refer you to a sworn translator and include the translations in your file.",
      h1: "Translation and interpreting",
      summary: "Referral to a sworn translator for your certificates and official documents.",
      lead: "Many procedures require translations by a sworn translator. We do not produce these translations: we refer you to a qualified professional.",
      audience: [
        "People whose civil status certificates, diplomas or judgments are written in a foreign language",
        "People who need an interpreter for an appointment",
      ],
      partner: {
        title: "Recommended partner",
        name: "ABDI Traduction & Interprétariat",
        text: "Sworn translator at the Court of Appeal of Angers, for Arabic–French.",
        url: "https://abdi-traduction.fr",
        note: "This recommendation is for information only: you remain entirely free to choose any translator. Official lists of expert translators are kept by each Court of Appeal.",
      },
      do: [
        "Identifying which documents in your file need to be translated",
        "Referring you to a sworn translator",
        "Adding the translations to your file and checking consistency (names, dates)",
      ],
      dont: [
        "Producing certified translations: only an expert translator registered with a Court of Appeal can certify them",
        "Imposing a provider on you: the choice of translator is yours",
      ],
      docsTitle: "Documents often concerned",
      docs: [
        "Birth, marriage and divorce certificates",
        "Court judgments and decisions",
        "Diplomas and transcripts",
        "Driving licences, in some cases",
      ],
      docsNote: "For each procedure, the administration specifies whether a sworn translation is required and whether legalisation or an apostille is needed.",
      sources: [SP_HOME],
    },

    tarifs: {
      title: "Our pricing | France Accompagnement",
      description: "Administrative assistance packages: first conversation, file review, full support, letters. Prices being defined.",
      h1: "Pricing",
      lead: "Clear packages, presented before any commitment, with a written quote.",
      todoNotice: "Prices being defined: no amount has been set yet. Complete each package (price including VAT, duration, terms) before going live.",
      plansTitle: "Our packages",
      priceTodo: "Price to be defined",
      plans: [
        { title: "First conversation", text: "To review your situation and identify the procedure.", features: ["Conversation by phone or video call", "Identifying the procedure concerned", "Indication of the documents usually requested"] },
        { title: "File review", text: "To have a file you prepared yourself checked.", features: ["Checking that documents are complete and consistent", "Written list of missing items", "Recommendations on organising the file"] },
        { title: "Full support", text: "From preparing the file to submitting it.", features: ["Personalised list of documents", "Checking and organising the file", "Help with submission on the online platform", "Follow-up of the application's progress"] },
        { title: "Letter drafting", text: "For a clear, appropriate administrative letter.", features: ["Request, follow-up or information letter", "Review with you before sending"] },
        { title: "One-off online help", text: "For a specific difficulty on a platform.", features: ["Account creation", "Help filling in an online form", "Booking an appointment"] },
      ],
      goodTitle: "Good to know",
      good: [
        "Procedures on official government websites are free. Our fees cover only our support.",
        "Any taxes, stamp duties and translation fees are separate from our fees and paid directly to the body or provider concerned.",
        "Using our services has no influence on the administration's decision.",
        "You receive a written quote before any service. Prices will be shown including VAT.",
        `Payment terms: ${todo("to be defined")}`,
      ],
      quoteTitle: "Request a quote",
      quoteText: "Describe your needs and we will reply with a suitable proposal.",
    },

    about: {
      title: "About us | France Accompagnement",
      description: "France Accompagnement, a private administrative assistance firm for foreign nationals in France: our mission, our scope, our commitments.",
      h1: "About us",
      lead: "A private administrative assistance firm for foreign nationals who live in or are moving to France.",
      sections: [
        { title: "Our mission", html: "<p>Administrative procedures in France are largely online and can seem complex, especially when you do not yet master the language or how the administration works. Our role is to help you understand what is required, put together a complete file and use the online platforms, without ever acting in place of you or the administration.</p>" },
        { title: "Who supports you", html: `<p class="todo todo-block">To be completed: presentation of the founder(s) (background, training, languages spoken). Accurate and verifiable information only.</p>` },
        { title: "A clear framework", html: "<p>We provide administrative assistance. We are neither lawyers nor a government service, and we do not provide legal advice.</p><p>When your situation calls for a legal analysis (refusal, appeal, obligation to leave French territory, complex situation), we invite you to consult a lawyer. You can also obtain free legal information at a <em>point-justice</em>.</p>" },
        { title: "Status and guarantees", html: `<p class="todo todo-block">To be completed: legal form, SIRET number, professional liability insurance (insurer and policy number).</p>` },
      ],
    },

    rdv: {
      title: "Book an appointment | France Accompagnement",
      description: "Request a first conversation with France Accompagnement: tell us about your procedure and availability, and we will get back to you.",
      h1: "Book an appointment",
      lead: "Tell us about your procedure and your availability: we will contact you to arrange a first conversation.",
      howTitle: "How does the first conversation work?",
      how: [
        "We contact you to confirm the time slot.",
        "We review your situation and the documents you have.",
        "We tell you whether we can help and give you a quote.",
      ],
      howTodo: "To be specified: response time, in-person appointments (location) or remote only.",
    },

    contact: {
      title: "Contact | France Accompagnement",
      description: "Contact France Accompagnement by form, phone or WhatsApp with any question about our administrative assistance services.",
      h1: "Contact",
      lead: "A question about our services? Write to us or call us.",
      rdvTitle: "Would you like support?",
      rdvText: "For a first conversation about your procedure, please use the appointment form.",
    },

    mentions: {
      title: "Legal notice | France Accompagnement",
      description: "Legal notice of the France Accompagnement website: publisher, host, nature of the activity, intellectual property.",
      h1: "Legal notice",
      body: `
<h2>Website publisher</h2>
<dl class="def-list">
  <dt>Company name</dt><dd>${todo("To be completed")}</dd>
  <dt>Legal form</dt><dd>${todo("To be completed (and share capital, if applicable)")}</dd>
  <dt>Registered office</dt><dd>${todo("Address to be completed")}</dd>
  <dt>SIRET / RCS or RNE</dt><dd>${todo("To be completed")}</dd>
  <dt>EU VAT number</dt><dd>${todo("To be completed, if applicable")}</dd>
  <dt>Publication director</dt><dd>${todo("To be completed")}</dd>
  <dt>Contact</dt><dd>${todo("Phone and email to be completed")}</dd>
</dl>
<h2>Hosting</h2>
<p>Vercel Inc. — <a href="https://vercel.com" rel="noopener">vercel.com</a> — ${todo("postal address to be checked on the host's website")}</p>
<h2>Nature of the activity</h2>
<p>France Accompagnement is a private administrative assistance service, independent of the French administration. It does not represent any public body and is not mandated by any of them. Official procedures are free on government websites.</p>
<p>The activity excludes any legal consultation and any drafting of private deeds by way of advice, which are reserved for the professions authorised by French Law No. 71-1130 of 31 December 1971. For any legal question, consult a lawyer.</p>
<h2>Professional insurance</h2>
<p>${todo("Insurer and geographical coverage of the professional liability insurance, if applicable")}</p>
<h2>Intellectual property</h2>
<p>The texts, layout and graphic elements of this website are protected. Any reproduction without permission is prohibited. The typefaces used (Newsreader, IBM Plex Sans, IBM Plex Sans Arabic, Noto Naskh Arabic) are distributed under the SIL Open Font License 1.1.</p>
<h2>Liability</h2>
<p>The information published on this website is general and may change. It does not replace the information on official websites or personalised legal advice.</p>
<h2>External links</h2>
<p>Links to third-party websites, including official ones, are provided for information. We are not responsible for their content.</p>`,
    },

    confidentialite: {
      title: "Privacy policy | France Accompagnement",
      description: "How France Accompagnement collects, uses and protects your personal data, and how to exercise your rights (GDPR).",
      h1: "Privacy policy",
      body: `
<p>We support people with procedures that involve important personal data: identity, civil status, residence permit, family and financial situation. Protecting this data is a priority.</p>
<h2>Data controller</h2>
<p>${todo("Name, address and contact email of the data controller to be completed")}</p>
<h2>Data collected</h2>
<h3>Through the website forms</h3>
<p>Name, email address, phone, preferred language, procedure concerned, availability and the content of your message. Please do not enter any residence permit or passport number, or any health information.</p>
<h3>During our support</h3>
<p>The documents needed for your procedure: identity documents, residence permit, civil status certificates, proof of address and income. This data may reveal sensitive information (nationality, family situation, sometimes health). Health data is processed only if the procedure requires it, with your explicit consent. ${todo("Legal basis and arrangements to be validated")}</p>
<p>In its current version, the website does not allow documents to be uploaded. A secure upload area is planned for a future version.</p>
<h2>Purposes and legal bases</h2>
<ul>
  <li>Responding to your contact, appointment or quote requests: pre-contractual measures taken at your request (Art. 6(1)(b) GDPR).</li>
  <li>Providing the support service: performance of the contract (Art. 6(1)(b)).</li>
  <li>Complying with our accounting and tax obligations: legal obligation (Art. 6(1)(c)).</li>
</ul>
<h2>Recipients and processors</h2>
<p>Your data is accessible only to the people handling your request. It is never sold or transferred. Technical providers involved:</p>
<ul>
  <li>Vercel Inc. (website hosting);</li>
  <li>Web3Forms (delivery of messages sent through the forms) ${todo("— check terms, data location and data processing agreement")};</li>
  <li>${todo("Email service and internal tools to be completed")}.</li>
</ul>
<h2>Transfers outside the European Union</h2>
<p>Some technical providers may process data outside the European Union. ${todo("Specify the countries and the applicable safeguards (standard contractual clauses, adequacy decision)")}</p>
<h2>Retention periods</h2>
<ul>
  <li>Requests not followed up: ${todo("period to be defined (CNIL benchmark for prospects: 3 years after last contact)")}</li>
  <li>Support files: ${todo("period to be defined, limited to the service and legal obligations")}</li>
  <li>Accounting records: applicable legal period (10 years).</li>
</ul>
<h2>Security</h2>
<p>We implement appropriate measures to protect your data (restricted access, encrypted HTTPS connection). ${todo("Organisational measures to be detailed")}</p>
<h2>Your rights</h2>
<p>You have the rights of access, rectification, erasure, restriction, objection and portability, as well as the right to give instructions regarding your data after your death. To exercise them: ${todo("email or postal address to be completed")}.</p>
<p>You may lodge a complaint with the CNIL, the French data protection authority (<a href="https://www.cnil.fr" rel="noopener">cnil.fr</a>).</p>
<h2>Cookies and trackers</h2>
<p>This website uses no advertising cookies and no audience measurement tool. Typefaces are hosted on the website itself: no data is sent to a third-party font service. ${todo("To be updated if an audience measurement tool is added")}</p>`,
    },

    cgv: {
      title: "Terms and conditions of sale | France Accompagnement",
      description: "Terms and conditions of sale for France Accompagnement's administrative assistance services.",
      h1: "Terms and conditions",
      body: `
<h2>1. Purpose</h2>
<p>These terms govern the administrative assistance services offered by ${todo("company name")} (the “Provider”) to its clients (the “Client”).</p>
<h2>2. Nature of the services</h2>
<p>The Provider offers help with preparing and checking files, help using online platforms, booking appointments and drafting administrative letters.</p>
<p>Excluded: legal consultation and drafting of deeds by way of advice (French Law No. 71-1130 of 31 December 1971), representation before the administration or the courts, and certified translation.</p>
<h2>3. Best-efforts obligation</h2>
<p>The Provider is bound by an obligation of means (best efforts). The decision rests exclusively with the administration or body concerned: no outcome is guaranteed.</p>
<h2>4. Quote and order</h2>
<p>Each service is subject to a written quote specifying its content and price. The order is formed when the Client accepts the quote in writing. ${todo("Acceptance arrangements to be specified")}</p>
<h2>5. Price and payment</h2>
<p>Prices are stated in euros including all taxes. ${todo("Payment terms, schedule and methods to be defined")} Taxes, stamp duties and translation fees are borne by the Client and are separate from the fees.</p>
<h2>6. Right of withdrawal</h2>
<p>A consumer Client who concludes a distance or off-premises contract has 14 days to withdraw without giving a reason (Art. L221-18 of the French Consumer Code). If the Client expressly requests that the service begin before the end of this period, they owe an amount proportionate to the service provided until withdrawal (Art. L221-25). ${todo("Withdrawal form to be attached")}</p>
<h2>7. Client's obligations</h2>
<p>The Client provides accurate and complete information and authentic documents, and remains solely responsible for the declarations made and applications submitted in their name.</p>
<h2>8. Confidentiality and personal data</h2>
<p>The Provider is bound to keep the information entrusted to it confidential. Data processing is described in the privacy policy.</p>
<h2>9. Liability</h2>
<p>${todo("Liability clause to be drafted and validated (without limiting consumer rights)")}</p>
<h2>10. Consumer mediation</h2>
<p>In the event of a dispute, a consumer Client may use a consumer mediator free of charge (Art. L612-1 of the French Consumer Code): ${todo("mediator's name and contact details to be completed")}.</p>
<h2>11. Governing law</h2>
<p>These terms are governed by French law. ${todo("Competent court to be specified, in compliance with consumer protection rules")}</p>`,
    },
  },
};
