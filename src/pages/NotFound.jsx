import {FaExclamationTriangle} from 'react-icons/fa'
import { Link } from 'react-router-dom';

const NotFound = () =>
{
    return (
        <div className='not-found'>
            <FaExclamationTriangle className='not-found-logo'/>
            <h1 className='not-found-heading'>404</h1>
            <h1 className='not-found-heading'>Page Not Found</h1>
            <br></br>
            <br></br>
            <br></br>
            <Link to='/' className='not-found-home'>Back to Home</Link>
        </div>
    );
}

export default NotFound;