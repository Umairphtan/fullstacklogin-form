import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios"

function Signup() {

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
    });
    const navigate = useNavigate();

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }


    // naviagte("/login")
    async function Sumbithandler(e) {
        e.preventDefault();
        setForm({
            username: "",
            email: "",
            password: "",
        });

        try {
            const res = await axios.post("http://localhost:3000/api/users/signup", form, {
                headers: { "Content-Type": "application/json" }
            });
            console.log("Axios Response:", res);
            const data = res.data;
            if (data.success) {
                toast.success(data.message);

                navigate("/login");
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log("Axios Error:", error.response); // 🔹 check response from server
            toast.error(error.response?.data?.message || "Kuch galat ho gaya!");
        }

    }




    return (
        <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">

            {/* GOLD GLOW ANIMATION BACKGROUND */}
            <div className="absolute w-[500px] h-[500px] bg-yellow-600/20 blur-3xl rounded-full animate-pulse -top-32 -left-20"></div>
            <div className="absolute w-[500px] h-[500px] bg-yellow-500/30 blur-3xl rounded-full animate-pulse delay-200 -bottom-32 -right-20"></div>

            {/* CARD */}
            <div className="w-full max-w-md p-8 rounded-2xl border border-yellow-500/30 bg-white/5 backdrop-blur-xl shadow-[0_0_25px_rgba(255,215,0,.3)]
      animate-slideUp">

                <h2 className="text-3xl font-bold text-center text-white mb-6 tracking-wide">
                    Create Account
                </h2>

                <form onSubmit={Sumbithandler} className="space-y-8">

                    {/* Username */}
                    <div className="relative">
                        <input
                            type="text"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            required
                            className="w-full p-3 bg-transparent border-b border-gray-500 text-white outline-none focus:border-yellow-400 transition peer"
                        />
                        <label className="text-white relative bottom-20">
                            Username
                        </label>
                    </div>

                    {/* Email */}
                    <div className="relative">
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="w-full p-3 bg-transparent border-b border-gray-500 text-white outline-none focus:border-yellow-400 transition peer"
                        />
                        <label className="text-white relative bottom-20">
                            Email
                        </label>
                    </div>

                    {/* Password */}
                    <div className="relative">
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            className="w-full p-3 bg-transparent border-b border-gray-500 text-white outline-none focus:border-yellow-400 transition peer"
                        />
                        <label className="text-white relative bottom-20">
                            Password
                        </label>
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full py-3 bg-yellow-500 text-black font-bold rounded-lg tracking-wide
            hover:bg-yellow-400 transition active:scale-95 shadow-[0_0_15px_rgba(255,215,0,.6)]"
                    >
                        Sign Up
                    </button>

                </form>

                <p className="text-center text-sm text-gray-300 mt-6">
                    Already have an account?
                    <Link to="/login" className="text-yellow-400 ml-1 hover:underline" href="#">Login</Link>
                </p>

            </div>
        </div>
    );
}

export default Signup;

