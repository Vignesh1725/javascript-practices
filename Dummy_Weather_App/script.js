const input = document.querySelector(".input");
const output = document.querySelector(".output");
const check = document.querySelector(".check");

const weatherData = {
    "chennai" : {
        temp: 32,
        condition: "sunny"
    },
    "delhi" : {
        temp: 28,
        condition: "cloudy"
    },
    "mumbai" : {
        temp: 30,
        condition: "rainy"
    }
};

check.addEventListener("click", () => {
    inputValue = input.value.trim().toLowerCase();
    const temp = weatherData[inputValue].temp;
    const condition = weatherData[inputValue].condition;
    output.innerText = `Temperature in ${inputValue} is ${temp}.\n\nCondition in ${inputValue} is ${condition}.`;
})