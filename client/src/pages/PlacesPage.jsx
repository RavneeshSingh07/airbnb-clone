import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, MapPin, Edit3, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

export default function PlacesPage() {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/properties/user-places').then(({data}) => {
            setPlaces(data);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex justify-center mt-20"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div></div>;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <Link className="inline-flex items-center gap-2 bg-primary text-white py-3 px-8 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-primary-dark transition-all" to={'/account/places/new'}>
                    <Plus size={20} />
                    Add new place
                </Link>
            </div>
            <div className="grid gap-6">
                {places.length > 0 ? places.map(place => (
                    <motion.div 
                        key={place._id}
                        whileHover={{ scale: 1.01 }}
                        className="flex flex-col md:flex-row bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-premium transition-all shadow-sm"
                    >
                        <div className="md:w-64 md:h-48 h-56 bg-gray-200 shrink-0">
                            {place.photos.length > 0 && (
                                <img className="w-full h-full object-cover" src={place.photos[0]} alt="" />
                            )}
                        </div>
                        <div className="p-6 grow flex flex-col justify-between">
                            <div>
                                <h2 className="text-xl font-bold mb-2 truncate">{place.title}</h2>
                                <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                                    <MapPin size={14} />
                                    <span>{place.address}</span>
                                </div>
                                <p className="text-gray-600 text-sm line-clamp-3">{place.description}</p>
                            </div>
                            <div className="flex gap-4 mt-4 pt-4 border-t border-gray-50">
                                <Link to={'/account/places/' + place._id} className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                                    <Edit3 size={16} /> Edit listing
                                </Link>
                                <button 
                                    onClick={() => {
                                        if (window.confirm('Are you sure you want to delete this listing?')) {
                                            axios.delete('/properties/' + place._id).then(() => {
                                                setPlaces(prev => prev.filter(p => p._id !== place._id));
                                                toast.success("Listing deleted successfully");
                                            }).catch(() => toast.error("Failed to delete listing"));
                                        }
                                    }}
                                    className="flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-red-500 transition-all"
                                >
                                    <Trash2 size={16} /> Delete
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )) : (
                    <div className="text-center mt-12 text-gray-400 font-medium">
                        No property listings yet. Click the button above to create one.
                    </div>
                )}
            </div>
        </div>
    );
}
