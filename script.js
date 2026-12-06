/* ==========================================================================
   RAMGARHIA INTERNATIONAL SERVICES — INTERACTIVE APPLICATION SCRIPT
   Handles Navigation, Travel Tab Switching, Service Pre-fill, WhatsApp
   Enquiry Dispatch, FAQ Accordions, and Future API/Payment Architecture Stubs
   ========================================================================== */

const RIS_CONFIG = {
  businessName: "Ramgarhia International Services",
  location: "Frankfurt am Main, Germany",
  whatsapp: {
    germany: {
      display: "+49 17434251299",
      number: "4917434251299",
      url: "https://wa.me/4917434251299"
    },
    portugal: {
      display: "+351 920011961",
      number: "351920011961",
      url: "https://wa.me/351920011961"
    }
  },
  formEndpoint: "",
  futureIntegrations: {
    liveBookingApiEnabled: false,
    onlinePaymentsEnabled: false,
    supportedPaymentGateways: ["Stripe", "PayPal"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initBookingTabs();
  initAnchorTabSync();
  initTripTypeToggle();
  initFaqAccordion();
  initFloatingWhatsApp();
  initForms();
  initScrollReveal();
});

function initMobileNav() {
  const toggleBtn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("primaryNav");
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  nav.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 820) {
        nav.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
      }
    });
  });
}

function activateBookingTab(targetId) {
  const tabBtns = document.querySelectorAll(".booking-tab-btn");
  const panels = document.querySelectorAll(".booking-panel");
  const validTargets = ["flight-booking", "hotel-booking", "travel-packages"];
  if (!validTargets.includes(targetId)) return;

  tabBtns.forEach((b) => {
    const active = b.getAttribute("data-tab") === targetId;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", String(active));
  });

  panels.forEach((p) => {
    p.classList.toggle("active", p.id === targetId);
  });
}

function initBookingTabs() {
  const tabBtns = document.querySelectorAll(".booking-tab-btn");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      activateBookingTab(target);
    });
  });
}

function initAnchorTabSync() {
  const tabAnchors = ["#flight-booking", "#hotel-booking", "#travel-packages"];
  document.querySelectorAll("a[href^='#']").forEach((anchor) => {
    const href = anchor.getAttribute("href");
    if (tabAnchors.includes(href)) {
      anchor.addEventListener("click", (e) => {
        const panelId = href.slice(1);
        activateBookingTab(panelId);
        const container = document.getElementById("travel-booking");
        if (container) {
          e.preventDefault();
          container.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  });
}

function initTripTypeToggle() {
  const tripRadios = document.querySelectorAll("input[name='tripType']");
  const returnDateGroup = document.getElementById("returnDateGroup");
  const multiCityNote = document.getElementById("multiCityNote");

  tripRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (!returnDateGroup || !multiCityNote) return;
      const retInput = returnDateGroup.querySelector("input");
      if (radio.value === "One-Way") {
        returnDateGroup.style.opacity = "0.45";
        if (retInput) retInput.disabled = true;
        multiCityNote.style.display = "none";
      } else if (radio.value === "Multi-City") {
        returnDateGroup.style.opacity = "1";
        if (retInput) retInput.disabled = false;
        multiCityNote.style.display = "block";
      } else {
        returnDateGroup.style.opacity = "1";
        if (retInput) retInput.disabled = false;
        multiCityNote.style.display = "none";
      }
    });
  });
}

function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqItems.forEach((i) => i.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });
}

function initFloatingWhatsApp() {
  const floatBtn = document.getElementById("waFloatToggle");
  const floatMenu = document.getElementById("waFloatMenu");
  if (!floatBtn || !floatMenu) return;

  floatBtn.addEventListener("click", () => {
    floatMenu.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (!floatBtn.contains(e.target) && !floatMenu.contains(e.target)) {
      floatMenu.classList.remove("open");
    }
  });
}

function selectServiceAndScroll(serviceName, countryHint = "") {
  const serviceSelect = document.getElementById("enqService");
  const countrySelect = document.getElementById("enqCountry");
  const enquirySection = document.getElementById("contact-enquiry");

  if (serviceSelect) {
    let matched = false;
    for (const opt of serviceSelect.options) {
      if (opt.value.toLowerCase().includes(serviceName.toLowerCase())) {
        serviceSelect.value = opt.value;
        matched = true;
        break;
      }
    }
    if (!matched) {
      const customOpt = document.createElement("option");
      customOpt.value = serviceName;
      customOpt.textContent = serviceName;
      serviceSelect.appendChild(customOpt);
      serviceSelect.value = serviceName;
    }
  }

  if (countryHint && countrySelect) {
    for (const opt of countrySelect.options) {
      if (opt.value.toLowerCase() === countryHint.toLowerCase()) {
        countrySelect.value = opt.value;
        break;
      }
    }
  }

  if (enquirySection) {
    enquirySection.scrollIntoView({ behavior: "smooth" });
  }
}

function getTargetWhatsApp(deskChoice, country = "") {
  if (deskChoice === "portugal" || country.toLowerCase() === "portugal") {
    return RIS_CONFIG.whatsapp.portugal;
  }
  return RIS_CONFIG.whatsapp.germany;
}

