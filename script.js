import { products } from "./data.js";
import productTemplate from "./product.hbs";

const listContainer = document.getElementById("product-list");

function renderProducts(items) {
  listContainer.innerHTML = productTemplate({ products: items });
}

listContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const id = Number(e.target.closest("li").dataset.id);
    const index = products.findIndex((p) => p.id === id);
    if (index !== -1) {
      products.splice(index, 1);
      renderProducts(products);
    }
  }
});

renderProducts(products);
