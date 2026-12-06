
const serviceInfo = {
  "indian-passport": ["Indian Passport","New passport, renewal and re-issue guidance.","India & Punjab","https://www.passportindia.gov.in/"],
  "oci-card": ["OCI Card","New OCI, renewal, re-issue and update guidance.","India & Punjab","https://ociservices.gov.in/"],
  "police-clearance-certificate": ["Police Clearance Certificate (PCC)","PCC application and supporting document guidance.","India & Punjab","https://www.passportindia.gov.in/"],
  "surrender-certificate": ["Surrender Certificate","Guidance for surrender of an Indian passport after acquiring foreign citizenship.","India & Punjab","https://www.indianembassyberlin.gov.in/"],
  "indian-visa": ["Indian Visa","General Indian visa application guidance.","India & Punjab","https://indianvisaonline.gov.in/"],
  "consular-documentation": ["Consular Documentation","Consular forms, certificates and document enquiries.","India & Punjab","https://www.indianembassyberlin.gov.in/"],
  "birth-registration": ["Birth Registration","Birth registration and related consular enquiries.","India & Punjab","https://www.indianembassyberlin.gov.in/"],
  "attestation-poa": ["Attestation & Power of Attorney","Document attestation and Power of Attorney enquiries.","India & Punjab","https://www.indianembassyberlin.gov.in/"],

  "aima-guidance": ["AIMA Application Guidance","General guidance for AIMA appointments, applications and document preparation.","Portugal","https://aima.gov.pt/"],
  "nif": ["NIF – Tax Identification Number","Guidance about obtaining or updating a Portuguese tax identification number.","Portugal","https://www.portaldasfinancas.gov.pt/"],
  "niss": ["NISS – Social Security Number","Guidance about Portuguese social security registration and NISS enquiries.","Portugal","https://www.seg-social.pt/"],
  "sns": ["SNS – Health Number","General guidance about registration with Portugal's National Health Service.","Portugal","https://www.sns.gov.pt/"],
  "irs-portugal": ["IRS – Portuguese Income Tax","General guidance about annual income tax declarations and related enquiries.","Portugal","https://www.portaldasfinancas.gov.pt/"],
  "financas": ["Finanças Services","Guidance for common Portuguese Tax Authority and Portal das Finanças enquiries.","Portugal","https://www.portaldasfinancas.gov.pt/"],
  "civil-registry-portugal": ["Civil Registry","Guidance for civil registry certificates and records enquiries in Portugal.","Portugal","https://irn.justica.gov.pt/"],
  "portugal-document-assistance": ["Portugal Document Assistance","Help understanding document requirements and preparing enquiries.","Portugal","https://eportugal.gov.pt/"],

  "anmeldung": ["Anmeldung Guidance","General guidance about address registration in Germany and appointment preparation.","Germany","https://frankfurt.de/"],
  "german-tax-id": ["German Tax ID Information","Information and guidance about Germany's tax identification number.","Germany","https://www.bzst.de/"],
  "eu-citizen-documents": ["EU Citizen Documentation","General guidance for EU citizens on German registration and documentation enquiries.","Germany","https://www.eu-gleichbehandlungsstelle.de/"],
  "german-certificates": ["German Certificate Assistance","Guidance for common certificate and official document enquiries in Germany.","Germany","https://www.bundesregierung.de/"],

  "europe-indian-passport": ["Indian Passport Across Europe","General passport and consular enquiries for Indian citizens living in Europe.","Europe-Wide Assistance","https://www.mea.gov.in/"],
  "europe-oci": ["OCI Assistance Across Europe","OCI application and update guidance for applicants living in Europe.","Europe-Wide Assistance","https://ociservices.gov.in/"],
  "europe-pcc": ["PCC Assistance Across Europe","Police clearance certificate enquiries across European countries.","Europe-Wide Assistance","https://www.mea.gov.in/"],
  "europe-consular": ["Europe Consular Assistance","Guidance about consular service routes and document enquiries.","Europe-Wide Assistance","https://www.mea.gov.in/"],
  "europe-translation": ["Translation Enquiries Across Europe","Translation enquiries across European countries.","Europe-Wide Assistance","https://e-justice.europa.eu/"],
  "europe-document-enquiries": ["Europe Document Enquiries","General cross-border document and certificate enquiries.","Europe-Wide Assistance","https://europa.eu/youreurope/citizens/index_en.htm"],

  "certified-translation": ["Certified Translation Enquiries","Guidance on certified or sworn translation options for your destination.","Translation & Apostille","https://e-justice.europa.eu/"],
  "apostille": ["Apostille Guidance","General guidance about apostille procedures and the competent authority.","Translation & Apostille","https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille"],
  "legalisation": ["Document Legalisation","Guidance about legalisation routes and official requirements.","Translation & Apostille","https://www.hcch.net/"],

  "personal-document-check": ["Document Requirement Check","Tell us which document or service you need help understanding.","Personal Assistance","https://europa.eu/youreurope/"],
  "personal-guidance": ["Personal Assistance & Guidance","Explain your situation and receive general guidance about possible next steps.","Personal Assistance","https://europa.eu/youreurope/"],
  "travel-enquiry": ["Travel Enquiry","Send an enquiry for flights, hotels or holiday planning. This is not a confirmed booking.","Travel Services","https://www.iata.org/"]
};

