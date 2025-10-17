document.addEventListener("DOMContentLoaded", () => {
  const cityinput = document.getElementById("city-input");
  const getweatherbtn = document.getElementById("get-weather-btn");
  const weatherinfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");
  const API_KEY = "00041de3e05f88af3d386cf74ed21f77"
  getweatherbtn.addEventListener("click", async () => {
    const city = cityinput.value.trim();

    if (!city) return;
    try {
      const weatherData = await fetchWeatherData(city)
      dispalyWeatherData(weatherData)
      
    } catch (error) {
      showError()
      
    }

  });
  async function fetchWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    const response = await fetch(url)
    console.log(typeof response);
    console.log("Response:",response);
    if(!response.ok){
      throw new Error("City Not Found!");
      
    }
    const data = await response.json()
    return data
    
    
  }
    function dispalyWeatherData(data) {
      console.log(data);
      const{name,main,weather} = data
      cityNameDisplay.textContent = name;
      weatherinfo.classList.remove("hidden")
      errorMessage.classList.add("hidden")
      temperatureDisplay.textContent=`Temepratur: ${main.temp}`
      descriptionDisplay.textContent=`Weather: ${weather[0].description}`
    }

    function showError() {
      weatherinfo.classList.remove("hidden");
      errorMessage.classList.remove("hidden");
    }
  });
