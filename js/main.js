"use strict";

//variables file
//-------------------------------------------------------------------
// variable sidebar
const dashboardItem = document.getElementById("dashboard-item");
const holidaysItem = document.getElementById("holidays-item");
const eventsItem = document.getElementById("events-item");
const weatherItem = document.getElementById("weather-item");
const weekendItem = document.getElementById("weekend-item");
const currencyItem = document.getElementById("currency-item");
const sunItem = document.getElementById("sun-item");
const planItem = document.getElementById("planItem");

//----------------------------------------------------------//
//main-content
//section dashboard
const dashboardView = document.getElementById("dashboard-view");
// section holidays
const holidaysView = document.getElementById("holidays-view");
// section events
const eventsView = document.getElementById("events-view");
// section weather
const weatherView = document.getElementById("weather-view");
// section weekends
const weekendsView = document.getElementById("long-weekends-view");
// section currency
const currencyView = document.getElementById("currency-view");
// section sun times
const sunView = document.getElementById("sun-times-view");
// section my plan
const planView = document.getElementById("my-plans-view");

//---------------------------------------------------------------------//
//header section
const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");

//--------------------------------------------------------------//
const selectCountry = document.getElementById("global-country");

// btn explore event
const btnExplore = document.getElementById("global-search-btn");

// show this info country
const selectedInfo = document.getElementById("selected-destination");

// deleted this
const clearSelect = document.getElementById("clear-selection-btn");

const sectionCard = document.getElementById("dashboard-country-info-section");

const noInfo = document.getElementById("no-info");
const flag = document.getElementById("selected-country-flag");

const countryNameSelect = document.getElementById("selected-country-name");

const yearSelect = document.getElementById("global-year");
const name = document.getElementById("nameCountry");
const cardEvent = document.getElementById("events-contents");

//----------------------------------------------------//
//==================//
//Holidays
const holidayContent = document.getElementById("holidays-content");

//==================//
const eventsCard = document.getElementById("events-content");

//===========================//
//weekend section
const weekEndCard = document.getElementById("view-header-card");
const lwContent = document.getElementById("lw-content");

//=============================//
//currency
const currencyCard = document.getElementById("currency-converter-card");

const amountInput = document.getElementById("currency-amount");
const fromCurrency = document.getElementById("currency-from");
const toCurrency = document.getElementById("currency-to");
const convertBtn = document.getElementById("convert-btn");
const swapBtn = document.getElementById("swap-currencies-btn");
//=================================================================================

function hideAllViews() {
  dashboardView.classList.remove("active");
  holidaysView.classList.remove("active");
  eventsView.classList.remove("active");
  weatherView.classList.remove("active");
  weekendsView.classList.remove("active");
  currencyView.classList.remove("active");
  sunView.classList.remove("active");
  planView.classList.remove("active");
}

holidaysItem.addEventListener("click", function () {
  hideAllViews();
  holidaysView.classList.add("active");
  window.location.hash = "holidays";
});
dashboardItem.addEventListener("click", function () {
  hideAllViews();
  dashboardView.classList.add("active");
  window.location.hash = "dashboard";
});
eventsItem.addEventListener("click", function () {
  hideAllViews();
  eventsView.classList.add("active");
  window.location.hash = "events";
});
weatherItem.addEventListener("click", function () {
  hideAllViews();
  weatherView.classList.add("active");
  window.location.hash = "weather";
});
weekendItem.addEventListener("click", function () {
  hideAllViews();
  weekendsView.classList.add("active");
  window.location.hash = "weekends";
});
currencyItem.addEventListener("click", function () {
  hideAllViews();
  currencyView.classList.add("active");
  window.location.hash = "currency";
});
sunItem.addEventListener("click", function () {
  hideAllViews();
  sunView.classList.add("active");
  window.location.hash = "suntime";
});
planItem.addEventListener("click", function () {
  hideAllViews();
  planView.classList.add("active");
  window.location.hash = "plan";
});

