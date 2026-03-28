import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import BookingWidget from "../components/BookingWidget";
import { MapPin, Star, Share, Heart, Grid, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { DUMMY_PROPERTIES } from "../dummyData";

export default function PropertyPage() {
    const { id } = useParams();
    const [place, setPlace] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        
        // Check for dummy data first
        const dummy = DUMMY_PROPERTIES.find(p => p._id === id);
        if (dummy) {
            setPlace(dummy);
            setLoading(false);
            return;
        }

        axios.get(`/properties/${id}`).then(response => {
            setPlace(response.data);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center h-screen">
             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
    );
    if (!place) return '';

    return (
        <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="mt-6 max-w-6xl mx-auto px-4 lg:px-0"
        >
            <h1 className="text-[26px] font-semibold leading-8 mb-2">{place.title}</h1>
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6">
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold underline cursor-pointer">
                    <div className="flex items-center gap-1">
                        <Star size={14} fill="currentColor" />
                        <span>4.92</span>
                    </div>
                    <span>•</span>
                    <span>124 reviews</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{place.address}</span>
                    </div>
                </div>
                <div className="flex items-center gap-4 text-sm font-semibold">
                    <button className="flex items-center gap-2 hover:bg-gray-100 px-2 py-1 rounded-lg transition-all">
                        <Share size={16} /> Share
                    </button>
                    <button className="flex items-center gap-2 hover:bg-gray-100 px-2 py-1 rounded-lg transition-all">
                        <Heart size={16} /> Save
                    </button>
                </div>
            </div>

            {/* Premium Photo Grid */}
            <div className="relative grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 h-[450px] gap-2 rounded-2xl overflow-hidden mb-8">
                <div className="md:col-span-2 md:row-span-2 relative group cursor-pointer overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:brightness-90 transition-all" src={place.photos[0]} alt="" />
                </div>
                <div className="hidden md:block group cursor-pointer overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:brightness-90 transition-all" src={place.photos[1] || place.photos[0]} alt="" />
                </div>
                <div className="hidden md:block group cursor-pointer overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:brightness-90 transition-all" src={place.photos[2] || place.photos[0]} alt="" />
                </div>
                <div className="hidden md:block group cursor-pointer overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:brightness-90 transition-all" src={place.photos[3] || place.photos[0]} alt="" />
                </div>
                <div className="hidden md:block group cursor-pointer overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:brightness-90 transition-all" src={place.photos[4] || place.photos[0]} alt="" />
                </div>
                
                <button className="absolute bottom-6 right-6 flex items-center gap-2 bg-white border border-black rounded-lg px-4 py-2 font-semibold text-sm shadow-md hover:bg-gray-50 transition-all">
                    <Grid size={16} /> Show all photos
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 mb-12">
                <div>
                    <div className="border-b border-gray-200 pb-8 mb-8">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-2xl font-semibold mb-1">Entire place hosted by Local Host</h2>
                                <p className="text-gray-600">{place.maxGuests} guests • 1 bedroom • 1 bed • 1 bath</p>
                            </div>
                            <div className="bg-gray-200 w-14 h-14 rounded-full" />
                        </div>
                        
                        <div className="flex flex-col gap-6">
                            <div className="flex gap-4">
                                <CheckCircle2 className="text-primary mt-1" size={24} />
                                <div>
                                    <h3 className="font-semibold">Self check-in</h3>
                                    <p className="text-gray-500 text-sm">Check yourself in with the lockbox.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <MapPin className="text-primary mt-1" size={24} />
                                <div>
                                    <h3 className="font-semibold">Great location</h3>
                                    <p className="text-gray-500 text-sm">95% of recent guests gave the location a 5-star rating.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-b border-gray-200 pb-8 mb-8">
                        <h2 className="text-2xl font-semibold mb-4">About this place</h2>
                        <div className="text-[16px] leading-6 text-gray-800 whitespace-pre-wrap">
                            {place.description}
                        </div>
                        {place.extraInfo && (
                            <div className="mt-4 text-gray-500 text-sm italic">{place.extraInfo}</div>
                        )}
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold mb-6">What this place offers</h2>
                        <div className="grid grid-cols-2 gap-4">
                            {place.perks?.map(perk => (
                                <div key={perk} className="flex items-center gap-3 capitalize text-gray-800">
                                    <CheckCircle2 size={18} className="text-gray-400" />
                                    <span>{perk}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <div className="sticky top-28">
                        <BookingWidget place={place} />
                        <div className="text-center mt-4 text-gray-500 text-sm font-semibold">
                            Report this listing
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
