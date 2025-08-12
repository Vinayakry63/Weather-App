import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./infoBox";
export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Mumbai",
        feelsLike: 24.84,
        temp: 25.05,
        tempMin: 24.84,
        tempMax: 26.50,
        humidity: 60,
        weather: "Clear",
    });

    let updateInfo=(newinfo) =>{
        setWeatherInfo(newinfo);
    }
    return (
        <div>
            <h1>Weather App</h1>
            <SearchBox updateInfo={updateInfo} />
            <br></br><br></br>
            <InfoBox info={weatherInfo} />
        </div>
    );
}