//===============================================================
function getCountry() {

  const infoFlag = document.getElementById("dashboard-country-flag");
  const countryName = selectCountry.options[selectCountry.selectedIndex].text;
  const countryCode = selectCountry.value.toLowerCase();
  flag.src = `https://flagcdn.com/w80/${countryCode}.png`;
  document.getElementById("selected-country-name").textContent = countryName;
  document.getElementById("selected-city-name").textContent = countryCode;
  document.getElementById("dashboard-country-flg").textContent= flag.src;
}
//====================================================
// data information about country
// api data information
// event button explore event
btnExplore.addEventListener("click", function () {


  const year = yearSelect.value;
  const countryName = selectCountry.options[selectCountry.selectedIndex].text;
  document.getElementById("nameCountry").textContent = countryName;
  selectedInfo.classList.remove("hidden");
  sectionCard.classList.remove("hidden");
  getCountry();
  getHolidays();
  eventsData();
  getWeekend();
  loadCurrencies();
  getWeather();
  getCountryInfo(countryName);
  displayPlans();
});


// clear btn
clearSelect.addEventListener("click", function () {
  selectedInfo.classList.add("hidden");
});

document.getElementById("capital").textContent =
  country.capital?.[0];

document.getElementById("population").textContent =
  country.population.toLocaleString();

document.getElementById("country-area").textContent =
  `${country.area.toLocaleString()} km²`;

document.getElementById("continent").textContent =
  country.continents[0];

document.getElementById("calling-code").textContent =
  `${country.idd.root}${country.idd.suffixes[0]}`;

document.getElementById("driving-side").textContent =
  country.car.side;

document.getElementById("week-start").textContent =
  country.startOfWeek;
console.log("hello");
//================================================================================
//ApI data country
async function displayCountry() {
  var response = await fetch("https://date.nager.at/api/v3/AvailableCountries");
  var mydata = await response.json();
  console.log(mydata);
  country(mydata);
}
displayCountry();
// function data country display in select
function country(data) {
  let box = "";
  for (let i = 0; i < data.length; i++) {
    box += `
<option value="${data[i].countryCode}">
    ${data[i].name}
</option>
`;
  }
  document.getElementById("global-country").innerHTML = box;
};
//

//========================================================
//holidays
//Api Holidays
async function getHolidays() {
  const countryCode = selectCountry.value;
  const year = yearSelect.value;
  var response = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`,
  );
  var data = await response.json();
  cardsHoliday(data);
}

//display cards holiday
function cardsHoliday(data) {
  let boxHoliday = "";

  data.forEach(function (holiday) {
    const date = new Date(holiday.date);

    const day = date.getDate();

    const month = date.toLocaleString("en-US", {
      month: "short",
    });

    const weekDay = date.toLocaleString("en-US", {
      weekday: "long",
    });

    boxHoliday += `
        <div class="holiday-card">

            <div class="holiday-card-header">
                <div class="holiday-date-box">
                    <span class="day">${day}</span>
                    <span class="month">${month}</span>
                </div>

                <button class="holiday-action-btn">
                    <i class="fa-regular fa-heart" id="heart" ></i>
                </button>
            </div>

            <h3>${holiday.localName}</h3>

            <p class="holiday-name">${holiday.name}</p>

            <div class="holiday-card-footer">
                <span class="holiday-day-badge">
                    <i class="fa-regular fa-calendar"></i>
                    ${weekDay}
                </span>

                <span class="holiday-type-badge">
                    ${holiday.types[0]}
                </span>
            </div>

        </div>
        `;
  });
 const heart = document.getElementById("heart");
 heart.addEventListener("click", function () {

 });
  document.getElementById("holidays-content").innerHTML = boxHoliday;
}
//====================================================
//events section
//Api data Events
async function eventsData() {
  const countryCode = selectCountry.value;

  let response = await fetch(
    `https://app.ticketmaster.com/discovery/v2/events.json?apikey=HrFGaIJimIGWQuyYDvowBFgcaiL8kLOE&countryCode=${countryCode}`,
  );
  let data = await response.json();
  console.log(data);
  const events = data._embedded?.events || [];
  cardsEvents(events);
}

