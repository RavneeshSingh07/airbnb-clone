import { useContext, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { UserContext } from "../UserContext";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [redirect, setRedirect] = useState(false);
    const { setUser } = useContext(UserContext);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post("/auth/login", { email, password });
            
            // Persist session
            localStorage.setItem("token", data.token);
            axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
            setUser(data.user);
            
            toast.success("Welcome back!");
            setRedirect(true);
        } catch (err) {
            toast.error(err.response?.data?.error || "Login failed. Check your credentials.");
        }
    };

    if (redirect) return <Navigate to="/" />;

    return (
        <div className="mt-4 grow flex items-center justify-around">
            <div className="mb-64 w-full max-w-md p-4">
                <h1 className="text-4xl text-center mb-6 font-bold tracking-tight">Login</h1>
                
                <form className="space-y-3" onSubmit={handleLogin}>
                    <input 
                        type="email" 
                        placeholder="your@email.com" 
                        value={email} 
                        onChange={e => setEmail(e.target.value)} 
                        required 
                    />
                    <input 
                        type="password" 
                        placeholder="password" 
                        value={password} 
                        onChange={e => setPassword(e.target.value)} 
                        required 
                    />
                    
                    <button className="primary mt-2">Login</button>
                    
                    <div className="text-center pt-4 text-gray-500 text-sm">
                        Don't have an account yet?{" "}
                        <Link className="font-bold text-black hover:underline" to="/register">
                            Register now
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
