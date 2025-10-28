import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import {codes} from "../utils/codes.js";
export default function DisplayBox({ weatherInfo }) {
  // Destructure the necessary data from the weatherInfo prop
  const { city, temperature, humidity, windSpeed,imgSrc, dailyForecasts, weat_code } = weatherInfo;

  // Define imageUrl logic
   let imageUrl = imgSrc;
  console.log(imageUrl);

  
  
  return (
    <div>
      {/* Current weather card */}
      
      <Card style={{ width: "600px",margin: "auto", borderRadius:"50px" }}>
          <div style={{ display:"flex",width: "600px"}}>
          <CardMedia
            component="img"
            height="300"
            image={imageUrl}
            alt="weather image"
          />

          <div style={{ display:"flex",flexDirection:'column',width: "300px",margin: "auto" }}>
            <h1>{temperature}&deg;C</h1>
            <h2>{codes[weat_code].name}</h2>
          </div>

          </div>
              <h1>{city}</h1>
              <div style={{ display:"flex", justifyContent:"space-evenly",alignItems:"center"}}>
              <div style={{ display:"flex", justifyContent:"center",alignItems:"center"}}>
              <h1><img src="humidity.svg" alt="" style={{ height: 150, width: 150 }}/></h1>
              <h2>{humidity}%</h2>
              </div>
              <div style={{ display:"flex", justifyContent:"center",alignItems:"center"}}>
              <h1><img src="wind.svg" alt="" style={{ height: 150, width: 150 }}/></h1>
              <h2>{windSpeed}km/h</h2>
              </div>
              </div>
      </Card>

      {/* 7-day forecast section */}
      <h1>Daily Forecast</h1>
      <div style={{ display: 'flex', gap: '16px', marginTop: '40px' }}>
        {/* Check if the daily forecasts object and its time array exist */}
        {dailyForecasts && dailyForecasts.time && dailyForecasts.time.map((time, index) => (
          <Card key={index} style={{ width: "200px" }}>
              <CardMedia
                component="img"
                height="100"
                image={ codes[dailyForecasts.weather_code[index]].icons.day} 
                alt="weather image"
              />
                <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                  <div style={{ display:"flex", justifyContent:"space-evenly"}}>
                    <h2>{dailyForecasts.temperature_2m_min[index]}&deg;C</h2>
                  <h2>{dailyForecasts.temperature_2m_max[index]}&deg;C</h2>
                  </div>
                  <h2>{time}</h2>
                  <h2>{codes[dailyForecasts.weather_code[index]].name}</h2>
                </Typography>
          </Card>
        ))}
      </div>
    </div>
  );
}
