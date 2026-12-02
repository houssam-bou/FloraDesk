export {createCitiesOptions, createCategoriesOptions}

function createCitiesOptions(element) {
    return `
    <option value="${element.city}" >${element.city}</option>
    `
}
function createCategoriesOptions(element) {
    return `
    <option value="${element}" >${element}</option>
    `
}