function cardsEvents(events) {
  let boxEvent = "";

  events.forEach((event) => {
    const image = event.images?.[0]?.url;
    const date = event.dates?.start?.localDate;
    const time = event.dates?.start?.localTime;
    const venue = event._embedded?.venues?.[0];

    boxEvent += `
      <div class="event-card">
        <div class="event-card-image">
          <img src="${image}" alt="${event.name}" />

          <span class="event-card-category">
            ${event.classifications?.[0]?.segment?.name || "Event"}
          </span>
        </div>

        <div class="event-card-body">
          <h3>${event.name}</h3>

          <div class="event-card-info">
            <div>
              <i class="fa-regular fa-calendar"></i>
              ${date || "No date"} ${time ? "at " + time : ""}
            </div>

            <div>
              <i class="fa-solid fa-location-dot"></i>
              ${venue?.name || "No venue"}, ${venue?.city?.name || ""}
            </div>
          </div>
        </div>
      </div>
    `;
  });

  document.getElementById("events-content").innerHTML = boxEvent;
}

//=======================================================
//Api Weather

//==================================//
//Weekend section
async function getWeekend() {
  const year = yearSelect.value;
  const countryCode = selectCountry.value;

  const response = await fetch(
    `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`,
  );

  var data = await response.json();

  console.log(data);
  displayLongWeekends(data);
}

function displayLongWeekends(data) {
  let box = "";

  data.forEach((weekend, index) => {
    const start = new Date(weekend.startDate);
    const end = new Date(weekend.endDate);

    const startMonth = start.toLocaleString("en-US", { month: "short" });
    const endMonth = end.toLocaleString("en-US", { month: "short" });

    const message = weekend.needBridgeDay
      ? "Requires taking a bridge day off"
      : "No extra days off needed!";

    const className = weekend.needBridgeDay ? "warning" : "success";

    const icon = weekend.needBridgeDay ? "fa-info-circle" : "fa-check-circle";

    box += `
      <div class="lw-card">

        <div class="lw-card-header">

          <span class="lw-badge">
            <i class="fa-solid fa-calendar-days"></i>
            ${weekend.dayCount} Days
          </span>

          <button class="holiday-action-btn" id="btn-heart'>
            <i class="fa-regular fa-heart"></i>
          </button>

        </div>

        <h3>Long Weekend #${index + 1}</h3>

        <div class="lw-dates">
          <i class="fa-regular fa-calendar"></i>
          ${startMonth} ${start.getDate()} - ${endMonth} ${end.getDate()}, ${start.getFullYear()}
        </div>

        <div class="lw-info-box ${className}">
          <i class="fa-solid ${icon}"></i>
          ${message}
        </div>

      </div>
    `;
  });
  document.getElementById("lw-content").innerHTML = box;
}

//===========
async function loadCurrencies() {
  const res = await fetch(
    "https://v6.exchangerate-api.com/v6/843423329ce16689f3eb3dbb/latest/USD",
  );

  const data = await res.json();

  const rates = data.conversion_rates;

  let options = "";

  for (let code in rates) {
    options += `<option value="${code}">${code}</option>`;
  }

  document.getElementById("currency-from").innerHTML = options;
  document.getElementById("currency-to").innerHTML = options;

  document.getElementById("currency-from").value = "USD";
  document.getElementById("currency-to").value = "EGP";
}
async function convertCurrency() {
  const amount = document.getElementById("currency-amount").value;
  const from = document.getElementById("currency-from").value;
  const to = document.getElementById("currency-to").value;

  const res = await fetch(
    `https://v6.exchangerate-api.com/v6/843423329ce16689f3eb3dbb/pair/${from}/${to}/${amount}`,
  );

  const data = await res.json();

  document.querySelector(".conversion-from .amount").textContent = amount;
  document.querySelector(".conversion-from .currency-code").textContent = from;

  document.querySelector(".conversion-to .amount").textContent =
    data.conversion_result.toFixed(2);

  document.querySelector(".conversion-to .currency-code").textContent = to;

  document.querySelector(".exchange-rate-info p").textContent =
    `1 ${from} = ${data.conversion_rate} ${to}`;
}
document
  .getElementById("convert-btn")
  .addEventListener("click", convertCurrency);
