import { useEffect, useState } from "react";
import axios from "axios";
import useAuth from "../hooks/useAuth";
import toast from "react-hot-toast";
import { Link } from 'react-router-dom';


const MyPostedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/jobs?email=${user.email}`
      );
      setJobs(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete=async(id)=>{
    try{
      const {data}=await axios.delete(`${import.meta.env.VITE_API_URL}/job/${id}`);
      console.log(data);

      toast.success('Delete Successful');

      // refresh ui
      fetchMyJobs();
    }
    catch(err){
      console.log(err.message);
      toast.error(err.message);
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        My Posted Jobs
      </h2>

      <div className="overflow-x-auto shadow-lg rounded-xl border">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3 border">Job Title</th>
              <th className="p-3 border">Category</th>
              <th className="p-3 border">Deadline</th>
              <th className="p-3 border">Price</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {jobs?.length > 0 ? (
              jobs.map((job) => (
                <tr key={job._id} className="hover:bg-gray-50">
                  <td className="p-3 border">{job.job_title}</td>
                  <td className="p-3 border">{job.category}</td>
                  <td className="p-3 border">{job.deadline}</td>
                  <td className="p-3 border">
                    ${job.min_price} - ${job.max_price}
                  </td>
                  <td className="p-3 border text-green-600 font-semibold">
                    Open
                  </td>
                  <td className="p-3 border flex items-center gap-3">
                    <Link to={`/update/${job._id}`} className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-blue-500 text-white font-medium shadow-md hover:bg-blue-600 hover:shadow-lg transition-all duration-200">
                      <span>✏️</span> Edit
                    </Link>

                    <button onClick={()=>{handleDelete(job._id)}} className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-red-500 text-white font-medium shadow-md hover:bg-red-600 hover:shadow-lg transition-all duration-200">
                      <span>🗑️</span> Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  className="p-5 text-center text-gray-500"
                  colSpan="6"
                >
                  No jobs posted yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyPostedJobs;
