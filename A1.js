const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (!navbar) {
    return;
  }
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

const landingIntro = document.getElementById("landingIntro");
if (landingIntro) {
  setTimeout(() => {
    landingIntro.remove();
  }, 3200);
}

const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
if (burger && navLinks) {
  burger.addEventListener("click", (event) => {
    event.stopPropagation();
    burger.classList.toggle("active");
    navLinks.classList.toggle("active");
    const isOpen = navLinks.classList.contains("active");
    burger.setAttribute("aria-expanded", isOpen ? "true" : "false");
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
const menuSearch = document.getElementById("menuSearch");
const clearMenuSearch = document.getElementById("clearMenuSearch");
const emptyResults = document.getElementById("emptyResults");

if (menuRoot && categoryTabs) {
  const menuData = [
    {
      id: "pije",
      label: "Pije",
      items: [
        { name: "Espresso", price: "1.00 EUR", desc: "Kafe e forte dhe aromatike." },
        { name: "Cappuccino", price: "1.50 EUR", desc: "Shkum e bute qumeshti." },
        { name: "Coca Cola", price: "1.50 EUR", desc: "Pije e ftohte klasike." },
        { name: "Red Bull", price: "3.50 EUR", desc: "Energji e shpejte." },
        { name: "Birra vendore", price: "1.50 EUR", desc: "Servuar e ftohte." },
      ],
    },
    {
      id: "mengjes",
      label: "Mengjes",
      items: [
        { name: "Llokum Ajvar, Djath", price: "3.00 EUR", desc: "Tradite lokale me shije autentike." },
        { name: "Omlet Shtpie", price: "3.50 EUR", desc: "Vez, djath, dhe perime te fresketa." },
        { name: "Mengjes i Ftoht", price: "4.00 EUR", desc: "Pjatë e ekuilibruar me meze." },
        { name: "Supe Ditore", price: "2.50 EUR", desc: "Recete sezonale e kuzhines." },
      ],
    },
    {
      id: "kryesore",
      label: "Kryesore",
      items: [
        { name: "File Pule", price: "5.00 EUR", desc: "I pjekur ne menyre perfekte." },
        { name: "Fileto Viqi", price: "7.50 EUR", desc: "Mish i bute me garniture." },
        { name: "Specialitet i shpis per dy persona", price: "21.00 EUR", desc: "Kombinim premium i kuzhines." },
        { name: "Tav Prizreni", price: "8.00 EUR", desc: "Shije tradicionale ne furre." },
      ],
    },
    {
      id: "pasta-piza",
      label: "Pasta & Piza",
      items: [
        { name: "Pene Carbonara", price: "4.50 EUR", desc: "Salce e pasur dhe kremoze." },
        { name: "Linguini Fruta Deti", price: "6.50 EUR", desc: "Shije deti e balancuar." },
        { name: "Pice Margarita", price: "4.00 EUR", desc: "Domate, mozzarella, borzilok." },
        { name: "Pice Tuna", price: "5.00 EUR", desc: "Pize e lehte me ton." },
      ],
    },
    {
      id: "sallata",
      label: "Sallata",
      items: [
        { name: "Sallat Shope", price: "3.00 EUR", desc: "Domate, tranguj, djath, ulli." },
        { name: "Sallat Greke", price: "3.50 EUR", desc: "Perzierje klasike mesdhetare." },
        { name: "Sallat Tuna", price: "3.50 EUR", desc: "Tuna fish me sallate jeshile." },
        { name: "Sallat Pule", price: "4.50 EUR", desc: "Proteine e paster me perime." },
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
    const term = menuSearch ? menuSearch.value.trim().toLowerCase() : "";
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
        <p class="item-ingredients">${item.desc}</p>
      `;
      menuRoot.appendChild(card);
    });

    if (emptyResults) {
      emptyResults.hidden = filteredItems.length > 0;
    }
  };

  if (menuSearch) {
    menuSearch.addEventListener("input", renderMenu);
  }

  if (clearMenuSearch && menuSearch) {
    clearMenuSearch.addEventListener("click", () => {
      menuSearch.value = "";
      renderMenu();
      menuSearch.focus();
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
      formStatus.textContent = "Duke derguar kerkesen...";
      formStatus.className = "form-status";
    }

    const formData = new FormData(reservationForm);
    const endpoint = reservationForm.getAttribute("action") || "";

    if (endpoint.includes("your-form-id")) {
      const emri = formData.get("emri") || "";
      const email = formData.get("email") || "";
      const telefoni = formData.get("telefoni") || "";
      const data = formData.get("data_rezervimit") || "";
      const persona = formData.get("persona") || "";
      const paketaMenuje = formData.get("paketa_menuje") || "";
      const porosia = formData.get("porosia") || "";
      const mesazhi = formData.get("mesazhi") || "";

      const body = encodeURIComponent(
        `Emri: ${emri}\nEmail: ${email}\nTelefoni: ${telefoni}\nData: ${data}\nPersona: ${persona}\nPaketa: ${paketaMenuje}\nPorosia shtese: ${porosia}\nMesazhi: ${mesazhi}`
      );
      window.location.href = `mailto:hello@nkoder-restaurant.com?subject=Rezervim%20nga%20faqja&body=${body}`;

      if (formStatus) {
        formStatus.textContent = "U hap emaili me detajet e rezervimit.";
        formStatus.className = "form-status success";
      }
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        reservationForm.reset();
        if (formStatus) {
          formStatus.textContent = "Rezervimi u dergua me sukses.";
          formStatus.className = "form-status success";
        }
      } else {
        throw new Error("Gabim ne dergim");
      }
    } catch (error) {
      if (formStatus) {
        formStatus.textContent = "Nuk u dergua. Provoni perseri ose na kontaktoni me telefon.";
        formStatus.className = "form-status error";
      }
    }
  });
}

const featuredGalleryImage = document.getElementById("featuredGalleryImage");
if (featuredGalleryImage) {
  const galleryImages = [
    "https://restaurantnekoder.netlify.app/assets/event4.jpg",
    "https://restaurantnekoder.netlify.app/assets/event3.jpg",
    "https://restaurantnekoder.netlify.app/assets/event6.jpg",
    "https://restaurantnekoder.netlify.app/assets/event1.jpg",
    "https://restaurantnekoder.netlify.app/assets/event2.jpg",
    "https://restaurantnekoder.netlify.app/assets/event5.jpg",
  ];

  let currentImageIndex = 0;
  setInterval(() => {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    featuredGalleryImage.classList.add("fade");

    setTimeout(() => {
      featuredGalleryImage.src = galleryImages[currentImageIndex];
      featuredGalleryImage.classList.remove("fade");
    }, 220);
  }, 3200);

  const galleryThumbs = document.querySelectorAll("[data-gallery-thumb]");
  galleryThumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      if (!(thumb instanceof HTMLImageElement)) {
        return;
      }
      featuredGalleryImage.classList.add("fade");
      setTimeout(() => {
        featuredGalleryImage.src = thumb.src;
        featuredGalleryImage.alt = thumb.alt;
        featuredGalleryImage.classList.remove("fade");
      }, 180);
    });
  });
}
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

if (tabs.length && contents.length) {
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      contents.forEach((c) => c.classList.remove("visible"));

      tab.classList.add("active");
      const target = document.getElementById(tab.dataset.tab);
      if (target) {
        target.classList.add("visible");
      }
      filterMenuItems();
    });
  });
}

const menuSearch = document.getElementById("menuSearch");
const clearMenuSearch = document.getElementById("clearMenuSearch");
const filterMenuItems = () => {
  if (!menuSearch) {
    return;
  }

  const term = menuSearch.value.trim().toLowerCase();
  const activeTabContent = document.querySelector(".tab-content.visible");
  if (!activeTabContent) {
    return;
  }

  const items = activeTabContent.querySelectorAll(".menu-item");
  items.forEach((item) => {
    if (item.classList.contains("category-label")) {
      item.style.display = "";
      return;
    }

    const text = item.textContent?.toLowerCase() || "";
    item.style.display = !term || text.includes(term) ? "" : "none";
  });
};

if (menuSearch) {
  menuSearch.addEventListener("input", filterMenuItems);
}

if (clearMenuSearch && menuSearch) {
  clearMenuSearch.addEventListener("click", () => {
    menuSearch.value = "";
    filterMenuItems();
    menuSearch.focus();
  });
}

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (!navbar) {
    return;
  }
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

const landingIntro = document.getElementById("landingIntro");
if (landingIntro) {
  setTimeout(() => {
    landingIntro.remove();
  }, 3200);
}

const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

if (burger && navLinks) {
  burger.addEventListener("click", (event) => {
    event.stopPropagation();
    burger.classList.toggle("active");
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    burger.setAttribute("aria-expanded", isOpen ? "true" : "false");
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

const reservationForm = document.getElementById("reservationForm");
const formStatus = document.getElementById("formStatus");
const orderItemSelect = document.getElementById("orderItemSelect");
const orderItemQty = document.getElementById("orderItemQty");
const addOrderItemBtn = document.getElementById("addOrderItemBtn");
const invoiceItemsList = document.getElementById("invoiceItemsList");
const invoiceTotal = document.getElementById("invoiceTotal");
const orderSummaryField = document.getElementById("orderSummaryField");
const orderTotalField = document.getElementById("orderTotalField");

const invoiceState = [];

const renderInvoice = () => {
  if (!invoiceItemsList || !invoiceTotal) {
    return;
  }

  invoiceItemsList.innerHTML = "";
  let total = 0;

  invoiceState.forEach((item, index) => {
    const lineTotal = item.price * item.qty;
    total += lineTotal;

    const li = document.createElement("li");
    li.className = "invoice-item";
    li.innerHTML = `
      <span>${item.qty} x ${item.name} - ${lineTotal.toFixed(2)} EUR</span>
      <button type="button" class="remove-invoice-item" data-index="${index}">Hiq</button>
    `;
    invoiceItemsList.appendChild(li);
  });

  if (!invoiceState.length) {
    const li = document.createElement("li");
    li.className = "invoice-item";
    li.innerHTML = "<span>Ende nuk ka artikuj ne fature.</span>";
    invoiceItemsList.appendChild(li);
  }

  const totalText = `${total.toFixed(2)} EUR`;
  invoiceTotal.textContent = totalText;
  if (orderTotalField) {
    orderTotalField.value = totalText;
  }
  if (orderSummaryField) {
    orderSummaryField.value = invoiceState
      .map((item) => `${item.qty}x ${item.name} (${(item.qty * item.price).toFixed(2)} EUR)`)
      .join(" | ");
  }
};

if (addOrderItemBtn && orderItemSelect && orderItemQty) {
  addOrderItemBtn.addEventListener("click", () => {
    const selectedOption = orderItemSelect.options[orderItemSelect.selectedIndex];
    const name = selectedOption?.value || "";
    const price = Number(selectedOption?.dataset?.price || 0);
    const qty = Number(orderItemQty.value || 0);

    if (!name || !price || qty < 1) {
      if (formStatus) {
        formStatus.textContent = "Zgjidh artikull dhe sasi valide para se ta shtosh ne fature.";
        formStatus.className = "form-status error";
      }
      return;
    }

    invoiceState.push({ name, price, qty });
    orderItemQty.value = "1";
    orderItemSelect.value = "";
    if (formStatus) {
      formStatus.textContent = "";
      formStatus.className = "form-status";
    }
    renderInvoice();
  });
}

if (invoiceItemsList) {
  invoiceItemsList.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.classList.contains("remove-invoice-item")) {
      return;
    }

    const index = Number(target.dataset.index);
    if (!Number.isNaN(index)) {
      invoiceState.splice(index, 1);
      renderInvoice();
    }
  });
}

renderInvoice();

if (reservationForm) {
  reservationForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (formStatus) {
      formStatus.textContent = "Duke derguar kerkesen...";
      formStatus.className = "form-status";
    }

    const formData = new FormData(reservationForm);
    const endpoint = reservationForm.getAttribute("action") || "";

    if (!invoiceState.length && !String(formData.get("porosia") || "").trim()) {
      if (formStatus) {
        formStatus.textContent = "Shto artikuj ne fature ose shkruaj porosine para dergimit.";
        formStatus.className = "form-status error";
      }
      return;
    }

    
    if (endpoint.includes("your-form-id")) {
      const emri = formData.get("emri") || "";
      const email = formData.get("email") || "";
      const telefoni = formData.get("telefoni") || "";
      const data = formData.get("data_rezervimit") || "";
      const persona = formData.get("persona") || "";
      const paketaMenuje = formData.get("paketa_menuje") || "";
      const porosia = formData.get("porosia") || "";
      const orderSummary = formData.get("order_summary") || "";
      const orderTotal = formData.get("order_total") || "";
      const mesazhi = formData.get("mesazhi") || "";

      const body = encodeURIComponent(
        `Emri: ${emri}\nEmail: ${email}\nTelefoni: ${telefoni}\nData: ${data}\nPersona: ${persona}\nPaketa: ${paketaMenuje}\nFatura: ${orderSummary}\nTotali i fatures: ${orderTotal}\nPorosia shtese: ${porosia}\nMesazhi: ${mesazhi}`
      );
      window.location.href = `mailto:hello@nkoder-restaurant.com?subject=Rezervim%20nga%20faqja&body=${body}`;

      if (formStatus) {
        formStatus.textContent = `U hap emaili. Totali i fatures: ${orderTotal}.`;
        formStatus.className = "form-status success";
      }
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        const paidTotal = formData.get("order_total") || "0.00 EUR";
        reservationForm.reset();
        invoiceState.length = 0;
        renderInvoice();
        if (formStatus) {
          formStatus.textContent = `Rezervimi u dergua me sukses. Shuma e fatures: ${paidTotal}.`;
          formStatus.className = "form-status success";
        }
      } else {
        throw new Error("Gabim ne dergim");
      }
    } catch (error) {
      if (formStatus) {
        formStatus.textContent = "Nuk u dergua. Provoni perseri ose na kontaktoni me telefon.";
        formStatus.className = "form-status error";
      }
    }
  });
}

const featuredGalleryImage = document.getElementById("featuredGalleryImage");
if (featuredGalleryImage) {
  const galleryImages = [
    "https://restaurantnekoder.netlify.app/assets/event4.jpg",
    "https://restaurantnekoder.netlify.app/assets/event3.jpg",
    "https://restaurantnekoder.netlify.app/assets/event6.jpg",
    "https://restaurantnekoder.netlify.app/assets/event1.jpg",
    "https://restaurantnekoder.netlify.app/assets/event2.jpg",
    "https://restaurantnekoder.netlify.app/assets/event5.jpg",
  ];

  let currentImageIndex = 0;
  setInterval(() => {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    featuredGalleryImage.classList.add("fade");

    setTimeout(() => {
      featuredGalleryImage.src = galleryImages[currentImageIndex];
      featuredGalleryImage.classList.remove("fade");
    }, 220);
  }, 3200);

  const galleryThumbs = document.querySelectorAll("[data-gallery-thumb]");
  galleryThumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      if (!(thumb instanceof HTMLImageElement)) {
        return;
      }
      featuredGalleryImage.classList.add("fade");
      setTimeout(() => {
        featuredGalleryImage.src = thumb.src;
        featuredGalleryImage.alt = thumb.alt;
        featuredGalleryImage.classList.remove("fade");
      }, 180);
    });
  });
}