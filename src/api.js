const jsonUrl = "../data/plants.json";


export { plants} 


async function getDataFromJson() {
    const response = await axios.get(jsonUrl);
    console.log(response.status);
    let data = response.data.plants;
    return data;
}
let plants = await getDataFromJson();

