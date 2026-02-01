import { useState, useContext } from "react";
import { loginUser } from "../services/auth";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    const res = await loginUser(form);
    login(res.data.token, res.data.role);
    window.location.href = "/dashboard";
  };

  return (
    <div className="flex justify-center mt-20">
      <form onSubmit={submit} className="bg-white p-8 shadow w-96 space-y-4">
        <h2 className="text-2xl font-bold">Login</h2>
        <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})} />
        <input type="password" placeholder="Password" onChange={(e)=>setForm({...form,password:e.target.value})} />
        <button className="bg-blue-600 text-white w-full py-2">Login</button>
      </form>
    </div>
  );
}

export default Login;
