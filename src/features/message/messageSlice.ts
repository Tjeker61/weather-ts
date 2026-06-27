import {createSlice} from "@reduxjs/toolkit";
import {fetchWeather} from "../api/weatherApi.ts";

export const messageSlice = createSlice({
    name: 'message',
    initialState: 'Enter city name',
    reducers: {
        setMessage: (_state, action) => action.payload
    },
    extraReducers: builder => {
     builder
         .addCase(fetchWeather.fulfilled, () => '')
         .addCase(fetchWeather.rejected, (_state, action) => action.payload)
         .addCase(fetchWeather.pending, () => 'Loading...')
    }
})

export const {setMessage} = messageSlice.actions
export default messageSlice.reducer