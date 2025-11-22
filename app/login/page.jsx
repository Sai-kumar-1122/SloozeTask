"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

export default function LoginPage() {
  const router = useRouter();

  const [user, setUser] = useState({ email: "", password: "" });
  const [isManagerLogin, setIsManagerLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  
  const dummyUsers = [
    { id: 1, email: "manager11@gmail.com", password: "manager@1122", role: "manager" },
    { id: 2, email: "storekeeper@gmail.com", password: "store@1122", role: "user" },
  ];

  const handleLogin = () => {
    if (!user.email || !user.password) {
      alert("Enter all fields");
      return;
    }

    const foundUser = dummyUsers.find(
      (u) => u.email === user.email && u.password === user.password
    );

    if (!foundUser) {
      alert("Invalid email or password");
      return;
    }

    document.cookie = `token=123456; path=/`;
    document.cookie = `role=${foundUser.role}; path=/`;

    if (foundUser.role === "manager") {
      router.push("/dashboard");
    } else {
      router.push("/products");
    }
  };

  return (
    <div className="login-wrapper">

      
      <div className="bg-wave"></div>
      <div className="bg-wave2"></div>
      <div className="blob red"></div>
      <div className="blob blue"></div>

      <div className="login-card">
        <h2>Login</h2>

        <div className="input-box">
          <FaEnvelope className="input-icon" />
          <input
            type="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
        </div>

        <div className="input-box">
          <FaLock className="input-icon" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
          />
          <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
          </span>
        </div>

        <div className="checkbox-wrapper">
          <input
            type="checkbox"
            id="managerCheck"
            checked={isManagerLogin}
            onChange={(e) => setIsManagerLogin(e.target.checked)}
          />
          <label htmlFor="managerCheck">Login as Manager</label>
        </div>

        <button onClick={handleLogin} className="login-btn">
          Login
        </button>
      </div>

      <style>{`
        .login-wrapper {
          height: 100vh;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          position: relative;
          overflow: hidden;
          background: #0f0f1a;
        }

       
        .blob {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.6;
          animation: blobMove 12s infinite alternate ease-in-out;
        }

        .blob.red {
          background: #ff4d6d;
          top: -80px;
          left: -80px;
        }

        .blob.blue {
          background: #4d9bff;
          bottom: -90px;
          right: -90px;
          animation-delay: 2s;
        }

        @keyframes blobMove {
          0% { transform: scale(1) translate(0, 0); }
          100% { transform: scale(1.2) translate(50px, 50px); }
        }

       
        .bg-wave, .bg-wave2 {
          position: absolute;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.12), transparent 70%);
          opacity: 0.3;
          animation: rotateWave 25s linear infinite;
          border-radius: 50%;
        }

        .bg-wave2 {
          animation-duration: 35s;
          opacity: 0.15;
        }

        @keyframes rotateWave {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .login-card {
          width: 100%;
          max-width: 420px;
          padding: 35px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.12);
          box-shadow: 0 8px 20px rgba(0,0,0,0.4);
          backdrop-filter: blur(18px);
          z-index: 10;
          color: white;
          position: relative;
        }

        h2 {
          text-align: center;
          margin-bottom: 25px;
          font-size: 28px;
          font-weight: 600;
        }

        .input-box {
          position: relative;
          margin-bottom: 22px;
        }

        .input-box input {
          width: 100%;
          padding: 16px 50px;
          font-size: 16px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.4);
          background: rgba(255,255,255,0.15);
          color: #fff;
          outline: none;
          transition: 0.3s;
        }

        .input-box input:focus {
          border-color: #6e8efb;
          box-shadow: 0 0 8px rgba(110, 142, 251, 0.6);
        }

        .input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 20px;
          color: #ddd;
        }

        .eye-icon {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 20px;
          color: #ddd;
          cursor: pointer;
        }

        .checkbox-wrapper {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
          font-size: 16px;
        }

        .login-btn {
          width: 100%;
          padding: 16px;
          background: linear-gradient(90deg, #6e8efb, #a777e3);
          color: white;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-size: 18px;
          font-weight: 600;
          transition: 0.3s;
        }

        .login-btn:hover {
          transform: scale(1.03);
          box-shadow: 0 0 15px rgba(110,142,251,0.6);
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 25px;
          }
          h2 {
            font-size: 24px;
          }
          .login-btn {
            font-size: 16px;
            padding: 14px;
          }
        }

      `}</style>
    </div>
  );
}
