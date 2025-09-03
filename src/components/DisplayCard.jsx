import { FaLocationPin } from "react-icons/fa6";
import { FaClock } from "react-icons/fa6";
const DisplayCard = ({data}) =>
{
    if (!data || !data.weather) {
    return <p>Loading...</p>;
    }

    const {description, icon} = data.weather[0];
    return (
        <div className='display'>
            <p className="location"><FaLocationPin className='location-pin'/>{data.name} ({data.coord.lat},{data.coord.lon}) - {data.sys.country}</p> 
            <img className='weather-type' src={`https://openweathermap.org/img/wn/${icon}@2x.png`}/>
            <p className='description'>{description}</p>
            <p className="temperature">{data.main.temp}°C</p>
            <p className="date-time"><FaClock className="clock"/> {new Date(
                    Date.now() + (data.timezone * 1000) - (new Date().getTimezoneOffset() * 60000)
                ).toLocaleString()}</p>  
        </div>
        
    );
}

export default DisplayCard;