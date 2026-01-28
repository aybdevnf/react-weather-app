import './App.css';
import {useState, useEffect, useRef} from 'react';
import axios from 'axios';
function App(){
const [data, setData] = useState({});
const [location, setLocation] =  useState('');
const [unit, setUnit] = useState('C');
const [error, setError] = useState('');
async function getData(){
  try {
    const res = await 
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${import.meta.env.VITE_API_KEY}&units=metric`.trim(0));
    setData(res.data);
    
  } catch (err) {
    console.log(err);
    setError('City Not Found');
  }
}
function convertToFat(cel){
  return cel * 9/5 + 32 
}
function convertToCel(fah){
  return (fah - 32) * 5/9 
}
function handleKeyPress(e){
  if(e.key === 'Enter'){
    getData();
  }
}
function getTemp(){
  return unit === 'F' ? convertToFat(data.main.temp) : data.main.temp;
}
  return(
  <div className="container">
    <div className={error ? "error-notification" : "hide"}>
      <p className="error-msg">{error}</p>
      <span className="close-btn" onClick={()=>{setError('')}}>X</span>
    </div>
    <div className="options">
      <div className="user-input">
        <input 
        type="text" 
        className="city-name" 
        placeholder="City Name"
        onChange={(e)=>setLocation(e.target.value)}
        onKeyDown={handleKeyPress}
        value={location}
        />
        <button className="search-btn" onClick={getData}>Search</button>
      </div>
      <div className="units">
        <span className={`unit-convertor ${unit === 'C' ? 'active' : ''}`} onClick={()=>{setUnit('C')}}>&deg;C</span>
        <hr />
        <span className={`unit-convertor ${unit === 'F' ? 'active' : ''}`} onClick={()=>{setUnit('F')}}>&deg;F</span>
      </div>
    </div>
    <hr />
    <div className="image-container">
      <img src={`https://rodrigokamada.github.io/openweathermap/images/${data.weather ? data.weather[0].icon : "10d"}_t.png`} alt="weather_img" className="weather-img"/>
    </div>
    <hr />
    <div className={"info"}>
      <div className="stat">
        <h2 className="property">Temperature</h2>
        <span className="property-value">{data.main ? getTemp() : "___" }&deg;{unit}</span>
      </div>
      <div className="stat">
        <h2 className="property">Humidity</h2>
        <span className="property-value">{data.main ? data.main.humidity : "___"}%</span>
      </div>
      <div className="stat">
        <h2 className="property">Wind Speed</h2>
        <span className="property-value">{data.wind ? data.wind.speed : "___"} Km / h</span>
      </div>
    
    </div>
  </div>
  )
}
export default App;