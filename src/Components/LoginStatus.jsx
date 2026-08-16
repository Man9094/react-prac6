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
  const [showPassword, setShowPassword] = useState(false);
  const [userRole, setUserRole] = useState("student");

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() === STATIC_USERNAME && password === STATIC_PASSWORD) {
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("Invalid Username or Password!");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
    setError("");
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col justify-between bg-cover bg-center bg-no-repeat relative font-sans text-gray-800"
      style={{ backgroundImage: `url('/guni-bg.png')` }}
    >
      {/* Dark Navy Overlay using Pure Tailwind */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1f3a]/90 via-[#0b1f3a]/80 to-[#0b1f3a]/95 backdrop-blur-[2px]"></div>

      {/* Top Navbar */}
      <header className="relative z-10 w-full bg-[#0b1f3a]/90 border-b border-[#dfa837]/30 px-6 py-3 flex justify-between items-center shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="bg-white p-2 rounded-lg shadow-sm">
            <img
              src="/guni-logo.png"
              alt="Ganpat University Logo"
              className="h-9 object-contain"
            />
          </div>
          <div>
            <h1 className="text-white font-extrabold text-lg tracking-wide uppercase">
              Ganpat University
            </h1>
            <p className="text-[11px] text-amber-300/80 font-serif">
              ॥ विद्यया समाजोत्कर्ष: ॥ • NAAC 'A' Grade
            </p>
          </div>
        </div>

        <div className="hidden sm:block text-right">
          <span className="inline-block bg-[#dfa837] text-[#0b1f3a] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            Student & Staff Portal
          </span>
        </div>
      </header>

      {/* Main Login / Dashboard Container */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/50 overflow-hidden">
          
          {/* Header Banner inside Card */}
          <div className="bg-[#0b1f3a] text-white p-6 text-center border-b border-[#dfa837]/40 relative">
            <div className="bg-white p-3 rounded-xl shadow-md inline-block mb-2">
              <img
                src="/guni-logo.png"
                alt="Ganpat University"
                className="h-12 object-contain mx-auto"
              />
            </div>
            <h2 className="text-xl font-bold tracking-wide">
              {isLoggedIn ? "Student Dashboard" : "Sign In to Portal"}
            </h2>
            <p className="text-xs text-amber-200/80 mt-1">
              {isLoggedIn ? "Ganpat University Student Account" : "Enter your credentials to access your account"}
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {isLoggedIn ? (
              /* --- LOGGED IN DASHBOARD VIEW --- */
              <div className="space-y-6 text-center">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold border-2 border-emerald-500 shadow-md">
                  ✓
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                    Authenticated
                  </span>
                  <h3 className="text-2xl font-bold text-[#0b1f3a] mt-2">
                    Welcome, {STATIC_USERNAME}!
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    B.Tech Computer Engineering • Semester 5
                  </p>
                </div>

                {/* Info Card */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-left text-xs space-y-2 text-gray-700 shadow-inner">
                  <div className="flex justify-between border-b border-gray-200 pb-1.5">
                    <span className="text-gray-500">Student ID:</span>
                    <span className="font-mono font-bold text-[#0b1f3a]">{STATIC_USERNAME}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-1.5">
                    <span className="text-gray-500">Institute:</span>
                    <span className="font-semibold text-gray-800">U. V. Patel College of Engineering</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Portal Status:</span>
                    <span className="font-bold text-emerald-600">Active</span>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm rounded-xl shadow-lg transition duration-200 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span>Logout Account</span>
                </button>
              </div>
            ) : (
              /* --- LOGIN FORM VIEW --- */
              <form onSubmit={handleLogin} className="space-y-5">
                
                {/* Role Tabs */}
                <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setUserRole("student")}
                    className={`flex-1 py-2 rounded-lg transition cursor-pointer ${
                      userRole === "student"
                        ? "bg-[#0b1f3a] text-[#dfa837] shadow-sm font-bold"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserRole("faculty")}
                    className={`flex-1 py-2 rounded-lg transition cursor-pointer ${
                      userRole === "faculty"
                        ? "bg-[#0b1f3a] text-[#dfa837] shadow-sm font-bold"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Faculty / Staff
                  </button>
                </div>

                {/* Username Input */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-700">
                    {userRole === "student" ? "User ID / Enrolment No." : "Employee ID"}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. MANN"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0b1f3a] focus:border-transparent transition outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-semibold text-gray-700">
                      Password
                    </label>
                    <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-[11px] font-semibold text-[#0b1f3a] hover:underline">
                      Forgot Password?
                    </a>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="e.g. MAN@9094"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0b1f3a] focus:border-transparent transition outline-none"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                      {showPassword ? (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.015 10.015 0 014.28-.909c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21M3 3l18 18" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {/* Error Banner */}
                {error && (
                  <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded-r-lg text-xs text-red-700 flex items-center space-x-2">
                    <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <span>{error}</span>
                  </div>
                )}

                {/* Login Button */}
                <button
                  type="submit"
                  className="w-full py-3 bg-[#0b1f3a] hover:bg-[#132e54] text-[#dfa837] border border-[#dfa837]/30 font-bold text-sm rounded-xl shadow-lg transition duration-200 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>LOGIN TO PORTAL</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>

                {/* Test Credentials Footer */}
                <div className="pt-2 text-center border-t border-gray-200">
                  <span className="text-[11px] text-gray-500 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full font-mono">
                    🔑 ID: <strong className="text-[#0b1f3a]">MANN</strong> | Pass: <strong className="text-[#0b1f3a]">MAN@9094</strong>
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full bg-[#0b1f3a]/95 text-gray-400 text-xs py-3 px-6 text-center border-t border-[#dfa837]/20">
        © {new Date().getFullYear()} Ganpat University. All Rights Reserved. • Ganpat Vidyanagar, Gujarat
      </footer>
    </div>
  );
}

export default LoginStatus;
