const branches = BRANCHES.map((branch) => ({
  ...branch,
}));
const withUnits = (products) =>
  products.map((product) => ({
    ...product,
    units:
      product.units ||
      (product.category === "Oil" && OIL_BY_LITRE.has(product.name)
        ? ["L"]
        : ["kg", "g"]),
  }));
let productsWithUnits = withUnits(BALAJI_VIMAN_NAGAR_PRODUCTS);
let categories = ["All", ...new Set(productsWithUnits.map((p) => p.category))];
let activeCategory = "All",
  cart = {},
  catalogueUnits = {},
  selectedBranch = null;
const $ = (id) => document.getElementById(id);
const quantityStep = (product) =>
  product.quantity?.step || (product.units[0] === "L" ? 1 : 5);
const quantityOptions = (product) =>
  Array.from(
    {
      length:
        ((product.quantity?.max || 100) -
          (product.quantity?.min || quantityStep(product))) /
          quantityStep(product) +
        1,
    },
    (_, index) =>
      (product.quantity?.min || quantityStep(product)) +
      index * quantityStep(product),
  );
const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
function renderBranches() {
  $("branchGrid").innerHTML = branches
    .map(
      (branch) =>
        `<button class="branch-card" data-branch="${branch.id}"><span class="branch-icon">${branch.name.charAt(0)}</span><span class="branch-copy"><strong>${branch.name}</strong><small>${branch.subtitle}</small></span><span class="branch-arrow">→</span></button>`,
    )
    .join("");
  document
    .querySelectorAll("[data-branch]")
    .forEach((card) => (card.onclick = () => openBranch(card.dataset.branch)));
}
function openBranch(branchId) {
  const branch = branches.find((item) => item.id === branchId);
  selectedBranch = branch;
  productsWithUnits = withUnits(branch.products);
  categories = ["All", ...new Set(productsWithUnits.map((p) => p.category))];
  activeCategory = "All";
  cart = {};
  catalogueUnits = {};
  $("branchView").hidden = true;
  $("appView").hidden = false;
  $("cartButton").hidden = false;
  $("catalogueTitle").textContent = `${branch.name} catalogue`;
  renderCategories();
  renderCatalogue();
  renderCart();
}
$("backBranches").onclick = () => {
  $("appView").hidden = true;
  $("branchView").hidden = false;
  $("cartButton").hidden = true;
  selectedBranch = null;
  cart = {};
};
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
      `<div class="empty-results"><b>${selectedBranch?.name || "This branch"} inventory is being prepared</b><br>Product details will be added here soon.</div>`;
    return;
  }
  let groups = {};
  filtered.forEach((p) => (groups[p.category] ??= []).push(p));
  $("catalogue").innerHTML = Object.entries(groups)
    .map(
      ([cat, items]) =>
        `<section class="section"><div class="section-head"><h2>${cat}</h2><span>${items.length} products</span></div><div class="grid">${items
          .map((p) => {
            const unit = catalogueUnits[p.name] || p.units[0];
            const selected = cart[p.name];
            const availableUnits = p.units.includes(unit)
              ? p.units
              : [...p.units, unit];
            const quantities = quantityOptions(p);
            if (selected && !quantities.includes(selected.quantity))
              quantities.push(selected.quantity);
            quantities.sort((a, b) => a - b);
            return `<article class="product"><div class="product-details"><div class="product-name">${p.name}</div><label class="product-unit">Unit <select aria-label="Unit for ${p.name}" data-catalogue-unit="${p.name}">${availableUnits.map((option) => `<option value="${escapeHtml(option)}" ${option === unit ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select></label>${selected ? `<div class="product-added">In order: ${selected.quantity} ${escapeHtml(selected.unit)}</div>` : ""}</div><div class="product-actions"><label class="quantity-picker">Quantity <select aria-label="Quantity for ${p.name}" data-catalogue-quantity="${p.name}"><option value="" ${selected ? "" : "selected"} disabled>Select</option>${quantities.map((quantity) => `<option value="${quantity}" ${selected?.quantity === quantity ? "selected" : ""}>${quantity}</option>`).join("")}</select></label></div></article>`;
          })
          .join("")}</div></section>`,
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
  $("cartContents").innerHTML = `<div class="cart-list">${entries
    .map((p) => {
      const step = quantityStep(p);
      return `<div class="cart-item"><div><div class="ci-name">${p.name}</div><div class="ci-cat">${p.category} · add in ${step}s</div></div><div class="qty"><button data-action="minus" data-name="${p.name}" aria-label="Remove ${step} from ${p.name}">−${step}</button><label class="qty-field">Qty<input aria-label="Quantity for ${p.name}" type="number" min="0.1" step="0.1" value="${cart[p.name].quantity}" data-qty="${p.name}"></label><label class="qty-field">Unit<input class="unit-input" aria-label="Unit for ${p.name}" type="text" value="${escapeHtml(cart[p.name].unit)}" data-unit="${p.name}"></label><button data-action="plus" data-name="${p.name}" aria-label="Add ${step} to ${p.name}">+${step}</button><button class="remove" title="Remove" data-action="remove" data-name="${p.name}">×</button></div></div>`;
    })
    .join("")}</div>`;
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
renderBranches();
