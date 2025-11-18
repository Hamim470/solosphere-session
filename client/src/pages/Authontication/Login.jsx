import { FcGoogle } from "react-icons/fc";
import { Link, Navigate } from "react-router-dom";
import Lottie from "lottie-react";
import loginAnimation from "../../assets/animations/Login.json";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";

const Login = () => {
    const { continueWithGoogle, loginWithEmailAndPassword } = useAuth();
    const handleContinueWithGoogle = () => {
        continueWithGoogle()
            .then(res => {
                console.log(res);
                toast.success('Successful!');
                <Navigate to='/'></Navigate>
            })
            .catch(err => {
                console.log(err);
                toast.error(err.message)

            })
    }
    const handleLogin=(e)=>{
        e.preventDefault();
        const email=e.target.email.value;
        const password=e.target.password.value;
        loginWithEmailAndPassword(email,password)
        .then(res=>{
            toast.success('Login Successful!');
            console.log(res.user);
            <Navigate to='/'></Navigate>
        })
        .catch(err=>{
            toast.error(err.message);
            console.log(err);
        })
    }
    return (
        <div className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-stone-100 px-4">

            {/* Left Animation Section */}
            <div className="w-full md:w-1/2 p-6">
                <Lottie animationData={loginAnimation} loop={true} autoplay={true} />
            </div>

            {/* Right Login Form Section */}
            <div className="w-full md:w-1/3 bg-stone-50 shadow-lg border border-stone-200 rounded-xl p-6 md:p-10">
                <h2 className="text-2xl font-bold text-center mb-6 text-stone-800">
                    Welcome Back
                </h2>

                <button
                    onClick={handleContinueWithGoogle}
                    className="w-full flex items-center justify-center gap-2 border border-stone-300 rounded-lg py-2 mt-4 hover:bg-stone-200 transition font-semibold text-stone-800"
                >
                    <FcGoogle size={24} />
                    Continue with Google
                </button>

                <div className="flex items-center gap-3 my-4">
                    <div className="flex-1 h-px bg-stone-300"></div>
                    <span className="text-stone-500 text-sm font-medium">OR LOGIN WITH EMAIL</span>
                    <div className="flex-1 h-px bg-stone-300"></div>
                </div>

                <form onSubmit={handleLogin}>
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
                        Login
                    </button>
                </form>

                <p className="text-center mt-4 text-sm text-stone-600">
                    Don’t have an account?
                    <Link to="/register" className="text-stone-800 font-semibold ml-1 hover:underline">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
