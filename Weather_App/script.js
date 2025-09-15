const input = document.querySelector(".input");
const output = document.querySelector(".output");
const check = document.querySelector(".check");
const key = "b364efa02a58a070d6efee0517cd86c3";

input.addEventListener("keydown", (event => {
    if(event.key === "Enter"){
        getWeather();
    }
}))

function getWeather(){
    const cityName = input.value.trim();
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${key}&units=metric`;

    fetch(url)
        .then(response => {
            if(!response.ok){
                throw Error("City not found!");
            }
            return response.json();
        })
        .then(data => {
            const weather =  `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Condition: ${data.weather[0].description}</p>
            <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />`;

            output.innerHTML = weather;
        })
        .catch(err => {
            output.innerHTML = `<p>${err.message}</p>`;
        });
    input.value = "";
    input.focus();
}

check.addEventListener("click",getWeather)