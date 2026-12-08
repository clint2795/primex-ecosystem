"use strict";

async function showMotsPrices() {
  const response = await fetch("../data/primex-product-library.json?v=20261208.2", { cache: "no-store" });
  if (!response.ok) return;
  const catalogue = await response.json();
  if (catalogue.metadata?.authorityVersion !== "PX-COMMERCIAL-2026-12-08.2") return;
  for (const link of document.querySelectorAll("[data-mots-code]")) {
    const product = catalogue.products.find(row => row.productCode === link.dataset.motsCode && row.activeForNewRequest === true);
    if (product && Number.isFinite(product.publicPrice)) {
      link.textContent = product.displayName + " · " + product.strength + " · " + product.priceDisplay;
    }
  }
}
showMotsPrices().catch(() => {});
