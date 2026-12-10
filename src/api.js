const plantsJsonUrl = "/data/plants.json";
const citiesJsonUrl = "/data/cities.json";
const openMeteoUrl = "https://api.open-meteo.com/v1/forecast";


export { plants, cities, getWeatherData }


async function getPlantsData() {
    try {
        const response = await axios.get(plantsJsonUrl);
        console.log(response.status);
        return response.data.plants;
    } catch (error) {
        console.error("Error fetching plants:", error);

        Swal.fire({
            icon: "error",
            title: `there is an error ${error}`,
            text: "Failed to load plants. Please try again!",
            confirmButtonText: "OK"
        });
        return [];
    }
}
const plants = await getPlantsData();

async function getCitiesData() {
    try {
        const response = await axios.get(citiesJsonUrl);
        console.log(response.status);
        return response.data;
    } catch (error) {

        Swal.fire({
            icon: "error",
            title: `there is an error ...${error}`,
            text: "Failed to load cities. Please try again!",
            confirmButtonText: "OK"
        });
        return [];
    }
}
const cities = await getCitiesData();

async function getWeatherData(latitude, longitude, temperature) {
    try {
        const response = await axios.get(openMeteoUrl, {
            params: {
                latitude: latitude,
                longitude: longitude,
                current: temperature
            }
        });

        console.log(response.status);

        return response.data;
    } catch (error) {

        Swal.fire({
            icon: "error",
            title: `there is an error ${error}`,
            text: "Failed to load weather data. Please try again!",
            confirmButtonText: "OK"
        });

    }
}
