const navbar = document.getElementById("navbar");
if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  });
}

const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
if (burger && navLinks) {
  burger.addEventListener("click", (event) => {
    event.stopPropagation();
    burger.classList.toggle("active");
    navLinks.classList.toggle("active");
    burger.setAttribute("aria-expanded", navLinks.classList.contains("active") ? "true" : "false");
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) {
      return;
    }
    if (!navLinks.contains(target) && !burger.contains(target)) {
      burger.classList.remove("active");
      navLinks.classList.remove("active");
      burger.setAttribute("aria-expanded", "false");
    }
  });
}

const menuRoot = document.getElementById("menuGrid");
const categoryTabs = document.getElementById("categoryTabs");
const menuSearchInput = document.getElementById("menuSearch");
const clearMenuSearchBtn = document.getElementById("clearMenuSearch");
const emptyResults = document.getElementById("emptyResults");

if (menuRoot && categoryTabs) {
  const menuData = [
    {
      id: "pije",
      label: "Pije",
      items: [
        { name: "Espresso", price: "1.00 EUR", desc: "" },
        { name: "Kafe Amerikane", price: "1.00 EUR", desc: "" },
        { name: "Machiato e Madhe", price: "1.00 EUR", desc: "" },
        { name: "Machiato e Vogel", price: "1.00 EUR", desc: "" },
        { name: "Machiato pa plum", price: "1.00 EUR", desc: "" },
        { name: "Cappuciono", price: "1.50 EUR", desc: "" },
        { name: "Nes Classic", price: "1.00 EUR", desc: "" },
        { name: "Nes Vanille", price: "1.00 EUR", desc: "" },
        { name: "Late Machiato", price: "1.50 EUR", desc: "" },
        { name: "Bambi", price: "1.00 EUR", desc: "" },
        { name: "Caj", price: "1.00 EUR", desc: "" },
        { name: "Coca Cola", price: "1.50 EUR", desc: "" },
        { name: "Coca Cola 0", price: "1.50 EUR", desc: "" },
        { name: "Fanta", price: "1.50 EUR", desc: "" },
        { name: "Schweppes", price: "1.50 EUR", desc: "" },
        { name: "Sprite", price: "1.50 EUR", desc: "" },
        { name: "Tonic", price: "1.50 EUR", desc: "" },
        { name: "Ice Tea", price: "1.50 EUR", desc: "" },
        { name: "Uje Natyral 0.33l", price: "1.00 EUR", desc: "" },
        { name: "Uje Natyral 1l", price: "2.00 EUR", desc: "" },
        { name: "Uje Mineral 0.25l", price: "1.00 EUR", desc: "" },
        { name: "Uje Mineral 0.75l", price: "2.00 EUR", desc: "" },
        { name: "Lengjet", price: "1.50 EUR", desc: "" },
        { name: "Birra Peja", price: "1.50 EUR", desc: "" },
        { name: "Llashko", price: "1.50 EUR", desc: "" },
        { name: "Skopska", price: "1.50 EUR", desc: "" },
        { name: "Tuborg", price: "2.50 EUR", desc: "" },
        { name: "Crudo", price: "2.00 EUR", desc: "" },
        { name: "Heiniken", price: "3.00 EUR", desc: "" },
        { name: "Smirnof Ice", price: "3.50 EUR", desc: "" },
        { name: "Bavaria 0", price: "2.50 EUR", desc: "" },
        { name: "Red Bull", price: "3.50 EUR", desc: "" },
        { name: "Smirnof Vodka", price: "2.50 EUR", desc: "" },
        { name: "Jack Daniels", price: "3.50 EUR", desc: "" },
        { name: "Jegameister", price: "3.00 EUR", desc: "" },
        { name: "Skenderbeu", price: "2.00 EUR", desc: "" },
        { name: "Raki e Shtepis", price: "1.50 EUR", desc: "" },
        { name: "Raki e Rrushit", price: "1.50 EUR", desc: "" },
        { name: "Raki e Kumblles", price: "1.50 EUR", desc: "" },
        { name: "Raki e Ftonit", price: "2.50 EUR", desc: "" },
        { name: "Raki e Dardhes", price: "2.50 EUR", desc: "" },
        { name: "Vilamofka", price: "2.50 EUR", desc: "" },
        { name: "Alexandria e kuqe e vogel", price: "4.00 EUR", desc: "" },
        { name: "Alexandria e kuqe e madhe", price: "15.00 EUR", desc: "" },
        { name: "Alexandria e bardhe e vogel", price: "4.00 EUR", desc: "" },
        { name: "Alexandria e bardhe e madhe", price: "15.00 EUR", desc: "" },
        { name: "Kosova wine Chardonnay", price: "13.00 EUR", desc: "" },
        { name: "Kosova wine Riesling", price: "13.00 EUR", desc: "" },
        { name: "Kosova wine Italian", price: "15.00 EUR", desc: "" },
        { name: "Kosova wine Harmony", price: "3.50 EUR", desc: "" },
        { name: "Kosova wine Vranoc", price: "3.50 EUR", desc: "" },
        { name: "Kosova wine Merlot", price: "3.50 EUR", desc: "" },
        { name: "Kosova wine Cabernet Sauvignon", price: "3.50 EUR", desc: "" },
        { name: "Vranac Pro Corde", price: "20.00 EUR", desc: "" },
        { name: "Vranac Chardone", price: "20.00 EUR", desc: "" },
      ],
    },
    {
      id: "llokuma",
      label: "Llokuma",
      items: [
        { name: "Llokum Ajvar, Djath", price: "3.00 EUR", desc: "" },
        { name: "Llokum me Long", price: "3.00 EUR", desc: "" },
        { name: "Llokum me Nutell", price: "3.00 EUR", desc: "" },
        { name: "Mengjes i Ftoht", price: "4.00 EUR", desc: "" },
      ],
    },
    {
      id: "ekstra",
      label: "Ekstra",
      items: [
        { name: "Pogaqe me Long", price: "1.00 EUR", desc: "" },
        { name: "Speca me Maze", price: "3.50 EUR", desc: "" },
        { name: "Dajth Sharri", price: "3.00 EUR", desc: "" },
        { name: "Speca me Huder", price: "2.00 EUR", desc: "" },
        { name: "Speca me Vaj", price: "2.00 EUR", desc: "" },
      ],
    },
    {
      id: "mengjesi",
      label: "Mengjesi",
      items: [
        { name: "Supe Ditore", price: "2.50 EUR", desc: "" },
        { name: "Supe Pule", price: "2.50 EUR", desc: "" },
        { name: "Supe Viqi", price: "2.50 EUR", desc: "" },
        { name: "Supe Perime", price: "2.50 EUR", desc: "" },
        { name: "Supe Peshku", price: "3.50 EUR", desc: "" },
      ],
    },
    {
      id: "omlet",
      label: "Omlet",
      items: [
        { name: "Omlet Shtepie", price: "3.50 EUR", desc: "" },
        { name: "Omlet Preshut", price: "3.00 EUR", desc: "" },
        { name: "Omlet Djath", price: "3.00 EUR", desc: "" },
        { name: "Omlet Suxhuk", price: "3.00 EUR", desc: "" },
        { name: "Omlet Vegjetarian", price: "3.00 EUR", desc: "" },
      ],
    },
    {
      id: "sallata",
      label: "Sallata",
      items: [
        { name: "Sallat Shope", price: "3.00 EUR", desc: "Domate, Tranguj, Qep, Djath, Ulli" },
        { name: "Sallat Greke", price: "3.50 EUR", desc: "Domate, Tranguj, Spec, Djath, Ulli" },
        { name: "Sallat Mix", price: "3.00 EUR", desc: "Laker e Bardh, Kuqe, Jeshile, Domate, Tranguj, Ulli" },
        { name: "Sallat Tuna", price: "3.50 EUR", desc: "Tuna fish, Sallat jeshile, Laker, Qep" },
        { name: "Sallat Pule", price: "4.50 EUR", desc: "Sallat jeshile, File Pule, Domate, Tranguj" },
        { name: "Sallat Domate Macarella", price: "4.00 EUR", desc: "Domate dhe Macarella" },
        { name: "Sallat Shpie", price: "5.00 EUR", desc: "Domate, Tranguj, Sallat Jeshile, Laker, Vez, Ulli, Pershute Viqi" },
        { name: "Sallat Qobane", price: "3.50 EUR", desc: "Domate, Tranguj, Qep, Djath, Ulli, Sallat Jeshile" },
      ],
    },
    {
      id: "passta",
      label: "Passta",
      items: [
        { name: "Pene Arabiate", price: "4.00 EUR", desc: "Sos Domate, Cili Sos" },
        { name: "Pene Boloneze", price: "4.50 EUR", desc: "Mish Vici, Sos Domate" },
        { name: "Pene Pul Pesto", price: "4.50 EUR", desc: "Copza Pule, Sos Pesto" },
        { name: "Pene Carbonara", price: "4.50 EUR", desc: "Kepurdha, Pershute, Sos i Bardhe, Vez" },
        { name: "Linguini Special", price: "4.50 EUR", desc: "Domate That, Kungullesh, Ramstek, Magdanoz" },
        { name: "Linguini Fruta Deti", price: "6.50 EUR", desc: "Vaj Ulliri, Huder, Magdanoz, Domatini, Fruta Deti Mix, Sos" },
        { name: "Tagliatel Pul Pesto", price: "5.00 EUR", desc: "Kepurdha Fresh, Domate, Copza Pule, Pesto Sos" },
        { name: "Rizoto Pule", price: "4.50 EUR", desc: "Mish Pule, Kungullesh, Spec i Kuq, Karrot" },
        { name: "Rizoto Viqi", price: "5.00 EUR", desc: "Mish Viqi, Kungullesh, Spec i Kuq, Karrot, Demiglla Sos" },
        { name: "Rizoto Perime", price: "4.50 EUR", desc: "" },
      ],
    },
    {
      id: "pizat",
      label: "Pizat",
      items: [
        { name: "Pice Margarita", price: "4.00 EUR", desc: "" },
        { name: "Pice Pershute", price: "4.50 EUR", desc: "" },
        { name: "Pice Suxhuk", price: "4.50 EUR", desc: "" },
        { name: "Pice Fungi", price: "4.50 EUR", desc: "" },
        { name: "Pice Tuna", price: "5.00 EUR", desc: "" },
        { name: "Pice Vegjetariane", price: "5.00 EUR", desc: "" },
        { name: "Pice Shpis", price: "5.50 EUR", desc: "" },
      ],
    },
    {
      id: "femije",
      label: "Femije",
      items: [
        { name: "Pomfrit", price: "2.50 EUR", desc: "" },
        { name: "Chiken Nugetss", price: "4.00 EUR", desc: "" },
        { name: "Hamburger Viqi", price: "4.00 EUR", desc: "" },
        { name: "Hamburger Pule", price: "4.00 EUR", desc: "" },
      ],
    },
    {
      id: "peshqit",
      label: "Peshqit",
      items: [
        { name: "Trofta", price: "6.00 EUR", desc: "Patate, Perime" },
        { name: "Levrek", price: "11.00 EUR", desc: "Patate, Perime" },
        { name: "Sallmon", price: "13.50 EUR", desc: "Patate, Perime" },
        { name: "Skampi ne Skar", price: "9.00 EUR", desc: "Patate, Perime" },
      ],
    },
    {
      id: "tave-ne-furre",
      label: "Tave ne furre",
      items: [
        { name: "Tav Shpie", price: "8.00 EUR", desc: "Mish Viqi" },
        { name: "Tav Prizreni", price: "8.00 EUR", desc: "Mish Viqi Copeza, Qep, Spec, Domate" },
        { name: "Bri Viqi ne furr", price: "7.50 EUR", desc: "Patate, Perime, Kaqkavall" },
        { name: "Qebapa ne maz", price: "5.50 EUR", desc: "Maz Fashti dhe Qebapa" },
        { name: "Perime Mix ne furr", price: "4.50 EUR", desc: "" },
      ],
    },
    {
      id: "mishtrat",
      label: "Mishtrat",
      items: [
        { name: "File Pule", price: "5.00 EUR", desc: "Patate, Perime" },
        { name: "File Pule me sos kepurdhash", price: "5.50 EUR", desc: "Patate, Perime" },
        { name: "File Pule e mbushur", price: "6.50 EUR", desc: "Patate, Perime, Pershut, Kaqkavall" },
        { name: "Pleskavic Shpie", price: "4.50 EUR", desc: "Patate, Perime" },
        { name: "Pleskavic Sharri", price: "5.00 EUR", desc: "Patate, Perime" },
        { name: "Fileto Viqi", price: "7.50 EUR", desc: "Patate, Perime" },
        { name: "Kotlet Viqi", price: "9.50 EUR", desc: "Patate, Perime" },
        { name: "Ramstek me sos Kepurdhash", price: "9.50 EUR", desc: "Patate, Perime" },
        { name: "Ramstek Natyral", price: "9.00 EUR", desc: "Patate, Perime" },
        { name: "Kombinim Viqi", price: "9.00 EUR", desc: "Patate, Perime, Pjekurine Viqi, Mish ne tel, Ramstek" },
        { name: "Kombinim", price: "7.50 EUR", desc: "Patate, Perime, Gjoks, Pjekurine Viqi, Rolluol Viqi" },
        { name: "Medaljon Viqi me Sos Kepurdhash", price: "14.50 EUR", desc: "Patate, Perime" },
        { name: "Medaljon Viqi Natural", price: "14.00 EUR", desc: "Patate, Perime" },
        { name: "Byftek me Sos Kepurdhash", price: "15.50 EUR", desc: "Patate, Perime" },
        { name: "Byfktek Natyral", price: "15.00 EUR", desc: "Patate, Perime" },
        { name: "Skenderbeg", price: "9.50 EUR", desc: "Patate, Perime" },
        { name: "Golden Blue", price: "8.00 EUR", desc: "Patate, Perime" },
        { name: "Specialitet i shpis per dy persona", price: "21.00 EUR", desc: "Patate, Perime, Medaljon, Ramstek, Bri Viqi" },
      ],
    },
  ];

  let activeCategory = menuData[0].id;

  const buildTabs = () => {
    categoryTabs.innerHTML = "";
    menuData.forEach((category) => {
      const tabButton = document.createElement("button");
      tabButton.type = "button";
      tabButton.className = `tab${category.id === activeCategory ? " active" : ""}`;
      tabButton.textContent = category.label;
      tabButton.addEventListener("click", () => {
        activeCategory = category.id;
        buildTabs();
        renderMenu();
      });
      categoryTabs.appendChild(tabButton);
    });
  };

  const renderMenu = () => {
    const currentCategory = menuData.find((category) => category.id === activeCategory);
    const term = menuSearchInput ? menuSearchInput.value.trim().toLowerCase() : "";
    if (!currentCategory) {
      return;
    }

    const filteredItems = currentCategory.items.filter((item) => {
      if (!term) {
        return true;
      }
      return `${item.name} ${item.desc}`.toLowerCase().includes(term);
    });

    menuRoot.innerHTML = "";
    filteredItems.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "menu-item";
      card.style.animationDelay = `${index * 70}ms`;
      card.innerHTML = `
        <div class="item-header">
          <span>${item.name}</span>
          <span class="item-price">${item.price}</span>
        </div>
        <p class="item-ingredients">${item.desc || " "}</p>
      `;
      menuRoot.appendChild(card);
    });

    if (emptyResults) {
      emptyResults.hidden = filteredItems.length > 0;
    }
  };

  if (menuSearchInput) {
    menuSearchInput.addEventListener("input", renderMenu);
  }

  if (clearMenuSearchBtn && menuSearchInput) {
    clearMenuSearchBtn.addEventListener("click", () => {
      menuSearchInput.value = "";
      renderMenu();
      menuSearchInput.focus();
    });
  }

  buildTabs();
  renderMenu();
}

