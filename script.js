const contactUrl = "";

const products = [
  {
    name: "Red Guardian",
    category: "Masks",
    image: "assets/red-guardian.webp",
    description: "Red tactical helmet with star detail and textured paneling."
  },
  {
    name: "Red Hood 2026",
    category: "Masks",
    image: "assets/redhood-2026.webp",
    description: "Smooth red helmet with angular black eye framing."
  },
  {
    name: "Red Ronin 2026",
    category: "Masks",
    image: "assets/red-ronin-2026.webp",
    description: "Sharp red face shell with dark vents and silver mesh eyes."
  },
  {
    name: "Spawn's Sword",
    category: "Props",
    image: "assets/spawns-sword.webp",
    description: "Large fantasy blade prop with sculpted guard and wrapped grip."
  },
  {
    name: "Spider-Man 2099",
    category: "Masks",
    image: "assets/spider-man-2099.webp",
    description: "White and red future-style Spider helmet with side profile."
  },
  {
    name: "Spider-Man Brand New Day",
    category: "Masks",
    image: "assets/spider-man-brand-new-day.webp",
    description: "Red webbed mask with raised black lens frames and mesh eyes."
  },
  {
    name: "Taskmaster",
    category: "Masks",
    image: "assets/taskmaster.webp",
    description: "White skull-inspired tactical mask with black eye sockets."
  },
  {
    name: "Ultimate Wolverine",
    category: "Masks",
    image: "assets/ultimate-wolverine.webp",
    description: "Red and black Wolverine-style face armor with pointed fins."
  },
  {
    name: "US Agent's Shield",
    category: "Props",
    image: "assets/us-agent-s-shield.webp",
    description: "Weathered circular shield prop with dark red, black, and silver rings."
  },
  {
    name: "Daredevil Born Again",
    category: "Masks",
    image: "assets/daredevil-born-again.webp",
    description: "Textured red Daredevil helmet with raised horns and red mesh eyes."
  },
  {
    name: "Daredevil Billy Clubs",
    category: "Props",
    image: "assets/daredevil-born-again-billy-clubs.webp",
    description: "Pair of red textured billy club props with dark caps and cord."
  },
  {
    name: "Deadpool Comic Style",
    category: "Masks",
    image: "assets/deadpool-comic-style.webp",
    description: "Red and black comic-inspired Deadpool mask with textured surface."
  },
  {
    name: "Deadpool's Gun Rivals",
    category: "Props",
    image: "assets/deadpool-s-gun-rivals.webp",
    description: "Stylized red and graphite hand cannon prop with molded detail."
  },
  {
    name: "Ghost",
    category: "Masks",
    image: "assets/ghost.webp",
    description: "Light gray sci-fi mask with perforated face plate and side mesh."
  },
  {
    name: "Hellbat Full Armor",
    category: "Armor",
    image: "assets/hellbat-full-armor.webp",
    description: "Full black armor concept with red illuminated detailing."
  },
  {
    name: "Magneto",
    category: "Masks",
    image: "assets/magneto.webp",
    description: "Gloss red and purple Magneto-style helmet with bold face frame."
  },
  {
    name: "Mark 85 Helmet",
    category: "Masks",
    image: "assets/mark-85-helmet.webp",
    description: "Red and gold armored helmet with open mechanical face detail."
  },
  {
    name: "Miles Morales Spiderverse",
    category: "Masks",
    image: "assets/miles-morales-spiderverse.webp",
    description: "Black Spiderverse-style mask with red trim and white mesh eyes."
  },
  {
    name: "Poolverine",
    category: "Masks",
    image: "assets/poolverine.webp",
    description: "Yellow and black hybrid mask with long curved side blades."
  }
];

const productGrid = document.querySelector("#productGrid");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-button");
const contactLink = document.querySelector("#contactLink");

let activeFilter = "all";

function messageHref(productName) {
  if (!contactUrl) {
    return "#contact";
  }

  const separator = contactUrl.includes("?") ? "&" : "?";
  return `${contactUrl}${separator}text=${encodeURIComponent(`Hi, I am interested in ${productName}. Can you send pricing and availability?`)}`;
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesFilter = activeFilter === "all" || product.category === activeFilter;
    const matchesSearch = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  productGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-type">${product.category}</span>
      </div>
      <div class="product-body">
        <div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
        </div>
        <a class="message-link" href="${messageHref(product.name)}" data-product="${product.name}">Message for price</a>
      </div>
    </article>
  `).join("");

  emptyState.hidden = visibleProducts.length > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);

if (contactUrl) {
  contactLink.href = contactUrl;
  contactLink.textContent = "Message me";
  contactLink.removeAttribute("aria-disabled");
} else {
  contactLink.addEventListener("click", (event) => event.preventDefault());
}

renderProducts();
