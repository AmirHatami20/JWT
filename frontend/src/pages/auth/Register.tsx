import React, {useState, type ChangeEvent} from "react";
import {useNavigate, Link} from "react-router-dom";
import authService from "../../services/authService.ts";

const Register = () => {
    const navigate = useNavigate();

    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setData((prev) => ({...prev, [name]: value}));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await authService.register(data);
            alert("Registration successful");
            navigate("/login");
        } catch (err: any) {
            alert(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div>
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
                Create Account
            </h2>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <input
                    className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    placeholder="Name"
                    value={data.name}
                    onChange={handleInputChange}
                    name="name"
                    required
                />
                <input
                    className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    placeholder="Email"
                    value={data.email}
                    onChange={handleInputChange}
                    name="email"
                    type="email"
                    required
                />
                <input
                    className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    placeholder="Password"
                    type="password"
                    value={data.password}
                    onChange={handleInputChange}
                    name="password"
                    required
                />
                <button
                    className="bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition"
                    type="submit"
                >
                    Register
                </button>
            </form>
            <p className="mt-6 text-center text-gray-600">
                Already have an account?{" "}
                <Link className="text-blue-500 font-medium hover:underline" to="/login">
                    Login
                </Link>
            </p>
        </div>
    );
};

export default Register;
