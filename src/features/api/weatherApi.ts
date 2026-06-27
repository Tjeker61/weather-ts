import {createAsyncThunk} from "@reduxjs/toolkit";
import {API_KEY, baseUrl} from "../../utils/constant.ts";
import type {WeatherInfo} from "../../utils/types";

export const fetchWeather = createAsyncThunk<WeatherInfo, string, {rejectValue: string}>('weather/fetch',
    async (city: string, {rejectWithValue}) => {
        try {
            const response = await fetch(`${baseUrl}/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
            const data = await response.json()

            if (data.cod === '404') return rejectWithValue(data.message)

            return {
                country: data.sys.country,
                city: data.name,
                temp: data.main.temp,
                pressure: data.main.pressure,
                sunset: data.sys.sunset * 1000,
            }
        } catch (e) {
            return rejectWithValue('Loading error, try again later')
        }

    })