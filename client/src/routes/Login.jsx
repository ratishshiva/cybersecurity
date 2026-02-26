import { useState } from "react";

export default function Login({ onLogin, onSwitchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // hackathon simple login
    if (!email || !password) return;

    onLogin({
      email,
      name: "Security Analyst"
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <div className="w-full max-w-md card p-8">

        {/* Title */}
        <h1 className="text-2xl font-bold text-center mb-2">
          Sentinel Lite
        </h1>

        <p className="text-sm text-slate-400 text-center mb-6">
          Security Monitoring & Threat Alert System
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="text-sm text-slate-400">Email</label>
            <input
              type="email"
              placeholder="admin@security.com"
              className="w-full mt-1 p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm text-slate-400">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full mt-1 p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full p-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-slate-400 mt-6 text-center">
          Don&apos;t have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToSignup}
            className="text-blue-400 hover:text-blue-300 font-medium"
          >
            Create account
          </button>
        </p>
      </div>
    </div>
  );
}