
const serviceInfo = {
  "indian-passport": {
    title: "Indian Passport – New, Renewal & Re-issue",
    description: "Guidance for Indian passport applications, renewals and re-issue for eligible applicants living in India or abroad.",
    documents: ["Current or previous Indian passport, if available", "Proof of address", "Proof of date of birth, where required", "Recent passport photographs", "Relevant application forms and supporting documents"],
    process: ["Contact us with your requirement.", "We help you understand the relevant application route.", "Check the latest official requirements.", "Submit your application through the authorised channel."]
  },
  "oci-card": {
    title: "OCI Card Services",
    description: "Guidance for eligible applicants applying for a new OCI card or requesting renewal or updates.",
    documents: ["Current passport", "Previous OCI card, if applicable", "Proof of Indian origin or eligibility", "Photographs and supporting documents"],
    process: ["Tell us whether this is a new application or an update.", "We help identify the relevant document checklist.", "Check the official OCI portal.", "Submit through the authorised process."]
  },
  "police-clearance-certificate": {
    title: "Police Clearance Certificate (PCC)",
    description: "Information and document guidance for Indian Police Clearance Certificate applications.",
    documents: ["Valid passport", "Address details", "Application form", "Photographs and other documents requested by the relevant authority"],
    process: ["Confirm your country of residence.", "Check the relevant consular or passport service requirements.", "Prepare the documents.", "Apply through the authorised channel."]
  },
  "surrender-certificate": {
    title: "Indian Passport Surrender Certificate",
    description: "Guidance for eligible former Indian citizens who need to surrender an Indian passport after acquiring foreign citizenship.",
    documents: ["Indian passport", "Foreign citizenship or naturalisation certificate", "Current foreign passport", "Photographs and application documents"],
    process: ["Check your citizenship acquisition details.", "Identify the relevant consular requirements.", "Prepare the supporting documents.", "Apply through the authorised service."]
  },
  "indian-visa": {
    title: "Indian Visa Assistance",
    description: "General information and document guidance for eligible travellers applying for an Indian visa.",
    documents: ["Valid passport", "Photograph", "Travel details", "Visa application information", "Additional documents depending on visa type"],
    process: ["Identify the appropriate visa category.", "Review the official requirements.", "Prepare the application information.", "Apply using the official visa channel."]
  },
  "consular-documentation": {
    title: "Indian Consular Documentation",
    description: "Guidance for consular documents and services available to Indian citizens abroad.",
    documents: ["Valid passport or identity document", "Proof of address", "Relevant supporting certificates", "Application forms"],
    process: ["Explain the document you need.", "We help identify the correct service.", "Check the relevant consulate instructions.", "Follow the official submission process."]
  },
  "birth-registration": {
    title: "Birth Registration",
    description: "Guidance about registering eligible births with the relevant Indian authorities.",
    documents: ["Local birth certificate", "Parents' passports", "Parents' marriage certificate, if required", "Application forms and supporting evidence"],
    process: ["Check eligibility and registration deadlines.", "Identify the correct consular procedure.", "Prepare supporting documents.", "Submit through the authorised channel."]
  },
  "attestation-poa": {
    title: "Attestation & Power of Attorney",
    description: "Guidance about document attestation and Power of Attorney procedures for use in India or abroad.",
    documents: ["Original document", "Passport or identity proof", "Draft Power of Attorney, if applicable", "Additional documents requested by the authority"],
    process: ["Explain where the document will be used.", "Check the required attestation route.", "Prepare the document.", "Complete the official attestation process."]
  },
  "aima-guidance": {
    title: "Portugal AIMA Application Guidance",
    description: "Independent information and document preparation assistance for relevant Portuguese immigration procedures.",
    documents: ["Valid passport", "Residence permit, if available", "Proof of address", "Relevant employment or financial documents", "Other documents required for your procedure"],
    process: ["Explain your current situation.", "Identify the relevant AIMA procedure.", "Review the official document requirements.", "Follow the official AIMA process."]
  },
  "nif": {
    title: "Portuguese NIF Assistance",
    description: "Information and guidance about obtaining or updating a Portuguese tax identification number.",
    documents: ["Valid identity document", "Address information", "Additional documents depending on your circumstances"],
    process: ["Explain whether you need a new NIF or an update.", "Check the applicable requirements.", "Prepare the information.", "Follow the official Finanças procedure."]
  },
  "niss": {
    title: "Portuguese NISS Assistance",
    description: "Guidance about the Portuguese Social Security Identification Number.",
    documents: ["Identity document", "NIF, if required", "Employment or activity information", "Address and supporting documents"],
    process: ["Check your eligibility and circumstances.", "Identify the applicable Social Security procedure.", "Prepare supporting information.", "Use the official Social Security channel."]
  },
  "sns": {
    title: "Portugal SNS Registration Guidance",
    description: "Information about registration with Portugal's National Health Service.",
    documents: ["Identity document", "NIF, where required", "Proof of address", "Residence or eligibility documents"],
    process: ["Check your eligibility.", "Identify the relevant health centre.", "Prepare required documents.", "Follow the official registration procedure."]
  },
  "irs-portugal": {
    title: "Portugal IRS Tax Assistance",
    description: "General information and document organisation guidance for Portuguese personal income tax returns.",
    documents: ["NIF", "Income statements", "Employment or pension records", "Deductible expense information", "Other tax documents relevant to your situation"],
    process: ["Identify the relevant tax year.", "Organise your tax documents.", "Check official Finanças guidance.", "Use the official tax filing system or a qualified tax professional."]
  },
  "financas": {
    title: "Portugal Finanças Assistance",
    description: "General guidance about Portuguese tax authority services and common document enquiries.",
    documents: ["NIF", "Identity document", "Relevant tax notices or records", "Supporting documents for your enquiry"],
    process: ["Explain your Finanças enquiry.", "Identify the relevant service.", "Review the official instructions.", "Complete the process through the authorised channel."]
  },
  "civil-registry-portugal": {
    title: "Portugal Civil Registry Assistance",
    description: "Information about Portuguese civil registry certificates and related document enquiries.",
    documents: ["Identity document", "Relevant registry details", "Existing certificates, if available", "Supporting information requested by the registry"],
    process: ["Identify the certificate or registry service.", "Check the competent registry office.", "Prepare the required details.", "Request the document through the official channel."]
  },
  "portugal-document-assistance": {
    title: "Portugal Document Assistance",
    description: "General guidance for common personal and administrative document enquiries in Portugal.",
    documents: ["Identity document", "Existing relevant documents", "Proof of address, if required", "Details of your request"],
    process: ["Tell us which document you need.", "We help identify the relevant authority.", "Check the official requirements.", "Follow the authorised application process."]
  },
  "anmeldung": {
    title: "Germany Anmeldung Guidance",
    description: "Independent guidance about registering your residential address in Germany.",
    documents: ["Valid passport or identity card", "Wohnungsgeberbestätigung", "Completed registration form, if required", "Other documents requested by the Bürgeramt"],
    process: ["Check the registration requirements in your city.", "Arrange the necessary landlord confirmation.", "Book an appointment if required.", "Complete registration with the Bürgeramt."]
  },
  "german-tax-id": {
    title: "German Tax ID Assistance",
    description: "Information about Germany's tax identification number (Steueridentifikationsnummer).",
    documents: ["Identity document", "Registered German address", "Registration details, if available"],
    process: ["Check whether you have already been assigned a Tax ID.", "Understand the normal delivery process.", "Check the official tax authority guidance.", "Request assistance through the authorised channel if necessary."]
  },
  "eu-citizen-documents": {
    title: "EU Citizen Documentation",
    description: "General information about documentation and administrative procedures for EU citizens in Germany.",
    documents: ["Valid EU passport or identity card", "Proof of German address, where relevant", "Employment or financial documents, where required"],
    process: ["Explain your situation.", "Identify the relevant administrative requirement.", "Check the official local authority guidance.", "Prepare and submit the required documents."]
  },
  "german-certificates": {
    title: "German Certificate Assistance",
    description: "Guidance about common German administrative certificates and document requests.",
    documents: ["Valid identity document", "Registered address, if required", "Details of the certificate requested", "Additional supporting evidence"],
    process: ["Identify the certificate you need.", "Find the responsible authority.", "Check its current requirements.", "Submit your request through the official channel."]
  },
  "europe-indian-passport": {
    title: "Indian Passport Assistance Across Europe",
    description: "General guidance for Indian passport services for applicants living in European countries.",
    documents: ["Current Indian passport, if available", "Valid residence or identity document", "Proof of address", "Application-specific supporting documents"],
    process: ["Tell us your country of residence.", "Identify the responsible Indian mission or service provider.", "Check the local document checklist.", "Apply through the authorised channel."]
  },
  "europe-oci": {
    title: "OCI Assistance Across Europe",
    description: "General OCI document guidance for eligible applicants living in Europe.",
    documents: ["Current passport", "Existing OCI card, if applicable", "Proof of eligibility", "Country-specific supporting documents"],
    process: ["Confirm your country of residence.", "Check the responsible Indian mission's requirements.", "Prepare your documents.", "Follow the official OCI process."]
  },
  "europe-pcc": {
    title: "PCC Assistance Across Europe",
    description: "Guidance about Police Clearance Certificate procedures for Indians living in European countries.",
    documents: ["Valid passport", "Address details", "Residence documents, if required", "Application-specific supporting documents"],
    process: ["Confirm your residence country.", "Identify the correct PCC application route.", "Check the official requirements.", "Submit through the authorised service."]
  },
  "europe-consular": {
    title: "Europe Consular Assistance",
    description: "Information and guidance about Indian consular services across Europe.",
    documents: ["Valid passport", "Proof of residence", "Relevant certificates", "Application forms and supporting documents"],
    process: ["Tell us your country and document requirement.", "Identify the responsible consular authority.", "Check its official requirements.", "Follow its application procedure."]
  },
  "europe-translation": {
    title: "Europe Translation Enquiries",
    description: "Enquiries about translation requirements for documents used in European countries.",
    documents: ["Clear copy of the document", "Destination country", "Purpose of translation", "Language pair required"],
    process: ["Tell us the document and languages.", "Check whether a certified or sworn translation is required.", "Confirm the relevant requirements.", "Arrange the appropriate translation service."]
  },
  "europe-document-enquiries": {
    title: "Europe Document Enquiries",
    description: "General information and guidance for administrative document enquiries across Europe.",
    documents: ["Identity document", "Country of residence", "Document or service details", "Relevant existing paperwork"],
    process: ["Explain your requirement.", "Identify the country and authority.", "Check the official procedure.", "Follow the appropriate authorised process."]
  },
  "certified-translation": {
    title: "Certified Translation Enquiries",
    description: "Information about certified, sworn and official translation requirements.",
    documents: ["Clear copy of the original document", "Source language", "Target language", "Country where the translation will be used"],
    process: ["Send your enquiry and document type.", "Check the receiving authority's requirements.", "Confirm the appropriate translation type.", "Arrange translation with a suitable provider."]
  },
  "apostille": {
    title: "Apostille Guidance",
    description: "General guidance about apostilles for documents intended for use in another country.",
    documents: ["Original public document or eligible certified copy", "Issuing country details", "Destination country", "Additional documents required by the competent authority"],
    process: ["Identify the issuing and destination countries.", "Check whether an apostille is accepted or required.", "Find the competent authority.", "Follow its official procedure."]
  },
  "legalisation": {
    title: "Document Legalisation",
    description: "Information about legalisation requirements for documents used internationally.",
    documents: ["Original document", "Issuing country", "Destination country", "Relevant identity and supporting documents"],
    process: ["Identify where the document was issued.", "Check the destination country's rules.", "Confirm whether apostille or consular legalisation applies.", "Complete the official process."]
  },
  "personal-document-check": {
    title: "Personal Document Requirement Check",
    description: "A personal enquiry service to help identify the likely document checklist for your administrative requirement.",
    documents: ["Country where you are applying", "Type of service", "Your general applicant category", "Existing document details"],
    process: ["Tell us what you are trying to do.", "We identify the relevant authority and procedure.", "We help organise a checklist.", "You verify the final requirements with the authority."]
  },
  "personal-guidance": {
    title: "Personal Assistance & Guidance",
    description: "Independent information and practical guidance for personal document and administrative enquiries.",
    documents: ["Your country of residence", "The service you need", "Relevant document details", "Your preferred contact method"],
    process: ["Send your enquiry.", "We review the type of assistance requested.", "We explain possible next steps.", "You decide whether to proceed."]
  },
  "travel-enquiry": {
    title: "Travel Enquiry – Flights, Hotels & Holidays",
    description: "Send an enquiry about flights, hotel stays and holiday ideas. This is an enquiry service, not a live booking platform.",
    documents: ["Departure city", "Destination", "Travel dates", "Number of travellers", "Your approximate budget, if known"],
    process: ["Tell us your travel plans.", "We review your enquiry.", "We discuss possible travel options.", "Any booking must be confirmed separately with the relevant travel provider."]
  }
};

