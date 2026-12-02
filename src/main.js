import { cities, plants } from "./api.js";
import { displayDashboard , displaySelectCountry, countryContainer} from "./script.js";
displayDashboard();
displaySelectCountry();

countryContainer.addEventListener("change", (event) =>{
    const targetCity = event.target.value;
    let latitude = 0;
    let longitude = 0;
    console.log(targetCity);
    cities.forEach(element => {
        if (element.city == targetCity){
            latitude = element.lat;
            longitude = element.lng;
        }
        
    });
    console.log(latitude);
    console.log(longitude);
    
})