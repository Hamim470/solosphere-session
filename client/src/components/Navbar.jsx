import { Link, Navigate } from "react-router-dom";
import { FaAngleDown, FaAngleUp, FaStripeS, FaUser } from "react-icons/fa";
import { useContext, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from 'react-hot-toast';


const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  console.log(user);
  return (
    <nav className="py-6">

      {/* desktop */}
      <div className="hidden md:flex justify-between items-center text-lg mt-1">
        <div className="flex items-center">
          <FaStripeS className="text-stone-800 bg-stone-400 p-0.5 text-3xl rounded-lg"></FaStripeS>
          <Link to="/" className="text-stone-800 font-bold ">SoloSphere</Link>
        </div>

        <div className="flex gap-5 text-stone-800 font-bold px-2">
          <Link to='/'>Home</Link>
          {
            user ?
              <div className="px-4" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                {userMenuOpen ?
                  <div className="relative flex flex-col justify-center items-center">
                    <img className="w-10 h-10 object-center object-cover rounded-full" src={user.photoURL} alt="" />
                    <FaAngleDown className="absolute -bottom-3"></FaAngleDown>
                  </div>
                  :
                  <div className="relative flex flex-col justify-center items-center">
                    <img className="w-10 h-10 object-center object-cover rounded-full" src={user.photoURL} alt="" />
                    <FaAngleUp className="absolute -bottom-3"></FaAngleUp>
                  </div>
                }
              </div>
              : <Link to='/login'>Login</Link>
          }
        </div>
      </div>
      {userMenuOpen &&
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col py-2 z-10">
          <Link
            to="/"
            className="md:hidden px-4 py-2 text-gray-700 hover:bg-stone-800 hover:text-stone-200 transition-all duration-150"
          >
            Home
          </Link>
          <Link
            to="/add-job"
            className="px-4 py-2 text-gray-700 hover:bg-stone-800 hover:text-stone-200 transition-all duration-150"
          >
            Add Job
          </Link>
          <Link
            to="/my-posted-jobs"
            className="px-4 py-2 text-gray-700 hover:bg-stone-800 hover:text-stone-200 transition-all duration-150"
          >
            My Posted Jobs
          </Link>
          <Link
            to="/my-bids"
            className="px-4 py-2 text-gray-700 hover:bg-stone-800 hover:text-stone-200 transition-all duration-150"
          >
            My Bids
          </Link>
          <Link
            to="/bid-requests"
            className="px-4 py-2 text-gray-700 hover:bg-stone-800 hover:text-stone-200 transition-all duration-150"
          >
            Bid Requests
          </Link>
          <button
            className="px-4 py-2 text-left text-red-600 font-medium hover:bg-stone-300 transition-all duration-150"
          >
            Log Out
          </button>
        </div>
      }
      {/* mobile */}
      <div>
        <div className="flex md:hidden items-end">
          <FaStripeS className="text-stone-800 bg-stone-400 p-0.5 text-3xl rounded-lg"></FaStripeS>
          <Link to="/" className="text-stone-800 font-bold ">SoloSphere</Link>
        </div>
        {userMenuOpen &&
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col py-2 z-10">
            <Link
              to="/"
              className="md:hidden px-4 py-2 text-gray-700 hover:bg-stone-800 hover:text-stone-200 transition-all duration-150"
            >
              Home
            </Link>
            <Link
              to="/add-job"
              className="px-4 py-2 text-gray-700 hover:bg-stone-800 hover:text-stone-200 transition-all duration-150"
            >
              Add Job
            </Link>
            <Link
              to="/my-posted-jobs"
              className="px-4 py-2 text-gray-700 hover:bg-stone-800 hover:text-stone-200 transition-all duration-150"
            >
              My Posted Jobs
            </Link>
            <Link
              to="/my-bids"
              className="px-4 py-2 text-gray-700 hover:bg-stone-800 hover:text-stone-200 transition-all duration-150"
            >
              My Bids
            </Link>
            <Link
              to="/bid-requests"
              className="px-4 py-2 text-gray-700 hover:bg-stone-800 hover:text-stone-200 transition-all duration-150"
            >
              Bid Requests
            </Link>

              <button
                onClick={() =>
                  logOut()
                    .then(() => {
                      console.log("sign out successfully!");
                      toast.success('Loged Out Successfully!');
                      <Navigate to='/login'></Navigate>
                      setUserMenuOpen(false);
                    })
                    .catch(err => {
                      console.log(err)
                    })
                }
                className={`${user ? "px-4 py-2 text-left text-red-600 font-medium hover:bg-stone-300 transition-all duration-150":"hidden"}`}
              >
                Log Out
              </button>

          </div>
        }
      </div>
    </nav>
  );
};

export default Navbar;


