let products = [];
let selectedCategory = "All";

const productGrid = document.getElementById("product-grid");
const statusMessage = document.getElementById("status");
const searchInput = document.getElementById("search-input");
const resultCount = document.getElementById("result-count");
const filterButtons = document.getElementById("filter-buttons");

const formatINR = value =>
  Number(value).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR"
  });

async function loadProducts() {
  statusMessage.textContent = "Loading products…";

  try {
    const response = await fetch("data/products.json");

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    products = await response.json();
    statusMessage.textContent = "";
    renderProducts();
  } catch (error) {
    console.error("Product loading failed:", error);
    statusMessage.textContent = "Sorry, products could not be loaded. Please refresh.";
    resultCount.textContent = "";
    productGrid.replaceChildren();
  }
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();

  const visible = products.filter(product =>
    (selectedCategory === "All" || product.category === selectedCategory) &&
    product.name.toLowerCase().includes(query));

  productGrid.replaceChildren();
  resultCount.textContent = `Showing ${visible.length} of ${products.length} products`;

  if (!visible.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No products match your search.";
    productGrid.append(empty);
    return;
  }

  visible.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const quantity = getCartQuantity(product.id);
    card.classList.toggle("in-cart", quantity > 0);

    const image = document.createElement("img");
    image.src = product.image || `https://placehold.co/600x400/FFF8E1/1B5E20?text=${encodeURIComponent(product.name)}`;
    image.alt = product.name;
    image.loading = "lazy";

    image.addEventListener("error", () => {
      image.onerror = null;
      image.src = `https://placehold.co/600x400/FFF8E1/1B5E20?text=${encodeURIComponent(product.name)}`;
    });

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatINR(product.price);

    info.append(category, name, price);

    if (!product.inStock) {
      const stock = document.createElement("p");
      stock.className = "stock-label";
      stock.textContent = "Out of stock";
      info.append(stock);
    }

    if (!product.inStock) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "add-button";
      button.textContent = "Out of stock";
      button.disabled = true;
      info.append(button);
    } else if (quantity > 0) {
      const controls = document.createElement("div");
      controls.className = "cart-controls";
      controls.setAttribute("role", "group");
      controls.setAttribute("aria-label", `Quantity for ${product.name}`);

      const stepper = document.createElement("div");
      stepper.className = "quantity-stepper";

      const decreaseButton = document.createElement("button");
      decreaseButton.type = "button";
      decreaseButton.className = "quantity-button";
      decreaseButton.textContent = "−";
      decreaseButton.setAttribute("aria-label", `Decrease ${product.name} quantity`);
      decreaseButton.addEventListener("click", () => {
        decreaseCartQuantity(product.id);
        renderProducts();
      });

      const quantityValue = document.createElement("span");
      quantityValue.className = "quantity-value";
      quantityValue.textContent = quantity;
      quantityValue.setAttribute("role", "status");
      quantityValue.setAttribute("aria-live", "polite");
      quantityValue.setAttribute("aria-label", `${quantity} in cart`);

      const increaseButton = document.createElement("button");
      increaseButton.type = "button";
      increaseButton.className = "quantity-button increase-button";
      increaseButton.textContent = "+";
      increaseButton.setAttribute("aria-label", `Increase ${product.name} quantity`);
      increaseButton.addEventListener("click", () => {
        addToCart(product);
        renderProducts();
      });

      stepper.append(decreaseButton, quantityValue, increaseButton);

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "remove-button";
      removeButton.textContent = "Remove";
      removeButton.setAttribute("aria-label", `Remove ${product.name} from cart`);
      removeButton.addEventListener("click", () => {
        removeFromCart(product.id);
        renderProducts();
      });

      controls.append(stepper, removeButton);
      info.append(controls);
    } else {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "add-button";
      button.textContent = "Add to cart";
      button.addEventListener("click", () => {
        addToCart(product);
        renderProducts();
      });
      info.append(button);
    }

    card.append(image, info);
    productGrid.append(card);
  });
}

searchInput.addEventListener("input", renderProducts);

filterButtons.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");

  if (!button) {
    return;
  }

  selectedCategory = button.dataset.category;

  filterButtons.querySelectorAll("button[data-category]").forEach(item => {
    const selected = item === button;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });

  renderProducts();
});

loadProducts();
