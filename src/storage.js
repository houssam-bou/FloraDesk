export {savePlants, getPlants}


function savePlants(plants) {
    localStorage.setItem("plants", JSON.stringify(plants));
}

function getPlants() {
    return JSON.parse(localStorage.getItem("plants")) || [];
}