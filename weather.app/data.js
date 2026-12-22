const apiKey ="a864f48c9474aff46e7cbb7b7ef69d4c";
const apiUrl ="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon")

async function cheakweather(city){
    const respond = await fetch(apiUrl + city + `&appid=${apiKey}`);
    if (respond.status == 404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }else{
        var data = await respond.json();

document.querySelector(".city").innerHTML = data.name;
document.querySelector(".temp").innerHTML =  Math.round (data.main.temp) + "°c";
document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
    
if (data.weather[0].main == "Clouds"){
     weatherIcon.src = "img/cloudy-removebg-preview.png";
}
else if (data.weather[0].main == "Clear"){
    weatherIcon.src = "img/sunny-removebg-preview.png";
}
else if (data.weather[0].main == "Rain"){
    weatherIcon.src = "img/raining-removebg-preview.png";
}
else if (data.weather[0].main == "Drizzle"){
    weatherIcon.src = "img/drizzle-removebg-preview.png";
}
else if (data.weather[0].main == "Mist"){
    weatherIcon.src = "img/mist-removebg-preview.png";
}
           
document.querySelector(".weather").style.display = "block" ;
document.querySelector(".error").style.display = "none"
    }
}
   

    // console.log(data);
searchBtn.addEventListener("click", ()=>{
    cheakweather(searchBox.value);
})

function arrow(){
    window.open("../final main page/index.html")
}