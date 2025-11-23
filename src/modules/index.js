import "../style.css";
import whiteCrosshairSvg from "../assets/crosshair-svgrepo-com-white.svg";
import blackCrosshairSvg from "../assets/crosshair-svgrepo-com.svg";
import { fetchDataApi } from "./controller.js";
import { getCityData } from "./controller.js";
import { getCityTempData } from "./controller.js";
import { clearContainers } from "./render.js";

const searchCityInput = document.querySelector("#search-city-input");
const searchCityBtn = document.querySelector(".search-city-btn");
let flag;

searchCityBtn.addEventListener("click", () => {
  clearContainers();

  const tempUnitChangeBtn = document.querySelector(".temp-unit-switch");
  tempUnitChangeBtn.textContent = "°F";

  let getCityName = searchCityInput.value;

  flag = getCityName;

  if (getCityName !== "") {
    const cityPromise = fetchDataApi(getCityName);
    getCityData(cityPromise);
  } else {
    alert("Search for a place");
  }
});

searchCityBtn.addEventListener("mouseenter", () => {
  let searchSvg = document.querySelector(".search-svg");
  searchSvg.src = whiteCrosshairSvg;
});

searchCityBtn.addEventListener("mouseleave", () => {
  let searchSvg = document.querySelector(".search-svg");
  searchSvg.src = blackCrosshairSvg;
});

//TEMP UNIT SWITCH
const tempUnitChangeBtn = document.querySelector(".temp-unit-switch");

tempUnitChangeBtn.addEventListener("click", () => {
  let getCityName = flag;

  if (getCityName !== "") {
    const cityPromise = fetchDataApi(getCityName);

    if (tempUnitChangeBtn.textContent === "°F") {
      tempUnitChangeBtn.textContent = "°C";
      getCityTempData(cityPromise, "C");
    } else {
      tempUnitChangeBtn.textContent = "°F";
      getCityTempData(cityPromise, "F");
    }
  } else {
    alert("Search for a place first");
  }
});
