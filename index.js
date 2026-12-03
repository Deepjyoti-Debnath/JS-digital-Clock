
let clock = document.querySelector("#time");
function updateClock() {
    let time = new Date();
    let hours = time.getHours();
    let minutes = time.getMinutes();
    let seconds = time.getSeconds();
    let period = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    if (hours < 10) {
        hours = "0" + hours;
    }
    if (minutes < 10) {
        minutes = "0" + minutes;
    }
    if (seconds < 10) {
        seconds = "0" + seconds;
    }
    clock.innerHTML = hours + ":" + minutes + ":" + seconds + " " + period;
}
updateClock();
setInterval(updateClock, 1000);
