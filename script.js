   const API_KEY = "d1845658f92b31c64bd94f06f7188c9c";
// function getLocation() {
//   return new Promise((resolve, reject) => {
//     if (!navigator.geolocation) {
//       reject("Geolocation not supported");
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         resolve({
//           lat: position.coords.latitude,
//           long: position.coords.longitude
//         });
//       },
//       () => reject("Location permission denied")
//     );
//   });
// }

// async function fetchWeatherData() {
//     const {lat,long} = await getLocation();
//     let responese =await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&units=metric&appid=${API_KEY}`)
//     let data = await responese.json();
    
// }




const yourWeatherTab = document.querySelector('[your-weather-tab]');
const searchWeatherTab = document.querySelector('[search-weather-tab]');
const AllinfoContainer = document.querySelector('.allSectionContainer');


const grantlocContainer = document.querySelector('[grant-location]');
const loadingimgContainer = document.querySelector('[loading-img]');
const searchFormContainer = document.querySelector('[Search-form-Container]');

const UserInfoSection = document.querySelector('[user-info-section]');
const NotFound = document.querySelector('[not-found]');

getfromSessionStroage();

let currentTab = yourWeatherTab;
currentTab.classList.add('currentTab');
function switchTab(clickedTab){
  if(clickedTab!==currentTab){
    currentTab.classList.remove('currentTab');
   currentTab = clickedTab;
    currentTab.classList.add('currentTab');
    if(!searchFormContainer.classList.contains('active')){
    UserInfoSection.classList.remove('active');
    grantlocContainer.classList.remove('active');
    searchFormContainer.classList.add('active');
  }
  else{
      searchFormContainer.classList.remove('active');
      NotFound.classList.remove('active');
      UserInfoSection.classList.remove('active');
      //check if lat and long are available or not
      getfromSessionStroage();
   }
  }
  
};
yourWeatherTab.addEventListener('click',()=>{
  switchTab(yourWeatherTab);
});
searchWeatherTab.addEventListener('click',()=>{
  switchTab(searchWeatherTab);
})

function getfromSessionStroage(){
    const localcords = sessionStorage.getItem('User-coords');
    if(!localcords){
       grantlocContainer.classList.add('active');
    }
    else{
      let coordinates =JSON.parse(localcords);
      fetchYourWeatherInfo(coordinates);
    }
}

async function fetchYourWeatherInfo(coordinates) {
  const {lat ,long }=coordinates;
  grantlocContainer.classList.remove('active');
  loadingimgContainer.classList.add('active');
  try{
      let responese =await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&units=metric&appid=${API_KEY}`)
      let data = await responese.json();
      loadingimgContainer.classList.remove('active');
      AllinfoContainer.classList.add('active');
      UserInfoSection.classList.add('active')
      renderWeatherInfo(data);
  }
  catch{
      loadingimgContainer.classList.remove('active');
      //HW
  }
}
function renderWeatherInfo(data){
  const UserCity = document.querySelector('[user-city]');
  UserCity.innerHTML=data?.name;

  const UserContryIcon = document.querySelector('[user-country]');
  UserContryIcon.src = `https://flagcdn.com/144x108/${data?.sys?.country.toLowerCase()}.png`;

  const AtmosphereStatus = document.querySelector('[atomsphere-status]');
  AtmosphereStatus.innerHTML = data?.weather?.[0]?.description;

  const Atmosphereicon = document.querySelector('[atomsphere-icon]');
  Atmosphereicon.src = `https://openweathermap.org/img/wn/${data?.weather?.[0]?.icon}@2x.png`;

  const Temp = document.querySelector('[user-temp]');
  Temp.innerHTML = `${data?.main?.temp}°C`;

  const WindSpeed = document.querySelector('[windspeed]');
  WindSpeed.innerHTML = `${data?.wind?.speed} m/s`;

  const humidity = document.querySelector('[humidity]');
  humidity.innerHTML = `${data?.main?.humidity}%`;

  const clouds= document.querySelector('[clouds]');
  clouds.innerHTML = `${data?.clouds?.all}%`;
}

GrantAccesslBtn = document.querySelector('[grant-access-btn]');


function showposition(position){
    const coordinates = {
      lat : position.coords.latitude,
      long : position.coords.longitude
    }
    sessionStorage.setItem("User-coords",JSON.stringify(coordinates));
    fetchYourWeatherInfo(coordinates);
}
GrantAccesslBtn.addEventListener('click',()=>{
      if(navigator.geolocation){
          navigator.geolocation.getCurrentPosition(showposition);
      }
}
)
let searchingCity = document.querySelector('[searching-city]');
searchFormContainer.addEventListener('submit',(e)=>{
  e.preventDefault();
  let city = searchingCity.value ;
  if(city ==""){
    return;
  }
  else{
    loadingimgContainer.classList.add('active');
    NotFound.classList.remove('active');
    UserInfoSection.classList.remove('active');
    fetchsearchWeatherInfo(city);
  }
})
async function fetchsearchWeatherInfo(city) {
  try{
    let response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`);
    console.log(response)
    if (!response.ok) {
      throw new Error("City not found");
    }
    let data =  await response.json();
    loadingimgContainer.classList.remove('active');
    AllinfoContainer.classList.add('active');
    NotFound.classList.remove('active');
    UserInfoSection.classList.add('active');
    console.log('me to chal ra hu lekin');
    renderWeatherInfo(data);
  }
  catch(e){
    loadingimgContainer.classList.remove('active');
    NotFound.classList.add('active');
  }
}