const officialLinks = {
  "indian-passport": "https://embassy.passportindia.gov.in/",
  "oci-card": "https://ociservices.gov.in/",
  "police-clearance-certificate": "https://embassy.passportindia.gov.in/",
  "surrender-certificate": "https://embassy.passportindia.gov.in/",
  "indian-visa": "https://indianvisaonline.gov.in/",
  "consular-documentation": "https://www.mea.gov.in/",
  "birth-registration": "https://embassy.passportindia.gov.in/",
  "attestation-poa": "https://www.mea.gov.in/",
  "aima-guidance": "https://aima.gov.pt/",
  "nif": "https://www.portaldasfinancas.gov.pt/",
  "niss": "https://www.seg-social.pt/",
  "sns": "https://www.sns.gov.pt/",
  "irs-portugal": "https://www.portaldasfinancas.gov.pt/",
  "financas": "https://www.portaldasfinancas.gov.pt/",
  "civil-registry-portugal": "https://justica.gov.pt/",
  "portugal-document-assistance": "https://eportugal.gov.pt/",
  "anmeldung": "https://www.frankfurt.de/",
  "german-tax-id": "https://www.bzst.de/",
  "eu-citizen-documents": "https://europa.eu/",
  "german-certificates": "https://www.frankfurt.de/",
  "europe-indian-passport": "https://www.mea.gov.in/",
  "europe-oci": "https://ociservices.gov.in/",
  "europe-pcc": "https://www.mea.gov.in/",
  "europe-consular": "https://www.mea.gov.in/",
  "europe-translation": "https://europa.eu/",
  "europe-document-enquiries": "https://europa.eu/",
  "certified-translation": "https://europa.eu/",
  "apostille": "https://www.hcch.net/",
  "legalisation": "https://www.hcch.net/",
  "personal-document-check": "https://europa.eu/",
  "personal-guidance": "https://europa.eu/",
  "travel-enquiry": "https://europa.eu/"
};

