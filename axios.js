const axios = require('axios'); 
const API_KEY = "1aa3b3a2a30479c44d2b14e77bed9a07";
const BASE_URL = "http://api.openweathermap.org/data/2.5/weather?appid=" + API_KEY + "&q=";

function getWeatherData(city, callback) {
    const url = BASE_URL + city;
    
    axios.get(url)
        .then((res) => callback(null, res.data))
        .catch((error) => callback(error, null));
}


function printWeatherData(city) {
    getWeatherData(city, (error, data) => {
        if (error) {
            console.error("Error fetching weather data:", error);
            return;
        }
        
   
        const description = data.weather[0].description;
        const temperature = data.main.temp;
        const humidity = data.main.humidity;
        
  
        console.log("\nWeather Informations:");
        console.log("Description:", description);
        console.log("Temperature:", temperature, "°C");
        console.log("Humidity:", humidity, "%");
    });
}

// Call the function
printWeatherData("Sousse");