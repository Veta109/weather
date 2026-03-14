import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    data: null,
    key: "f2261defef0e39665aaafa0d8b0d14bf",
}

// https://api.openweathermap.org/geo/1.0/direct?q={city name},{state code},{country code}&limit={limit}&appid={API key}

const { key } = initialState;

export const getLatLon = createAsyncThunk(
    "weatherSlice/getLatLon",
    async (city, { dispatch }) => {
        const {data} = await axios.get(`
         https://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=${key}`);
        dispatch(getWeater(data[0]));
    }
);

// https://api.openweathermap.org/data/2.8/onecall?lat={lat}&lon={lon}&exclude={part}&appid={API key}

export const getWeater = createAsyncThunk("weatherSlice/getWeater",
    async (param)=> {
        const {lat, lon, local_names} = param;
        const {data} = await axios.get(`
        https://api.openweathermap.org/data/2.8/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,alerts&appid=${key}&units=metric&lang=ru`);
        data.city = local_names.ru || local_names.en;
        console.log(data);
        return data;
    }
);

const weatherSlice = createSlice({
    name: "weatherSlice",
    initialState,
    redusers: {},
    extraReducers: (builder) => {
        builder.addCase(getWeater.fulfilled, (state, action) => {
            state.data = action.payload;
        })
    }
});

export default weatherSlice.reducer;

export const weatherSelector = (state) => state.weather;