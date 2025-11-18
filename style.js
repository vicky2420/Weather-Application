// API key for OpenWeatherMap
const apiKey = '6dbaabf02768ce26d0790cc062289e9c';

// styling body
const body = document.getElementById("body");
body.style.background = "linear-gradient(to right, #98d7fbff, #a3b1feff, #c0acfcff)";
body.style.height = "100vh";
body.style.fontFamily = "Poppins, sans-serif";
body.style.overflow = "hidden";

// search div
const div1 = document.createElement("div");
div1.style.textAlign = "center";
div1.style.padding = "40px";
div1.style.margin = "40px auto";
div1.style.width = "400px";
div1.style.background = "linear-gradient(to right, #33aff7ff, #7b8efbff, #8259ffff)";
div1.style.color = "#fff";
div1.style.borderRadius = "15px";
div1.style.boxShadow = "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)";
body.appendChild(div1);

// input box
const value = document.createElement('input');
value.type = "text";
value.placeholder = "Enter Location";
value.style.opacity = "0.5";
value.style.fontFamily = "Poppins, sans-serif";
value.style.fontSize = "16px";
value.style.padding = "10px";
value.style.width = "200px";
value.style.borderRadius = "5px";
value.style.border = "none";
value.style.marginRight = "10px";
div1.appendChild(value);

// search button
const button = document.createElement('button');
button.innerText = "Search";
button.style.opacity = "0.5";
button.style.padding = "10px 15px";
button.style.borderRadius = "5px";
button.style.border = "none";
button.style.cursor = "pointer";
div1.appendChild(button);

// info div
const div2 = document.createElement("div");
div2.style.textAlign = "center";
div2.style.padding = "40px";
div2.style.margin = "40px auto";
div2.style.width = "400px";
div2.style.background = "linear-gradient(to right, #33aff7ff, #7b8efbff, #8259ffff)";
div2.style.color = "#fff";
div2.style.borderRadius = "15px";
div2.style.boxShadow = "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)";
body.appendChild(div2);

// title
const title = document.createElement("h2");
title.innerText = "Your Location";
title.style.fontWeight = "bold";
title.style.color = "#f3e815af";
title.style.fontSize = "40px";
title.style.marginBottom = "10px";
div2.appendChild(title);

// date and location
const sub = document.createElement("p");
sub.innerHTML = "Location<br> DateTime | Monday";
div2.appendChild(sub);

// temperature and details div
const weatherInfo = document.createElement("div");
weatherInfo.style.display = "flex";
weatherInfo.style.alignItems = "center";
weatherInfo.style.justifyContent = "space-between";
weatherInfo.style.marginTop = "20px";
div2.appendChild(weatherInfo);

// left div (temp, desc, details)
const leftDiv = document.createElement("div");
weatherInfo.appendChild(leftDiv);

const temp = document.createElement("div");
temp.innerText = "--°C | --°F";
temp.style.fontSize = "30px";
temp.style.fontWeight = "bold";
leftDiv.appendChild(temp);

const desc = document.createElement("div");
desc.innerText = "Cloudy";
desc.style.fontWeight = "bold";
desc.style.fontSize = "20px";
desc.style.marginTop = "10px";
leftDiv.appendChild(desc);

const details = document.createElement("div");
details.innerHTML = "Humidity: --%<br>Precipitation: --%<br>Wind Speed: -- km/h";
details.style.marginTop = "10px";
details.style.fontSize = "14px";
leftDiv.appendChild(details);

// right div (icon)
const icon = document.createElement("img");
icon.src = "https://openweathermap.org/img/wn/02d@2x.png"; // default image
icon.style.width = "80px";
icon.style.height = "80px";
weatherInfo.appendChild(icon);

// button click event
button.addEventListener("click", function () {
  const city_name = value.value.trim();
  if (!city_name) {
    div2.innerHTML = "<h3>Please enter a city name</h3>";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod !== 200) {
        div2.innerHTML = "<h3>City not found!</h3>";
        return;
      }

      console.log(data);

      // Update weather details dynamically
      title.innerText = data.name;
      const now = new Date();
      const day = now.toLocaleString('en-us', { weekday: 'long' });
      const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      sub.innerHTML = `<strong>${data.sys.country}</strong> <br> ${day}, ${time}`;

      const celsius = data.main.temp.toFixed(1);
      const fahrenheit = (celsius * 9 / 5 + 32).toFixed(1);
      temp.innerText = `${celsius}°C | ${fahrenheit}°F`;
      desc.innerText = data.weather[0].description;

      details.innerHTML = `
        Humidity: ${data.main.humidity}%<br>
        Pressure: ${data.main.pressure} hPa<br>
        Wind Speed: ${data.wind.speed} km/h
      `;

      const iconCode = data.weather[0].icon;
      icon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    })
    .catch(error => {
      console.error('Error fetching weather data:', error);
    });
});





































































// // API key for OpenWeatherMap
// const apiKey = '6dbaabf02768ce26d0790cc062289e9c';
// // const city_name = `${value}`;
// // const city_name = `Coimbatore`;


// // styling body
// const body = document.getElementById("body");
// body.style.background = "linear-gradient(to right, #98d7fbff, #a3b1feff, #c0acfcff)";
// body.style.height = "100vh";
// body.style.fontFamily = "Poppins, sans-serif";
// body.style.overflow = "hidden";