function showConfirmationModal(title, message, waUrl) {
  const modal = document.getElementById("enquiryModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalWaBtn = document.getElementById("modalWaLink");

  if (!modal) return;
  modalTitle.textContent = title;
  modalBody.textContent = message;
  modalWaBtn.href = waUrl;
  modal.classList.add("open");
}

function closeConfirmationModal() {
  const modal = document.getElementById("enquiryModal");
  if (modal) modal.classList.remove("open");
}

function initForms() {
  const mainForm = document.getElementById("generalEnquiryForm");
  if (mainForm) {
    mainForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(mainForm);
      const fullName = data.get("fullName");
      const email = data.get("email");
      const whatsapp = data.get("whatsapp");
      const country = data.get("country");
      const nationality = data.get("nationality");
      const service = data.get("service");
      const contactMethod = data.get("contactMethod");
      const desk = data.get("desk");
      const message = data.get("message");

      const targetWa = getTargetWhatsApp(desk, country);
      const formattedText =
        `Hello Ramgarhia International Services,%0A%0A` +
        `*NEW SERVICE ENQUIRY*%0A` +
        `• *Name:* ${encodeURIComponent(fullName)}%0A` +
        `• *Email:* ${encodeURIComponent(email)}%0A` +
        `• *WhatsApp:* ${encodeURIComponent(whatsapp)}%0A` +
        `• *Country of Residence:* ${encodeURIComponent(country)}%0A` +
        `• *Nationality:* ${encodeURIComponent(nationality)}%0A` +
        `• *Service Required:* ${encodeURIComponent(service)}%0A` +
        `• *Preferred Contact:* ${encodeURIComponent(contactMethod)}%0A` +
        `• *Message:* ${encodeURIComponent(message || "Please share guidance and checklist.")}`;

      const waUrl = `${targetWa.url}?text=${formattedText}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      showConfirmationModal(
        "Enquiry Prepared for WhatsApp",
        `Thank you, ${fullName}. Your enquiry for "${service}" has been formatted for our ${desk === "portugal" ? "Portugal" : "Germany"} WhatsApp desk (${targetWa.display}). If WhatsApp did not open automatically, click the button below.`,
        waUrl
      );
    });
  }

  const flightForm = document.getElementById("flightEnquiryForm");
  if (flightForm) {
    flightForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(flightForm);
      const tripType = data.get("tripType");
      const fromCity = data.get("fromCity");
      const toCity = data.get("toCity");
      const depDate = data.get("depDate");
      const retDate = data.get("retDate") || "N/A (One-Way)";
      const adults = data.get("adults");
      const children = data.get("children");
      const infants = data.get("infants");
      const cabin = data.get("cabin");
      const airlinePref = data.get("airlinePref") || "No preference";
      const passengerName = data.get("passengerName");
      const passengerWhatsapp = data.get("passengerWhatsapp");
      const desk = data.get("flightDesk");

      const targetWa = getTargetWhatsApp(desk);
      const formattedText =
        `Hello Ramgarhia International Services,%0A%0A` +
        `*FLIGHT BOOKING ENQUIRY (Quotation Request)*%0A` +
        `• *Trip Type:* ${encodeURIComponent(tripType)}%0A` +
        `• *From:* ${encodeURIComponent(fromCity)}%0A` +
        `• *Destination:* ${encodeURIComponent(toCity)}%0A` +
        `• *Departure Date:* ${encodeURIComponent(depDate)}%0A` +
        `• *Return Date:* ${encodeURIComponent(retDate)}%0A` +
        `• *Passengers:* ${adults} Adult(s), ${children} Child(ren), ${infants} Infant(s)%0A` +
        `• *Cabin Class:* ${encodeURIComponent(cabin)}%0A` +
        `• *Airline Preference:* ${encodeURIComponent(airlinePref)}%0A` +
        `• *Contact Name:* ${encodeURIComponent(passengerName)}%0A` +
        `• *WhatsApp:* ${encodeURIComponent(passengerWhatsapp)}`;

      const waUrl = `${targetWa.url}?text=${formattedText}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      showConfirmationModal(
        "Flight Quotation Request Ready",
        `Thank you, ${passengerName}. Live airline ticketing is scheduled for a future upgrade; your flight itinerary request (${fromCity} to ${toCity}) has been routed to our travel desk (${targetWa.display}).`,
        waUrl
      );
    });
  }

  const hotelForm = document.getElementById("hotelEnquiryForm");
  if (hotelForm) {
    hotelForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(hotelForm);
      const destination = data.get("hotelDestination");
      const checkIn = data.get("checkIn");
      const checkOut = data.get("checkOut");
      const guests = data.get("guests");
      const rooms = data.get("rooms");
      const hotelPref = data.get("hotelPref") || "Standard / Best Available";
      const guestName = data.get("guestName");
      const guestWhatsapp = data.get("guestWhatsapp");
      const desk = data.get("hotelDesk");

      const targetWa = getTargetWhatsApp(desk);
      const formattedText =
        `Hello Ramgarhia International Services,%0A%0A` +
        `*HOTEL BOOKING ENQUIRY (Quotation Request)*%0A` +
        `• *Destination:* ${encodeURIComponent(destination)}%0A` +
        `• *Check-in:* ${encodeURIComponent(checkIn)}%0A` +
        `• *Check-out:* ${encodeURIComponent(checkOut)}%0A` +
        `• *Guests:* ${encodeURIComponent(guests)}%0A` +
        `• *Rooms:* ${encodeURIComponent(rooms)}%0A` +
        `• *Hotel Preferences:* ${encodeURIComponent(hotelPref)}%0A` +
        `• *Contact Name:* ${encodeURIComponent(guestName)}%0A` +
        `• *WhatsApp:* ${encodeURIComponent(guestWhatsapp)}`;

      const waUrl = `${targetWa.url}?text=${formattedText}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      showConfirmationModal(
        "Hotel Quotation Request Ready",
        `Thank you, ${guestName}. Your accommodation request for ${destination} (${checkIn} to ${checkOut}) has been prepared for our travel desk (${targetWa.display}).`,
        waUrl
      );
    });
  }
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach((el) => observer.observe(el));
}