const reservationForm = document.getElementById("reservationForm");
const formStatus = document.getElementById("formStatus");
if (reservationForm) {
  reservationForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (formStatus) {
      formStatus.textContent = "Duke hapur Viber...";
      formStatus.className = "form-status";
    }

    const formData = new FormData(reservationForm);
    const emri = formData.get("emri") || "";
    const email = formData.get("email") || "";
    const telefoni = formData.get("telefoni") || "";
    const data = formData.get("data_rezervimit") || "";
    const persona = formData.get("persona") || "";
    const mesazhi = formData.get("mesazhi") || "";
    const viberNumber = "38349892402";
    const reservationText = [
      "Rezervim i ri nga faqja N'Koder",
      `Emri: ${emri}`,
      `Telefoni: ${telefoni}`,
      `Email: ${email}`,
      `Data: ${data || "-"}`,
      `Persona: ${persona || "-"}`,
      `Mesazhi: ${mesazhi || "-"}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(reservationText);
    } catch (_error) {
      // Clipboard may be blocked; Viber chat still opens.
    }

    window.location.href = `viber://chat?number=%2B${viberNumber}`;

    if (formStatus) {
      formStatus.textContent =
        "U hap Viber te 049 892 402. Ngjit mesazhin (Ctrl+V / Paste) dhe dergoje.";
      formStatus.className = "form-status success";
    }
  });
}

