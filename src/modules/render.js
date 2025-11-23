//RENDER CURRENT DAY MAIN DATA
export function renderTodayMainData(
  icon,
  temperature,
  date,
  descripton,
  rainProb,
  cityName
) {
  let currentWeather = document.querySelector(".current-weather-icon");
  let currentTemp = document.querySelector(".current-temp");
  let currentDate = document.querySelector(".current-date");
  let currentDesc = document.querySelector(".current-weather-desc");
  let currentRainProb = document.querySelector(".current-rain-prob");
  let separator = document.querySelector(".separator");
  let currentCityNameContainer = document.querySelector(".city-name-container");
  let currentCityName = document.querySelector(".city-name");

  let getWeatherIcon = getIcon(icon);
  currentWeather.src = getWeatherIcon;
  currentWeather.alt = getWeatherIcon;

  currentTemp.textContent = temperature + " °F";

  currentDate.textContent = date;

  currentDesc.textContent = descripton;

  currentRainProb.textContent = `Rain - ${rainProb}%`;

  separator.style.borderTop = "0.5px solid #d6d7db";

  currentCityNameContainer.style.background =
    "linear-gradient(90deg, rgba(131, 58, 180, 1) 0%, rgba(253, 29, 29, 1) 50%, rgba(252, 176, 69, 1) 100%)";

  currentCityName.textContent = cityName;
}

//RENDER CURRENT DAY HIGHLIGHT DATA
let todayHighlightContainer = document.querySelector(".todays-highlight");

export function renderTodayHighlightData(
  uv,
  windspeed,
  sunrise,
  sunset,
  humidity,
  visibility
) {
  let currentUvContainer = document.createElement("div");
  let currentWindspeedContainer = document.createElement("div");
  let currentSunriseContainer = document.createElement("div");
  let currentSunsetContainer = document.createElement("div");
  let currentHumidityContainer = document.createElement("div");
  let currentVisibilityContainer = document.createElement("div");

  let uvHeader = document.createElement("h3");
  uvHeader.textContent = "UV Index";
  let uvValue = document.createElement("p");
  uvValue.textContent = uv;
  currentUvContainer.append(uvHeader, uvValue);

  let windspeedHeader = document.createElement("h3");
  windspeedHeader.textContent = "Wind Status";
  let windspeedValue = document.createElement("p");
  windspeedValue.textContent = windspeed + " km/h";
  currentWindspeedContainer.append(windspeedHeader, windspeedValue);

  let sunriseHeader = document.createElement("h3");
  sunriseHeader.textContent = "Sunrise";
  let sunriseValue = document.createElement("p");
  sunriseValue.textContent = sunrise;
  currentSunriseContainer.append(sunriseHeader, sunriseValue);

  let sunsetHeader = document.createElement("h3");
  sunsetHeader.textContent = "Sunset";
  let sunsetValue = document.createElement("p");
  sunsetValue.textContent = sunset;
  currentSunsetContainer.append(sunsetHeader, sunsetValue);

  let humidityHeader = document.createElement("h3");
  humidityHeader.textContent = "Humidity level";
  let humidityValue = document.createElement("p");
  humidityValue.textContent = humidity + "%";
  currentHumidityContainer.append(humidityHeader, humidityValue);

  let visibilityHeader = document.createElement("h3");
  visibilityHeader.textContent = "Visibility";
  let visibilityValue = document.createElement("p");
  visibilityValue.textContent = visibility + " km/h";
  currentVisibilityContainer.append(visibilityHeader, visibilityValue);

  todayHighlightContainer.append(
    currentUvContainer,
    currentWindspeedContainer,
    currentSunriseContainer,
    currentSunsetContainer,
    currentHumidityContainer,
    currentVisibilityContainer
  );

  for (let childItem of todayHighlightContainer.children) {
    childItem.classList.add("highlight-child");
  }
}

//RENDER WEEK OVERALL WEATHER DATA
let weekDayContainer = document.querySelector(".week-weather");

