
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";
import "./App.css";

export default function WeatherApp() {

    const [weatherInfo,setWeatherInfo]=useState({
         city: "Wanderland",

        feelsLike:24.85,
        temp: 25.05,
        tempMin:25.05,
        tempMax:25.05,
        humidity: 47,
        weather:"haze",
    });

    let updateInfo =(newInfo)=>{
        setWeatherInfo(newInfo);
    };
    return (<div style={{textAlign:"center"}}>
        <h2>Weather App by Hasan Ahmad</h2>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/>
        </div>

    );

    //  return <h1>App is Working</h1>;
    
}