export { createCitiesOptions, createOptions, createPlantsArticle, createDomElement , fillPlantForm}

function createCitiesOptions(element) {
    return `
    <option value="${element.city}" >${element.city}</option>
    `
}
function createOptions(element) {
    return `
    <option value="${element}" >${element}</option>
    `
}

function createPlantsArticle(element) {
    const stockLabel = Number(element.quantity) <= 5 ? "Stock faible" : "Disponible";
    const stockClass = Number(element.quantity) <= 5 ? "stock-badge stock-badge--low" : "stock-badge";
    return `<article class="plant-card">
        <div class="plant-card__media">
            <img src="${element.image}" alt="${element.name}" loading="lazy" />
            <span class="${stockClass}">${stockLabel}</span>
        </div>

        <div class="plant-card__body">
            <div class="plant-card__top">
                <p class="plant-card__category">${element.category}</p>
                <h3 class="plant-card__name">${element.name}</h3>
                <p class="plant-card__scientific">${element.scientificName}</p>
            </div>

            <div class="plant-card__meta">
                <div class="plant-card__meta-item">
                    <span class="meta-label">Exposition</span>
                    <span class="meta-value">${element.exposition}</span>
                </div>
                <div class="plant-card__meta-item">
                    <span class="meta-label">Arrosage</span>
                    <span class="meta-value">${element.watering}</span>
                </div>
            </div>

            <div class="plant-card__footer">
                <div class="plant-card__price">
                    <span class="meta-label">Prix</span>
                    <strong>${element.price} DH</strong>
                </div>
                <div class="plant-card__stock">
                    <span class="meta-label">En stock</span>
                    <span class="stock-count">${element.quantity}</span>
                </div>
            </div>

            <div class="plant-card__actions">
                <label class="quantity-field" for="${element.id}">
                    <span>Qté</span>
                    <input type="number" id="${element.id}" min="0" max="999" step="1" value="${element.quantity}">
                </label>
                <div id="button-div" class="card-buttons">
                    <button id="modifier-button" class="icon-btn icon-btn--edit" data-id="${element.id}" aria-label="Modifier ${element.name}">
                        <i class="ph-bold ph-pencil-simple-line"></i>
                    </button>
                    <button id="delete-button" class="icon-btn icon-btn--delete" data-id="${element.id}" aria-label="Supprimer ${element.name}">
                        <i class="ph-bold ph-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    </article>`;
}
function createDomElement() {
    const generatedId = crypto.randomUUID();
    const nameValue = document.getElementById("name-form").value.trim();
    const urlValue = document.getElementById("url-form").value.trim();
    const nomScientifiqueValue = document.getElementById("nom-scientifique").value.trim();
    const categoryValue = document.getElementById("category-select-form").value;
    const expositionValue = document.getElementById("exposition-form").value;
    const arossageValue = document.getElementById("arossage-form").value;
    const priceValue = document.getElementById("prix-unitaire-form").value.trim();
    const quantiteValue = document.getElementById("quantity-stock-form").value.trim();

    const domElement = {
        id: generatedId,
        name: nameValue,
        exposition: expositionValue,
        price: Number(priceValue),
        image: urlValue,
        category: categoryValue,
        watering: arossageValue,
        quantity: Number(quantiteValue),
        scientificName: nomScientifiqueValue
    }
    return  domElement;
}
function fillPlantForm(plant) {
    document.getElementById("name-form").value = plant.name;
    document.getElementById("nom-scientifique").value = plant.scientificName;
    document.getElementById("category-select-form").value = plant.category;
    document.getElementById("exposition-form").value = plant.exposition;
    document.getElementById("arossage-form").value = plant.watering;
    document.getElementById("prix-unitaire-form").value = plant.price;
    document.getElementById("quantity-stock-form").value = plant.quantity;
    document.getElementById("url-form").value = plant.image;
}