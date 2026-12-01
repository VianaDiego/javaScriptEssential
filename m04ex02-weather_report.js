function showWeatherDetails (event) {
    event.preventDefault();
    const cityName = document.getElementById('city').value;
    const APIKey = '22df1bba545ea84886a01ffb9742a6e6';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${APIKey}&units=metric`;

    fetch(apiUrl)
    .then(response => response.json())
    .then(data => {
        const weatherInfo = document.getElementById('weatherInfo');
        weatherInfo.innerHTML = `<h3>Weather in ${data.name}</h3>
        <p>Temperature: ${data.main.temp} &#8451</p>
        <p>Weather: ${data.weather[0].description}</p>`
    }).catch(error => {
        console.log('Error fetching Weather:', error);
        const weatherInfo = document.getElementById('weatherInfo');
        weatherInfo.innerHTML = `<p>Failed to fetch weather. Please try again</p>`;
    })
}

document.getElementById('weatherForm').addEventListener('click', showWeatherDetails);