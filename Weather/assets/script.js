

const getWeatherBtn = document.getElementById('getWeatherBtn');
const latInput = document.getElementById('lat');
const lonInput = document.getElementById('lon');

const inputPage = document.getElementById('inputPage');
const weatherPage = document.getElementById('weatherPage');
const weatherContent = document.getElementById('weatherContent');
const loadingSpinner = document.getElementById('loadingSpinner');
const weatherResult = document.getElementById('weatherResult');
const weatherDescription = document.getElementById('weatherDescription');
const weatherIcon = document.getElementById('weatherIcon');
const backBtn = document.getElementById('backBtn');

getWeatherBtn.addEventListener('click', async () => {
  const lat = latInput.value.trim();
  const lon = lonInput.value.trim();

  if (!lat || !lon) {
    alert('Please enter both latitude and longitude.');
    return;
  }

  inputPage.classList.add('hidden');
  weatherPage.classList.remove('hidden');
  weatherContent.classList.add('hidden');
  loadingSpinner.classList.remove('hidden');

  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=YOUR_API_KEY&units=metric`);
    const data = await res.json();

    if (data.cod !== 200) throw new Error(data.message || 'Failed to fetch weather');

    // Fill the card
    weatherDescription.textContent = data.weather[0].description;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherResult.innerHTML = `
          <div><strong>Temperature:</strong> ${data.main.temp}°C</div>
          <div><strong>Feels Like:</strong> ${data.main.feels_like}°C</div>
          <div><strong>Humidity:</strong> ${data.main.humidity}%</div>
          <div><strong>Wind Speed:</strong> ${data.wind.speed} m/s</div>
          <div><strong>Pressure:</strong> ${data.main.pressure} hPa</div>
          <div><strong>City:</strong> ${data.name || 'Unknown'}</div>
        `;

    weatherContent.classList.remove('hidden');
  } catch (err) {
    alert('Error: ' + err.message);
  } finally {
    loadingSpinner.classList.add('hidden');
  }
});

backBtn.addEventListener('click', () => {
  weatherPage.classList.add('hidden');
  inputPage.classList.remove('hidden');
  latInput.value = '';
  lonInput.value = '';
});
