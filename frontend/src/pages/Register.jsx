import { useState } from "react";
import axios from "axios";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleRegister = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/auth/register", form);
    window.location.href = "/login";
  };

  return (
    <div className="flex justify-center mt-20">
      <form onSubmit={handleRegister} className="w-96 p-6 shadow-lg">
        <h2 className="text-xl mb-4 font-bold">Register</h2>

        <input
          placeholder="Name"
          className="w-full mb-3 p-2 border"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          className="w-full mb-3 p-2 border"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <select
          className="w-full mb-3 p-2 border"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="user">Candidate</option>
          <option value="recruiter">Recruiter</option>
        </select>

        <button className="bg-green-600 text-white w-full py-2">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
