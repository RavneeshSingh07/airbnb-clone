import { useContext, useEffect, useState } from "react";
import { differenceInCalendarDays, format } from "date-fns";
import axios from "axios";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { UserContext } from "../UserContext";
import DatePicker from "./DatePicker";

export default function BookingWidget({ place }) {
    const { user } = useContext(UserContext);
    
    // UI State
    const [dates, setDates] = useState({ checkIn: null, checkOut: null });
    const [guests, setGuests] = useState({ adults: 1, children: 0, infants: 0 });
    const [userInfo, setUserInfo] = useState({ name: '', phone: '' });
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showGuestPicker, setShowGuestPicker] = useState(false);

    useEffect(() => {
        if (user) setUserInfo(prev => ({ ...prev, name: user.name }));
    }, [user]);

    const { checkIn, checkOut } = dates;
    const nightCount = (checkIn && checkOut) ? differenceInCalendarDays(checkOut, checkIn) : 0;
    const totalGuests = guests.adults + guests.children;

    /**
     * Initiate Stripe Checkout flow
     */
    const handleBooking = async () => {
        if (!user) return toast.error("Please login to book");
        if (!checkIn || !checkOut) return toast.error("Select check-in and check-out dates");

        try {
            const { data } = await axios.post('/payments/create-checkout-session', {
                propertyId: place._id,
                checkIn: checkIn.toISOString(),
                checkOut: checkOut.toISOString(),
                price: nightCount * place.price,
                title: place.title,
                photo: place.photos?.[0],
                name: userInfo.name,
                phone: userInfo.phone
            });
            
            if (data.url) window.location.href = data.url;
        } catch (err) {
            toast.error(err.response?.data?.error || "Payment failed to initialize");
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white shadow-2xl p-6 rounded-3xl border border-gray-100 top-sticky"
        >
            <div className="text-2xl font-bold mb-5 flex items-baseline gap-1">
                ₹{place.price?.toLocaleString("en-IN")} <span className="text-gray-500 text-sm font-normal">night</span>
            </div>

            <div className="border border-gray-300 rounded-2xl mb-4 overflow-hidden">
                {/* Dates */}
                <div 
                    className="grid grid-cols-2 cursor-pointer hover:bg-gray-50 transition-colors relative border-b border-gray-300"
                    onClick={() => setShowDatePicker(!showDatePicker)}
                >
                    <div className="py-2.5 px-3.5 border-r border-gray-300">
                        <label className="text-[10px] font-extrabold uppercase text-gray-900 block">Check-in</label>
                        <div className="text-sm text-gray-600">{checkIn ? format(checkIn, 'dd/MM/yyyy') : 'Add date'}</div>
                    </div>
                    <div className="py-2.5 px-3.5">
                        <label className="text-[10px] font-extrabold uppercase text-gray-900 block">Check-out</label>
                        <div className="text-sm text-gray-600">{checkOut ? format(checkOut, 'dd/MM/yyyy') : 'Add date'}</div>
                    </div>

                    <AnimatePresence>
                        {showDatePicker && (
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className="absolute top-16 left-0 right-0 bg-white shadow-2xl border border-gray-100 rounded-2xl z-50 p-2"
                                onClick={e => e.stopPropagation()}
                            >
                                <DatePicker 
                                    checkIn={checkIn} checkOut={checkOut} 
                                    onChange={setDates} onClose={() => setShowDatePicker(false)} 
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Guests */}
                <div 
                    className="py-2.5 px-3.5 cursor-pointer hover:bg-gray-50 transition-colors relative"
                    onClick={() => setShowGuestPicker(!showGuestPicker)}
                >
                    <div className="flex justify-between items-center">
                        <div>
                            <label className="text-[10px] font-extrabold uppercase text-gray-900 block">Guests</label>
                            <div className="text-sm">
                                {totalGuests} guests {guests.infants > 0 && `, ${guests.infants} infants`}
                            </div>
                        </div>
                        <ChevronDown size={18} className={`text-gray-400 transition-transform ${showGuestPicker ? 'rotate-180' : ''}`} />
                    </div>

                    <AnimatePresence>
                        {showGuestPicker && (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                                className="absolute top-14 left-0 right-0 bg-white shadow-2xl border border-gray-100 rounded-2xl z-50 p-4 space-y-3"
                                onClick={e => e.stopPropagation()}
                            >
                                {['adults', 'children', 'infants'].map(type => (
                                    <div key={type} className="flex justify-between items-center">
                                        <div className="capitalize font-semibold text-sm">{type}</div>
                                        <div className="flex items-center gap-3">
                                            <button 
                                                onClick={() => setGuests(p => ({ ...p, [type]: Math.max(type==='adults'?1:0, p[type]-1)}))}
                                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition-colors"
                                            >-</button>
                                            <span className="w-4 text-center text-sm">{guests[type]}</span>
                                            <button 
                                                onClick={() => setGuests(p => ({ ...p, [type]: p[type]+1 }))}
                                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition-colors"
                                            >+</button>
                                        </div>
                                    </div>
                                ))}
                                <button onClick={() => setShowGuestPicker(false)} className="text-xs font-bold underline w-full text-right pt-2 border-t border-gray-50">Done</button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* User Info */}
                <AnimatePresence>
                    {nightCount > 0 && (
                        <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="border-t border-gray-300 bg-gray-50/30">
                            <div className="py-2.5 px-3.5 border-b border-gray-200">
                                <label className="text-[10px] font-extrabold uppercase text-gray-500">Full name</label>
                                <input 
                                    className="w-full border-none p-0 text-sm focus:ring-0 bg-transparent" 
                                    value={userInfo.name} onChange={e => setUserInfo(p => ({ ...p, name: e.target.value }))} 
                                />
                            </div>
                            <div className="py-2.5 px-3.5">
                                <label className="text-[10px] font-extrabold uppercase text-gray-500">Phone</label>
                                <input 
                                    className="w-full border-none p-0 text-sm focus:ring-0 bg-transparent" 
                                    value={userInfo.phone} placeholder="+91"
                                    onChange={e => setUserInfo(p => ({ ...p, phone: e.target.value }))} 
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <button onClick={handleBooking} className="primary w-full py-3.5 font-bold shadow-lg shadow-rose-200 active:scale-[0.98] transition-all">
                Book
            </button>
            
            <p className="text-center text-gray-400 text-[10px] mt-3">You won't be charged yet</p>
            
            <AnimatePresence>
                {nightCount > 0 && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-6 space-y-3 pt-4 border-t border-gray-100">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span className="underline decoration-gray-300">₹{place.price?.toLocaleString()} x {nightCount} nights</span>
                            <span>₹{(nightCount * place.price).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-bold text-gray-900 pt-2">
                            <span>Total before taxes</span>
                            <span>₹{(nightCount * place.price).toLocaleString()}</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
