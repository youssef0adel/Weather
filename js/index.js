const navButton = document.querySelector(".nav-button");
let btnStatue = false;
const card1=document.getElementById("card1");
const card2=document.getElementById("card2");
const card3=document.getElementById("card3");
const searchInput=document.getElementById("search-input");
const searchButton=document.getElementById("searchButton");
const navBar=document.querySelector(".nav-bar");
const navLinks=document.querySelector(".nav-links");


navButton.addEventListener("click", function () {
  if (!btnStatue) {
    sp1.style.transform = "rotate(-45deg)";
    sp2.style.transform = "translateY(-.7rem) rotate(45deg)";
    sp3.style.transform = "scale(0)";
    navLinks.style.transform="translateY(0rem)";
    navBar.classList.remove("overflow-hidden");
    
    btnStatue = true;
  } else {
    sp1.style.transform = "rotate(0deg)";
    sp2.style.transform = "translateY(0) rotate(0deg)";
    sp3.style.transform = "scale(1)";
    navLinks.style.transform="translateY(5rem)";
    navBar.classList.add("overflow-hidden");
    btnStatue = false;
  }
});

async function getTempDatacard(city)
{
  let response=await fetch(`https://api.weatherapi.com/v1/forecast.json?key=7d77b96c972b4d119a3151101212704&q=${city}&days=3`);
  response=await response.json();
  displaycard1(response.forecast.forecastday[0]);
  displaycard2(response.forecast.forecastday[1]);
  displaycard3(response.forecast.forecastday[2]);
}
function displaycard1(arr)
{
  let date=new Date();
  let dayNum = date.getDate();
  let element=` `;
 
    element+=`
                    <div class="inner ">
                        <div class="day-date w-100 text-secondary d-flex justify-content-between p-2">
                            <h6>${date.toLocaleDateString("en-US",{weekday:"long"})}</h6>
                            <h6> ${dayNum} ${date.toLocaleString("en-US", { month: "long" })}</h6>
                        </div>
                        <div class="day-info p-3">
                        <h5 class="text-secondary">${searchInput.value}</h5>
                        
                         <div class="d-flex w-100 ">
                            <h1 class="text-white tem-degree">${arr.day.avgtemp_c}°C</h1>
                            <img src="https://${arr.day.condition.icon}" alt="">
                        </div>
                        <p class="text-primary">${arr.day.condition.text}</p>
                        <span class="text-secondary"><i class="fa-solid fa-umbrella"></i> ${ arr.day.daily_chance_of_rain} </span>
                        <span class="text-secondary"><i class="fa-solid fa-wind"></i> ${ arr.day.avghumidity} km/h</span>
                        </div>
                        
                    </div>
                `
  
  card1.innerHTML=element;
  
  
}

function displaycard2(arr)
{
  let nextDate=new Date(arr.date);
  let element=``;
 
    element+=`<div class="inner ">
                        <div class="day-date w-100 text-secondary d-flex justify-content-center p-2">
                            <h6>${nextDate.toLocaleDateString("en-US",{weekday:"long"})}</h6>
                        </div>
                        <div class="day-info p-3 text-center">
                        <img src="https://${arr.day.condition.icon}" alt="">
                        <h2 class="text-white">${arr.day.maxtemp_c}°C</h2>
                        <h3 class="text-secondary">${arr.day.mintemp_c}°C</h3>
                        <p class="text-primary">${arr.day.condition.text}</p>
                        
                        </div>
                        
                    </div>`
    card2.innerHTML=element;
 
}
function displaycard3(arr)
{
  let nextDate=new Date(arr.date);
  let element=``;
 
    element+=`<div class="inner ">
                        <div class="day-date w-100 text-secondary d-flex justify-content-center p-2">
                            <h6>${nextDate.toLocaleDateString("en-US",{weekday:"long"})}</h6>
                        </div>
                        <div class="day-info p-3 text-center">
                        <img src="https://${arr.day.condition.icon}" alt="">
                        <h2 class="text-white">${arr.day.maxtemp_c}°C</h2>
                        <h3 class="text-secondary">${arr.day.mintemp_c}°C</h3>
                        <p class="text-primary">${arr.day.condition.text}</p>
                        
                        </div>
                        
                    </div>`
    card3.innerHTML=element;
 
}

searchButton.addEventListener("click",function(){
  getTempDatacard(`${searchInput.value}`);
})

searchInput.addEventListener("keypress", e=>{
   if(e.key==="Enter") getTempDatacard(searchInput.value);
})

navButton.addEventListener("click",function(){

})

