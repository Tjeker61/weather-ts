import Form from "./Form.tsx";
import Weather from "./Weather.tsx";
import {useState} from "react";
import {API_KEY, baseUrl} from "../utils/constant.ts";
import type {WeatherInfo} from "../utils/types";

const Data = () => {
    const [weatherInfo, setWeatherInfo] = useState<WeatherInfo>({} as WeatherInfo);
    const [message, setMessage] = useState('Enter city name');

    const getWeather = (city: string) => {
        fetch(`${baseUrl}/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
            .then(res => res.json())
            .then(data => {
                setWeatherInfo({
                country: data.sys.country,
                city: data.name,
                temp: data.main.temp,
                pressure: data.main.pressure,
                sunset: new Date(data.sys.sunset * 1000),
            })
                setMessage('')
            }
            )
            .catch(err => {
                console.log(err)
                setMessage('Not found, enter correct city name')
            });
    }

    return (
        <div>
            <Form getWeather={getWeather} />
            <Weather weather={weatherInfo} message={message} />
        </div>
    );
};

export default Data;