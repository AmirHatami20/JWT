import react, {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import authService from "../services/authService";

const Register = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e: react.FormEvent) => {
        e.preventDefault();
        try {
            await authService.register({name, email, password});
            alert("Registration successful");
            navigate("/login");
        } catch {
            alert("Error registering");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
            <h2 className="text-2xl font-bold mb-4">Register</h2>
            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                <input
                    className="border p-2 rounded"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    className="border p-2 rounded"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    className="border p-2 rounded"
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button className="bg-green-500 text-white py-2 rounded" type="submit">
                    Register
                </button>
            </form>
            <p className="mt-4">
                Already have an account? <Link className="text-blue-500" to="/login">Login</Link>
            </p>
        </div>
    );
};

export default Register;
