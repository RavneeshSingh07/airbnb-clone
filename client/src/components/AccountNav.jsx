import { Link, useLocation } from "react-router-dom";
import { User, List, Calendar } from "lucide-react";

export default function AccountNav() {
    const { pathname } = useLocation();
    let subpage = pathname.split('/')?.[2];
    if (subpage === undefined) {
        subpage = 'profile';
    }

    function linkClasses(type = null) {
        let classes = 'py-3 px-6 rounded-full flex items-center gap-2 transition-all';
        if (type === subpage) {
            classes += ' bg-primary text-white shadow-md';
        } else {
            classes += ' hover:bg-gray-100 text-gray-600';
        }
        return classes;
    }

    return (
        <nav className="w-full flex flex-wrap justify-center gap-4 mb-12">
            <Link className={linkClasses('profile')} to={'/account'}>
                <User size={18} /> My profile
            </Link>
            <Link className={linkClasses('bookings')} to={'/account/bookings'}>
                <Calendar size={18} /> My bookings
            </Link>
            <Link className={linkClasses('places')} to={'/account/places'}>
                <List size={18} /> My accommodations
            </Link>
        </nav>
    );
}
