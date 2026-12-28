const PRODUCTS = [
  { category: "Flour", name: "BALAJI" },
  { category: "Flour", name: "MAIDA" },
  { category: "Flour", name: "ATTA" },
  { category: "Flour", name: "BESAN" },
  { category: "Flour", name: "RAVA BARIK" },
  { category: "Flour", name: "ARRAROT" },
  { category: "Flour", name: "CHUR CHUR PREMIX" },
  { category: "Flour", name: "BHATURA PREMIX" },
  { category: "Spices", name: "SALT/NAMAK" },
  { category: "Spices", name: "KALA NAMAK" },
  { category: "Spices", name: "KHADA DHANIYA" },
  { category: "Spices", name: "HING DIBBI" },
  { category: "Spices", name: "AMCHUR POWDER" },
  { category: "Spices", name: "JAL JEERA" },
  { category: "Spices", name: "AJAWINE" },
  { category: "Spices", name: "SAUNTH POWDER" },
  { category: "Spices", name: "ELICHI GREEN" },
  { category: "Spices", name: "DAL CHINI" },
  { category: "Spices", name: "BLACK ELICHI" },
  { category: "Spices", name: "STAR FOOL" },
  { category: "Spices", name: "TEJ PATTA" },
  { category: "Spices", name: "PAV BHAJI MASALA" },
  { category: "Spices", name: "CHICKEN MASALA" },
  { category: "Spices", name: "RAI" },
  { category: "Spices", name: "KASTURI METHI" },
  { category: "Pulses", name: "KABULI CHANA" },
  { category: "Pulses", name: "UDAD AKKHA" },
  { category: "Pulses", name: "RAJMA" },
  { category: "Pulses", name: "CHANA DAL" },
  { category: "Pulses", name: "KALA CHANA" },
  { category: "Pulses", name: "MATKI" },
  { category: "Pulses", name: "TOOR DAAL(STAFF)" },
  { category: "Oil", name: "REFIND OIL" },
  { category: "Oil", name: "DALDA" },
  { category: "Oil", name: "DESI GHEE" },
  { category: "Oil", name: "GURU OIL" },
  { category: "Oil", name: "MASTARD OIL" },
  { category: "Grocery", name: "IMLI" },
  { category: "Grocery", name: "GUD" },
  { category: "Grocery", name: "SUGAR" },
  { category: "Grocery", name: "TABLE RICE" },
  { category: "Grocery", name: "STAFF RICE" },
  { category: "Grocery", name: "BOONDI" },
  { category: "Grocery", name: "COFFEE POWDER" },
  { category: "Grocery", name: "PAPAD" },
  { category: "Grocery", name: "NIRMA" },
  { category: "Grocery", name: "ACHAR" },
  { category: "Grocery", name: "ROSE RAS" },
  { category: "Grocery", name: "ORANGE RED COLOUR" },
  { category: "Grocery", name: "APPLE GREEN COLOUR" },
  { category: "Grocery", name: "CHAI PATTI" },
  { category: "Grocery", name: "YELLOW COLOUR" },
  { category: "Grocery", name: "MEETHA SAUF" },
  { category: "Grocery", name: "SOYA BEAN" },
  { category: "Grocery", name: "SEV" },
  { category: "Grocery", name: "OREO" },
  { category: "Grocery", name: "KITKAT" },
  { category: "Grocery", name: "BAKING POWDER" },
  { category: "Grocery", name: "BAKING SODA" },
  { category: "Grocery", name: "PAPAD BIG" },
  { category: "Grocery", name: "BLACK TIL/SEASEME" },
  { category: "Dryfruits", name: "KAJU KANI" },
  { category: "Dryfruits", name: "BADAM" },
  { category: "Dryfruits", name: "KAJU TUKDA" },
  { category: "Dryfruits", name: "KAJU WHOLE" },
  { category: "Dryfruits", name: "CHAR MAGAJ" },
  { category: "Chinese", name: "RICE SHELLA" },
  { category: "Chinese", name: "BLACK PEPPER POWDER" },
  { category: "Chinese", name: "BLACK PEPPER WHOLE" },
  { category: "Chinese", name: "WHITE PEPPER" },
  { category: "Chinese", name: "BEDGI MIRCHI WHOLE" },
  { category: "Chinese", name: "LAVANGI MIRCHI WHOLE" },
  { category: "Chinese", name: "AJINO MOTO" },
  { category: "Chinese", name: "WHITE TIL /SESSAME" },
  { category: "Chinese", name: "RICE POWDER" },
];
const oilByLitre = new Set(["REFIND OIL", "GURU OIL", "MASTARD OIL"]);
const productsWithUnits = PRODUCTS.map((product) => ({
  ...product,
  units:
    product.category === "Oil" && oilByLitre.has(product.name)
      ? ["L"]
      : ["kg", "g"],
}));
const categories = [
  "All",
  ...new Set(productsWithUnits.map((p) => p.category)),
];
let activeCategory = "All",
  cart = {},
  catalogueUnits = {};
