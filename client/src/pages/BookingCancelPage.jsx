import { Link, useSearchParams } from "react-router-dom";
import { XCircle, AlertCircle, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function BookingCancelPage() {
    const [searchParams] = useSearchParams();
    const id = searchParams.get('id');

    return (
        <div className="max-w-xl mx-auto mt-20 px-4 mb-20">
            <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl shadow-xl p-10 text-center border border-gray-100"
            >
                <div className="bg-red-50 text-red-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <XCircle size={40} strokeWidth={1.5} />
                </div>
                
                <h1 className="text-2xl font-bold mb-4">Payment Cancelled</h1>
                <p className="text-gray-500 mb-8 leading-relaxed">
                    No worries! Your payment was not processed. You can try booking again whenever you're ready.
                </p>

                <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 mb-8 flex items-start gap-3 text-left">
                    <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={18} />
                    <p className="text-sm text-amber-800 leading-snug">
                        If you encountered an issue during checkout, please check your internet connection or try a different card.
                    </p>
                </div>

                <div className="space-y-4">
                    {id && (
                        <Link to={`/property/${id}`} className="primary w-full py-3.5 rounded-xl font-bold block shadow-md shadow-rose-100">
                            Try booking again
                        </Link>
                    )}
                    <Link to="/" className="flex items-center justify-center gap-2 text-gray-400 hover:text-gray-900 font-bold transition-all text-sm">
                        <ArrowLeft size={16} /> Return to search
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
