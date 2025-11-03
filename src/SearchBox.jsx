import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';
import Alert from '@mui/material/Alert';

export default function SearchBox({updateInfo}){
    let [city , setCity] = useState("");
    let [error , setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "e2ad3d409d36196604edb85bbf7c2df1";
    
    let getWeatherInfo = async() =>{
        try{
            let response =  await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            // console.log(jsonResponse);
            let result = {
                city:city,
                temp:jsonResponse.main.temp,
                minTemp:jsonResponse.main.temp_min,
                maxTemp:jsonResponse.main.temp_max,
                humidity:jsonResponse.main.humidity,
                feelsLike:jsonResponse.main.feels_like,
                weather:jsonResponse.weather[0].description
            };
            console.log(result);
            return result;
        }catch(err){
            throw err;
        }
    }

    let handleChange = (event) =>{
        setCity(event.target.value);
    };

    let handleSubmit = async(event) =>{
        try{
            event.preventDefault();
            console.log(city);
            setCity("");
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
        }catch(err){
            setError(true);
        }
        
    }
    return(
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <div className="search">
                    <TextField 
                        id="city" 
                        label="City Name" 
                        variant="outlined" 
                        size='small' 
                        required 
                        value={city}
                        onChange={handleChange}
                        className='Search-input'
                    /> 
                    <Button variant="contained" type="Submit" size="medium">Search</Button>
                   
                    {error && <Alert severity="error" style={{marginTop:"1rem"}}>No such place exists!</Alert>}
                </div>
            
            </form>

        </div>
    );
}