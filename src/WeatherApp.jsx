import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp(){
    let [weatherInfo , setWeatherInfo] = useState({
        city:"Delhi",
        feelsLike: 25.99,
        humidity: 94,
        maxTemp: 25.99,
        minTemp: 25.99,
        temp: 25.99,
        weather: "mist"
    });

    let updateInfo = (newInfo)=>{
        setWeatherInfo(newInfo);
    }


    return(
        <div style={{textAlign:"center"}}>
            <h1>Weather App</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}