document.getElementById("swap-currencies-btn").addEventListener("click", () => {
  const from = document.getElementById("currency-from");
  const to = document.getElementById("currency-to");

  let temp = from.value;
  from.value = to.value;
  to.value = temp;
});
loadCurrencies();
async function getCountryCoords(countryCode) {
  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${countryCode}`,
  );

  const data = await res.json();

  const lat = data[0].capitalInfo?.latlng?.[0];
  const lng = data[0].capitalInfo?.latlng?.[1];

  return { lat, lng };
}
async function getSunTimes(countryCode) {
  const coords = await getCountryCoords(countryCode);

  const res = await fetch(
    `https://api.sunrise-sunset.org/json?lat=${coords.lat}&lng=${coords.lng}&formatted=0`,
  );

  const data = await res.json();

  const results = data.results;

  document.getElementById("sunrise-time").textContent = new Date(
    results.sunrise,
  ).toLocaleTimeString();

  document.getElementById("sunset-time").textContent = new Date(
    results.sunset,
  ).toLocaleTimeString();

  document.getElementById("solar-noon-time").textContent = new Date(
    results.solar_noon,
  ).toLocaleTimeString();

  document.getElementById("day-length-time").textContent = results.day_length;
}
//====================================================

async function getCurrencyRates() {
  const response = await fetch(
    "https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/latest/USD",
  );

  const data = await response.json();
  return data.conversion_rates;
}
async function getCurrencyRates() {
  try {
    const res = await fetch(
      "https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/latest/USD",
    );

    if (!res.ok) throw new Error("API failed");

    const data = await res.json();

    if (!data || !data.conversion_rates) {
      throw new Error("Invalid API response");
    }

    return data.conversion_rates;
  } catch (err) {
    console.error("getCurrencyRates error:", err);
    return null;
  }
}

//===========================================================

const today = new Date();
//data
const dataTime = document.getElementById("current-datetime");
dataTime.textContent =today.toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

//weather
const countryWeather= document.getElementById("CountryWeather");
//data weather today
const weatherTime = document.getElementById("weatherTime");



weatherTime.textContent = today.toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});



async function getWeather() {
  let response = await fetch(
   "https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.006&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto"
 );
  let mydata = await response.json();
  console.log(mydata);
  displayWeather(mydata);
  displayHourlyWeather(mydata);
}
getWeather();

function displayWeather(data) {
  const current = data.current;
  let boxWeather = "";
  boxWeather += `
  <div class="weather-detail-card row">


                <div class="detail-icon humidity">
                  <i class="fa-solid fa-droplet"></i>
                </div>

 <div class="detail-info">
          <span class="detail-label"> Humidity </span>
      <span class="detail-value">  ${current.relative_humidity_2m}%</span>
                </div>
                </div>

  <div class="weather-detail-card">
                <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Wind</span>
                  <span class="detail-value">${current.wind_speed_10m}  km/h </span>
                </div>

          </div>
              <div class="weather-detail-card">
                <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
                <div class="detail-info">
                  <span class="detail-label">UV Index</span>
                  <span class="detail-value"> ${current.uv_index}</span>
                </div>

              </div>
              <div class="weather-detail-card">
                <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Precipitation</span>
                  <span class="detail-value">
                  ${data.daily.precipitation_probability_max[0]}%
                  </span>
                </div>

              </div>



  `;
  document.getElementById("weather-card").innerHTML = boxWeather;
};
 const hourly = document.getElementById("hourly-scroll");
