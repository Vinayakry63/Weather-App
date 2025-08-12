import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";

export default function SearchBox({ updateInfo }) {
    const API_URL = import.meta.env.VITE_API_URL;
    const API_KEY = import.meta.env.VITE_API_KEY;

    let [city, setCity] = useState("");
    let [error, setError] = useState(null); // It's good practice to handle errors here

    // This function now correctly handles success and error cases
    let getWeatherInfo = async (cityToSearch) => {
        try {
            let response = await fetch(`${API_URL}?q=${cityToSearch}&appid=${API_KEY}&units=metric`);
            let data = await response.json();

            if (response.ok) {
                let result = {
                    temp: data.main.temp,
                    tempMin: data.main.temp_min,
                    tempMax: data.main.temp_max,
                    humidity: data.main.humidity,
                    weather: data.weather[0].description,
                    city: data.name,
                    feelsLike: data.main.feels_like,
                };
                // FIX 1: Return the result object from inside the 'if' block
                return result;
            } else {
                // Throw an error so the `catch` block in handleSubmit can see it
                throw new Error(data.message || "City not found.");
            }
        } catch (err) {
            // Re-throw the error to be handled by the caller
            throw err;
        }
    };

    let handleChange = (evt) => {
        setCity(evt.target.value);
    }

    let handleSubmit = async (evt) => {
        evt.preventDefault();
        setError(null); // Clear previous errors on a new search

        try {
            // FIX 2: Pass the `city` state into the function call
            let newInfo = await getWeatherInfo(city);
            // This will now receive a valid object on success
            updateInfo(newInfo);
        } catch (err) {
            // If an error was thrown, update the UI to show it
            setError(err.message);
        }

        setCity(""); // Clear the input field
    }

    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange} />
                <br /><br />
                <Button variant="contained" type="submit">Search</Button>
                {/* Display any errors to the user */}
                {error && <p style={{ color: "red" }}>{error}</p>}
            </form>
        </div>
    );
}