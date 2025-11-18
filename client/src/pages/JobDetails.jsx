import { useLoaderData } from "react-router-dom";
import { useState } from "react";
import useAuth from './../hooks/useAuth';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import { toast } from 'react-hot-toast';

const JobDetails = () => {
    const { user } = useAuth();
    const job = useLoaderData();
    const [price, setPrice] = useState("");
    const [comment, setComment] = useState("");
    const [email, setEmail] = useState("");
    const [startDate, setStartDate] = useState(new Date());


    const handleFormSubmission = async (e) => {
        e.preventDefault();
        const jobId = job._id;
        const buyer_email = job.buyer_email;
        const status = 'Pending';
        const deadline = startDate;
        const job_title = job.job_title;
        const category = job.category;

        const bidData = {
            jobId, email, price, deadline, comment, job_title, category, status, buyer_email
        };

        if(user?.email === buyer_email)
            return toast.error("Action not permitted!");

        if(price<parseFloat(job.min_price))
            return toast.error("Offer more or at least equal to Minimum Price");

        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/bid`, bidData)
        }
        catch (err) {
            console.log(err);
            console.log('Hi, I am error', err.message)
        }
    }

    return (
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl border">

            {/* Job Title */}
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
                {job.job_title}
            </h1>

            {/* Category + Deadline */}
            <div className="flex justify-between text-gray-600 text-sm mb-4">
                <p><span className="font-semibold">Category:</span> {job.category}</p>
                <p><span className="font-semibold">Deadline:</span> {job.deadline}</p>
            </div>

            {/* Description */}
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {job.description}
            </p>

            {/* Price Range */}
            <div className="p-4 bg-gray-100 rounded-lg mb-6">
                <p className="text-gray-700">
                    <span className="font-bold text-green-600">Budget:</span>
                    ${job.min_price} - ${job.max_price}
                </p>
            </div>

            {/* Buyer Email */}
            <p className="text-gray-500 mb-8">
                <span className="font-semibold">Buyer Email:</span> {job.buyer_email}
            </p>

            {/* ---------------------------------------------------------------- */}
            {/*                    PLACE A BID SECTION                           */}
            {/* ---------------------------------------------------------------- */}
            <div className="mt-10 p-6 bg-blue-50 rounded-xl border border-blue-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Place a Bid</h2>

                <form onSubmit={handleFormSubmission} className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {/* Price */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">
                            Your Bid Price ($)
                        </label>
                        <input
                            type="number"
                            defaultValue={job.max_price}
                            onChange={(e) => setPrice(parseFloat(e.target.value))}
                            placeholder="Enter price"
                            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">
                            Your Email
                        </label>
                        <input
                            type="email"
                            defaultValue={user.email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>




                    {/* Comment */}
                    <div className="md:col-span-2">
                        <label className="block text-gray-700 font-semibold mb-1">
                            Your Comment
                        </label>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Write something..."
                            className="w-full p-3 border rounded-lg h-28 outline-none focus:ring-2 focus:ring-blue-400"
                        ></textarea>
                    </div>

                    {/* deadline */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">
                            Deadline
                        </label>

                        <DatePicker className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400" selected={startDate} onChange={(date) => setStartDate(date)} />
                    </div>
                    {/* Submit Button */}
                    <div className="md:col-span-2">
                        <button
                            type="submit"
                            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                        >
                            Submit Bid
                        </button>
                    </div>

                </form>
            </div>

        </div>
    );
};

export default JobDetails;
