import axios from 'axios'
import { useState, useEffect } from 'react'
import searchIcon from './assets/search-icon.webp'
import WeatherIcon from './WeatherIcon'
import clock from './assets/clock-icon.webp'
import cloud from './assets/weather.svg'
import sunriseIcon from './assets/day-sunny.png'
import UV from './assets/weather-icons-master/production/fill/all/uv-index.svg'
import humidityIcon from './assets/weather-icons-master/production/fill/all/humidity.svg'
import windIcon from './assets/weather-icons-master/production/fill/all/wind.svg'
import barometerIcon from './assets/weather-icons-master/production/fill/all/barometer.svg' 

function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [city, setCity] = useState('')


    const fetchWeather = async (query) => {
      try {
        const response = await axios.get('https://api.weatherapi.com/v1/forecast.json', {
          params: {
            key: 'f50dcb1eb42445c08c4102040252112',
            q: query,
            days: 3,
            aqi: 'yes',
          },
        } )
        setWeather(response.data)
        console.log(response.data)

            }  catch (error) {
                    console.error('Error fetching weather data:', error)
                    setError(error)
      }finally {
      setLoading(false)
      }
    }



  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords
      fetchWeather(`${latitude},${longitude}`)
    },
    () => {
      fetchWeather('Douala, Cameroon');
    }
  )
  }, []);

  const handleSearch = (e) => {
    e.preventDefault()
    if (city.trim() !== '') {
      setLoading(true)
      fetchWeather(city)
    }
  }

  if (loading) {
    return <div>Loading...</div>
  }
  if (error) {
    return <div>Error: {error}</div>
  } 

  const currentDate = new Date();
  const Months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const Days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const formattedDate = `${Days[currentDate.getDay()]}, ${Months[currentDate.getMonth()]}  ${currentDate.getDate()} `;
  return (
    <div className='flex relative items-center bg-gray-300'>

        <div className='relative  flex flex-col items-center p-4
         w-full h-full max-w-80 shadow-lg rounded-lg
          bg-gray-300 -top-16 left-2'>

        {/* Search Bar */} 
        <div className='relative flex items-center justify-between gap-2 p-2
         rounded-full w-full max-lg:max-w-lg top-2'>
        <input
          type="text"
          placeholder="Search for place"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => (e.key === 'Enter' ? handleSearch(e) : null)}
          className='bg-gray-200 rounded-full px-4 py-2 w-full focus:outline-none resize-none'
        />
        <button
         onClick={handleSearch}
         className='absolute right-8'>
          {searchIcon && <img src={searchIcon} alt="Search" width={15} height={15} />}
        </button>
      </div>
      
      {/* Weather Information */}
      <div className='flex flex-col gap-4'>

        <div className='flex flex-col items-center justify-center -mt-5 mb-8'>
          <WeatherIcon
        code={weather.current.condition.code}
        isDay={weather.current.is_day}
        size={250}
         />

         <div className='relative text-4xl font-light -left-6'>
          <span className='text-6xl'>{weather.current.temp_c}</span>
          <span className='absolute -top-2 text-5xl'>°C</span>
          </div>
        </div>

        <h1 className='leading-none'>
          {weather.location.name}/ {weather.location.country}
        </h1>

        <h2 className='leading-none -mt-2.5'>{formattedDate}</h2>

        <hr className='border border-slate-300'/>

      <div className='flex flex-col rounded-lg
       gap-1 items-start justify-center'>
        
        <div className='flex items-center gap-2 space-x -ml-1'>
          <img src={cloud} alt="cloudy" width={35} height={35} />
          <span>{weather.current.condition.text}</span>
        </div>

        <div className='flex items-center gap-2 space-x-2'>
          <img src={clock} alt="clock" width={25} height={25} />
          <span>{weather.current.last_updated}</span>
        </div>
      </div>

      </div>
      </div>

      <div className='flex flex-col gap-4 w-full'>
        {/* 4-Day Forecast (top right above additional details) */}
        <div className='flex items-center justify-end p-4 w-4/5 max-md:w-full rounded-2xl
        my-4 shadow-xl bg-blue-400 ml-2'>
          <div className='flex gap-4 overflow-x-hidden'>
            {(() => {
              const days = weather.forecast.forecastday.slice(0, 4)
              return days.map((day, index) => {
                const dayDate = new Date(day.date)
                const dayName = Days[dayDate.getDay()]
                const iconCode = day.day.condition.code
                const averageTemp = Math.round(day.day.avgtemp_c)

                return (
                  <div key={index} className='flex flex-col items-center gap-2 bg-white shadow-xl rounded-lg p-2 min-w-[80px]'>
                    <span className='text-xs text-gray-500'>{dayName}</span>
                    <WeatherIcon code={iconCode} isDay={1} size={50} />
                    <span className='text-sm font-semibold text-slate-700'>{averageTemp}°C</span>
                  </div>
                )
              })
            })()}
          </div>
        </div>

       {/* Additional Weather Details */}
       <div className='grid md:grid-cols-3 grid-cols-2 gap-4 p-4 w-full h-screen max-sm:max-w-lg '>

      <div className='relative flex flex-col items-center justify-center shadow-xl rounded-lg'>
        <p className='absolute top-6 left-4 text-sm text-slate-400'>UV Index</p>
        <img src={UV} alt="UV Index" width={80} height={80} />
        <span className='ml-2 text-3xl'>{weather.current.uv}</span>
      </div>

      <div className='relative flex flex-col items-center justify-center shadow-xl rounded-lg'>
        <p className='absolute top-6 left-4 text-sm text-slate-400'>Wind Status</p>
        <img src={windIcon} alt="Wind Speed" width={80} height={80} />
        <span className='ml-2 text-3xl'>{weather.current.wind_kph} km/h</span>
      </div>

      <div className='relative flex items-center justify-center shadow-xl rounded-lg'>
        <p className='absolute top-6 left-4 text-sm text-slate-400'>Sunrise & Sunset</p>
        <div className='flex flex-col items-center gap-4'>
          <div className='flex items-center gap-1'>
            <img src={sunriseIcon} alt="sunrise" width={20} height={20} />
            <span>{weather.forecast.forecastday[0].astro.sunrise}</span>
          </div>
          <div className='flex items-center gap-1'>
            <img src={sunriseIcon} alt="sunset" width={20} height={20} />
            <span>{weather.forecast.forecastday[0].astro.sunset}</span>
          </div>
        </div>
      </div>

      <div className='relative flex flex-col items-center justify-center shadow-xl rounded-lg'>
          <p className='absolute top-6 left-4 text-sm text-slate-400'>Humidity</p>
        <img src={humidityIcon} alt="Humidity" width={80} height={80} />
        <span className='ml-2 text-3xl'>{weather.current.humidity}%</span>
      </div>

      <div className='relative flex flex-col items-center justify-center shadow-xl rounded-lg'>
          <p className='absolute top-6 left-4 text-sm text-slate-400'>Visibility</p>
        <img src={windIcon} alt="Wind Speed" width={80} height={80} />
        <span className='ml-2 text-3xl'>{weather.current.vis_km} km</span>
      </div>
      <div className='relative flex flex-col items-center justify-center shadow-xl rounded-lg'>
          <p className='absolute top-6 left-4 text-sm text-slate-400'>Air Quality</p>
        <img src={barometerIcon} alt="Air Quality" width={80} height={80} />
        <span className='ml-2 text-3xl'>{weather.current.air_quality["us-epa-index"]} ppm</span>
      </div>
        </div>
    
      </div>
    </div>
  )
}

export default App
