import { plants, cities } from "./api.js";
import { createCitiesOptions, createPlantsArticle, createOptions, createDomElement } from "./ui.js";
import { getPlantsFromLs, savePlantsToLs } from "./storage.js";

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
const selectFormArossage = document.getElementById("arossage-form");
const selectFormExposition = document.getElementById("exposition-form");
const searchInputPlants = document.getElementById("rechercher-une-plante");
const filterSelect = document.getElementById("filter-select");
const date = new Date();
const yyyy = date.getFullYear();
const mm = String(date.getMonth() + 1).padStart(2, "0");
const dd = String(date.getDate()).padStart(2, "0");
const format = `${dd}-${mm}-${yyyy} · Voici l’état de la pépinière aujourd’hui`;

export {
	displayDashboard, categories, displaySelectCountry, countryContainer, temperatureId, windSpeed, precipitation
	, conseilDarrosage, displaySelectCategories, displayInventairePlants, initialFunctions, ajouterUnePlante, dialogForm,
	addPlantForm, displayCategoriesForm, displayArossageForm, displayExpositionForm, arossage, exposition, deletePlant,
	plantsContainer, getPlantById, categorieSelect, searchInputPlants, filterSelect, sortPlant
};

function initialFunctions() {
	const savedPlantsRaw = localStorage.getItem("plants");

	if (savedPlantsRaw === null) {
		// First load: seed localStorage from JSON data fetched from plants.json
		savePlantsToLs(plants);
	} else {
		const savedPlants = getPlantsFromLs();
		if (Array.isArray(savedPlants)) {
			plants.splice(0, plants.length, ...savedPlants);
		}
	}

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
	critiques.textContent = `${countQuantity()} critique${countQuantity() > 1 ? "s" : ""}`;
	enStock.textContent = `${countStock()} en stock`;
	nombreDeCategorie.textContent = `${categories.length} catégorie${categories.length > 1 ? "s" : ""}`;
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
	countryContainer.innerHTML = `<option value="select your country" selected disabled>Choisir une ville</option>`;
	cities.forEach(element => {
		countryContainer.innerHTML += createCitiesOptions(element);
	});
}
function displaySelectCategories(categories) {
	categorieSelect.innerHTML = `<option value="Toutes les catégories" selected disabled>Toutes les catégories</option>`;
	// console.log(categories);
	categories.forEach(element => {
		categorieSelect.innerHTML += createOptions(element);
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

//         preConfirm: addPlantForm
//     });

//     if (!formValues) {
//         return false;
//     }
//     console.log(formValues);
//     console.log(`URL: ${formValues.url}`);
//     console.log(`Name: ${formValues.name}`);
// }
function addPlantForm(domElement) {

	const isValid = validatePlantForm(domElement);
	if (!isValid) {
		return isValid;
	}
	plants.unshift(domElement);
	savePlantsToLs(plants)
	return true;
}

function displayCategoriesForm(categories) {
	// console.log(selectFormCategories);
	selectFormCategories.innerHTML = `<option value="Toutes les catégories" selected disabled>Toutes les catégories</option>`;
	// console.log(categories);
	categories.forEach(element => {
		selectFormCategories.innerHTML += createOptions(element);
	});

}
function displayExpositionForm(exposition) {
	selectFormExposition.innerHTML = `<option value="Toutes les catégories" selected disabled>Toutes les exposition</option>`;
	exposition.forEach(element => {
		selectFormExposition.innerHTML += createOptions(element);
	});

}
function displayArossageForm(arossage) {
	selectFormArossage.innerHTML = `<option value="Toutes les catégories" selected disabled>Toutes les arossages</option>`;
	arossage.forEach(element => {
		selectFormArossage.innerHTML += createOptions(element);
	});

}
function getArossage() {
	let arossage = [];

	plants.forEach(element => {
		if (!arossage.includes(element.watering)) {
			arossage.push(element.watering);
		}
	});
	return arossage;
}
const arossage = getArossage();
function getExposition() {
	let exposition = [];

	plants.forEach(element => {
		if (!exposition.includes(element.exposition)) {
			exposition.push(element.exposition);
		}
	});
	return exposition;
}
const exposition = getExposition();


function validatePlantForm(domElement) {
	if (!domElement.name || !domElement.scientificName || !domElement.category || !domElement.exposition || !domElement.watering || !domElement.image) {
		return false;
	}
	const namePattern = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;
	const scientificNamePattern = /^[A-Za-zÀ-ÿ\s.-]{2,100}$/;
	const urlPattern = /^https?:\/\/.+/;


	if (!namePattern.test(domElement.name)) {
		return false;
	}
	if (!scientificNamePattern.test(domElement.scientificName)) {
		return false;
	}
	if (!urlPattern.test(domElement.image)) {
		return false;
	}
	if (isNaN(domElement.price) || domElement.price <= 0) {
		return false;
	}
	if (isNaN(domElement.quantity) || domElement.quantity < 0) {
		return false;
	}

	return true;
}

function deletePlant(deletedBtnId) {
	const updatedPlants = plants.filter((plant) => plant.id !== deletedBtnId);

	plants.splice(0, plants.length, ...updatedPlants);

	savePlantsToLs(plants);

	initialFunctions();
}
function getPlantById(id) {
	return plants.find((plant) => plant.id === id);
}

function sortPlant(searchingTri, sortedPlants) {
	if (searchingTri === "prix-croissant") {
		sortedPlants.sort((a, b) => a.price - b.price);
	}

	if (searchingTri === "prix-decroissant") {
		sortedPlants.sort((a, b) => b.price - a.price);
	}
	if (searchingTri === "quantity") {
		sortedPlants.sort((a, b) => a.quantity - b.quantity);
	}
	if (searchingTri === "name") {
		sortedPlants.sort((a, b) => a.name.localeCompare(b.name));
	}
	displayInventairePlants(sortedPlants);

}