import { FcGoogle } from "react-icons/fc";
import { Link, Navigate } from "react-router-dom";
import Lottie from "lottie-react";
import registerAnimation from "../../assets/animations/Register.json"; // your Lottie JSON
import useAuth from "../../hooks/useAuth";
import { updateProfile } from "firebase/auth";
import toast from "react-hot-toast";

const Register = () => {
  const { createUser, continueWithGoogle } = useAuth();

  const handleRegister = e => {
    e.preventDefault();
    const name = e.target.name.value;
    const photoUrl = e.target.photoUrl.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    createUser(email, password, name, photoUrl)
      .then(result => {
        console.log(result);
        toast.success('Registration Successful!');
        <Navigate to='/login'></Navigate>
        return updateProfile(result.user, {
          displayName: name,
          photoURL: photoUrl
        });
      })
      .catch(error => {
        console.log(error);
        toast.error(error.message)
      })
  }

  const handleContinueWithGoogle = () => {
    continueWithGoogle()
      .then(res => {
        console.log(res);
        toast.success('Registration Successful!');
        <Navigate to='/login'></Navigate>
      })
      .catch(err => {
        console.log(err);
        toast.error(err.message)

      })
  }
  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-stone-100 px-4">

      {/* Left Animation Section */}
      <div className="w-full md:w-1/2 p-6">
        <Lottie animationData={registerAnimation} loop={true} autoplay={true} />
      </div>

      {/* Right Registration Form Section */}
      <div className="w-full md:w-1/3 bg-stone-50 shadow-lg border border-stone-200 rounded-xl p-6 md:p-10">
        <h2 className="text-2xl font-bold text-center mb-6 text-stone-800">
          Create Account
        </h2>

        {/* Google Sign In */}
        <button
          onClick={handleContinueWithGoogle}
          className="w-full flex items-center justify-center gap-2 border border-stone-300 rounded-lg py-2 mt-4 hover:bg-stone-200 transition font-semibold text-stone-800"
        >
          <FcGoogle size={24} />
          Continue with Google
        </button>

        {/* Separator */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-stone-300"></div>
          <span className="text-stone-500 text-sm font-medium">OR REGISTER WITH EMAIL</span>
          <div className="flex-1 h-px bg-stone-300"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister}>
          <label className="block mb-3">
            <span className="text-stone-700">Full Name</span>
            <input
              name="name"
              type="text"
              placeholder="Enter your full name"
              className="w-full mt-1 p-2 border border-stone-300 rounded-lg focus:outline-none focus:ring focus:ring-stone-400 text-stone-700"
            />
          </label>

          <label className="block mb-3">
            <span className="text-stone-700">Photo URL</span>
            <input
              name="photoUrl"
              type="text"
              placeholder="Enter your Photo URL"
              className="w-full mt-1 p-2 border border-stone-300 rounded-lg focus:outline-none focus:ring focus:ring-stone-400 text-stone-700"
            />
          </label>

          <label className="block mb-3">
            <span className="text-stone-700">Email</span>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              className="w-full mt-1 p-2 border border-stone-300 rounded-lg focus:outline-none focus:ring focus:ring-stone-400 text-stone-700"
            />
          </label>

          <label className="block mb-4">
            <span className="text-stone-700">Password</span>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              className="w-full mt-1 p-2 border border-stone-300 rounded-lg focus:outline-none focus:ring focus:ring-stone-400 text-stone-700"
            />
          </label>

          <button
            type="submit"
            className="w-full bg-stone-800 hover:bg-stone-900 text-stone-100 font-semibold py-2 rounded-lg transition"
          >
            Register
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-stone-600">
          Already have an account?
          <Link to="/login" className="text-stone-800 font-semibold ml-1 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
