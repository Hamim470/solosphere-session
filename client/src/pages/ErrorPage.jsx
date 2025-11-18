// src/pages/ErrorPage.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import errorAnimation from "../assets/animations//404errorGLiTch2.json"; // optional — put a Lottie JSON here

const AnimatedFallback = () => (
  <svg
    className="w-40 h-40 mx-auto"
    viewBox="0 0 120 120"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="g" x1="0" x2="1">
        <stop offset="0" stopColor="#f43f5e" />
        <stop offset="1" stopColor="#fb923c" />
      </linearGradient>
    </defs>

    {/* rotating circle */}
    <g transform="translate(60,60)">
      <circle
        r="34"
        stroke="url(#g)"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
        className="animate-spin-slow"
      />
      {/* exclamation mark */}
      <rect x="-3.5" y="-14" width="7" height="22" rx="3" fill="#fff" />
      <circle cx="0" cy="18" r="4" fill="#fff" />
    </g>
    <style>
      {`
        .animate-spin-slow {
          transform-origin: 60px 60px;
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}
    </style>
  </svg>
);

const ErrorPage = ({ title = "Something went wrong", message, showRetry = true }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 p-6">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-2xl border overflow-hidden">
        <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* left: animation */}
          <div className="flex flex-col items-center justify-center">
            {/* try to render Lottie; if not available, falls back to SVG */}
            {errorAnimation ? (
              <div className="w-60 h-60">
                <Lottie animationData={errorAnimation} loop={true} />
              </div>
            ) : (
              <AnimatedFallback />
            )}

            <p className="mt-4 text-sm text-gray-500 text-center">
              If you reached this page unexpectedly, try refreshing or go back home.
            </p>
          </div>

          {/* right: message + actions */}
          <div className="px-3 md:px-6">
            <h1 className="text-3xl md:text-4xl font-extrabold text-stone-800 mb-3">
              {title}
            </h1>

            <p className="text-gray-600 mb-6">
              {message ||
                "We ran into an unexpected problem. Try refreshing the page, or return to the homepage."}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => navigate(-1)}
                className="w-full sm:w-auto px-5 py-3 bg-stone-800 text-white rounded-lg font-semibold hover:bg-stone-900 transition"
              >
                Go Back
              </button>

              <Link
                to="/"
                className="w-full sm:w-auto px-5 py-3 border border-stone-200 rounded-lg text-stone-800 text-center font-semibold hover:bg-stone-100 transition"
              >
                Go Home
              </Link>

              {showRetry && (
                <button
                  onClick={() => window.location.reload()}
                  className="w-full sm:w-auto px-5 py-3 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition"
                >
                  Refresh
                </button>
              )}
            </div>

            <div className="mt-6 text-xs text-gray-400">
              <p>
                Tip: If the problem persists, check the console for errors and contact the site
                administrator with the details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
