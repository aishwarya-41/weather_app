const ExtraDetails = ({data}) => {
    return (
        <div className='extra'>
            <div className='extra-1'>
                <p>Humidity: {data.main.humidity}%</p>
                <p>Feels Like: {data.main.feels_like}°C</p>
            </div>
            <div className="extra-2">
                <p>Wind: {data.wind.speed}km/h</p>
                <p>Cloud Cover: {data.clouds.all}%</p>
            </div>
        </div>
    )
}

export default ExtraDetails;