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
    return `<article>

        <img src="${element.image}" alt="${element.name} image" />

          <div class="init-div">

            <div class="article-div1">
                <h3>${element.name}</h3>
                <p>${element.scientificName}</p>
            </div>
          
            <div class="article-div2">
                <p>Exposition : <span>${element.exposition}</span></p>
                <p>Watering : <span>${element.watering}</span></p>
            </div>

            <div class="article-div3">
                <h3>Price :  <span>${element.price} DH</span></h3>
                <p>En stock : ${element.quantity}</p>
            </div>
            
            </div>
            <div class="div-input-quantity">
            <input type="number" id="${element.id}" min="1" max="100" step="1" value="${element.quantity}">   
            </div>
            <div id="button-div">
            <button id="modifier-button" data-id="${element.id}"><i class="ph-bold ph-pencil-simple-line"></i></button>
            <button id="delete-button" data-id="${element.id}"><i class="ph-bold ph-trash"></i></button>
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