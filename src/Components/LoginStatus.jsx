import React, { useState } from "react";


// ID: MANN
// Password: MAN@9094
const STATIC_USERNAME = "MANN";
const STATIC_PASSWORD = "MAN@9094";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (username === STATIC_USERNAME && password === STATIC_PASSWORD) {
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("Invalid username or password!");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center">

        
        {isLoggedIn ? (
          <>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <span className="text-3xl">✓</span>
            </div>

            <h1 className="text-3xl font-bold text-gray-800">
              Welcome Back, {STATIC_USERNAME}!
            </h1>

            <p className="mt-3 text-gray-600">
              You are successfully logged in.
            </p>

            <button
              onClick={handleLogout}
              className="mt-6 w-full rounded-lg bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
              <span className="text-3xl">🔒</span>
            </div>

            <h1 className="text-3xl font-bold text-gray-800">
              Welcome!
            </h1>

            <p className="mt-3 text-gray-600">
              Please log in to continue.
            </p>

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-4 w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-blue-500 focus:outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-3 w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-blue-500 focus:outline-none"
            />

            {error && (
              <p className="mt-3 text-red-500 font-semibold">{error}</p>
            )}

            <button
              onClick={handleLogin}
              className="mt-6 w-full rounded-lg bg-blue-500 px-5 py-3 font-semibold text-white hover:bg-blue-600"
            >
              Login
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default LoginStatus;
