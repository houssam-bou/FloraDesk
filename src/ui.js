export { createCitiesOptions, createCategoriesOptions, createPlantsArticle }

function createCitiesOptions(element) {
    return `
    <option value="${element.city}" >${element.city}</option>
    `
}
function createCategoriesOptions(element) {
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