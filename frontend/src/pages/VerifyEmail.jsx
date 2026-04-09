import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    } else {
      setStatus("error");
      setError("No verification token found. Please check your email link.");
    }
  }, [token]);

  const verifyEmail = async (token) => {
    try {
      const res = await axios.get("http://localhost:8000/api/v1/users/verify", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStatus("success");
      setMessage(res.data.message || "Email verified successfully!");

      // Redirect to login after success
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (err) {
      setStatus("error");
      setError(
        err.response?.data?.message ||
          "Verification failed. The link may be expired or invalid.",
      );
    }
  };

  const getStatusDisplay = () => {
    switch (status) {
      case "verifying":
        return {
          icon: (
            <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin mx-auto mb-4"></div>
          ),
          title: "Verifying Your Email",
          subtitle: "Please wait while we verify your email address...",
          color: "text-slate-600",
        };
      case "success":
        return {
          icon: (
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-emerald-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          ),
          title: "Email Verified!",
          subtitle: message,
          color: "text-emerald-600",
        };
      case "error":
        return {
          icon: (
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
          ),
          title: "Verification Failed",
          subtitle: error,
          color: "text-red-600",
        };
      default:
        return {
          icon: null,
          title: "Verifying Email",
          subtitle: "Please wait...",
          color: "text-slate-600",
        };
    }
  };

  const { icon, title, subtitle, color } = getStatusDisplay();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-sky-500 to-cyan-50 px-4 py-8 sm:px-6 sm:py-10">
      <div className="w-full max-w-md backdrop-blur-sm bg-white/90 border border-white/60 rounded-xl shadow-lg p-6 sm:p-8 text-center">
        <div className="mb-6">
          {icon}

          <h2 className="text-2xl font-bold text-slate-800 mb-2">{title}</h2>
          <p className={`text-sm ${color} mb-4`}>{subtitle}</p>

          {status === "success" && (
            <div className="text-xs text-slate-500">
              Redirecting to login page in a few seconds...
            </div>
          )}

          {status === "error" && (
            <div className="space-y-3 mt-4">
              <button
                onClick={() => navigate("/signup")}
                className="w-full py-2 px-4 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-700 hover:to-indigo-700 transition"
              >
                Back to Sign Up
              </button>
              <p className="text-xs text-slate-500">
                Need a new verification link? Try registering again.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 pt-4">
          <p className="text-sm text-slate-600">
            Having trouble?{" "}
            <a
              href="/login"
              className="font-semibold text-blue-600 hover:text-blue-800"
            >
              Contact Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
