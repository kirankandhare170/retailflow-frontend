import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import authService from "../../services/authService";

function ResetPasswordPage() {
  const [params] = useSearchParams();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await authService.resetPassword({ token: params.get("token"), password });
      setMessage("Password updated. You can log in now.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to reset the password.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4 p-8">
      <h1 className="text-2xl font-bold text-gray-900">Reset password</h1>
      <input
        type="password"
        minLength={8}
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="New password"
        className="w-full rounded-lg border border-gray-300 px-3 py-2"
      />
      <button type="submit" className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white">
        Update password
      </button>
      {message && <p role="status">{message}</p>}
      <Link to="/login" className="text-sm text-blue-600">Back to login</Link>
    </form>
  );
}

export default ResetPasswordPage;
