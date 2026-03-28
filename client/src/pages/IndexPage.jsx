import { useEffect, useState } from "react";
import axios from "axios";
import ListingCard from "../components/ListingCard";
import MapComponent from "../components/MapComponent";
import { Palmtree, Mountain, Umbrella, Coffee, Tent, Castle, Snowflake, Waves } from "lucide-react";
import { DUMMY_PROPERTIES } from "../dummyData";
import { useSearchParams, useOutletContext } from "react-router-dom";



export default function IndexPage() {
    const { activeTab } = useOutletContext() || { activeTab: 'homes' };
    const [properties, setProperties] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [filteredProperties, setFilteredProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchInput, setSearchInput] = useState("");
    const [showMap, setShowMap] = useState(false);
    const [mapQuery, setMapQuery] = useState("India");
    const [hoveredPropertyId, setHoveredPropertyId] = useState(null);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const guests = parseInt(searchParams.get('guests')) || 0;
    const checkIn = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');

    const categories = [
        { name: 'Beachfront', icon: <Umbrella size={24} /> },
        { name: 'Amazing pools', icon: <Waves size={24} /> },
        { name: 'Tiny homes', icon: <Tent size={24} /> },
        { name: 'Islands', icon: <Palmtree size={24} /> },
        { name: 'Castles', icon: <Castle size={24} /> },
        { name: 'Amazing views', icon: <Mountain size={24} /> },
        { name: 'Cabins', icon: <Coffee size={24} /> },
        { name: 'Arctic', icon: <Snowflake size={24} /> },
    ];

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [propsRes, bookingsRes] = await Promise.all([
                    axios.get('/properties'),
                    axios.get('/bookings/all')
                ]);
                
                setProperties(propsRes.data.length > 0 ? propsRes.data : DUMMY_PROPERTIES);
                setBookings(bookingsRes.data || []);
                setLoading(false);
            } catch (err) {
                setProperties(DUMMY_PROPERTIES);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        let filtered = [...properties];
        
        if (category) {
    filtered = filtered.filter(p => p.category === category);
}
        
        // Location Search Filter (Where)
        if (search && search.trim() !== "") {
            const query = search.toLowerCase();
            filtered = filtered.filter(p =>
                (p.address && p.address.toLowerCase().includes(query)) ||
                (p.title && p.title.toLowerCase().includes(query))
            );
        }

        // Guests Filter (Who)
        if (guests > 0) {
            filtered = filtered.filter(p => p.maxGuests >= guests);
        }

        // Dates Availability Filter (When)
        if (checkIn && checkOut) {
            const sIn = new Date(checkIn);
            const sOut = new Date(checkOut);
            
            filtered = filtered.filter(p => {
                // Find any booking for this property that overlaps with the search range
                const isBooked = bookings.some(b => {
                    if (b.property._id !== p._id && b.property !== p._id) return false;
                    const bIn = new Date(b.checkIn);
                    const bOut = new Date(b.checkOut);
                    return (sIn < bOut && sOut > bIn); // Overlap condition
                });
                return !isBooked; // Keep if NOT booked
            });
        }
        
        setFilteredProperties(filtered);
    }, [properties, category, search, guests, checkIn, checkOut, bookings]);

    function handleCategoryClick(catName) {
        if (category === catName) {
            searchParams.delete('category');
        } else {
            searchParams.set('category', catName);
        }
        setSearchParams(searchParams);
    }

    // ----- NON-HOMES TAB PLACEHOLDERS -----
    if (activeTab === 'experiences') {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-6">
                    <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-primary stroke-current" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75M6 18.75a.75.75 0 0 1-.75-.75V4.25a.75.75 0 0 1 .75-.75h11.25a.75.75 0 0 1 .75.75V18a.75.75 0 0 1-.75.75H6Z" />
                    </svg>
                </div>
                <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full mb-4 tracking-wide">NEW</span>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">Experiences</h2>
                <p className="text-gray-500 max-w-md mb-8 leading-relaxed">
                    Activities, excursions, and more — hosted by local experts. Book unique experiences all around the world.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl w-full">
                    {['Cooking class in Tokyo', 'Surf lesson in Bali', 'Wine tasting in Tuscany'].map((name, i) => (
                        <div key={i} className="bg-gray-50 rounded-2xl p-6 text-left hover:bg-gray-100 transition-colors cursor-pointer">
                            <div className="w-10 h-10 bg-primary/10 rounded-full mb-3 flex items-center justify-center text-primary font-bold text-lg">{['🍜','🏄','🍷'][i]}</div>
                            <div className="font-semibold text-gray-900 text-sm">{name}</div>
                            <div className="text-gray-400 text-xs mt-1">Coming soon</div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (activeTab === 'services') {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-6">
                    <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-primary stroke-current" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
                    </svg>
                </div>
                <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full mb-4 tracking-wide">NEW</span>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">Services</h2>
                <p className="text-gray-500 max-w-md mb-8 leading-relaxed">
                    On-demand services for your stay — airport transfers, personal chefs, guided tours, and more.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl w-full">
                    {['Airport Transfer', 'Personal Chef', 'Guided Tour'].map((name, i) => (
                        <div key={i} className="bg-gray-50 rounded-2xl p-6 text-left hover:bg-gray-100 transition-colors cursor-pointer">
                            <div className="w-10 h-10 bg-primary/10 rounded-full mb-3 flex items-center justify-center text-primary font-bold text-lg">{['🚗','👨‍🍳','🗺️'][i]}</div>
                            <div className="font-semibold text-gray-900 text-sm">{name}</div>
                            <div className="text-gray-400 text-xs mt-1">Coming soon</div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // ----- HOMES TAB -----
    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                  {/* ✅ ADD BUTTON HERE */}
           
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    
       return (
    <div className="mt-1 pb-12">
    <div className="flex items-center justify-between mb-2">

    {/* LEFT EMPTY SPACE */}
    <div className="w-20"></div>

    {/* CENTER - CATEGORIES */}
    <div className="flex items-center justify-center gap-10 overflow-x-auto no-scrollbar py-1 border-b border-gray-100 flex-1">
        {categories.map((cat, i) => (
            <div 
                key={i} 
                onClick={() => handleCategoryClick(cat.name)}
                className={`flex flex-col items-center gap-2 cursor-pointer pb-3 px-1 border-b-2 transition-all min-w-fit ${
                    category === cat.name 
                    ? 'border-dark text-dark' 
                    : 'border-transparent text-gray-500 hover:text-dark hover:border-gray-200'
                }`}
            >
                {cat.icon}
                <span className={`text-xs font-semibold ${category === cat.name ? 'text-dark' : ''}`}>
                    {cat.name}
                </span>
            </div>
        ))}
    </div>

    {/* RIGHT SPACE (Original Duplicate Button removed to match left spacing) */}
    <div className="w-20"></div>

</div>   

    
    <div className={`flex flex-col md:flex-row gap-6 ${showMap ? 'pr-4' : ''}`}>
        
        {/* LEFT / MAIN LIST */}
        <div className={`w-full ${showMap ? 'md:w-[55%]' : ''}`}>
            {filteredProperties.length > 0 ? (
                <div className={`grid gap-x-6 gap-y-10 grid-cols-1 sm:grid-cols-2 ${showMap ? 'lg:grid-cols-2 xl:grid-cols-3' : 'md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'}`}>
                    {filteredProperties.map(property => (
                        <div key={property._id} 
                             className={`transition-all duration-300 ${hoveredPropertyId === property._id ? 'ring-2 ring-black rounded-[0.8rem] rounded-b-2xl scale-[1.02] shadow-xl z-10 relative' : ''}`}
                             onMouseEnter={() => setHoveredPropertyId(property._id)}
                             onMouseLeave={() => setHoveredPropertyId(null)}
                        >
                            <ListingCard property={property} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center mt-20">
                    <h2 className="text-2xl font-bold">No properties found</h2>
                    <p className="text-light mt-2">Try adjusting your filters or search criteria.</p>
                    <button 
                        onClick={() => setSearchParams({})}
                        className="mt-4 px-6 py-2 border border-black rounded-lg font-semibold hover:bg-gray-50 transition-all"
                    >
                        Clear all filters
                    </button>
                </div>
            )}
        </div>

        {/* RIGHT SPLIT - MAP - Now Responsive */}
        {showMap && (
            <div className={`
                fixed inset-0 z-[50] pt-20 md:pt-0 bg-white
                md:relative md:inset-auto md:z-0 md:block 
                w-full h-full md:w-[45%] md:sticky md:top-[80px] md:h-[calc(100vh-100px)] 
                rounded-none md:rounded-2xl overflow-hidden shadow-xl border border-gray-200
            `}>
                {/* Mobile Close Button */}
                <button 
                    onClick={() => setShowMap(false)}
                    className="md:hidden absolute top-24 right-4 z-[1001] bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-xl border border-gray-100 active:scale-95 transition-transform"
                    aria-label="Close Map"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <MapComponent 
                    properties={filteredProperties} 
                    onClose={() => setShowMap(false)}
                    hoveredPropertyId={hoveredPropertyId}
                    setHoveredPropertyId={setHoveredPropertyId}
                    universalSearch={search}
                    onSearchSelect={(locationName) => {
                        searchParams.set('search', locationName);
                        setSearchParams(searchParams);
                    }}
                />
            </div>
        )}
    </div>

    {/* FLOATING SHOW MAP BUTTON */}
    <div className="fixed bottom-10 flex justify-center w-full z-40 pointer-events-none" style={{ left: 0 }}>
        <button
            onClick={() => setShowMap(!showMap)}
            className="pointer-events-auto bg-gray-900 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-black transition-transform hover:scale-105 flex items-center gap-2"
        >
            <span>{showMap ? "Show list" : "Show map"}</span>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d={showMap ? "M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" : "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"} />
            </svg>
        </button>
    </div>
    </div>
);
}
