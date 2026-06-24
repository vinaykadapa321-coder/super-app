import {useEffect, useState} from 'react'

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    const fetchWeather = async () => {
      try {
      const response = await fetch(
  'https://api.openweathermap.org/data/2.5/weather?q=Hyderabad&units=metric&appid=4659af997a57677ce59c2688be1edee5'
)
        

        const data = await response.json()

        console.log('Weather API Response:', data)

        if (data.main) {
          setWeather(data)
        }
      } catch (error) {
        console.log(error)
      }
    }

    fetchWeather()
  }, [])

  if (!weather) {
    return <p>Loading Weather...</p>
  }

  return (
    <div>
      <h2>Weather</h2>
      <p>Temperature: {weather.main.temp}°C</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Pressure: {weather.main.pressure}</p>
      <p>Wind Speed: {weather.wind.speed}</p>
    </div>
  )
}

export default WeatherWidget