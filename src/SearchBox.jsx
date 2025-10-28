import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import Alert from '@mui/material/Alert';
import {codes} from "../utils/codes.js";

export default function SearchBox({updateInfo}){
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    async function getLocation(location){
     const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=1&language=en&format=json`);
     const data = await res.json();
     const result = data.results[0];
     return {
          lat: result.latitude,
          lon: result.longitude
     }
}

    let getWeatherInfo = async (city)=>{
    try{
    const {lat,lon} = await getLocation(city);
	const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min`);
     const data = await res.json();
     console.log(data);
     const {temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m} = data.current;
      const weatherCondition = codes[weather_code];
           const imgSrc = is_day ? weatherCondition.icons.day : weatherCondition.icons.night;
           const dailyForecasts = data.daily;
    let result = {
        city: city,
        temperature: temperature_2m,
        humidity: relative_humidity_2m,
        windSpeed: wind_speed_10m,
        weat_code:weather_code,
        dailyForecasts:dailyForecasts,
        imgSrc:imgSrc
    }
    setError(false);
    return result;
    }
    catch(err){
        throw err;
    }
}


    let handleChange = (event)=>{
        setCity(event.target.value);
    }

    let handleSubmit = async (event)=>{
        try{
        event.preventDefault();
        setCity("");
        let newInfo = await getWeatherInfo(city);
        updateInfo(newInfo);
        } catch(err){
            setError(true);
        }
    }
    return(
        <div className='Searchbox'>
        <h2>Weather App</h2>
        <form onSubmit={handleSubmit}>
        <TextField id="city" label="City-Name" variant="outlined" required value={city} onChange={handleChange} style={{width:"400px"}}/>
        <br /><br />
        <Button variant="contained" type='submit' style={{width:"100px", height:"50px"}}>Search</Button>
        {error && <Alert severity="error">This place does not exist in api</Alert>}
        </form>
        
        </div>
    )
}

