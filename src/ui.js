export {createCitiesOptions}

function createCitiesOptions(element) {
    return `
    <option value="${element.admin_name}" >${element.city}</option>
    `
}