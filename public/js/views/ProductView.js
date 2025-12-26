class ProductView {
    constructor() {
        this.containerProducts = $("#products");
    }

    renderProducts(products) {
        this.containerProducts.html("");

        if (products.length === 0) {
            this.containerProducts.html(
                '<div class="no-results">No se encontraron resultados</div>'
            );
            return;
        }

        products.forEach((prod) => {
            const element = document.createElement("article");
            element.className = "product-card";

            element.innerHTML = `
        <div class="product-img">
          <img src="${prod.image}" alt="${prod.nombre}" />
        </div>

        <div class="product-body">
          <h2 class="product-title">${prod.nombre}</h2>
          <p class="product-desc">${prod.descripcion}</p>
        </div>

        <div class="product-footer">
          <span class="product-price">${prod.precio}$</span>
          <a href="details.html" data-id="${prod.id}" class="hc-btn product-btn">
            Solicitar
          </a>
        </div>
      `;

            this.containerProducts.append(element);
        });
    }
}
