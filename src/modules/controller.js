import { renderTodayMainData } from "./render.js";
import { renderTodayHighlightData } from "./render.js";
import { renderWeekData } from "./render.js";
import { format } from "date-fns";
import { renderCurrentTempC } from "./render.js";
import { renderWeekTempC } from "./render.js";
import { renderCurrentTempF } from "./render.js";
import { renderWeekTempF } from "./render.js";

//FETCH WEATHER DATA
export async function fetchDataApi(city) {
  let apiKey = "QQ32U22LP3X9ABXTBGSABBX8W";
  const fetchData = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}/next7days?unitGroup=us&key=${apiKey}&contentType=json`
  );
  const getFetchedData = await fetchData.json();
  return getFetchedData;
}

export function getCityData(cityPromise) {
  cityPromise
    .then((cityObj) => {
      let getCityName = cityObj.address;
      let getCityTime = cityObj.timezone;
      let getCurrentDay = cityObj.days[0];
      let getWeekArray = cityObj.days;

      getTodayMainData(getCurrentDay, getCityTime, getCityName);
      getTodayHighlightData(getCurrentDay);
      getWeekData(getWeekArray);
    })
    .catch(() => alert("The City doesn't exist"));
}

export function getCityTempData(cityPromise, unit) {
  cityPromise.then((cityObj) => {
    let getCurrentDayTemp = cityObj.days[0].temp;
    let getWeekArray = cityObj.days;

    if (unit === "C") {
      renderCurrentTempC(getCurrentDayTemp);

      getWeekArray.forEach((day, i) => {
        let dayMaxTemp = day.tempmax;
        let dayMinTemp = day.tempmin;

        renderWeekTempC(dayMaxTemp, dayMinTemp, i);
      });
    } else {
      renderCurrentTempF(getCurrentDayTemp);

      getWeekArray.forEach((day, i) => {
        let dayMaxTemp = day.tempmax;
        let dayMinTemp = day.tempmin;

        renderWeekTempF(dayMaxTemp, dayMinTemp, i);
      });
    }
  });
}

//GET CURRENT DAY MAIN DATA
function getTodayMainData(today, timezone, cityName) {
  let todayIcon = today.icon;
  let todayTemp = today.temp;
  let todayDate = formatTodayDate(today.datetime, timezone);
  let todayDesc = today.description;
  let todayPrecipProb = today.precipprob;
  let todayCityName = cityName;

  renderTodayMainData(
    todayIcon,
    todayTemp,
    todayDate,
    todayDesc,
    todayPrecipProb,
    todayCityName
  );
}

//GET CURRENT DAY HIGHLIGHT DATA
function getTodayHighlightData(today) {
  let todayUvIndex = today.uvindex;
  let todayWindStatus = today.windspeed;
  let todaySunrise = today.sunrise;
  let todaySunset = today.sunset;
  let todayHumidity = today.humidity;
  let todayVisibility = today.visibility;

  renderTodayHighlightData(
    todayUvIndex,
    todayWindStatus,
    todaySunrise,
    todaySunset,
    todayHumidity,
    todayVisibility
  );
}

//GET WEEK OVERALL WEATHER DATA
function getWeekData(week) {
  week.forEach((day, i) => {
    let dayDate = formatWeekDate(day.datetime);
    let dayIcon = day.icon;
    let dayMaxTemp = day.tempmax;
    let dayMinTemp = day.tempmin;

    renderWeekData(dayDate, dayIcon, dayMaxTemp, dayMinTemp, i);
  });
}

//FORMAT DAY/WEEK DATE
function formatTodayDate(date, timezone) {
  let splitDateArray = date.split("-");
  let year = splitDateArray[0];
  let month = splitDateArray[1] - 1;
  let day = splitDateArray[2];
  const cityTime = new Date().toLocaleTimeString("en-GB", {
    timeZone: `${timezone}`,
    hour: "2-digit",
    minute: "2-digit",
  });

  return format(new Date(year, month, day), `EEEE do, ${cityTime}`);
}

function formatWeekDate(date) {
  let splitDateArray = date.split("-");
  let year = splitDateArray[0];
  let month = splitDateArray[1] - 1;
  let day = splitDateArray[2];

  return format(new Date(year, month, day), "EEE");
}
