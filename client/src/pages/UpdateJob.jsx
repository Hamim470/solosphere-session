import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import { useLoaderData, useParams } from "react-router-dom";

const AddJobs = () => {
    const {id}=useParams();
    const { user } = useAuth();
    const [preData]=useLoaderData();
    console.log(preData)
    const [formData, setFormData] = useState({
        job_title: "",
        buyer_email: "",
        deadline: "",
        category: "",
        min_price: "",
        max_price: "",
        description: "",
    });

    // handle inputs
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // submit job
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(formData.buyer_email)
        try {
          const { data } = await axios.put(
            `${import.meta.env.VITE_API_URL}/job/${id}`,
            formData
          );
          toast.success("Job Posted Successfully!");
          console.log(data);
        } catch (error) {
          toast.error("Failed to post job");
          console.log(error);
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-10">
            <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
                Post a New Job
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Job Title */}
                <div>
                    <label className="block font-semibold mb-1">Job Title</label>
                    <input
                        type="text"
                        name="job_title"
                        defaultValue={preData.job_title}
                        onChange={handleChange}
                        className="w-full input input-bordered p-3 rounded-lg"
                        placeholder="Enter job title"
                        required
                    />
                </div>

                {/* Buyer Email */}
                <div>
                    <label className="block font-semibold mb-1">Email</label>
                    <input
                        type="email"
                        name="buyer_email"
                        defaultValue={user?.email}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                        required
                    />
                </div>

                {/* Deadline */}
                <div>
                    <label className="block font-semibold mb-1">Deadline</label>
                    <input
                        type="date"
                        name="deadline"
                        defaultValue={preData.deadline}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                        required
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="block font-semibold mb-1">Category</label>
                    <select
                        name="category"
                        defaultValue={preData.category}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Web Development">Web Development</option>
                        <option value="Graphics Design">Graphics Design</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                    </select>
                </div>

                {/* Price Range */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block font-semibold mb-1">Min Price</label>
                        <input
                            type="number"
                            name="min_price"
                            defaultValue={preData.min_price}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg"
                            placeholder="Minimum price"
                            required
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-1">Max Price</label>
                        <input
                            type="number"
                            name="max_price"
                            defaultValue={preData.max_price}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg"
                            placeholder="Maximum price"
                            required
                        />
                    </div>
                </div>

                {/* Description */}
                <div>
                    <label className="block font-semibold mb-1">Description</label>
                    <textarea
                        name="description"
                        defaultValue={preData.description}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg h-32"
                        placeholder="Describe the job in detail"
                        required
                    ></textarea>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white font-semibold p-3 rounded-lg mt-3 hover:bg-blue-700 transition-all"
                >
                    Post Job
                </button>
            </form>
        </div>
    );
};

export default AddJobs;
