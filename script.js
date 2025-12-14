const apiKey = 'BMFXRQMZKJGJUJLF262Q7KY8V';
const form = document.querySelector('form');
const metricButton = document.querySelector('.change-metric-btn');

let info;
let modalOverlay;
let metric = 'metric';

function setupModal() {
  modalOverlay = document.createElement('div');
  modalOverlay.classList.add('modal-overlay');

  const modalContent = document.createElement('div');
  modalContent.classList.add('modal-content');

  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '&times;';
  closeBtn.classList.add('close-btn');
  closeBtn.onclick = closeModal;

  info = document.createElement('div');
  info.classList.add('modal-body');

  modalContent.appendChild(closeBtn);
  modalContent.appendChild(info);
  modalOverlay.appendChild(modalContent);
  document.body.appendChild(modalOverlay);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
}

setupModal();

function openModal() {
  modalOverlay.classList.add('active');
}

function closeModal() {
  modalOverlay.classList.remove('active');
}

metricButton.addEventListener('click', (e) => {
  if (form.elements.location.value) {
    if (e.target.textContent.includes('farenheit')) {
      getTemperatureAtLocation(form.elements.location.value, 'us');
      e.target.textContent = 'Change temperature metric to celsius';
      metric = 'us';
    } else {
      getTemperatureAtLocation(form.elements.location.value, 'metric');
      e.target.textContent = 'Change temperature metric to farenheit';
      metric = 'metric';
    }
  } else {
    if (metric === 'metric') {
      metric = 'us';
      e.target.textContent = 'Change temperature metric to celsius';
    } else {
      metric = 'metric';
      e.target.textContent = 'Change temperature metric to farenheit';
    }
  }
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  getTemperatureAtLocation(form.elements.location.value, metric);
});

async function getTemperatureAtLocation(location, metric) {
  openModal();
  showLoading();
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/?unitGroup=${metric}&key=${apiKey}`,
    );
    if (!response.ok) {
      if (response.status === 400) {
        showSearchError('Please enter a valid location');
        return;
      } else {
        throw new Error('Unable to fetch weather forecast data');
      }
    }
    const data = await response.json();
    console.log(data);
    if (
      form.elements.date.value &&
      form.elements.date.value !== new Date().toLocaleDateString('en-CA')
    ) {
      if (!data.days.find((d) => d.datetime === form.elements.date.value)) {
        showSearchError('No available weather forecast');
        return;
      } else {
        displayInfoWithDate(data, metric);
      }
    } else {
      displayInfoWithoutDate(data, metric);
    }
  } catch (error) {
    console.error(error);
    showSearchError('Unable to fetch weather forecast, please try again');
  }
}

function displayInfoWithoutDate(data, metric) {
  info.textContent = '';
  const heading = document.createElement('h2');
  heading.textContent = `Forecast for: ${data.resolvedAddress} (Today)`;
  info.appendChild(heading);
  const icon = document.createElement('img');
  icon.setAttribute(
    'src',
    `SVG/1st Set - Color/${data.currentConditions.icon}.svg`,
  );
  icon.classList.add('icon');
  info.appendChild(icon);
  const condition = document.createElement('div');
  condition.textContent = 'Current condition:';
  condition.appendChild(document.createElement('br'));
  const actualCondition = document.createElement('span');
  actualCondition.textContent = data.currentConditions.conditions;
  actualCondition.classList.add('small');
  condition.appendChild(actualCondition);
  info.appendChild(condition);
  const temp = document.createElement('div');
  temp.textContent = 'Temperature:';
  temp.appendChild(document.createElement('br'));
  const actualTemp = document.createElement('span');
  actualTemp.textContent = `${data.currentConditions.temp}°${metric === 'metric' ? 'C' : 'F'}`;
  actualTemp.classList.add('small');
  temp.appendChild(actualTemp);
  info.appendChild(temp);
  const feelsLike = document.createElement('div');
  feelsLike.textContent = 'Feels like:';
  feelsLike.appendChild(document.createElement('br'));
  const actualFeelsLike = document.createElement('span');
  actualFeelsLike.textContent = `${data.currentConditions.feelslike}°${metric === 'metric' ? 'C' : 'F'}`;
  actualFeelsLike.classList.add('small');
  feelsLike.appendChild(actualFeelsLike);
  info.appendChild(feelsLike);
  const humidity = document.createElement('div');
  humidity.textContent = 'Humidity:';
  humidity.appendChild(document.createElement('br'));
  const actualHumidity = document.createElement('span');
  actualHumidity.textContent = `${data.currentConditions.humidity}%`;
  actualHumidity.classList.add('small');
  humidity.appendChild(actualHumidity);
  info.appendChild(humidity);
  const description = document.createElement('div');
  description.textContent = 'Forecast:';
  description.appendChild(document.createElement('br'));
  const actualDescription = document.createElement('span');
  actualDescription.textContent = data.description;
  actualDescription.classList.add('small');
  description.appendChild(actualDescription);
  info.appendChild(description);
}

function displayInfoWithDate(dataRetrieved, metric) {
  const data = dataRetrieved.days.find(
    (d) => d.datetime === form.elements.date.value,
  );
  info.textContent = '';
  const heading = document.createElement('h2');
  heading.textContent = `Forecast for: ${dataRetrieved.resolvedAddress} (${new Date(form.elements.date.value).toDateString()})`;
  info.appendChild(heading);
  const icon = document.createElement('img');
  icon.setAttribute('src', `SVG/1st Set - Color/${data.icon}.svg`);
  icon.classList.add('icon');
  info.appendChild(icon);
  const condition = document.createElement('div');
  condition.textContent = 'Condition:';
  condition.appendChild(document.createElement('br'));
  const actualCondition = document.createElement('span');
  actualCondition.textContent = data.conditions;
  actualCondition.classList.add('small');
  condition.appendChild(actualCondition);
  info.appendChild(condition);
  const temp = document.createElement('div');
  temp.textContent = 'Temperature:';
  temp.appendChild(document.createElement('br'));
  const actualTemp = document.createElement('span');
  actualTemp.textContent = `${data.temp}°${metric === 'metric' ? 'C' : 'F'}`;
  actualTemp.classList.add('small');
  temp.appendChild(actualTemp);
  info.appendChild(temp);
  const feelsLike = document.createElement('div');
  feelsLike.textContent = 'Feels like:';
  feelsLike.appendChild(document.createElement('br'));
  const actualFeelsLike = document.createElement('span');
  actualFeelsLike.textContent = `${data.feelslike}°${metric === 'metric' ? 'C' : 'F'}`;
  actualFeelsLike.classList.add('small');
  feelsLike.appendChild(actualFeelsLike);
  info.appendChild(feelsLike);
  const humidity = document.createElement('div');
  humidity.textContent = 'Humidity:';
  humidity.appendChild(document.createElement('br'));
  const actualHumidity = document.createElement('span');
  actualHumidity.textContent = `${data.humidity}%`;
  actualHumidity.classList.add('small');
  humidity.appendChild(actualHumidity);
  info.appendChild(humidity);
  const description = document.createElement('div');
  description.textContent = 'Forecast:';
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

function showSearchError(error) {
  info.textContent = '';
  const errorMessage = document.createElement('div');
  errorMessage.textContent = error;
  errorMessage.classList.add('error-message');
  info.appendChild(errorMessage);
}
