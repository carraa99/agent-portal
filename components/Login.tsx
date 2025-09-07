"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className=" h-screen flex bg-gray-50">
      {/* Left side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Hello Again!
              </h1>
              <p className="text-gray-600 text-sm">
                Enter your credentials to login!
              </p>
            </div>

            <form className="space-y-6">
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all duration-200 bg-white"
                />
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all duration-200 bg-white pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <div className="text-right">
                <a
                  href="#"
                  className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
                >
                  Forgot Password? 
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg"
              >
                Sign In
              </button>

              <div className="text-center text-gray-500 text-sm">
                Don't have an account? <a href="#" className="text-blue-600 hover:text-blue-700">Sign up</a>
              </div>

             
            </form>
          </div>
        </div>
      </div>

      {/* Right side - Money Transfer Illustration */}
      <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" viewBox="0 0 100 100">
            <defs>
              <pattern
                id="grid"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 10 0 L 0 0 0 10"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Main Illustration */}
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <svg viewBox="0 0 600 400" className="w-full h-full max-w-2xl">
            {/* Global Map Background */}
            <g opacity="0.1">
              <circle cx="100" cy="150" r="40" fill="#3B82F6" />
              <circle cx="500" cy="200" r="35" fill="#10B981" />
              <circle cx="200" cy="100" r="25" fill="#F59E0B" />
              <circle cx="400" cy="300" r="30" fill="#EF4444" />
            </g>

            {/* Money Transfer Flow */}
            <g>
              {/* Source Location (Global) */}
              <g transform="translate(80, 120)">
                <circle cx="0" cy="0" r="25" fill="#3B82F6" opacity="0.8" />
                <text
                  x="0"
                  y="5"
                  textAnchor="middle"
                  className="text-xs font-bold fill-white"
                >
                  🌍
                </text>
                <text
                  x="0"
                  y="35"
                  textAnchor="middle"
                  className="text-xs font-medium fill-gray-600"
                >
                  Global
                </text>
              </g>

              {/* Transfer Arrows */}
              <g stroke="#3B82F6" strokeWidth="3" fill="none" opacity="0.6">
                <path
                  d="M 130 140 Q 300 100 400 180"
                  markerEnd="url(#arrowhead)"
                />
                <path
                  d="M 130 150 Q 300 120 400 200"
                  markerEnd="url(#arrowhead)"
                />
                <path
                  d="M 130 160 Q 300 140 400 220"
                  markerEnd="url(#arrowhead)"
                />
              </g>

              {/* Money Icons */}
              <g>
                <g transform="translate(200, 100)">
                  <rect
                    x="-8"
                    y="-8"
                    width="16"
                    height="16"
                    rx="2"
                    fill="#10B981"
                    opacity="0.8"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    className="text-xs font-bold fill-white"
                  >
                    $
                  </text>
                </g>
                <g transform="translate(250, 130)">
                  <rect
                    x="-8"
                    y="-8"
                    width="16"
                    height="16"
                    rx="2"
                    fill="#10B981"
                    opacity="0.8"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    className="text-xs font-bold fill-white"
                  >
                    €
                  </text>
                </g>
                <g transform="translate(300, 160)">
                  <rect
                    x="-8"
                    y="-8"
                    width="16"
                    height="16"
                    rx="2"
                    fill="#10B981"
                    opacity="0.8"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    className="text-xs font-bold fill-white"
                  >
                    £
                  </text>
                </g>
              </g>

              {/* Ethiopian Flag Colors */}
              <g transform="translate(450, 180)">
                <rect x="-30" y="-15" width="60" height="10" fill="#078754" />
                <rect x="-30" y="-5" width="60" height="10" fill="#FEDF00" />
                <rect x="-30" y="5" width="60" height="10" fill="#DA121A" />
                <circle cx="0" cy="0" r="8" fill="#3B82F6" opacity="0.8" />
                <text
                  x="0"
                  y="3"
                  textAnchor="middle"
                  className="text-xs font-bold fill-white"
                >
                  ET
                </text>
                <text
                  x="0"
                  y="25"
                  textAnchor="middle"
                  className="text-xs font-medium fill-gray-600"
                >
                  Ethiopia
                </text>
              </g>

              {/* Bank Buildings */}
              <g>
                <g transform="translate(380, 250)">
                  <rect
                    x="-20"
                    y="-30"
                    width="40"
                    height="30"
                    fill="#6B7280"
                    opacity="0.8"
                  />
                  <rect x="-15" y="-25" width="8" height="8" fill="#3B82F6" />
                  <rect x="-5" y="-25" width="8" height="8" fill="#3B82F6" />
                  <rect x="5" y="-25" width="8" height="8" fill="#3B82F6" />
                  <text
                    x="0"
                    y="10"
                    textAnchor="middle"
                    className="text-xs font-medium fill-gray-600"
                  >
                    Bank
                  </text>
                </g>
                <g transform="translate(480, 280)">
                  <rect
                    x="-20"
                    y="-30"
                    width="40"
                    height="30"
                    fill="#6B7280"
                    opacity="0.8"
                  />
                  <rect x="-15" y="-25" width="8" height="8" fill="#10B981" />
                  <rect x="-5" y="-25" width="8" height="8" fill="#10B981" />
                  <rect x="5" y="-25" width="8" height="8" fill="#10B981" />
                  <text
                    x="0"
                    y="10"
                    textAnchor="middle"
                    className="text-xs font-medium fill-gray-600"
                  >
                    Bank
                  </text>
                </g>
              </g>

              {/* Security Shield */}
              <g transform="translate(300, 80)">
                <path
                  d="M 0 -20 L 15 -10 L 15 10 L 0 20 L -15 10 L -15 -10 Z"
                  fill="#10B981"
                  opacity="0.8"
                />
                <text
                  x="0"
                  y="5"
                  textAnchor="middle"
                  className="text-xs font-bold fill-white"
                >
                  🔒
                </text>
              </g>

              {/* Arrow Markers */}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="7"
                  refX="9"
                  refY="3.5"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3.5, 0 7" fill="#3B82F6" />
                </marker>
              </defs>
            </g>
          </svg>
        </div>

        {/* Main Text */}
        <div className="absolute bottom-20 left-8 text-gray-700">
          <h2 className="text-2xl font-bold mb-2">Secure Global Transfers</h2>
          <p className="text-lg font-light">
            Send money to Ethiopia from anywhere in the world
          </p>
        </div>

        {/* Features */}
        <div className="absolute top-8 right-8 text-right text-gray-600">
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-end space-x-2">
              <span>🔒</span>
              <span>Bank-level Security</span>
            </div>
            <div className="flex items-center justify-end space-x-2">
              <span>⚡</span>
              <span>Instant Transfers</span>
            </div>
            <div className="flex items-center justify-end space-x-2">
              <span>🌍</span>
              <span>Global Coverage</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