function displayHourlyWeather(data) {
  let box = "";

  for (let i = 0; i < 8; i++) {
    const date = new Date(data.hourly.time[i]);


    const time = i === 0
      ? "Now"
      : date.toLocaleTimeString("en-US", {
          hour: "numeric",
          hour12: true,
        });

    box += `
      <div class="hourly-item ${i === 0 ? "now" : ""}">
        <span class="hourly-time">${time}</span>

        <div class="hourly-icon">
          <i class="fa-solid fa-sun"></i>
        </div>

        <span class="hourly-temp">
          ${data.hourly.temperature_2m[i]}°
        </span>
      </div>
    `;
  }

  document.getElementById("hourly-scroll").innerHTML = box;
}

//====================================================================
//bar btn action

const btnBar = document.getElementById("mobile-menu-btn");
const sidebar = document.getElementById("modal-overlay");


btnBar.addEventListener("click",function(){
  sidebar.classList.remove("hidden");

});

const close = document.getElementById("close");
close.addEventListener("click",function(){

  sidebar.classList.add("hidden");
});

document.addEventListener("click", function (e) {
  const btn = e.target.closest(".favorite-btn");

  if (!btn) return;

  const holiday = {
    name: btn.dataset.name,
    date: btn.dataset.date,
    country: btn.dataset.country,
  };

  saveFavorite(holiday);

  btn.querySelector("i").classList.remove("fa-regular");
  btn.querySelector("i").classList.add("fa-solid");
});
function saveFavorite(holiday) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  const exists = favorites.some(item => item.date === holiday.date);

  if (!exists) {
    favorites.push(holiday);
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }
}
function displayFavorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || "";

  let box = "";

  favorites.forEach(item => {
    box += `
      <div class="holiday-card">
        <h3>${item.name}</h3>
        <p>${item.date}</p>
        <p>${item.country}</p>
      </div>
    `;
  });

  document.getElementById("favorite-container").innerHTML = box;
}

displayFavorites();



function savePlan(plan) {
  let plans = JSON.parse(localStorage.getItem("plans")) || [];

  const exists = plans.some(item => item.id === plan.id);

  if (!exists) {
    plans.push(plan);
    localStorage.setItem("plans", JSON.stringify(plans));
  }

  displayPlans();
}

function displayPlans(filter = "all") {
  const plans = JSON.parse(localStorage.getItem("plans")) || [];
  const container = document.getElementById("plans-content");

  let filtered = plans;

  if (filter !== "all") {
    filtered = plans.filter(plan => plan.type === filter);
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">
          <i class="fa-solid fa-heart-crack"></i>
        </div>
        <h3>No Saved Plans Yet</h3>
        <p>Start exploring and save holidays, events, or long weekends.</p>
      </div>
    `;
    updateCounts();
    return;
  }

  let box = "";

  filtered.forEach(plan => {
    box += `
      <div class="holiday-card">
        <div class="holiday-card-header">
          <h4>${plan.name}</h4>

          <button class="holiday-action-btn"
            onclick="deletePlan('${plan.id}')">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>

        <p>${plan.date}</p>

        <span class="holiday-type-badge">
          ${plan.type}
        </span>
      </div>
    `;
  });

  container.innerHTML = box;

  updateCounts();
}
function deletePlan(id) {
  let plans = JSON.parse(localStorage.getItem("plans")) || [];

  plans = plans.filter(plan => plan.id !== id);

  localStorage.setItem("plans", JSON.stringify(plans));

  displayPlans();
}
document
.getElementById("clear-all-plans-btn")
.addEventListener("click", function () {

    localStorage.removeItem("plans");

    displayPlans();
});
savePlan({
    id: holiday.date,
    name: holiday.localName,
    date: holiday.date,
    type: "holiday"
});
savePlan({
    id: event.id,
    name: event.name,
    date: event.dates.start.localDate,
    type: "event"
});
savePlan({
    id: weekend.startDate,
    name: "Long Weekend",
    date: weekend.startDate,
    type: "longweekend"
});