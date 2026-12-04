import { cities, getWeatherData, plants } from "./api.js";
import {
    countryContainer, temperatureId, windSpeed, precipitation, conseilDarrosage, categories, init,
    ajouterUnePlante, dialogForm, verifyPlantForm,displayCategoriesForm,
    displayInventairePlants
} from "./script.js";

init();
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
});

dialogForm.addEventListener('close', (event) => {

    console.log('Dialog closed :', dialogForm.returnValue);

    plants.push(verifyPlantForm());
    // displayInventairePlants(plants);
    console.log(plants);
    console.log(verifyPlantForm());
});
