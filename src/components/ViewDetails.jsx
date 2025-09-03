import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
const ViewDetails = () =>
{
    return (
        <div className='view-details'><Link to='/dashboard' className="view-details-link">View Details <FaArrowRight/></Link></div>
    )
}

export default ViewDetails;