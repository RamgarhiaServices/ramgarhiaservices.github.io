
const services = [
  {
    category: "Punjab & India Services",
    items: [
      ["Indian Passport", "New passport, renewal and re-issue assistance.", "indian-passport"],
      ["OCI Card", "OCI application, renewal and update guidance.", "oci-card"],
      ["Police Clearance Certificate", "PCC application guidance.", "police-clearance-certificate"],
      ["Surrender Certificate", "Indian passport surrender guidance.", "surrender-certificate"],
      ["Indian Visa", "Indian visa application information.", "indian-visa"],
      ["Consular Documentation", "Consular document assistance.", "consular-documentation"],
      ["Birth Registration", "Birth registration guidance.", "birth-registration"],
      ["Attestation & Power of Attorney", "Document attestation and POA guidance.", "attestation-poa"]
    ]
  },
  {
    category: "Portugal Services",
    items: [
      ["AIMA Application Guidance", "Information and application assistance.", "aima-guidance"],
      ["NIF", "Portuguese tax number guidance.", "nif"],
      ["NISS", "Portuguese social security number guidance.", "niss"],
      ["SNS", "Portuguese health service registration guidance.", "sns"],
      ["IRS", "Portuguese tax return information.", "irs-portugal"],
      ["Finanças", "Portuguese tax authority document assistance.", "financas"],
      ["Civil Registry", "Civil registry document guidance.", "civil-registry-portugal"],
      ["Portugal Document Assistance", "General document assistance in Portugal.", "portugal-document-assistance"]
    ]
  },
  {
    category: "Germany Services",
    items: [
      ["Anmeldung Guidance", "German address registration information.", "anmeldung"],
      ["German Tax ID", "Tax identification number guidance.", "german-tax-id"],
      ["EU Citizen Documentation", "Documentation guidance for EU citizens.", "eu-citizen-documents"],
      ["German Certificates", "Information about German certificates.", "german-certificates"]
    ]
  },
  {
    category: "Europe-Wide Assistance",
    items: [
      ["Indian Passport Across Europe", "Passport assistance for Indians in Europe.", "europe-indian-passport"],
      ["OCI Assistance Across Europe", "OCI document guidance across Europe.", "europe-oci"],
      ["PCC Assistance Across Europe", "Police clearance guidance across Europe.", "europe-pcc"],
      ["Europe Consular Assistance", "Consular documentation enquiries.", "europe-consular"],
      ["Europe Translation Enquiries", "Translation service enquiries.", "europe-translation"],
      ["Europe Document Enquiries", "General document assistance.", "europe-document-enquiries"]
    ]
  },
  {
    category: "Translation & Apostille",
    items: [
      ["Certified Translation", "Enquiries about certified translations.", "certified-translation"],
      ["Apostille Guidance", "Apostille process information.", "apostille"],
      ["Document Legalisation", "Document legalisation guidance.", "legalisation"]
    ]
  },
  {
    category: "Personal Assistance",
    items: [
      ["Document Requirement Check", "Find out which documents may be required.", "personal-document-check"],
      ["Personal Assistance & Guidance", "Personal document guidance and enquiries.", "personal-guidance"]
    ]
  },
  {
    category: "Travel Services",
    items: [
      ["Travel Enquiry", "Ask us about flights, hotels and holidays.", "travel-enquiry"]
    ]
  }
];

function renderServiceCategories() {
  const container = document.getElementById("serviceCategories");
  if (!container) return;

  container.innerHTML = services.map(group => `
    <section class="service-category">
      <h3>${group.category}</h3>
      <div class="service-grid">
        ${group.items.map(item => `
          <a class="service-card" href="services/${item[2]}.html">
            <h4>${item[0]}</h4>
            <p>${item[1]}</p>
            <span class="learn-more">Explore Service →</span>
          </a>
        `).join("")}
      </div>
    </section>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderServiceCategories();

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      navigation.classList.toggle("active");
    });
  }
});
