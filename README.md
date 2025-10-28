# Weather App
With This Weather App, user can search locations by city name and observe the weather for the next 7 days.

The app is developed using React.js and material-UI.

Open-Meteo api is used to fetch the data.

useState hook is used for the state mangaement.

## Weather
Weather is the main component of this project. it is imported into App.jsx

it has state variable called weatherInfo.

it has two child components:
1.SearchBox
2.DisplayBox

updateInfo method is passed into SearchBox in the form of props.

weatherInfo state variable is passed into the DisplayBox in the form of props.

getInitialData method is used to fetch the data initially, when the Weather app is loaded onto the browser.

## SearchBox
it has 2 state variables:
1.city
2.error

it first makes an api call to gets the latitude and longitude using location.

it makes another api call to get the weather data.

## DisplayBox
DisplayBox component destructures the data from the weatherInfo prop.

## codes.js
This file contains an object with weather_codes mapped to weather description and icons.
OpenAI is used to make this javascript object.


