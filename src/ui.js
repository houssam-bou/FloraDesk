export {createCitiesOptions}

function createCitiesOptions(element) {
    return `
    <option value="${element.city}" >${element.city}</option>
    `
}