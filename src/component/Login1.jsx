import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [state, setState] = useState();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const result = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: email,
          password: pass,
        }),
      });

      console.log(result);

      const data = await result.json();

      const acess = data.accessToken; // token
      localStorage.setItem("acesstoken", acess);
      console.log(`token-${acess}`);

      if (result.ok) {
        navigate("/dashboard");
        setState(data);
      } else {
        setError("APi failed");
        alert("Login Failed!!");
      }
      console.log(data);
    } catch (error) {
      console.error("login error", error);
    }
  }; //prv route and routing react

  return (
    <div className="flex h-screen items-center justify-center bg-blue-500">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm">
        <p className="text-lg font-semibold mb-2 text-gray-700">Email:</p>
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:border-blue-500"
        />

        <p className="text-lg font-semibold mb-2 text-gray-700">Pass:</p>
        <input
          type="password"
          name="pass"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 mb-6 focus:outline-none focus:border-blue-500"
        />

        <button
          onClick={fetchData}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded transition duration-200"
        >
          Login
        </button>
        {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
      </div>
    </div>
  );
}

export default Login;
