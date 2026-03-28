import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { CheckCircle, Calendar, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function BookingSuccessPage() {
    const { id } = useParams();
    const [booking, setBooking] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        
        axios.get('/bookings').then(({ data }) => {
            const found = data.find(b => b._id === id);
            setBooking(found);
            setIsLoading(false);
        }).catch(() => setIsLoading(false));
    }, [id]);

    if (isLoading) {
        return (
            <div className="flex justify-center mt-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary" />
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto mt-12 px-4 mb-20">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl shadow-premium p-8 md:p-12 text-center border border-gray-100"
            >
                <div className="bg-green-100 text-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} strokeWidth={1.5} />
                </div>
                
                <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
                <p className="text-gray-500 mb-8 text-lg">Your stay at {booking?.property?.title} is all set.</p>

                <div className="grid md:grid-cols-2 gap-6 text-left bg-gray-50 p-6 rounded-2xl mb-8 border border-gray-100">
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <Calendar className="text-primary mt-1" size={18} />
                            <div>
                                <p className="text-[10px] font-bold uppercase text-gray-400">Dates</p>
                                <p className="font-semibold text-gray-700">
                                    {new Date(booking?.checkIn).toLocaleDateString()} - {new Date(booking?.checkOut).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <MapPin className="text-primary mt-1" size={18} />
                            <div>
                                <p className="text-[10px] font-bold uppercase text-gray-400">Address</p>
                                <p className="font-semibold text-gray-700">{booking?.property?.address}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-8 flex flex-col justify-center">
                        <p className="text-[10px] font-bold uppercase text-gray-400 mb-1">Total Paid</p>
                        <p className="text-3xl font-bold text-gray-900">₹{booking?.price?.toLocaleString("en-IN")}</p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/account/bookings" className="primary px-8 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2">
                        View all trips <ArrowRight size={18} />
                    </Link>
                    <Link to="/" className="bg-white border border-gray-300 hover:bg-gray-50 px-8 py-3.5 rounded-xl font-bold transition-all">
                        Back to Home
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
