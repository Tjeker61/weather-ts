import {createSlice} from "@reduxjs/toolkit";
import {fetchWeather} from "../api/weatherApi.ts";
import type {WeatherInfo} from "../../utils/types";

export const weatherSlice = createSlice({
    name: 'weatherInfo',
    initialState: {} as WeatherInfo,
    reducers: {
        setWeatherInfo: (_state, action) => action.payload
    },
    extraReducers: builder => {
        builder
            .addCase(fetchWeather.fulfilled, (_state, action) => action.payload)

    }
})

export const {setWeatherInfo} = weatherSlice.actions
export default weatherSlice.reducer