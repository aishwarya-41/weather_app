import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import DisplayCard from "./DisplayCard";
import ExtraDetails from "./ExtraDetails";

const WeatherApi = () =>
{
    const [query,setQuery] = useState('London');
    const [weather, setWeather] = useState(null);

    const callApi = async (city) => {

        if(!city)
        {
            return;
        }
        try {
            const api_key = 'your_api_key'; 
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;

            const response = await fetch(url);
            const data = await response.json();

            if (response.ok)
            {
                setWeather(data);
                setQuery(city);
            }
        }
        catch (error)
        {
            console.log(error);
        }
    };

    useEffect(()=> {
        callApi(query);
    },[query]);

    return (
        <>
            <SearchBar callApi={callApi}/>
            {weather && <DisplayCard data={weather}/>}
            {weather && <ExtraDetails data={weather}/>}
        </>
    );
}

export default WeatherApi;