const $ = (id) => document.getElementById(id);
const quantityStep = (product) => (product.units[0] === "L" ? 1 : 5);
const quantityOptions = (product) =>
  Array.from({ length: 20 }, (_, index) => (index + 1) * quantityStep(product));
const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
function renderCategories() {
  $("categories").innerHTML = categories
    .map(
      (c) =>
        `<button class="cat ${c === activeCategory ? "active" : ""}" data-cat="${c}">${c}</button>`,
    )
    .join("");
  document.querySelectorAll(".cat").forEach(
    (b) =>
      (b.onclick = () => {
        activeCategory = b.dataset.cat;
        renderCategories();
        renderCatalogue();
      }),
  );
}
function renderCatalogue() {
  const q = $("search").value.trim().toLowerCase();
  let filtered = productsWithUnits.filter(
    (p) =>
      (activeCategory === "All" || p.category === activeCategory) &&
      p.name.toLowerCase().includes(q),
  );
  $("productCount").textContent = `${filtered.length} products`;
  if (!filtered.length) {
    $("catalogue").innerHTML =
      '<div class="empty-results">No matching products found.</div>';
    return;
  }
  let groups = {};
  filtered.forEach((p) => (groups[p.category] ??= []).push(p));
  $("catalogue").innerHTML = Object.entries(groups)
    .map(
      ([cat, items]) =>
        `<section class="section"><div class="section-head"><h2>${cat}</h2><span>${items.length} products</span></div><div class="grid">${items.map((p) => {
          const unit = catalogueUnits[p.name] || p.units[0];
          const step = quantityStep(p);
          const selected = cart[p.name];
          const availableUnits = p.units.includes(unit) ? p.units : [...p.units, unit];
          const quantities = quantityOptions(p);
          if (selected && !quantities.includes(selected.quantity))
            quantities.push(selected.quantity);
          quantities.sort((a, b) => a - b);
          return `<article class="product"><div class="product-details"><div class="product-name">${p.name}</div><label class="product-unit">Unit <select aria-label="Unit for ${p.name}" data-catalogue-unit="${p.name}">${availableUnits.map((option) => `<option value="${escapeHtml(option)}" ${option === unit ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select></label>${selected ? `<div class="product-added">In order: ${selected.quantity} ${escapeHtml(selected.unit)}</div>` : ""}</div><div class="product-actions">${selected ? `<button class="reduce" aria-label="Remove ${step} ${escapeHtml(selected.unit)} of ${p.name}" data-reduce="${p.name}">−${step}</button>` : ""}<label class="quantity-picker">Quantity <select aria-label="Quantity for ${p.name}" data-catalogue-quantity="${p.name}"><option value="" ${selected ? "" : "selected"} disabled>Select</option>${quantities.map((quantity) => `<option value="${quantity}" ${selected?.quantity === quantity ? "selected" : ""}>${quantity}</option>`).join("")}</select></label></div></article>`;
        }).join("")}</div></section>`,
    )
    .join("");
  document.querySelectorAll("[data-catalogue-unit]").forEach(
    (select) =>
      (select.onchange = () => {
        catalogueUnits[select.dataset.catalogueUnit] = select.value;
        if (cart[select.dataset.catalogueUnit]) {
          cart[select.dataset.catalogueUnit].unit = select.value;
          renderCart();
        }
        renderCatalogue();
      }),
  );
  document.querySelectorAll("[data-catalogue-quantity]").forEach(
    (select) =>
      (select.onchange = () => {
        const product = productsWithUnits.find(
          (p) => p.name === select.dataset.catalogueQuantity,
        );
        cart[product.name] = {
          quantity: Number(select.value),
          unit: catalogueUnits[product.name] || product.units[0],
        };
        renderCart();
        renderCatalogue();
      }),
  );
  document.querySelectorAll("[data-reduce]").forEach(
    (b) =>
      (b.onclick = () => {
        const product = productsWithUnits.find(
          (p) => p.name === b.dataset.reduce,
        );
        cart[product.name].quantity = Math.max(
          0,
          cart[product.name].quantity - quantityStep(product),
        );
        if (!cart[product.name].quantity) delete cart[product.name];
        renderCart();
        renderCatalogue();
      }),
  );
}
function renderCart() {
  const entries = productsWithUnits.filter((p) => cart[p.name]?.quantity > 0);
  $("headerCount").textContent = entries.length;
  $("cartBadge").textContent = `${entries.length} items`;
  $("sendOrder").disabled = !entries.length;
  if (!entries.length) {
    $("cartContents").innerHTML =
      '<div class="cart-empty"><b>Your order is empty</b>Add products from the inventory to get started.</div>';
    return;
  }
  $("cartContents").innerHTML =
    `<div class="cart-list">${entries.map((p) => { const step = quantityStep(p); return `<div class="cart-item"><div><div class="ci-name">${p.name}</div><div class="ci-cat">${p.category} · add in ${step}s</div></div><div class="qty"><button data-action="minus" data-name="${p.name}" aria-label="Remove ${step} from ${p.name}">−${step}</button><label class="qty-field">Qty<input aria-label="Quantity for ${p.name}" type="number" min="0.1" step="0.1" value="${cart[p.name].quantity}" data-qty="${p.name}"></label><label class="qty-field">Unit<input class="unit-input" aria-label="Unit for ${p.name}" type="text" value="${escapeHtml(cart[p.name].unit)}" data-unit="${p.name}"></label><button data-action="plus" data-name="${p.name}" aria-label="Add ${step} to ${p.name}">+${step}</button><button class="remove" title="Remove" data-action="remove" data-name="${p.name}">×</button></div></div>`; }).join("")}</div>`;
  document.querySelectorAll("[data-action]").forEach(
    (b) =>
      (b.onclick = () => {
        let n = b.dataset.name;
        const product = productsWithUnits.find((p) => p.name === n);
        const step = quantityStep(product);
        if (b.dataset.action === "plus") cart[n].quantity += step;
        if (b.dataset.action === "minus")
          cart[n].quantity = Math.max(0, cart[n].quantity - step);
        if (b.dataset.action === "remove") cart[n].quantity = 0;
        if (!cart[n].quantity) delete cart[n];
        renderCart();
        renderCatalogue();
      }),
  );
  document.querySelectorAll("[data-qty]").forEach(
    (i) =>
      (i.onchange = () => {
        let v = Number(i.value);
        if (v > 0) cart[i.dataset.qty].quantity = v;
        else delete cart[i.dataset.qty];
        renderCart();
        renderCatalogue();
      }),
  );
  document.querySelectorAll("[data-unit]").forEach(
    (input) =>
      (input.onchange = () => {
        cart[input.dataset.unit].unit = input.value.trim() || "unit";
        catalogueUnits[input.dataset.unit] = cart[input.dataset.unit].unit;
        renderCart();
        renderCatalogue();
      }),
  );
}
$("search").addEventListener("input", renderCatalogue);
async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

$("sendOrder").onclick = async () => {
  const entries = productsWithUnits.filter((p) => cart[p.name]?.quantity > 0);
  const lines = entries.map(
    (p, i) =>
      `${i + 1}. ${p.name}: ${cart[p.name].quantity} ${cart[p.name].unit}`,
  );
  const buyer = $("buyer").value.trim(),
    notes = $("notes").value.trim();
  let message = `*NEW ORDER*


${
  buyer
    ? `*Restaurant / Name:* ${buyer}

`
    : ""
}*ORDER ITEMS*
${lines.join("\n")}

*Total products:* ${entries.length}
*Total items:* ${entries.length}${
    notes
      ? `

*Additional note:* ${notes}`
      : ""
  }

Please confirm this order. Thank you!`;
  const button = $("sendOrder");
  try {
    await copyToClipboard(message);
    button.innerHTML = "<span>✓</span> Order copied";
    if (navigator.share) {
      try {
        await navigator.share({ title: "Order", text: message });
      } catch (error) {
        // Closing the share sheet is expected; the message is already copied.
      }
    }
  } catch (error) {
    button.innerHTML = "<span>!</span> Copy failed — try again";
  }
  window.setTimeout(() => {
    button.innerHTML = "<span>↗</span> Copy & share order";
  }, 2500);
};
renderCategories();
renderCatalogue();
renderCart();
