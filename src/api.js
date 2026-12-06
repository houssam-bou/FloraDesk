const plantsJsonUrl = "../data/plants.json";
const citiesJsonUrl = "../data/cities.json";
let openMeteoUrl = "https://api.open-meteo.com/v1/forecast";


export { plants, cities, getWeatherData }


async function getPlantsData() {
    const response = await axios.get(plantsJsonUrl);
    console.log(response.status);
    return response.data.plants;
}
const plants = await getPlantsData();

async function getCitiesData() {
    const response = await axios.get(citiesJsonUrl);
    console.log(response.status);
    return response.data;
}
const cities = await getCitiesData();

async function getWeatherData(latitude, longitude, temperature) {
    const response = await axios.get(openMeteoUrl, {
        params: {
            latitude: latitude,
            longitude: longitude,
            current: temperature
        }
    });

    console.log(response.status);

    return response.data;
}
