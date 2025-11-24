import{useState} from 'react';
import axios from 'axios';
function App(){
  const[city,setCity]=useState("");
  const[weather,setWeather]=useState(null);

  const getWeather=async()=>{
    const res=await axios.get(`http://localhost:5000/weather/${city}`);
    setWeather(res.data);
    setCity("");
  }
  return(
    <>
    <h1>THIS IS WEATHER APP!!!</h1>
    <input type="text" value={city} onChange={(e)=>setCity(e.target.value)}/>
    <button onClick={()=>getWeather()}>GET WEATHER</button>

    {weather && (
      <div>
       <h1>{weather.name}</h1> 
        {weather.weather[0].description}
        {weather.main.temp}
        {weather.main.humidity}
        {weather.wind.speed}
      </div>
    )}
    </>
  )
}
export default App;