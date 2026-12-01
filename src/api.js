const plantsJsonUrl = "../data/plants.json";
const citiesJsonUrl = "../data/cities.json";


export { plants , cities}


async function getPlantsData() {
    const response = await axios.get(plantsJsonUrl);
    console.log(response.status);
    let data = response.data.plants;
    return data;
}
const plants = await getPlantsData();

async function getCitiesData() {
    const response = await axios.get(citiesJsonUrl);
    console.log(response.status);
    let data = response.data;
    return data;
}
const cities = await getCitiesData();
