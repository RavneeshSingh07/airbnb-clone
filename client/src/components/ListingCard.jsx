import { Link } from "react-router-dom";
import { Star, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function ListingCard({ property }) {
    const rating = property.rating ?? 4.92;
    const badge  = property.badge;

    // Format price in Indian Rupees
    const formattedPrice = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(property.price);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="flex flex-col gap-2 group cursor-pointer"
        >
            <Link to={'/property/' + property._id} className="relative aspect-square overflow-hidden rounded-2xl shadow-sm group-hover:shadow-lg transition-all">
                {property.photos?.[0] ? (
                    <img
                     className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                     src={property.photos[0]}
                     alt={property.title}
                     onError={(e) => {
                     e.target.src = "https://via.placeholder.com/400";
                      }}
                      />
                ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">No Image</div>
                )}

                {/* Guest favourite badge */}
                {badge && (
                    <div className="absolute top-3 left-3 bg-white text-gray-900 text-xs font-semibold px-2.5 py-1.5 rounded-full shadow-sm">
                        {badge}
                    </div>
                )}

                {/* Wishlist heart */}
                <button className="absolute top-3 right-3 text-white/80 hover:text-primary transition-all p-1">
                    <Heart size={22} strokeWidth={2.5} />
                </button>
            </Link>

            {/* Info row */}
            <div className="flex justify-between items-start mt-1">
                <h3 className="font-semibold text-[14px] truncate max-w-[80%] leading-snug">{property.title}</h3>
                <div className="flex items-center gap-0.5 text-sm shrink-0 ml-1">
                    <Star size={13} fill="currentColor" />
                    <span className="text-[13px]">{rating.toFixed(2)}</span>
                </div>
            </div>

            <p className="text-gray-400 text-sm -mt-1 truncate">{property.address}</p>

            <div className="mt-0.5 flex items-baseline gap-1">
                <span className="font-semibold text-[14px]">{formattedPrice}</span>
                <span className="text-gray-400 text-[13px]">night</span>
            </div>
        </motion.div>
    );
}
