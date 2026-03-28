import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useContext, useState, useEffect, useRef } from "react";
import { UserContext } from "../UserContext";
import { Search, Menu, User, Globe, LogOut, Heart, List } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import DatePicker from "./DatePicker";

// ─── Tab Data ─────────────────────────────────────────────────────────────────
const TABS = [
    { key: "homes",       label: "Homes",       emoji: "🏠",  isNew: false },
    { key: "experiences", label: "Experiences", emoji: "🎈",  isNew: true  },
    { key: "services",    label: "Services",    emoji: "🔔",  isNew: true  },
];

// ─── Guest Categories ─────────────────────────────────────────────────────────
const GUEST_CATEGORIES = [
    { key: "adults",   label: "Adults",   sub: "Ages 13 or above", min: 0 },
    { key: "children", label: "Children", sub: "Ages 2–12",        min: 0 },
    { key: "infants",  label: "Infants",  sub: "Under 2",          min: 0 },
    { key: "pets",     label: "Pets",     sub: "Assistance animals", min: 0 },
];

export default function Navbar() {
    const { user, setUser } = useContext(UserContext);
    const [searchParams, setSearchParams] = useSearchParams();
    const activeTab = searchParams.get("tab") || "homes";

    // ── Search State ────────────────────────────────────────────────────────
    const [searchLocation, setSearchLocation] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [activeSection, setActiveSection]   = useState(null);
    const [guests, setGuests] = useState({ adults: 0, children: 0, infants: 0, pets: 0 });
    const [dates,  setDates]  = useState({ checkIn: null, checkOut: null });

    // ── Menu State ──────────────────────────────────────────────────────────
    const [showMenu, setShowMenu] = useState(false);

    const navigate   = useNavigate();
    const searchRef  = useRef(null);
    const menuRef    = useRef(null);

    // Close overlays on outside click
    useEffect(() => {
        function handler(e) {
            if (searchRef.current && !searchRef.current.contains(e.target)) setActiveSection(null);
            if (menuRef.current  && !menuRef.current.contains(e.target))   setShowMenu(false);
        }
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    // ── Derived Labels ──────────────────────────────────────────────────────
    const totalGuests = guests.adults + guests.children;
    const guestLabel  = (() => {
        const parts = [];
        if (totalGuests > 0)    parts.push(`${totalGuests} guest${totalGuests !== 1 ? "s" : ""}`);
        if (guests.infants > 0) parts.push(`${guests.infants} infant${guests.infants !== 1 ? "s" : ""}`);
        if (guests.pets    > 0) parts.push(`${guests.pets} pet${guests.pets !== 1 ? "s" : ""}`);
        return parts.length ? parts.join(", ") : null;
    })();

    const dateLabel = (() => {
        if (dates.checkIn && dates.checkOut)
            return `${format(dates.checkIn, "MMM d")} – ${format(dates.checkOut, "MMM d")}`;
        if (dates.checkIn)
            return `${format(dates.checkIn, "MMM d")} – ?`;
        return null;
    })();

    // ── Actions ─────────────────────────────────────────────────────────────
    function adjustGuest(key, delta) {
        const cat = GUEST_CATEGORIES.find(c => c.key === key);
        setGuests(prev => ({ ...prev, [key]: Math.max(cat.min, prev[key] + delta) }));
    }

    async function fetchSuggestions(q) {
        setSearchLocation(q);
        if (q.length < 2) { setSuggestions([]); return; }
        try {
            const res = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=5&lang=en`, { credentials: "omit" });
            const data = await res.json();
            setSuggestions(data.features || []);
        } catch (e) {
            setSuggestions([]);
        }
    }

    function handleSearch() {
        const params = new URLSearchParams(searchParams);
        if (searchLocation) params.set("search", searchLocation); else params.delete("search");
        if (totalGuests > 0)  params.set("guests", totalGuests);  else params.delete("guests");
        if (dates.checkIn)    params.set("checkIn",  dates.checkIn.toISOString());
        if (dates.checkOut)   params.set("checkOut", dates.checkOut.toISOString());
        navigate(`/?${params.toString()}`);
        setActiveSection(null);
        setSuggestions([]);
    }

    function handleTabChange(key) {
        const params = new URLSearchParams(searchParams);
        params.set("tab", key);
        navigate(`/?${params.toString()}`);
    }

    async function logout() {
        localStorage.removeItem("token");
        setUser(null);
        setShowMenu(false);
        navigate("/");
    }

    // ── Render ───────────────────────────────────────────────────────────────
    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
            {/* ── ROW 1: Logo · Tabs · User ──────────────────────────────────── */}
            <div className="flex items-center justify-between px-6 md:px-10 pt-4 pb-3">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-1 text-primary shrink-0">
                    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 fill-current" aria-hidden="true">
                        <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.96 3.396l.01.415.001.228c0 4.062-2.877 6.478-6.357 6.478-2.224 0-4.556-1.258-6.709-3.386l-.257-.26-.172-.179h-.011l-.176.185c-2.044 2.1-4.39 3.641-6.643 3.641-3.629 0-6.427-2.503-6.427-6.478 0-1.161.21-2.052.883-3.674l.157-.367c.983-2.296 5.144-11.007 7.1-14.836l.533-1.025C12.537 1.963 13.992 1 16 1zm0 2c-1.239 0-2.053.539-2.987 2.21l-.523 1.008c-1.926 3.776-6.06 12.43-7.031 14.692l-.173.407c-.456 1.1-.61 1.748-.61 2.459a4.478 4.478 0 0 0 4.427 4.478c1.5 0 3.235-1.127 5.09-3.072l.443-.473.4-.44.4.44.443.473c1.855 1.945 3.59 3.072 5.09 3.072 2.392 0 4.357-1.503 4.357-4.478 0-.649-.13-1.196-.51-2.103l-.173-.407c-.97-2.261-5.105-10.916-7.031-14.692l-.523-1.008C18.053 3.539 17.24 3 16 3z"/>
                    </svg>
                    <span className="font-bold text-xl tracking-tighter hidden md:block">airbnb</span>
                </Link>

                {/* Tabs — centered */}
                <nav className="hidden sm:flex items-center gap-2">
                    {TABS.map(({ key, label, emoji, isNew }) => (
                        <button
                            key={key}
                            onClick={() => handleTabChange(key)}
                            className={`relative flex items-center gap-2.5 px-4 pb-2 pt-1 text-sm font-semibold transition-all border-b-2
                                ${activeTab === key
                                    ? "border-gray-900 text-gray-900"
                                    : "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"}`}
                        >
                            {/* Icon with NEW badge */}
                            <div className="relative shrink-0">
                                <span className="text-3xl leading-none" role="img">{emoji}</span>
                                {isNew && (
                                    <span className="absolute -top-2 -right-4 bg-[#00989a] text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full leading-none tracking-wide whitespace-nowrap">
                                        NEW
                                    </span>
                                )}
                            </div>
                            <span className="text-sm font-medium">{label}</span>
                        </button>
                    ))}
                </nav>

                {/* Right nav */}
                <div className="flex items-center gap-3 shrink-0">
                    <Link
                        to="/account/places/new"
                        className="hidden lg:block text-sm font-semibold py-2 px-4 rounded-full hover:bg-gray-100 transition-colors"
                    >
                        Airbnb your home
                    </Link>
                    <button className="hidden lg:flex p-2 rounded-full hover:bg-gray-100 transition-colors">
                        <Globe size={18} />
                    </button>

                    {/* User menu */}
                    <div ref={menuRef} className="relative">
                        <button
                            onClick={() => setShowMenu(v => !v)}
                            className="flex items-center gap-2 border border-gray-300 rounded-full py-2 px-3 hover:shadow-md transition-all"
                        >
                            <Menu size={18} className="text-gray-600" />
                            <div className="bg-gray-500 text-white rounded-full overflow-hidden w-7 h-7 flex items-center justify-center">
                                {user
                                    ? <span className="bg-indigo-500 w-full h-full flex items-center justify-center text-xs font-bold uppercase">{user.name[0]}</span>
                                    : <User size={18} fill="currentColor" />
                                }
                            </div>
                        </button>

                        <AnimatePresence>
                            {showMenu && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute top-14 right-0 bg-white shadow-2xl rounded-2xl py-2 w-60 border border-gray-100 z-50 overflow-hidden"
                                >
                                    {user ? (
                                        <>
                                            <div className="px-4 py-2 font-semibold text-sm">Hello, {user.name}!</div>
                                            <div className="h-[1px] bg-gray-100 my-1" />
                                            <Link to="/account"          className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50"><User size={16} /> My profile</Link>
                                            <Link to="/account/bookings" className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50"><Heart size={16} /> My bookings</Link>
                                            <Link to="/account/places"   className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50"><List size={16} /> My listings</Link>
                                            <div className="h-[1px] bg-gray-100 my-1" />
                                            <button onClick={logout} className="flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-gray-50 w-full text-left">
                                                <LogOut size={16} /> Logout
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <Link to="/login"    className="block px-4 py-3 text-sm font-semibold hover:bg-gray-50">Log in</Link>
                                            <Link to="/register" className="block px-4 py-3 text-sm hover:bg-gray-50">Sign up</Link>
                                            <div className="h-[1px] bg-gray-100 my-1" />
                                            <Link to="/host"     className="block px-4 py-3 text-sm hover:bg-gray-50">Airbnb your home</Link>
                                            <Link to="/help"     className="block px-4 py-3 text-sm hover:bg-gray-50">Help Center</Link>
                                        </>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* ── ROW 2: Search Bar ───────────────────────────────────────────── */}
            <div className="flex justify-center px-4 pb-4">
                <div
                    ref={searchRef}
                    className="flex items-stretch border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-all bg-white h-14 w-full max-w-[860px] relative"
                >
                    {/* WHERE */}
                    <button
                        onClick={() => setActiveSection(activeSection === "location" ? null : "location")}
                        className={`flex-1 flex flex-col justify-center items-start px-6 rounded-l-full transition-colors text-left hover:bg-gray-100
                            ${activeSection === "location" ? "bg-gray-100 shadow-inner" : ""}`}
                    >
                        <span className="text-[11px] font-bold text-gray-900 leading-none mb-0.5">Where</span>
                        <span className="text-sm text-gray-400 truncate w-full">{searchLocation || "Search destinations"}</span>

                        <AnimatePresence>
                            {activeSection === "location" && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute top-[68px] left-0 bg-white shadow-2xl rounded-3xl p-6 w-[340px] border border-gray-100 z-50 cursor-default"
                                    onClick={e => e.stopPropagation()}
                                >
                                    <div className="text-sm font-bold mb-3">Where to?</div>
                                    <input
                                        type="text" autoFocus
                                        placeholder="Search destinations"
                                        className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm"
                                        value={searchLocation}
                                        onChange={e => fetchSuggestions(e.target.value)}
                                        onKeyDown={e => e.key === "Enter" && handleSearch()}
                                    />
                                    <div className="mt-3 space-y-1 max-h-60 overflow-y-auto no-scrollbar">
                                        {suggestions.length > 0 ? suggestions.map((f, i) => (
                                            <button 
                                                key={i} 
                                                onClick={() => { 
                                                    const name = f.properties.name;
                                                    const extra = [f.properties.city, f.properties.country].filter(Boolean).join(", ");
                                                    setSearchLocation(name);
                                                    setSuggestions([]);
                                                    setActiveSection("date");
                                                }}
                                                className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors flex flex-col border-b border-gray-50 last:border-0"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-xs shrink-0">📍</span>
                                                    <div className="truncate">
                                                        <div className="text-sm font-bold text-gray-900">{f.properties.name}</div>
                                                        <div className="text-[11px] text-gray-400 capitalize">
                                                            {[f.properties.city, f.properties.state, f.properties.country].filter(Boolean).join(", ")}
                                                        </div>
                                                    </div>
                                                </div>
                                            </button>
                                        )) : !searchLocation && ["Anywhere", "Europe", "Asia", "United States"].map(s => (
                                            <button key={s} onClick={() => { setSearchLocation(s === "Anywhere" ? "" : s); setActiveSection("date"); }}
                                                className="w-full text-left px-3 py-2 rounded-xl text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3">
                                                <span className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-xs">🔍</span>
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>

                    {/* Divider */}
                    <div className="w-[1px] bg-gray-200 self-center h-8 shrink-0" />

                    {/* WHEN */}
                    <button
                        onClick={() => setActiveSection(activeSection === "date" ? null : "date")}
                        className={`flex-1 flex flex-col justify-center items-start px-6 transition-colors text-left hover:bg-gray-100 hidden sm:flex
                            ${activeSection === "date" ? "bg-gray-100 shadow-inner" : ""}`}
                    >
                        <span className="text-[11px] font-bold text-gray-900 leading-none mb-0.5">When</span>
                        <span className="text-sm text-gray-400 truncate">{dateLabel || "Add dates"}</span>

                        <AnimatePresence>
                            {activeSection === "date" && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute top-[68px] left-1/2 -translate-x-1/2 bg-white shadow-2xl rounded-3xl border border-gray-100 z-50 cursor-default overflow-hidden"
                                    style={{ width: "min(700px, 95vw)" }}
                                    onClick={e => e.stopPropagation()}
                                >
                                    <DatePicker
                                        checkIn={dates.checkIn}
                                        checkOut={dates.checkOut}
                                        onChange={newDates => setDates(newDates)}
                                        onClose={() => setActiveSection("guests")}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>

                    {/* Divider */}
                    <div className="w-[1px] bg-gray-200 self-center h-8 shrink-0 hidden sm:block" />

                    {/* WHO */}
                    <button
                        onClick={() => setActiveSection(activeSection === "guests" ? null : "guests")}
                        className={`flex-1 flex items-center justify-between pl-6 pr-2 rounded-r-full transition-colors hover:bg-gray-100
                            ${activeSection === "guests" ? "bg-gray-100 shadow-inner" : ""}`}
                    >
                        <div className="flex flex-col justify-center items-start">
                            <span className="text-[11px] font-bold text-gray-900 leading-none mb-0.5">Who</span>
                            <span className={`text-sm truncate ${guestLabel ? "text-gray-900" : "text-gray-400"}`}>
                                {guestLabel || "Add guests"}
                            </span>
                        </div>

                        {/* Search icon */}
                        <div
                            onClick={e => { e.stopPropagation(); handleSearch(); }}
                            className="bg-primary text-white p-3 rounded-full hover:bg-rose-600 transition-colors flex items-center justify-center shrink-0 ml-2"
                        >
                            <Search size={16} strokeWidth={3} />
                        </div>

                        <AnimatePresence>
                            {activeSection === "guests" && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute top-[68px] right-0 bg-white shadow-2xl rounded-3xl p-6 w-[340px] border border-gray-100 z-50 text-left cursor-default"
                                    onClick={e => e.stopPropagation()}
                                >
                                    <div className="space-y-0 divide-y divide-gray-100">
                                        {GUEST_CATEGORIES.map(cat => (
                                            <div key={cat.key} className="flex justify-between items-center py-4">
                                                <div>
                                                    <div className="text-sm font-semibold text-gray-900">{cat.label}</div>
                                                    <div className="text-xs text-gray-400">{cat.sub}</div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <button
                                                        onClick={e => { e.stopPropagation(); adjustGuest(cat.key, -1); }}
                                                        disabled={guests[cat.key] <= cat.min}
                                                        className={`w-8 h-8 rounded-full border flex items-center justify-center text-lg font-light transition-all
                                                            ${guests[cat.key] <= cat.min
                                                                ? "border-gray-200 text-gray-200 cursor-not-allowed"
                                                                : "border-gray-400 text-gray-600 hover:border-gray-900 hover:text-gray-900"}`}
                                                    >−</button>
                                                    <span className="w-4 text-center text-sm">{guests[cat.key]}</span>
                                                    <button
                                                        onClick={e => { e.stopPropagation(); adjustGuest(cat.key, 1); }}
                                                        className="w-8 h-8 rounded-full border border-gray-400 text-gray-600 flex items-center justify-center text-lg font-light hover:border-gray-900 hover:text-gray-900 transition-all"
                                                    >+</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>
                </div>
            </div>
    

        </header>
    );
}