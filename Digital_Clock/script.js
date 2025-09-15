const display = document.getElementById("display");
const display2 = document.getElementById("display2");

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function updateClock(){
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    const ampm = hours >= 12 ? "PM" : "AM";
    let date = now.getDate();
    let day = now.getDay();
    let month = now.getMonth();
    const year = now.getFullYear();

    hours = hours%12;
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    day = days[day];
    month = months[month];

    const currentTime = `${hours}:${minutes}:${seconds} ${ampm}`;
    const currentDate = `${date}, ${day}, ${month} ,${year}`;
    display.textContent = currentTime;
    display2.textContent = currentDate;
}

setInterval(updateClock, 1000)
updateClock();