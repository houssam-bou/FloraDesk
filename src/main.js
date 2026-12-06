import { cities, getWeatherData, plants } from "./api.js";
import {
    countryContainer, temperatureId, windSpeed, precipitation, conseilDarrosage, categories, initialFunctions,
    ajouterUnePlante, dialogForm, addPlantForm, displayCategoriesForm, displayInventairePlants,
    displayArossageForm, displayExpositionForm, arossage, exposition, deletePlant, plantsContainer,
    getPlantById, categorieSelect, searchInputPlants, filterSelect, sortPlant
} from "./script.js";
import { createDomElement, fillPlantForm } from "./ui.js";


initialFunctions();
countryContainer.addEventListener("change", async (event) => {
    const targetCity = event.target.value;
    let latitude = 0;
    let longitude = 0;
    let temperature = 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m';
    console.log(targetCity);
    cities.forEach(element => {
        if (element.city == targetCity) {
            latitude = element.lat;
            longitude = element.lng;
        }

    });
    // console.log(latitude);
    // console.log(longitude);
    const result = await getWeatherData(latitude, longitude, temperature);
    const temperatureValue = `${result.current.temperature_2m}°`;
    const windSpeedValue = `la vitesse du vent : ${result.current.wind_speed_10m} km/h`;
    const precipitationValue = `Précipitations : ${result.current.precipitation} %`;

    temperatureId.textContent = temperatureValue;
    windSpeed.textContent = windSpeedValue;
    precipitation.textContent = precipitationValue;
    (precipitationValue <= 5) ? conseilDarrosage.textContent = "Risque de pluie : arrosez normalement " : conseilDarrosage.textContent = "Risque de pluie : arrosage réduit";
    console.log(result);
});

ajouterUnePlante.addEventListener('click', (event) => {
    dialogForm.showModal();
    displayCategoriesForm(categories);
    displayArossageForm(arossage);
    displayExpositionForm(exposition);
});


dialogForm.addEventListener('close', async (event) => {

    console.log("Return value:", dialogForm.returnValue);

    if (dialogForm.returnValue === "save") {
        const domElement = createDomElement();
        console.log(domElement);

        const confirmation = await Swal.fire({
            title: "Tu es sûr de Ajouter la plante?",
            text: "Vous ne pourrez pas revenir en arrière !",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Oui,"
        })

        if (confirmation.isConfirmed) {
            console.log("confirmed");

            const addedPlants = addPlantForm(domElement);
            if (addedPlants == true) {
                Swal.fire({
                    title: "Status",
                    text: "vous ajoutez une nouvelle plante",
                    icon: "success"
                })

                initialFunctions();
            } else {
                Swal.fire({
                    title: "Erreur",
                    text: "Veuillez remplir tous les champs correctement.",
                    icon: "error"
                });
            }
        }

    }
    dialogForm.querySelector('form').reset();
    console.log(plants);
});
plantsContainer.addEventListener("click", (event) => {
    const targetBtn = event.target.closest("#delete-button");
    console.log(targetBtn);

    if (!targetBtn) {
        return;
    }
    const deletedBtnId = targetBtn.getAttribute("data-id");

    deletePlant(deletedBtnId);
});
plantsContainer.addEventListener("click", (event) => {

    const targetModifyBtn = event.target.closest("#modifier-button");

    console.log(targetModifyBtn);

    if (!targetModifyBtn) {
        return;
    }

    const id = targetModifyBtn.getAttribute("data-id");
    const selectedPlant = getPlantById(id);
    console.log(selectedPlant);

    displayCategoriesForm(categories);
    displayArossageForm(arossage);
    displayExpositionForm(exposition);

    fillPlantForm(selectedPlant);

    dialogForm.showModal();
});

categorieSelect.addEventListener("change", (event) => {
    const selectedCategory = event.target.value;

    const filteredPlants = selectedCategory === "Toutes les catégories" ? plants
        : plants.filter(plant => plant.category === selectedCategory);

    displayInventairePlants(filteredPlants);
});
searchInputPlants.addEventListener("input", (event) => {
    const searchingPlants = event.target.value;

    const filteredPlants = plants.filter(plant =>
        plant.name.toLowerCase().includes(searchingPlants)
    )

    displayInventairePlants(filteredPlants);
})

filterSelect.addEventListener("change", (event) => {
    console.log(event.target);
    const searchingTri = event.target.value;
    let sortedPlants = [...plants];
    sortPlant(searchingTri, sortedPlants)
})