const featuredGalleryImage = document.getElementById("featuredGalleryImage");
if (featuredGalleryImage) {
  const galleryGrid = document.querySelector(".gallery-grid");
  const instagramSyncStatus = document.getElementById("instagramSyncStatus");
  let galleryImages = [];
  let currentImageIndex = 0;

  const updateGalleryImageList = () => {
    galleryImages = Array.from(document.querySelectorAll("[data-gallery-thumb]"))
      .filter((el) => el instanceof HTMLImageElement)
      .map((img) => img.src);
  };

  updateGalleryImageList();

  if (galleryImages.length) {
    setInterval(() => {
      currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
      featuredGalleryImage.classList.add("fade");

      setTimeout(() => {
        featuredGalleryImage.src = galleryImages[currentImageIndex];
        featuredGalleryImage.classList.remove("fade");
      }, 220);
    }, 3200);
  }

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLImageElement) || !target.hasAttribute("data-gallery-thumb")) {
      return;
    }
    featuredGalleryImage.classList.add("fade");
    setTimeout(() => {
      featuredGalleryImage.src = target.src;
      featuredGalleryImage.alt = target.alt;
      featuredGalleryImage.classList.remove("fade");
    }, 180);
  });

  const createThumbCard = (src, alt) => {
    const card = document.createElement("div");
    card.className = "frame-card reveal";
    const img = document.createElement("img");
    img.setAttribute("data-gallery-thumb", "");
    img.src = src;
    img.alt = alt;
    card.appendChild(img);
    return card;
  };

  const syncInstagramFeed = async () => {
    if (!galleryGrid) {
      return;
    }
    try {
      const response = await fetch("/api/instagram-feed");
      const payload = await response.json();
      const items = Array.isArray(payload.items) ? payload.items : [];

      if (!payload.configured) {
        if (instagramSyncStatus) {
          instagramSyncStatus.textContent = "Auto-sync aktivizohet pasi te vendosen INSTAGRAM_USER_ID dhe INSTAGRAM_ACCESS_TOKEN.";
        }
        return;
      }

      if (!items.length) {
        if (instagramSyncStatus) {
          instagramSyncStatus.textContent = "Nuk u gjeten foto te reja nga Instagram ne kete moment.";
        }
        return;
      }

      const oldInstagramItems = galleryGrid.querySelectorAll("[data-instagram-sync='true']");
      oldInstagramItems.forEach((item) => item.remove());

      items.forEach((item) => {
        const card = createThumbCard(item.imageUrl, item.caption || "Foto nga Instagram");
        card.setAttribute("data-instagram-sync", "true");
        galleryGrid.prepend(card);
      });

      updateGalleryImageList();
      if (items[0]?.imageUrl) {
        featuredGalleryImage.src = items[0].imageUrl;
        featuredGalleryImage.alt = items[0].caption || "Foto nga Instagram";
      }
      if (instagramSyncStatus) {
        instagramSyncStatus.textContent = "Galeria u sinkronizua me postimet e fundit nga Instagram.";
      }
    } catch (error) {
      if (instagramSyncStatus) {
        instagramSyncStatus.textContent = "Sinkronizimi me Instagram deshtoi. Po shfaqen fotot ekzistuese.";
      }
    }
  };

  syncInstagramFeed();
}

const revealElements = document.querySelectorAll(".frame-card, .contact-form, .contact-info, .instagram-strip");
if (revealElements.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el, index) => {
    if (el instanceof HTMLElement) {
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min(index * 60, 280)}ms`;
      observer.observe(el);
    }
  });
}
