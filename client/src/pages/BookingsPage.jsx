import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { Calendar, CreditCard, ChevronRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function BookingsPage() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/bookings').then(response => {
            setBookings(response.data);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex justify-center mt-20"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div></div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-8">Trips & Bookings</h1>
            <div className="grid gap-6">
                {bookings?.length > 0 ? bookings.map(booking => (
                    <motion.div 
                        key={booking._id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-premium transition-all"
                    >
                        <Link to={`/account/bookings/${booking._id}`} className="flex flex-col md:flex-row gap-6">
                            <div className="md:w-56 md:h-44 h-56 bg-gray-200 shrink-0">
                                {booking.property?.photos?.[0] && (
                                    <img className="w-full h-full object-cover" src={booking.property.photos[0]} alt="" />
                                )}
                            </div>
                            <div className="p-4 md:py-6 md:pr-8 grow flex flex-col justify-between">
                                <div>
                                    <h2 className="text-xl font-bold mb-1">{booking.property?.title}</h2>
                                    <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
                                        <MapPin size={14} />
                                        <span>{booking.property?.address}</span>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-4 sm:items-center text-sm font-medium text-gray-700">
                                        <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl">
                                            <Calendar size={18} className="text-primary" />
                                            {format(new Date(booking.checkIn), 'MMM dd, yyyy')} &rarr; {format(new Date(booking.checkOut), 'MMM dd, yyyy')}
                                        </div>
                                        <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl">
                                            <CreditCard size={18} className="text-primary" />
                                            Total: <span className="font-bold text-lg ml-1">${booking.price}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center gap-1 text-primary text-sm font-bold self-end md:self-auto uppercase tracking-wider group">
                                    View booking details <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                )) : (
                    <div className="text-center mt-12 bg-gray-50 p-12 rounded-3xl">
                        <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
                        <h2 className="text-xl font-bold mb-1">No trips booked... yet!</h2>
                        <p className="text-gray-500 mb-6">Time to dust off your bags and start planning your next adventure.</p>
                        <Link to="/" className="inline-block py-3 px-8 border border-black rounded-xl font-bold hover:bg-gray-100 transition-all">
                            Start searching
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
