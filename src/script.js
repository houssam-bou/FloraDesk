import { plants, cities } from "./api.js";
import {createCitiesOptions, createCategoriesOptions} from "./ui.js";

const totalReference = document.getElementById("nombre-total-de-reference");
const quantiteTotal = document.getElementById("quantite-total");
const valeurDeStock = document.getElementById("valeur-de-stock");
const critiques = document.getElementById("critiques");
const enStock = document.getElementById("en-stock");
const nombreDeCategorie = document.getElementById("nombre-de-categorie");
const dateContainer = document.getElementById("date");
const countryContainer = document.getElementById("country");
const temperatureId = document.getElementById("temperature");
const windSpeed = document.getElementById("wind-speed");
const precipitation = document.getElementById("precipitation");
const conseilDarrosage = document.getElementById("conseil-darrosage");
const categorieSelect = document.getElementById("category");
const date = new Date();
const yyyy = date.getFullYear();
const mm = String(date.getMonth() + 1)
const dd = String(date.getDate())
const format = `${dd}-${mm}-${yyyy} ,Voici l’état de la pépinière aujourd’hui`;

export { displayDashboard, categories , displaySelectCountry, countryContainer, temperatureId, windSpeed, precipitation
    , conseilDarrosage, displaySelectCategories
};

function displayDashboard() {
    let totalQuantiteCounter = 0;
    let priceCounter = 0;

    plants.forEach(element => {
        totalQuantiteCounter += element.quantity;
        priceCounter += element.price * element.quantity;
    });

    dateContainer.textContent = format;
    totalReference.textContent = plants.length;
    quantiteTotal.textContent = totalQuantiteCounter;
    valeurDeStock.textContent = `${priceCounter} DH`;
    critiques.textContent = `${countQuantity()} critiques`;
    enStock.textContent = `${countStock()} en stock`;
    nombreDeCategorie.textContent = `${categories.length} categorie`;
}
function countQuantity() {
    let counter = 0;
    plants.forEach(element => {
        if (element.quantity <= 5) {
            counter += 1;
        }
    })
    return counter;
}
function countStock() {
    let counter = 0;
    plants.forEach(element => {
        if (element.quantity > 0) {
            counter += 1;
        }
    })
    return counter;
}
function getCategories() {
    let categories = [];

    plants.forEach(element => {
        if (!categories.includes(element.category)) {
            categories.push(element.category);
        }
    });
    return categories;
}
const categories = getCategories();

function displaySelectCountry() {
    countryContainer.innerHTML = `<option value="select your country" selected disabled>select your country</option>`;
    cities.forEach(element => {
        countryContainer.innerHTML += createCitiesOptions(element);
    });
}
function displaySelectCategories(categories){
    categorieSelect.innerHTML = `<option value="Toutes les catégories" selected disabled>Toutes les catégories</option>`;
    console.log( categories);
    
    categories.forEach(element => {
        categorieSelect.innerHTML += createCategoriesOptions(element);
    });
}