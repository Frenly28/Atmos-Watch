const form = document.querySelector('form');
const input = document.querySelector('.search_field');

const tempEl = document.querySelector('.temperature p');
const placeEl = document.querySelector('.time_location p');
const timeEl = document.querySelectorAll('.time_location p')[1];
const iconImg = document.getElementById('weatherImg');
const statusEl = document.querySelector('.weather_status p');

const fetchWeather = async (location) => {
  try {
    const url = `http://api.weatherapi.com/v1/current.json?key=d01e680b11e04cc18a364038250108&q=${location}&aqi=no`;
    const res = await fetch(url);
    const data = await res.json();

    const temp = data.current.temp_c;
    const city = data.location.name;
    const country = data.location.country;
    const localtime = data.location.localtime;
    const icon = data.current.condition.icon;
    const status = data.current.condition.text;

    tempEl.textContent = `${temp}°C`;
    placeEl.innerHTML = `${city}, <span class="country">${country}</span>`;
    timeEl.textContent = localtime;
    iconImg.src = 'https:' + icon;
    statusEl.textContent = status;
  } catch (error) {
    alert('Location not found. Try again.');
    console.error(error);
  }
};

window.addEventListener('DOMContentLoaded', () => {
  fetchWeather('Manila');
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const location = input.value.trim();
  if (location) {
    fetchWeather(location);
    input.value = '';
  }
});
