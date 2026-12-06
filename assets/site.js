
const serviceCategories = [
  {
    title: "🇮🇳 Punjab & India Services",
    description: "Indian passport, OCI, PCC, visa and consular documentation assistance.",
    services: [
      ["Indian Passport","New passport, renewal and re-issue guidance.","indian-passport"],
      ["OCI Card","New OCI, renewal, re-issue and update guidance.","oci-card"],
      ["Police Clearance Certificate (PCC)","PCC application and supporting document guidance.","police-clearance-certificate"],
      ["Surrender Certificate","Guidance for surrender of an Indian passport.","surrender-certificate"],
      ["Indian Visa","General Indian visa application guidance.","indian-visa"],
      ["Consular Documentation","Consular forms, certificates and document enquiries.","consular-documentation"],
      ["Birth Registration","Birth registration and related consular enquiries.","birth-registration"],
      ["Attestation & Power of Attorney","Document attestation and Power of Attorney enquiries.","attestation-poa"]
    ]
  },
  {
    title: "🇵🇹 Portugal Services",
    description: "Guidance for AIMA, NIF, NISS, SNS, IRS, Finanças and civil registry.",
    services: [
      ["AIMA Application Guidance","General AIMA appointment and application guidance.","aima-guidance"],
      ["NIF","Portuguese tax identification number guidance.","nif"],
      ["NISS","Portuguese social security number guidance.","niss"],
      ["SNS","National Health Service registration guidance.","sns"],
      ["IRS","Portuguese income tax declaration guidance.","irs-portugal"],
      ["Finanças","Portal das Finanças and Tax Authority enquiries.","financas"],
      ["Civil Registry","Civil registry certificates and records guidance.","civil-registry-portugal"],
      ["Portugal Document Assistance","General document preparation and enquiry assistance.","portugal-document-assistance"]
    ]
  },
  {
    title: "🇩🇪 Germany Services",
    description: "Anmeldung, Tax ID, EU citizen documentation and certificates.",
    services: [
      ["Anmeldung Guidance","General address registration guidance.","anmeldung"],
      ["German Tax ID","Information about Germany's tax identification number.","german-tax-id"],
      ["EU Citizen Documentation","General documentation guidance for EU citizens.","eu-citizen-documents"],
      ["German Certificate Assistance","General certificate and official document enquiries.","german-certificates"]
    ]
  },
  {
    title: "🌍 Europe-Wide Assistance",
    description: "Indian passport, OCI, PCC and consular document enquiries across Europe.",
    services: [
      ["Indian Passport Across Europe","Passport enquiries for Indian citizens living in Europe.","europe-indian-passport"],
      ["OCI Assistance Across Europe","OCI application and update guidance.","europe-oci"],
      ["PCC Assistance Across Europe","Police clearance certificate enquiries.","europe-pcc"],
      ["Europe Consular Assistance","Consular service route and document guidance.","europe-consular"],
      ["Europe Translation Enquiries","Translation enquiries across European countries.","europe-translation"],
      ["Europe Document Enquiries","Cross-border document and certificate enquiries.","europe-document-enquiries"]
    ]
  },
  {
    title: "📄 Translation & Apostille",
    description: "Translation, apostille and document legalisation enquiries.",
    services: [
      ["Certified Translation Enquiries","Guidance about certified or sworn translation options.","certified-translation"],
      ["Apostille Guidance","Apostille process and competent authority guidance.","apostille"],
      ["Document Legalisation","Document legalisation and official requirements guidance.","legalisation"]
    ]
  },
  {
    title: "🤝 Personal Assistance",
    description: "Explain your situation and ask about possible next steps.",
    services: [
      ["Document Requirement Check","Tell us which document or service you need help understanding.","personal-document-check"],
      ["Personal Assistance","Individual guidance and next-step enquiries.","personal-guidance"]
    ]
  },
  {
    title: "✈️ Travel Services",
    description: "Flight, hotel and holiday planning enquiries.",
    services: [
      ["Travel Enquiry","Enquire about flights, hotels and holiday planning.","travel-enquiry"]
    ]
  }
];

function renderServiceCategories() {
  const root = document.getElementById("serviceCategories");
  if (!root) return;

  root.innerHTML = serviceCategories.map(category => `
    <section class="category-block">
      <h3 class="category-title">${category.title}</h3>
      <p class="category-description">${category.description}</p>
      <div class="service-grid">
        ${category.services.map(service => `
          <article class="service-card">
            <div class="card-symbol">✦</div>
            <h3>${service[0]}</h3>
            <p>${service[1]}</p>
            <a href="services/${service[2]}.html">Explore service →</a>
          </article>
        `).join("")}
      </div>
    </section>
  `).join("");
}

function toggleMenu() {
  document.getElementById("mainNav")?.classList.toggle("open");
}

const languageText = {
  en: {
    "Explore services": "Explore services",
    "Contact us": "Contact us",
    "Our Services": "Our Services",
    "Choose any service. Every service opens its own dedicated webpage.": "Choose any service. Every service opens its own dedicated webpage."
  },
  pa: {
    "Explore services": "ਸੇਵਾਵਾਂ ਵੇਖੋ",
    "Contact us": "ਸੰਪਰਕ ਕਰੋ",
    "Our Services": "ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ",
    "Choose any service. Every service opens its own dedicated webpage.": "ਕੋਈ ਵੀ ਸੇਵਾ ਚੁਣੋ। ਹਰ ਸੇਵਾ ਦਾ ਆਪਣਾ ਵੱਖਰਾ ਪੰਨਾ ਖੁੱਲ੍ਹੇਗਾ।"
  },
  pt: {
    "Explore services": "Ver serviços",
    "Contact us": "Contacte-nos",
    "Our Services": "Os nossos serviços",
    "Choose any service. Every service opens its own dedicated webpage.": "Escolha um serviço. Cada serviço abre a sua própria página."
  },
  de: {
    "Explore services": "Leistungen ansehen",
    "Contact us": "Kontakt",
    "Our Services": "Unsere Leistungen",
    "Choose any service. Every service opens its own dedicated webpage.": "Wählen Sie einen Service. Jeder Service öffnet eine eigene Seite."
  }
};

function changeLanguage(language) {
  localStorage.setItem("ris-language", language);
  document.querySelectorAll("[data-en]").forEach(element => {
    const english = element.dataset.en;
    const translation = languageText[language]?.[english];
    if (translation) element.textContent = translation;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderServiceCategories();

  const languageSelect = document.getElementById("language");
  if (languageSelect) {
    const savedLanguage = localStorage.getItem("ris-language") || "en";
    languageSelect.value = savedLanguage;
    changeLanguage(savedLanguage);
  }
});
