import ViewDetails from "../components/ViewDetails";
import WeatherApi from "../components/WeatherApi";

const HomePage = () => {
    return (
        <div className="homepage">
            <WeatherApi/>
            <ViewDetails />
        </div>
    );
}

export default HomePage;