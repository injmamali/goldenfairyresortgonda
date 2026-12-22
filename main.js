document.addEventListener("DOMContentLoaded", () => {
  const cfg = Object.assign({
    demoMode: true,
    resortName: "Golden Fairy Resort",
    whatsappNumber: "917704977477",
    phoneDisplay: "+91 77049 77477",
    address: "Porterganj, Pathwalia, Beside Reliance Petrol Pump, Lucknow Road, Gonda, Uttar Pradesh 271001",
    mapsUrl: "https://maps.google.com/?q=Golden+Fairy+Resort+Gonda",
    instagramUrl: "https://www.instagram.com/explore/locations/golden-fairy-resort-gonda/",
    developerName: "Inzmaam",
    developerBrand: "InzoLabs",
    developerPhoneDisplay: "+91 95801 87203",
    developerWhatsapp: "919580187203",
    developerPortfolio: "https://injmamali.github.io/Portfolio/"
  }, window.RESORT_CONFIG || {});

  // Demo vs Live mode
  if (!cfg.demoMode) {
    document.body.classList.add("live-mode");
    document.title = `${cfg.resortName} | Hotel, Wedding & Banquet Venue in Gonda`;
    document.querySelectorAll("[data-demo-note]").forEach(el => {
      el.textContent = "No online payment is taken. Submitting opens WhatsApp with your formatted enquiry.";
    });
  }

  // Keep scroll-padding synced to actual sticky header height (no hidden headings!)
  const header = document.getElementById("header");
  const syncHeaderHeight = () => {
    if (header) {
      document.documentElement.style.setProperty("--header-h", `${header.offsetHeight}px`);
    }
  };
  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight, { passive: true });

  // Populate dynamic config values
  document.querySelectorAll("[data-name]").forEach(el => el.textContent = cfg.resortName);
  document.querySelectorAll("[data-phone]").forEach(el => el.textContent = cfg.phoneDisplay);
  document.querySelectorAll("[data-phone-link]").forEach(el => el.href = "tel:+" + cfg.whatsappNumber);
  document.querySelectorAll("[data-address]").forEach(el => el.textContent = cfg.address);
  document.querySelectorAll("[data-map]").forEach(el => el.href = cfg.mapsUrl);
  document.querySelectorAll("[data-instagram]").forEach(el => el.href = cfg.instagramUrl);
  document.querySelectorAll("[data-wa]").forEach(el => {
    const intro = cfg.demoMode
      ? `[Demo Preview Enquiry] Hello ${cfg.resortName} Gonda! I am testing the demo website enquiry flow.`
      : `Hello ${cfg.resortName} Gonda! I would like to enquire about availability.`;
    el.href = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(intro)}`;
  });

  // Developer / claim links
  const devClaimMsg = `Hi ${cfg.developerName}, I viewed the ${cfg.resortName} demo website preview and would like to launch it officially with our details.`;
  document.querySelectorAll("[data-dev-name]").forEach(el => el.textContent = cfg.developerName);
  document.querySelectorAll("[data-dev-brand]").forEach(el => el.textContent = cfg.developerBrand);
  document.querySelectorAll("[data-dev-phone]").forEach(el => el.textContent = cfg.developerPhoneDisplay);
  document.querySelectorAll("[data-dev-call]").forEach(el => el.href = "tel:+" + cfg.developerWhatsapp);
  document.querySelectorAll("[data-dev-wa]").forEach(el => {
    el.href = `https://wa.me/${cfg.developerWhatsapp}?text=${encodeURIComponent(devClaimMsg)}`;
  });
  document.querySelectorAll("[data-dev-portfolio]").forEach(el => el.href = cfg.developerPortfolio);

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Smart image fallback: try .png <-> .jpg once, then show clean styled royal placeholder (never broken icon gap)
  document.querySelectorAll("img").forEach(img => {
    if (img.id === "lbImg") return;
    img.addEventListener("error", function handleImgError() {
      const slot = img.closest(".img-slot");
      if (!img.dataset.extSwapped) {
        img.dataset.extSwapped = "1";
        const current = img.getAttribute("src") || "";
        if (/\.png$/i.test(current)) {
          img.src = current.replace(/\.png$/i, ".jpg");
          return;
        } else if (/\.jpe?g$/i.test(current)) {
          img.src = current.replace(/\.jpe?g$/i, ".png");
          return;
        }
      }
      img.classList.add("is-missing");
      if (slot) slot.classList.add("is-missing");
    });
  });

  // Mobile Menu Toggle + outside click & Escape
  const hamb = document.getElementById("hamb");
  const nav = document.getElementById("nav");
  const closeMenu = () => {
    if (!nav || !hamb) return;
    nav.classList.remove("open");
    hamb.setAttribute("aria-expanded", "false");
  };
  if (hamb && nav) {
    hamb.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = nav.classList.toggle("open");
      hamb.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && !nav.contains(e.target) && e.target !== hamb) closeMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Active nav link highlight on scroll (lightweight IntersectionObserver)
  const navLinks = Array.from(document.querySelectorAll('#nav a[href^="#"]:not(.nav-cta)'));
  const observedSections = navLinks
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window && observedSections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
        }
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    observedSections.forEach(sec => spy.observe(sec));
  }

  // Reliable Clipboard Copy (HTTPS + Android WebView fallback)
  function copyText(text, btn, defaultLabel, feedbackEl, failMsg) {
    const onSuccess = () => {
      btn.textContent = "Copied ✓";
      setTimeout(() => btn.textContent = defaultLabel, 2000);
    };
    const fallbackCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) onSuccess();
        else if (feedbackEl) feedbackEl.textContent = failMsg;
      } catch {
        document.body.removeChild(ta);
        if (feedbackEl) feedbackEl.textContent = failMsg;
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  // Filterable Offerings + Dynamic Column Balancing (eliminates right-side empty gaps!)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cardsGrid = document.getElementById("cardsGrid");
  const cards = document.querySelectorAll(".offering-card");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const filter = btn.dataset.filter;
      let visibleCount = 0;
      cards.forEach(card => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !show);
        if (show) visibleCount++;
      });
      if (cardsGrid) {
        const cols = visibleCount >= 4 ? 4 : Math.max(1, visibleCount);
        cardsGrid.dataset.cols = String(cols);
      }
    });
  });

  // Event Booking Form
  const bookingForm = document.getElementById("bookingForm");
  const guestName = document.getElementById("guestName");
  const guestPhone = document.getElementById("guestPhone");
  const serviceSelect = document.getElementById("serviceType");
  const eventDate = document.getElementById("eventDate");
  const guestCount = document.getElementById("guestCount");
  const budgetRange = document.getElementById("budgetRange");
  const specialNotes = document.getElementById("specialNotes");
  const previewEl = document.getElementById("messagePreview");
  const copyBtn = document.getElementById("copyMsgBtn");
  const feedbackEl = document.getElementById("formFeedback");

  document.querySelectorAll(".select-pkg-btn, .offer-link").forEach(el => {
    el.addEventListener("click", () => {
      const val = el.dataset.service || el.dataset.prefill;
      if (val && serviceSelect) {
        for (const opt of serviceSelect.options) {
          if (opt.value === val) { serviceSelect.value = val; break; }
        }
        updateEventPreview();
        if (el.classList.contains("select-pkg-btn")) {
          document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  function buildEventMessage() {
    const tag = cfg.demoMode ? "[DEMO PREVIEW ENQUIRY]\n" : "";
    const name = guestName?.value.trim() || "[Your Name]";
    const phone = guestPhone?.value.trim() || "[Your Phone]";
    const service = serviceSelect?.value || "Venue / Package Enquiry";
    const date = eventDate?.value || "[Select Date]";
    const guests = guestCount?.value.trim() || "Not specified";
    const budget = budgetRange?.value || "Flexible";
    const notes = specialNotes?.value.trim() || "Please share availability & quotation.";
    return `${tag}Hello ${cfg.resortName} Gonda!\n\n*New Event Booking Enquiry*\n• Name: ${name}\n• Phone: ${phone}\n• Selected: ${service}\n• Date: ${date}\n• Guests/Rooms: ${guests}\n• Budget: ${budget}\n• Notes: ${notes}`;
  }

  function updateEventPreview() {
    if (previewEl) previewEl.textContent = buildEventMessage();
  }
  [guestName, guestPhone, serviceSelect, eventDate, guestCount, budgetRange, specialNotes].forEach(el => {
    if (el) {
      el.addEventListener("input", updateEventPreview);
      el.addEventListener("change", updateEventPreview);
    }
  });
  updateEventPreview();

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      copyText(buildEventMessage(), copyBtn, "Copy Message", feedbackEl, "Copy failed — please select and copy the message manually.");
    });
  }
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      window.open(`https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(buildEventMessage())}`, "_blank", "noopener");
      if (feedbackEl) feedbackEl.textContent = "WhatsApp opened with your enquiry! You can also click Copy Message above.";
    });
  }

  // Dedicated Room Booking Form
  const roomForm = document.getElementById("roomForm");
  const roomGuest = document.getElementById("roomGuest");
  const roomMobile = document.getElementById("roomMobile");
  const roomCheckin = document.getElementById("roomCheckin");
  const roomCheckout = document.getElementById("roomCheckout");
  const roomType = document.getElementById("roomType");
  const roomGuests = document.getElementById("roomGuests");
  const roomRequest = document.getElementById("roomRequest");
  const roomPreviewEl = document.getElementById("roomMessagePreview");
  const copyRoomBtn = document.getElementById("copyRoomMsgBtn");
  const roomFeedbackEl = document.getElementById("roomFeedback");

  if (roomCheckin && roomCheckout) {
    roomCheckin.addEventListener("change", () => {
      roomCheckout.min = roomCheckin.value || "";
      if (roomCheckout.value && roomCheckin.value && roomCheckout.value < roomCheckin.value) {
        roomCheckout.value = roomCheckin.value;
        updateRoomPreview();
      }
    });
  }

  document.querySelectorAll(".room-prefill-link").forEach(el => {
    el.addEventListener("click", () => {
      const val = el.dataset.roomPrefill;
      if (val && roomType) {
        for (const opt of roomType.options) {
          if (opt.value === val) { roomType.value = val; break; }
        }
        updateRoomPreview();
      }
    });
  });

  function buildRoomMessage() {
    const tag = cfg.demoMode ? "[DEMO PREVIEW ENQUIRY]\n" : "";
    const guest = roomGuest?.value.trim() || "[Guest Name]";
    const mobile = roomMobile?.value.trim() || "[Mobile Number]";
    const checkin = roomCheckin?.value || "[Check-in Date]";
    const checkout = roomCheckout?.value || "[Check-out Date]";
    const room = roomType?.value || "Deluxe Room";
    const guests = roomGuests?.value || "2";
    const request = roomRequest?.value.trim() || "Please confirm availability & best direct tariff.";
    return `${tag}Hello ${cfg.resortName} Gonda!\n\n*Room Booking Enquiry*\n• Guest: ${guest}\n• Mobile: ${mobile}\n• Room Type: ${room}\n• Check-in: ${checkin}\n• Check-out: ${checkout}\n• Guests: ${guests}\n• Special Request: ${request}`;
  }

  function updateRoomPreview() {
    if (roomPreviewEl) roomPreviewEl.textContent = buildRoomMessage();
  }
  [roomGuest, roomMobile, roomCheckin, roomCheckout, roomType, roomGuests, roomRequest].forEach(el => {
    if (el) {
      el.addEventListener("input", updateRoomPreview);
      el.addEventListener("change", updateRoomPreview);
    }
  });
  updateRoomPreview();

  if (copyRoomBtn) {
    copyRoomBtn.addEventListener("click", () => {
      copyText(buildRoomMessage(), copyRoomBtn, "Copy Message", roomFeedbackEl, "Copy failed — please select and copy the message manually.");
    });
  }
  if (roomForm) {
    roomForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (roomCheckin?.value && roomCheckout?.value && roomCheckout.value < roomCheckin.value) {
        if (roomFeedbackEl) roomFeedbackEl.textContent = "Check-out date cannot be before check-in date. Please update dates.";
        return;
      }
      window.open(`https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(buildRoomMessage())}`, "_blank", "noopener");
      if (roomFeedbackEl) roomFeedbackEl.textContent = "WhatsApp opened with your room enquiry! You can also click Copy Message above.";
    });
  }

  // Lightweight Gallery Lightbox (Tap/Click to zoom, Escape & Arrows to browse)
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  const galleryImgs = Array.from(document.querySelectorAll("#galleryGrid img"));
  let currentIdx = 0;

  const openLb = (idx) => {
    if (!lb || !galleryImgs.length) return;
    currentIdx = (idx + galleryImgs.length) % galleryImgs.length;
    const target = galleryImgs[currentIdx];
    if (target.classList.contains("is-missing")) return;
    lbImg.src = target.currentSrc || target.src;
    lbImg.alt = target.alt;
    lbCap.textContent = target.alt;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose?.focus();
  };
  const closeLb = () => {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = "";
    lbImg.src = "";
  };
  galleryImgs.forEach((img, idx) => {
    img.addEventListener("click", () => openLb(idx));
    img.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(idx); }
    });
  });
  lbClose?.addEventListener("click", closeLb);
  lbPrev?.addEventListener("click", () => openLb(currentIdx - 1));
  lbNext?.addEventListener("click", () => openLb(currentIdx + 1));
  lb?.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (!lb || lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") openLb(currentIdx - 1);
    if (e.key === "ArrowRight") openLb(currentIdx + 1);
  });
});