export function renderWeekData(date, icon, maxTemp, minTemp, i) {
  let weekDayItemContainer = document.createElement("div");
  weekDayItemContainer.classList.add("week-day-item-container");

  let weekDay = document.createElement("h4");
  weekDay.textContent = date;

  let getWeatherIcon = getIcon(icon);
  let weekDayIcon = document.createElement("img");
  weekDayIcon.src = getWeatherIcon;
  weekDayIcon.style.height = "20px";
  weekDayIcon.style.width = "20px";

  let tempContainer = document.createElement("div");
  let avgTemp = document.createElement("p");
  avgTemp.classList.add(`max-temp-${i}`);
  avgTemp.textContent = maxTemp + "°";

  let minimumTemp = document.createElement("p");
  minimumTemp.classList.add(`min-temp-${i}`);
  minimumTemp.textContent = minTemp + "°";

  tempContainer.append(avgTemp, minimumTemp);
  weekDayItemContainer.append(weekDay, weekDayIcon, tempContainer);
  weekDayContainer.append(weekDayItemContainer);
}

//WEATHER ICONS
let icons = require.context("../assets/weatherIcons", false, /\.svg$/);

function getIcon(icon) {
  let weatherIcons = {
    "clear-day": "clear-day.svg",
    "clear-night": "clear-night.svg",
    cloudy: "cloudy.svg",
    fog: "fog.svg",
    hail: "hail.svg",
    "partly-cloudy-day": "partly-cloudy-day.svg",
    "partly-cloudy-night": "partly-cloudy-night.svg",
    "rain-snow-showers-day": "rain-snow-showers-day.svg",
    "rain-snow-showers-night": "rain-snow-showers-night.svg",
    "rain-snow": "rain-snow.svg",
    rain: "rain.svg",
    "showers-day": "showers-day.svg",
    "showers-night": "showers-night.svg",
    sleet: "sleet.svg",
    "snow-showers-day": "snow-showers-day.svg",
    "snow-showers-night": "snow-showers-night.svg",
    snow: "snow.svg",
    "thunder-rain": "thunder-rain.svg",
    "thunder-showers-day": "thunder-showers-day.svg",
    "thunder-showers-night": "thunder-showers-night.svg",
    thunder: "thunder.svg",
    wind: "wind.svg",
  };

  let fileName = weatherIcons[icon];
  return icons(`./${fileName}`);
}

//CLEAR CONTAINERS
export function clearContainers() {
  let weekDayContainer = document.querySelector(".week-weather");
  weekDayContainer.replaceChildren();

  let todayHighlightContainer = document.querySelector(".todays-highlight");
  todayHighlightContainer.replaceChildren();
}

//CONVERT TO C
export function renderCurrentTempC(todayTemp) {
  let currentTemp = document.querySelector(".current-temp");
  currentTemp.textContent =
    Math.round((todayTemp - 32) * (5 / 9) * 10) / 10 + " °C";
}

export function renderWeekTempC(maxTemp, minTemp, i) {
  let avgTemp = document.querySelector(`.max-temp-${i}`);
  avgTemp.textContent = Math.round((maxTemp - 32) * (5 / 9) * 10) / 10 + "°";

  let minimumTemp = document.querySelector(`.min-temp-${i}`);
  minimumTemp.textContent =
    Math.round((minTemp - 32) * (5 / 9) * 10) / 10 + "°";
}

//CONVERT TO F
export function renderCurrentTempF(todayTemp) {
  let currentTemp = document.querySelector(".current-temp");
  currentTemp.textContent = todayTemp + " °F";
}

export function renderWeekTempF(maxWeekTemp, minWeekTemp, i) {
  let avgTemp = document.querySelector(`.max-temp-${i}`);
  avgTemp.textContent = maxWeekTemp + "°";

  let minimumTemp = document.querySelector(`.min-temp-${i}`);
  minimumTemp.textContent = minWeekTemp + "°";
}
