import Lottie from "lottie-react";
import clearDay from './assets/weather-icons-master/production/line/darksky/clear-day.svg'
import clearNight from './assets/weather-icons-master/production/line/darksky/clear-night.svg'
import cloudy from './assets/weather-icons-master/production/line/darksky/cloudy.svg'
import fog from './assets/weather-icons-master/production/line/darksky/fog.svg'
import partlyCloudyDay from './assets/weather-icons-master/production/line/darksky/partly-cloudy-day.svg'
import partlyCloudyNight from './assets/weather-icons-master/production/line/darksky/partly-cloudy-night.svg'
import rain from './assets/weather-icons-master/production/line/darksky/rain.svg'
import snow from './assets/weather-icons-master/production/line/darksky/snow.svg'
import thunderstorm from './assets/weather-icons-master/production/line/darksky/thunderstorm.svg'


const getIcon = ({ code, isDay }) => {
    if(code === 1000) return isDay ? clearDay : clearNight;
    if(code === 1003) return isDay ? partlyCloudyDay : partlyCloudyNight;
    if([1006, 1009].includes(code)) return cloudy;
    if([1063, 1180, 1183, 1186, 1189, 1192, 1195].includes(code)) return rain;
    if([1087, 1273, 1276].includes(code)) return thunderstorm;
    if([1114, 1210, 1213, 1216, 1219, 1222, 1225].includes(code)) return snow;
    if([1135, 1147].includes(code)) return fog;
    return isDay ? clearDay : clearNight; 
  }

const WeatherIcon = ({ code, isDay, size = 150}) => {
    const icon = getIcon({code, isDay});
    return <img src={icon} alt="weather icon" style={{width: size}} /> 
}

export default WeatherIcon