function renderServicePage() {
  const id = document.body.dataset.service;
  const service = serviceInfo[id];
  const content = document.getElementById("serviceContent");

  if (!content) return;

  if (!service) {
    content.innerHTML = `
      <main class="service-page">
        <h1>Service not found</h1>
        <p>Please return to our homepage and select a service.</p>
        <a class="btn btn-gold" href="../index.html">Back to Home</a>
      </main>`;
    return;
  }

  const checklist = service.documents.map(item => `<li>${item}</li>`).join("");
  const process = service.process.map(item => `<li>${item}</li>`).join("");
  const officialUrl = officialLinks[id] || "https://europa.eu/";

  content.innerHTML = `
    <main class="service-page">
      <p><a href="../index.html">← Back to Home</a></p>
      <h1>${service.title}</h1>
      <p>${service.description}</p>

      <div class="notice">
        <strong>Important:</strong> We provide independent information and document assistance only. We are not a government authority, embassy, consulate or immigration office. Applications and decisions are made by the relevant authorities.
      </div>

      <h2>Documents you may need</h2>
      <p>This is a general guide. Your exact requirements may differ.</p>
      <ul>${checklist}</ul>

      <h2>How the process works</h2>
      <ol>${process}</ol>

      <h2>Official information</h2>
      <p>Always check the latest requirements directly with the responsible authority.</p>
      <p><a class="btn btn-outline" style="color:#071b35" href="${officialUrl}" target="_blank" rel="noopener noreferrer">Visit Official Website ↗</a></p>

      <h2>Need assistance?</h2>
      <p>Contact us with your enquiry. Please do not send passport scans or sensitive identity documents through an unsecured message.</p>
      <p><a class="btn btn-gold" href="https://wa.me/4917634251299" target="_blank" rel="noopener noreferrer">WhatsApp Germany</a></p>
      <p><a class="btn btn-gold" href="https://wa.me/351920011961" target="_blank" rel="noopener noreferrer">WhatsApp Portugal</a></p>
    </main>`;
}

document.addEventListener("DOMContentLoaded", renderServicePage);
