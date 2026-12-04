import { plants, cities } from "./api.js";
import { createCitiesOptions, createCategoriesOptions, createPlantsArticle } from "./ui.js";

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
const plantsContainer = document.getElementById("plant-container");
const ajouterUnePlante = document.getElementById("ajouter-une-plante");
const dialogForm = document.getElementById("myDialog");
const selectFormCategories = document.getElementById("category-select-form");
const date = new Date();
const yyyy = date.getFullYear();
const mm = String(date.getMonth() + 1)
const dd = String(date.getDate())
const format = `${dd}-${mm}-${yyyy} ,Voici l’état de la pépinière aujourd’hui`;

export {
	displayDashboard, categories, displaySelectCountry, countryContainer, temperatureId, windSpeed, precipitation
	, conseilDarrosage, displaySelectCategories, displayInventairePlants, init, ajouterUnePlante, dialogForm,
	verifyPlantForm, displayCategoriesForm
};

function init() {
	displayDashboard();
	displaySelectCountry();
	displaySelectCategories(categories);
	displayInventairePlants(plants);
}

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
function displaySelectCategories(categories) {
	categorieSelect.innerHTML = `<option value="Toutes les catégories" selected disabled>Toutes les catégories</option>`;
	console.log(categories);

	categories.forEach(element => {
		categorieSelect.innerHTML += createCategoriesOptions(element);
	});
}
function displayInventairePlants(plants) {
	plantsContainer.innerHTML = "";
	plants.forEach(element => {
		plantsContainer.innerHTML += createPlantsArticle(element);
	});
}

// async function sweetAlertForm() {

//     const { value: formValues } = await Swal.fire({
//         title: "Ajouter nouveau plant",
//         html: `
//         <input id="name" class="swal2-input" placeholder="ajouter le nom">
//         <input id="nom-scientifique" class="swal2-input" placeholder="ajouter nom scientifique">
//         <select id="category-select-form" class="swal2-select">
//         <option value="select your category" selected disabled>choisir category</option>
//         </select>
//         <div>
//         <select id="exposition" class="swal2-select">
//             <option value="select your exposition" selected disabled>choisir</option>
//         </select>
//         <select id="arossage" class="swal2-select">
//             <option value="select arossage" selected disabled>choisir arossage</option>
//             </select>
//             </div>

//         <input type="number" id="quantity-stock" class="swal2-input" placeholder="ajouter quantity">
//         <input type="number" id="prix-unitaire" class="swal2-input" placeholder="ajouter prix unitaire ">
//       <input id="url" class="swal2-input" placeholder="Enter URL link" type="url">
//     `
//         ,
//         background: "url(/assets/uiBackground.jpg",
//         backdrop: `
//     rgba(147, 147, 166, 0.4)
//     left top
//     no-repeat
//   `,

//         focusConfirm: false,
//         showCancelButton: true,
//         confirmButtonText: "Ajouter",
//         cancelButtonText: "Annuler",

//         preConfirm: verifyPlantForm
//     });

//     if (!formValues) {
//         return false;
//     }
//     console.log(formValues);
//     console.log(`URL: ${formValues.url}`);
//     console.log(`Name: ${formValues.name}`);
// }
function verifyPlantForm() {

	const generatedId = crypto.randomUUID();
	const nameValue = document.getElementById("name-form").value.trim();
	const urlValue = document.getElementById("url-form").value.trim();
	const nomScientifiqueValue = document.getElementById("nom-scientifique").value.trim();
	const categoryValue = document.getElementById("category-select-form").value;
	const expositionValue = document.getElementById("exposition-form").value;
	const arossageValue = document.getElementById("arossage-form").value;
	const priceValue = document.getElementById("prix-unitaire-form").value;
	const quantiteValue = document.getElementById("quantity-stock-form").value.trim();
	
	const result = {
		id: generatedId,
		name: nameValue,
		exposition: expositionValue,
		price: Number(priceValue),
		url: urlValue,
		category: categoryValue,
		watering: arossageValue,
		quantity: Number(quantiteValue),
		scientificName: nomScientifiqueValue
	}
	if (!nameValue || !urlValue || !nomScientifiqueValue) {
		Swal.showValidationMessage("Please fill in both fields");
		return false;
	}

	if (!urlValue) {
		Swal.showValidationMessage("Please enter a valid URL");
		return false;
	}

	return result;
}

function displayCategoriesForm(categories) {
	console.log(selectFormCategories);
	selectFormCategories.innerHTML = `<option value="Toutes les catégories" selected disabled>Toutes les catégories</option>`;
	console.log(categories);
	categories.forEach(element => {
		selectFormCategories.innerHTML += createCategoriesOptions(element);
	});

}
