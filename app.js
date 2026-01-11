let locationBtn = document.getElementById("getLocationBtn");
let cityCountry = document.getElementById('city-country');
let flagImg = document.getElementById('flag');
let state = document.getElementById('state');
let officialName = document.getElementById("official-name");
let capital = document.getElementById('capital');
let borders = document.getElementById('borders');
let infoCard = document.querySelector('.info-card');
let btnContainer = document.querySelector('.btn-container');
let message = document.getElementById('message')
let message2 = document.getElementById('message2')
let apiKey = 'f493ecacd5dcb81af1aefbdf3e065054';

locationBtn.addEventListener('click', getLocation);

function getLocation() {
    navigator.geolocation.getCurrentPosition(
        async (success) => {
            let { coords: { latitude, longitude } } = success;
            try {
                let locationData = await fetchData(latitude, longitude);
                let [{ country, name: cityName, state: stateName }] = locationData;

                let locationData2 = await cityDetails(country);
                let [{ capital: capitalName, borders: bordersName, flags: { png }, name: { official } }] = locationData2;

                setUiFunction(
                    country,
                    cityName,
                    stateName || 'N/A',
                    capitalName,
                    bordersName ? bordersName.join(', ') : 'No borders',
                    png,
                    official
                );
            } catch (err) {
                message.style.display = 'block'
                message2.style.color = 'red'
                message2.textContent = 'Something went wrong while fetching data!'
            }
        });
}

function setUiFunction(countryName, cityName, stateName, capitalName, bordersName, pngImg, official) {
    infoCard.style.display = 'flex';
    btnContainer.style.display = 'none';
    message.style.display = 'none'
    cityCountry.textContent = `${cityName}, ${countryName}`;
    state.textContent = stateName;
    officialName.textContent = official;
    capital.textContent = capitalName;
    borders.textContent = bordersName;
    flagImg.src = pngImg;

}

async function fetchData(lat, lon) {
    let apiUrl = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`;
    let response = await fetch(apiUrl);
    return response.json();
}

async function cityDetails(countryName) {
    let apiUrl = `https://restcountries.com/v3.1/name/${countryName}`;
    let response = await fetch(apiUrl);
    return response.json();
}
