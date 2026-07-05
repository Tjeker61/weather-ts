// import {createAsyncThunk} from "@reduxjs/toolkit";
// import {API_KEY, baseUrl} from "../../utils/constant.ts";
// import type {WeatherInfo} from "../../utils/types";
//
// export const fetchWeather = createAsyncThunk<WeatherInfo, string, {rejectValue: string}>('weather/fetch',
//     async (city: string, {rejectWithValue}) => {
//         try {
//             const response = await fetch(`${baseUrl}/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
//             const data = await response.json()
//
//             if (data.cod === '404') return rejectWithValue(data.message)
//
//             return {
//                 country: data.sys.country,
//                 city: data.name,
//                 temp: data.main.temp,
//                 pressure: data.main.pressure,
//                 sunset: data.sys.sunset * 1000,
//             }
//         } catch (e) {
//             return rejectWithValue('Loading error, try again later')
//         }
//
//     })

import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import {API_KEY, BASE_URL} from "../../utils/constant.ts";
import type {WeatherResponse} from "../../utils/types";

export const weatherApi = createApi({
    reducerPath: 'weatherApi',
    baseQuery: fetchBaseQuery({baseUrl: BASE_URL}),
    endpoints: builder => ({
        getWeatherByCity: builder.query<WeatherResponse, string>({
            query: (city) => `/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        })
    })
})

export const {useGetWeatherByCityQuery} = weatherApi