// // search div
// const div1 = document.createElement("div");
// div1.style.textAlign = "center";
// div1.style.padding = "40px"; 
// div1.style.margin = "40px auto";
// div1.style.width = "400px";
// div1.style.background = "linear-gradient(to right, #33aff7ff, #7b8efbff, #8259ffff)";
// div1.style.color = "#fff";
// div1.style.borderRadius = "15px";
// div1.style.boxShadow = "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)";
// body.appendChild(div1);


// // input box
// const value = document.createElement('input');
// value.type = "text";
// value.placeholder = "Enter Location";
// value.style.opacity = "0.5";
// value.style.fontFamily = "Poppins, sans-serif";
// value.style.fontSize = "16px";
// // const value = document.createElement('input').value;
// value.style.padding = "10px";
// value.style.width = "200px";
// value.style.borderRadius = "5px";
// value.style.border = "none";
// value.style.marginRight = "10px";
// div1.appendChild(value);



// // search button
// const button = document.createElement('button');
// button.innerText = "Search";
// button.style.opacity = "0.5";
// button.style.padding = "10px 15px";
// button.style.borderRadius = "5px";
// button.style.border = "none";
// button.style.cursor = "pointer";
// div1.appendChild(button);



// // info div
// const div2 = document.createElement("div");
// div2.style.textAlign = "center";
// div2.style.padding = "40px";
// div2.style.margin = "40px auto";
// div2.style.width = "400px";
// div2.style.background = "linear-gradient(to right, #33aff7ff, #7b8efbff, #8259ffff)";
// div2.style.color = "#fff";
// div2.style.borderRadius = "15px";
// div1.style.boxShadow = "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)";
// body.appendChild(div2);


// // title
// const title = document.createElement("h2");
// title.innerText = "Your Location";
// title.style.fontWeight = "bold";
// title.style.color = "#f3e815af";
// title.style.fontSize = "40px";
// title.style.marginBottom = "10px";
// div2.appendChild(title);


// // date and location
// const sub = document.createElement("p");
// sub.innerHTML = "Location<br> DateTime | Monday";
// div2.appendChild(sub);


// // temperature and details div
// const weatherInfo = document.createElement("div");
// weatherInfo.style.display = "flex";
// weatherInfo.style.alignItems = "center";
// weatherInfo.style.justifyContent = "space-between";
// weatherInfo.style.marginTop = "20px";
// div2.appendChild(weatherInfo);


// // left div (temp, desc, details)
// const leftDiv = document.createElement("div");
// weatherInfo.appendChild(leftDiv);

// const temp = document.createElement("div");
// temp.innerText = "--°C | --°F";
// temp.style.fontSize = "30px";
// temp.style.fontWeight = "bold";
// leftDiv.appendChild(temp);

// const desc = document.createElement("div");
// desc.innerText = "Cloudy";
// desc.style.fontWeight = "bold";
// desc.style.fontSize = "20px";
// desc.style.marginTop = "10px";
// leftDiv.appendChild(desc);

// const details = document.createElement("div");
// details.innerHTML = "Humidity: --%<br>Precipitation: --%<br>Wind Speed: -- km/h";
// details.style.marginTop = "10px";
// details.style.fontSize = "14px";
// leftDiv.appendChild(details);



// // button click event
// button.addEventListener("click", function() {
//   const city_name  = value.value.trim();
//     if (!city_name) {
//     // alert("Please enter a city name");
//     div2.innerHTML = "<h3>Please enter a city name</h3>";
//     return;
//   }
//   // div2.innerHTML = city_name;
 

//   const url = `https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${apiKey}`;



// fetch(url)
//   .then(response => response.json())
//   .then(data => {
//       if (data.cod !== 200) {
//         // alert("City not found!");
//         div2.innerHTML = "<h3>City not found!</h3>";
//         return;
//       }
//     console.log(data);



//   // Dynamic approach
//    title.innerText = data.name;
//       const now = new Date();
//       // sub.innerHTML = ` ${data.sys.country}<br>📅 ${now.toLocaleString('en-us', { weekday: 'long' })}, ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;


//       let t = new Date();
//       let day = t.toLocaleString('en-us', { weekday: 'long' });
//       let time = t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//       sub.innerHTML = `<strong>${data.sys.country}</strong> <br> ${day}, ${time}`;


//       temp.innerText = `${data.main.temp.toFixed(1)}°C`;
//       desc.innerText = data.weather[0].description;
//       details.innerHTML = `Humidity: ${data.main.humidity}%<br>Pressure: ${data.main.pressure} hPa<br>Wind Speed: ${data.wind.speed} km/h`;

//       icon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
//     })


//   .catch(error => {
//     console.error('Error fetching weather data:', error);
//   });
  
// });





// const weatherInfo = document.createElement("div"); 
// weatherInfo.style.backgroundColor ="rgba(255, 255, 255, 0.3)";
// weatherInfo.innerText = `Humidity: ${data.main.humidity}%`;
// div2.appendChild(weatherInfo);






// // async function weather() {
// //   const apiKey = '6dbaabf02768ce26d0790cc062289e9c';
// //   const city_name = "Coimbatore";
// //   const api = fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${apiKey}`);
// //   const data = await api;
// //   console.log(data);
// //   const res = await data.json();
// //   console.log(res);
// // }
// // weather();