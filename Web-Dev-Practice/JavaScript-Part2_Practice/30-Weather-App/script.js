let options= document.querySelector(".dropdown");
let getWeatherBtn = document.getElementById("get-weather-btn");
let screen = document.getElementById("screen");


let getWeather = async (city) => {
  try {
    const res = await fetch(`https://weather-proxy.freecodecamp.rocks/api/city/${city}`);
    if (!res.ok) {
    throw new Error("Failed to fetch weather");
   }
    const data = await res.json();
    return data;
  } catch (err) {
    console.error(err);
    alert("Something went wrong, please try again later");
  }
};

let showWeather = async (city) => {
  const data = await getWeather(city);
  if (!data) return;
  let main = data.main;
   screen.innerHTML= `<h2 id="location">${data.name ?? "N/A"}</h2>

<div class="row temp-row">
  <p id="main-temperature">${main.temp ?? "N/A"}&deg; C</p>
  <div class="weather-condition">
    <img id="weather-icon" src="${data.weather[0].icon ?? "N/A"}" alt="weather icon">
    <span id="weather-main">${data.weather[0].main ?? "N/A"}</span>
  </div>
</div>

<hr id="line">

<div class="row">
  <p id="humidity">Humidity: ${main.humidity ?? "N/A"}%</p>
  <p id="feels-like">Feels Like: ${main.feels_like ?? "N/A"}&deg; C</p>
</div>

<div class="row">
  <div id="wind-and-gust">
    <p id="wind">Wind: ${data.wind.speed ?? "N/A"} m/s</p>
    <p id="wind-gust">Gusts: ${data.wind.gust ?? "N/A"} m/s</p>
  </div>
  <div class="compass">
    <div class="arrow" style="transform: rotate(${data.wind.deg}deg)">&#8593;</div>
  </div>
</div>
  `
};

getWeatherBtn.addEventListener("click", ()=>{
  let selectedLocation = options.value;
  if(selectedLocation ===""){
    alert('Please select any location from dropdow')
  }
  else{

  showWeather(selectedLocation);
  }
})