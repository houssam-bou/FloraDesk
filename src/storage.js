
export {savePlantsToLs, getPlantsFromLs}


function savePlantsToLs(plants) {
    localStorage.setItem("plants", JSON.stringify(plants));
}

function getPlantsFromLs() {
    return JSON.parse(localStorage.getItem("plants")) || [];
}