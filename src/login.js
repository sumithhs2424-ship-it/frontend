import { useState } from "react";
import axios from "axios";

function Login({ onLoginSuccess }) {

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = async () => {
  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/login",
      {
        username,
        password,
      }
    );

    console.log(response.data);

    if (!response?.data?.access_token) {
      throw new Error("Missing token from login response");
    }

    onLoginSuccess({ ...response.data, username });

  } catch (error) {
    console.log(error);
    alert("Invalid Login");
  }
};


  return (

    <div className="min-h-screen flex justify-center items-center bg-black">

      <div className="bg-gray-900 p-10 rounded-3xl w-[400px]">

        <h1 className="text-4xl text-white font-bold mb-8">

          Login
        </h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-5"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-5"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-cyan-500 p-4 rounded-xl font-bold"
        >

          Login

        </button>

      </div>

    </div>
  );
}

export default Login;