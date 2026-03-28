import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function RegisterPage() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/auth/register", formData);
            toast.success("Registration successful. Please login.");
            navigate("/login");
        } catch (err) {
            toast.error(err.response?.data?.error || "Registration failed. Please try again.");
        }
    };

    return (
        <div className="mt-4 grow flex items-center justify-around">
            <div className="mb-64 w-full max-w-md p-4">
                <h1 className="text-4xl text-center mb-6 font-bold tracking-tight">Register</h1>
                
                <form className="space-y-3" onSubmit={handleRegister}>
                    <input 
                        name="name" 
                        type="text" 
                        placeholder="John Doe" 
                        value={formData.name} 
                        onChange={handleChange} 
                        required 
                    />
                    <input 
                        name="email" 
                        type="email" 
                        placeholder="your@email.com" 
                        value={formData.email} 
                        onChange={handleChange} 
                        required 
                    />
                    <input 
                        name="password" 
                        type="password" 
                        placeholder="password" 
                        value={formData.password} 
                        onChange={handleChange} 
                        required 
                    />
                    
                    <button className="primary mt-2">Create Account</button>
                    
                    <div className="text-center pt-4 text-gray-500 text-sm">
                        Already a member?{" "}
                        <Link className="font-bold text-black hover:underline" to="/login">
                            Login here
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
