const apiKey = 'BMFXRQMZKJGJUJLF262Q7KY8V';
const targetLocation = document.querySelector('#location');
const form = document.querySelector('form');
const icon = document.querySelector('.icon');
const info = document.querySelector('.info');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  getTemperatureAtLocation(targetLocation.value);
});

async function getTemperatureAtLocation(location) {
  showLoading();
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/?key=${apiKey}`,
    );
    if (!response.ok) {
      if (response.status === 400) {
        showSearchError();
      }
    }
    const data = await response.json();
    console.log(data);
    displayInfo(data);
  } catch (error) {
    console.log('Error: ' + error);
  }
}

function displayInfo(data) {
  info.textContent = '';
  const heading = document.createElement('h2');
  heading.textContent = `Forecast for: ${form.elements.location.value}`;
  info.appendChild(heading);
  const icon = document.createElement('img');
  icon.setAttribute(
    'src',
    `SVG/1st Set - Color/${data.currentConditions.icon}.svg`,
  );
  icon.classList.add('icon');
  info.appendChild(icon);
  const condition = document.createElement('div');
  condition.textContent = 'Current condition';
  condition.appendChild(document.createElement('br'));
  const actualCondition = document.createElement('span');
  actualCondition.textContent = data.currentConditions.conditions;
  actualCondition.classList.add('small');
  condition.appendChild(actualCondition);
  info.appendChild(condition);
  const temp = document.createElement('div');
  temp.textContent = 'Temperature';
  temp.appendChild(document.createElement('br'));
  const actualTemp = document.createElement('span');
  actualTemp.textContent = `${data.currentConditions.temp}°F`;
  actualTemp.classList.add('small');
  temp.appendChild(actualTemp);
  info.appendChild(temp);
  const feelsLike = document.createElement('div');
  feelsLike.textContent = 'Feels like';
  feelsLike.appendChild(document.createElement('br'));
  const actualFeelsLike = document.createElement('span');
  actualFeelsLike.textContent = `${data.currentConditions.feelslike}°F`;
  actualFeelsLike.classList.add('small');
  feelsLike.appendChild(actualFeelsLike);
  info.appendChild(feelsLike);
  const humidity = document.createElement('div');
  humidity.textContent = 'Humidity';
  humidity.appendChild(document.createElement('br'));
  const actualHumidity = document.createElement('span');
  actualHumidity.textContent = `${data.currentConditions.humidity}%`;
  actualHumidity.classList.add('small');
  humidity.appendChild(actualHumidity);
  info.appendChild(humidity);
  const description = document.createElement('div');
  description.textContent = 'Forecast';
  description.appendChild(document.createElement('br'));
  const actualDescription = document.createElement('span');
  actualDescription.textContent = data.description;
  actualDescription.classList.add('small');
  description.appendChild(actualDescription);
  info.appendChild(description);
}

function showLoading() {
  info.textContent = '';
  const spinner = document.createElement('img');
  spinner.setAttribute('src', 'SVG/spinner.svg');
  spinner.classList.add('spinner');
  info.appendChild(spinner);
}

function showSearchError() {
  info.textContent = '';
  const errorMessage = document.createElement('div');
  errorMessage.textContent = 'Please enter a valid location';
  errorMessage.classList.add('error-message');
  info.appendChild(errorMessage);
}
