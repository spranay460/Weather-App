import { useState } from "react"
import SearchBox from "./SearchBox";
import DisplayBox from "./DisplayBox";
import {codes} from "../utils/codes.js";
export default function Weather(){
    let [weatherInfo, setWeatherInfo] = useState({
        
    })
    let updateInfo = (newInfo)=>{
        setWeatherInfo(newInfo);
    }
    async function getLocation(location){
     const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=1&language=en&format=json`);
     const data = await res.json();
     const result = data.results[0];
     return {
          lat: result.latitude,
          lon: result.longitude
     }
}
    async function getInitialData(){
    const {lat,lon} = await getLocation("hyderabad");
	const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min`);
     const data = await res.json();
     console.log(data);
     
      const {temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day} = data.current;
      const weatherCondition = codes[weather_code];
      const imgSrc = is_day ? weatherCondition.icons.day : weatherCondition.icons.night;
      const dailyForecasts = data.daily;
     updateInfo({
        city: "hyderabad",
        temperature: temperature_2m,
        humidity: relative_humidity_2m,
        windSpeed: wind_speed_10m,
        weat_code:weather_code,
        dailyForecasts:dailyForecasts,
        imgSrc:imgSrc

    })
    }
    {!weatherInfo.city && getInitialData()}

    return(
        <div>
            <SearchBox updateInfo={updateInfo}className="SearchBox"></SearchBox>
            <br /><br />
            {weatherInfo.city && <DisplayBox weatherInfo={weatherInfo}></DisplayBox>}
        </div>
    )
}