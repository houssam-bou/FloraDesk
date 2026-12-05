import { cities, getWeatherData, plants } from "./api.js";
import {
    countryContainer, temperatureId, windSpeed, precipitation, conseilDarrosage, categories, initialFunctions,
    ajouterUnePlante, dialogForm, addPlantForm, displayCategoriesForm, displayInventairePlants,
    displayArossageForm, displayExpositionForm, arossage, exposition
} from "./script.js";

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

    dialogForm.querySelector('form').reset();
    console.log("Return value:", dialogForm.returnValue);

    if (dialogForm.returnValue === "save") {
        await Swal.fire({
            title: "Tu es sûr de Ajouter la plante?",
            text: "Vous ne pourrez pas revenir en arrière !",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Oui,"
        }).then((result) => {
            if (result.isConfirmed) {
                console.log("confirmed");

                Swal.fire({
                    title: "Status",
                    text: "vous ajoutez une nouvelle plante",
                    icon: "success"
                })
                plants.unshift(addPlantForm());
                initialFunctions();

            }
            else if (result.isDismissed) {
                console.log("dimissed");
                return false;
            }
        })
    };
    console.log(plants);
    console.log(addPlantForm());
})