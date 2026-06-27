import {createAsyncThunk} from "@reduxjs/toolkit";
import {API_KEY, baseUrl} from "../../utils/constant.ts";

export const fetchWeather = createAsyncThunk('weather/fetch',
    async (city: string) => {
       const response = await fetch(`${baseUrl}/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
       const data = await response.json()
        return {
            country: data.sys.country,
            city: data.name,
            temp: data.main.temp,
            pressure: data.main.pressure,
            sunset: new Date(data.sys.sunset * 1000),
        }
    })