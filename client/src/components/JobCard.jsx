import { Link } from 'react-router-dom';
const JobCard = ({ job }) => {
    return (
        <Link to={`/job/${job._id}`} className="max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden border hover:shadow-xl transition-all duration-300">
            <div className="p-5">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    {job.job_title}
                </h2>
                <p className="text-sm text-gray-500 mb-4">{job.category}</p>

                <p title={job?.description} className="text-gray-700 mb-3">
                    {job?.description
                        ? job.description.length > 40
                            ? job.description.substring(0, 40) + "..."
                            : job.description
                        : "No description available"}
                </p>


                <div className="flex justify-between text-sm text-gray-600 mb-3">
                    <span>
                        💰 ${job.min_price} - ${job.max_price}
                    </span>
                    <span>📅 Deadline: {job.deadline}</span>
                </div>

                <div className="border-t pt-3 text-sm text-gray-500">
                    <p>
                        <span className="font-semibold">Buyer Email:</span>{" "}
                        {job.buyer_email}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">Job ID: {job._id}</p>
                </div>
            </div>
        </Link>
    );
};

export default JobCard;