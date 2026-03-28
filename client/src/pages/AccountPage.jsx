import { useContext, useState } from "react";
import { UserContext } from "../UserContext";
import { Navigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import PlacesPage from "./PlacesPage";
import BookingsPage from "./BookingsPage";
import { User, LogOut } from "lucide-react";
import AccountNav from "../components/AccountNav";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

export default function AccountPage() {
    const [redirect, setRedirect] = useState(null);
    const { ready, user, setUser } = useContext(UserContext);

    let { subpage } = useParams();
    if (subpage === undefined) {
        subpage = 'profile';
    }

    async function logout() {
        localStorage.removeItem('token');
        setUser(null);
        setRedirect('/');
        toast.success("Successfully logged out!");
    }

    if (!ready) {
        return <div className="flex justify-center mt-20"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div></div>;
    }

    if (ready && !user && !redirect) {
        return <Navigate to={'/login'} />
    }

    if (redirect) {
        return <Navigate to={redirect} />
    }
    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto mt-8"
        >
            <AccountNav />
            <div className="px-4">
                {subpage === 'profile' && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center bg-gray-50 border border-gray-100 p-12 rounded-3xl max-w-lg mx-auto shadow-sm"
                    >
                        <div className="bg-primary text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold mx-auto mb-6">
                            {user.name[0]}
                        </div>
                        <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
                        <p className="text-gray-500 mb-8">{user.email}</p>
                        <button onClick={logout} className="primary flex items-center gap-2 mx-auto justify-center px-10">
                            <LogOut size={18} /> Logout
                        </button>
                    </motion.div>
                )}
                {subpage === 'places' && (
                    <PlacesPage />
                )}
                {subpage === 'bookings' && (
                    <BookingsPage />
                )}
            </div>
        </motion.div>
    );
}