function openWhatsApp(number, title) {
  const message = `Hello Ramgarhia International Services. I would like to enquire about ${title}. Please guide me about the next steps.`;
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

function renderServicePage() {
  const key = document.body.dataset.service;
  const item = serviceInfo[key];
  const root = document.getElementById("serviceContent");

  if (!item || !root) {
    if (root) root.innerHTML = "<h1>Service not found</h1><a href='../index.html'>Return home</a>";
    return;
  }

  const [title, description, category, official] = item;
  document.title = `${title} | Ramgarhia International Services`;

  root.innerHTML = `
    <section class="detail-hero">
      <div>
        <span class="eyebrow">${category}</span>
        <h1>${title}</h1>
        <p>${description}</p>
        <a class="btn gold" href="#enquiry">Send an enquiry</a>
        <a class="btn outline" href="../index.html#services">All services</a>
      </div>
    </section>

    <main class="detail-layout">
      <div>
        <div class="breadcrumb"><a href="../index.html">Home</a> / ${category} / ${title}</div>

        <section class="detail-panel">
          <h2>How we may help</h2>
          <p>We can help you understand the general process, identify the official authority or website to consult, organise your questions and prepare a general enquiry.</p>
          <p>The exact service available depends on your country of residence, nationality, document type and the current rules of the competent authority.</p>
        </section>

        <section class="detail-panel">
          <h2>Information to prepare</h2>
          <ul>
            <li>Your current country of residence.</li>
            <li>The document or service you are enquiring about.</li>
            <li>Whether it is a new application, renewal, update, correction or general question.</li>
            <li>Any relevant deadline or appointment date.</li>
          </ul>
        </section>

        <section class="detail-panel">
          <h2>Typical next steps</h2>
          <ol>
            <li>Send us a short description of your requirement.</li>
            <li>We explain possible next steps and point you towards official information.</li>
            <li>Check the latest requirements with the relevant official authority before applying.</li>
          </ol>
        </section>

        <section class="detail-panel">
          <h2>Official information</h2>
          <p>Check the official authority's current forms, fees, eligibility, appointments and submission requirements.</p>
          <a class="official-link" href="${official}" target="_blank" rel="noopener">Visit official website ↗</a>
        </section>

        <div class="notice">
          <strong>Important:</strong> Ramgarhia International Services is an independent private assistance service, not a government office, embassy, consulate or immigration authority. We cannot issue official documents, make official decisions or guarantee appointments, approvals or processing times. Official fees should be paid only through official channels.
        </div>
      </div>

      <aside class="enquiry-panel" id="enquiry">
        <h2>Ask about ${title}</h2>
        <p>Send a short enquiry. Please do not send passport scans, identity documents, bank details or payment-card information through WhatsApp.</p>
        <a class="btn gold" href="#" onclick="openWhatsApp('4917634251299','${title}');return false;">🇩🇪 WhatsApp Germany</a>
        <a class="btn navy" href="#" onclick="openWhatsApp('351920011961','${title}');return false;">🇵🇹 WhatsApp Portugal</a>
        <p><small>Germany: +49 176 34251299<br>Portugal: +351 920 011 961</small></p>
      </aside>
    </main>
  `;
}

document.addEventListener("DOMContentLoaded", renderServicePage);
