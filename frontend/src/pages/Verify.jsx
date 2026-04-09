import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";

const Verify = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [resendLoading, setResendLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      verifyEmail(token);
    }
  }, [searchParams]);

  const verifyEmail = async (token) => {
    setVerifying(true);
    try {
      const res = await axios.get("http://localhost:8000/api/v1/users/verify", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setMessage(res.data.message || "Email verified successfully!");
      setIsVerified(true);
      // Redirect to login after successful verification
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Verification failed. The link may be expired.",
      );
    }
    setVerifying(false);
  };

  const handleResend = async () => {
    setResendLoading(true);
    try {
      // This would need the user's email - for now just show a message
      setMessage(
        "Please check your email for the verification link. If you didn't receive it, try registering again.",
      );
    } catch (error) {
      setMessage("Failed to resend email. Please try again.");
    }
    setResendLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-sky-500 to-cyan-50 px-4 py-8 sm:px-6 sm:py-10">
      <div className="w-full max-w-md backdrop-blur-sm bg-white/90 border border-white/60 rounded-xl shadow-lg p-6 sm:p-8 text-center">
        <div className="mb-6">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-green-500 text-white">
            {verifying ? (
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            ) : isVerified ? (
              <svg
                className="w-8 h-8"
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
            ) : (
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            )}
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {verifying
              ? "Verifying..."
              : isVerified
                ? "Email Verified!"
                : "Check Your Email"}
          </h2>
          <p className="text-slate-600 mb-4">
            {verifying
              ? "Please wait while we verify your email..."
              : isVerified
                ? "Your email has been successfully verified. You can now sign in."
                : "We've sent a verification link to your email address. Click the link to activate your account."}
          </p>

          {error && (
            <div className="rounded-lg bg-red-100 text-red-700 p-3 text-sm mb-4">
              {error}
            </div>
          )}
          {message && (
            <div className="rounded-lg bg-blue-100 text-blue-700 p-3 text-sm mb-4">
              {message}
            </div>
          )}

          {!isVerified && !verifying && (
            <div className="space-y-3">
              <button
                onClick={handleResend}
                disabled={resendLoading}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-700 hover:to-indigo-700 disabled:opacity-70 transition"
              >
                {resendLoading ? "Sending..." : "Resend Verification Email"}
              </button>

              <p className="text-xs text-slate-500">
                Didn't receive the email? Check your spam folder or click resend
                above.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 pt-4">
          <p className="text-sm text-slate-600">
            Already verified?{" "}
            <button
              onClick={() => navigate("/login")}
              className="font-semibold text-blue-600 hover:text-blue-800"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Verify;
