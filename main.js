// Golden Fairy Resort Gonda — Interactive Logic
document.addEventListener("DOMContentLoaded", () => {
  const RESORT_WHATSAPP = "917704977477";

  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 2. Filterable Rooms / Venues / Catering Cards
  const filterBtns = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const category = btn.getAttribute("data-filter");

      serviceCards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        if (category === "all" || cardCat === category) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 3. Interactive Booking Form -> Pre-filled WhatsApp + Copy
  const bookingForm = document.getElementById("bookingForm");
  const guestName = document.getElementById("guestName");
  const guestPhone = document.getElementById("guestPhone");
  const serviceType = document.getElementById("serviceType");
  const eventDate = document.getElementById("eventDate");
  const guestCount = document.getElementById("guestCount");
  const budgetRange = document.getElementById("budgetRange");
  const specialNotes = document.getElementById("specialNotes");
  const messagePreview = document.getElementById("messagePreview");
  const copyMsgBtn = document.getElementById("copyMsgBtn");
  const formFeedback = document.getElementById("formFeedback");

  // Default date to tomorrow
  if (eventDate && !eventDate.value) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    eventDate.value = tomorrow.toISOString().split("T")[0];
  }

  function buildWhatsAppMessage() {
    const name = guestName.value.trim() || "[Guest Name]";
    const phone = guestPhone.value.trim() || "[Phone Number]";
    const service = serviceType.value;
    const date = eventDate.value || "Flexible Date";
    const guests = guestCount.value.trim() || "To be confirmed";
    const budget = budgetRange.value;
    const notes = specialNotes.value.trim() || "None";

    return (
      `✨ *GOLDEN FAIRY RESORT GONDA — BOOKING ENQUIRY* ✨\n` +
      `----------------------------------------\n` +
      `• *Guest Name:* ${name}\n` +
      `• *Contact No:* ${phone}\n` +
      `• *Room / Venue:* ${service}\n` +
      `• *Preferred Date:* ${date}\n` +
      `• *Guests / Rooms:* ${guests}\n` +
      `• *Budget / Plan:* ${budget}\n` +
      `• *Special Notes:* ${notes}\n` +
      `----------------------------------------\n` +
      `Please confirm availability & best tariff.`
    );
  }

  function updatePreview() {
    if (messagePreview) {
      messagePreview.textContent = buildWhatsAppMessage();
    }
  }

  [guestName, guestPhone, serviceType, eventDate, guestCount, budgetRange, specialNotes].forEach((el) => {
    if (el) {
      el.addEventListener("input", updatePreview);
      el.addEventListener("change", updatePreview);
    }
  });

  // Pre-fill service when clicking "Select" / "Enquire" on any card
  document.querySelectorAll(".select-pkg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = btn.getAttribute("data-service");
      if (serviceType && chosen) {
        serviceType.value = chosen;
        updatePreview();
      }
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Copy Message Button
  if (copyMsgBtn) {
    copyMsgBtn.addEventListener("click", async () => {
      const text = buildWhatsAppMessage();
      try {
        await navigator.clipboard.writeText(text);
        copyMsgBtn.textContent = "Copied!";
        formFeedback.textContent = "Booking enquiry copied to clipboard.";
        setTimeout(() => {
          copyMsgBtn.textContent = "Copy Message";
        }, 2200);
      } catch (err) {
        formFeedback.textContent = "Select and copy the message box above.";
      }
    });
  }

  // Submit -> Open Pre-filled WhatsApp Chat
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = buildWhatsAppMessage();
      const waUrl = `https://wa.me/${RESORT_WHATSAPP}?text=${encodeURIComponent(msg)}`;
      formFeedback.textContent = "Opening WhatsApp with your pre-filled booking details...";
      window.open(waUrl, "_blank", "noopener");
    });
  }

  updatePreview();
});
