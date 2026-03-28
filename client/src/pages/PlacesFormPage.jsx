import { useEffect, useState } from "react";
import axios from "axios";
import PhotosUploader from "../components/PhotosUploader";
import Perks from "../components/Perks";
import AccountNav from "../components/AccountNav";
import { Navigate, useParams } from "react-router-dom";
import { Save, ArrowLeft, Info, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

export default function PlacesFormPage() {
    const { id } = useParams();
    const [title, setTitle] = useState('');
    const [address, setAddress] = useState('');
    const [addedPhotos, setAddedPhotos] = useState([]);
    const [description, setDescription] = useState('');
    const [perks, setPerks] = useState([]);
    const [extraInfo, setExtraInfo] = useState('');
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [maxGuests, setMaxGuests] = useState(1);
    const [price, setPrice] = useState(100);
    const [redirect, setRedirect] = useState(false);

    useEffect(() => {
        if (!id) return;
        axios.get('/properties/' + id).then(response => {
           const {data} = response;
           setTitle(data.title);
           setAddress(data.address);
           setAddedPhotos(data.photos);
           setDescription(data.description);
           setPerks(data.perks);
           setExtraInfo(data.extraInfo);
           setCheckIn(data.checkIn);
           setCheckOut(data.checkOut);
           setMaxGuests(data.maxGuests);
           setPrice(data.price);
        });
    }, [id]);

    function inputHeader(text) {
        return <h2 className="text-2xl mt-8 font-bold text-gray-900">{text}</h2>;
    }
    function inputDescription(text) {
        return <p className="text-gray-500 text-sm mb-2">{text}</p>;
    }
    function preInput(header, description) {
        return (
            <div className="flex flex-col gap-1 items-start">
                {inputHeader(header)}
                {inputDescription(description)}
            </div>
        );
    }

    async function savePlace(ev) {
        ev.preventDefault();
        const placeData = {
            title, address, addedPhotos,
            description, perks, extraInfo,
            checkIn, checkOut, maxGuests, price,
        };
        if (id) {
            await axios.put('/properties', { id, ...placeData });
            toast.success('Listing updated successfully!');
        } else {
            await axios.post('/properties', placeData);
            toast.success('New listing created!');
        }
        setRedirect(true);
    }

    if (redirect) {
        return <Navigate to={'/account/places'} />
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto px-4 pb-20"
        >
            <form onSubmit={savePlace}>
                <div className="flex items-center justify-between mt-8 sticky top-24 bg-white/80 backdrop-blur-md z-40 py-4 border-b border-gray-100">
                    <h1 className="text-3xl font-bold tracking-tight">{id ? 'Edit Listing' : 'Create New Listing'}</h1>
                    <div className="flex gap-4">
                        <button type="button" onClick={() => setRedirect(true)} className="px-6 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all font-semibold flex items-center gap-2">
                             Cancel
                        </button>
                        <button className="primary flex items-center gap-2 shadow-lg">
                            <Save size={18} /> Save Listing
                        </button>
                    </div>
                </div>

                <div className="grid gap-8">
                    <section>
                        {preInput('Title', 'Catchy title for your place. Should be short and snappy.')}
                        <input type="text" placeholder="e.g.: My lovely apt" value={title} onChange={ev => setTitle(ev.target.value)} />
                    </section>
                    
                    <section>
                        {preInput('Address', 'Address to this place')}
                        <input type="text" placeholder="address" value={address} onChange={ev => setAddress(ev.target.value)} />
                    </section>

                    <section>
                        {preInput('Photos', 'The more the better!')}
                        <PhotosUploader addedPhotos={addedPhotos} onChange={setAddedPhotos} />
                    </section>

                    <section>
                        {preInput('Description', 'Describe your place in detail')}
                        <textarea className="h-48 border border-gray-300 rounded-2xl w-full p-4 focus:border-black outline-none transition-all" value={description} onChange={ev => setDescription(ev.target.value)} />
                    </section>

                    <section>
                        {preInput('Perks', 'Select all the perks of your place')}
                        <Perks selected={perks} onChange={setPerks} />
                    </section>

                    <section>
                        {preInput('Extra Info', 'House rules, etc.')}
                        <textarea className="h-32 border border-gray-300 rounded-2xl w-full p-4 focus:border-black outline-none transition-all" value={extraInfo} onChange={ev => setExtraInfo(ev.target.value)} />
                    </section>

                    <section>
                        {preInput('Check in & out times', 'Add check-in and out times, remember to have some time window for cleaning the room between guests.')}
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-2">
                            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 shadow-sm">
                                <label className="text-xs font-bold uppercase text-gray-500 mb-1 block">Check in time</label>
                                <input type="text" placeholder="14:00" value={checkIn} onChange={ev => setCheckIn(ev.target.value)} />
                            </div>
                            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 shadow-sm">
                                <label className="text-xs font-bold uppercase text-gray-500 mb-1 block">Check out time</label>
                                <input type="text" placeholder="11:00" value={checkOut} onChange={ev => setCheckOut(ev.target.value)} />
                            </div>
                            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 shadow-sm">
                                <label className="text-xs font-bold uppercase text-gray-500 mb-1 block">Max guests</label>
                                <input type="number" value={maxGuests} onChange={ev => setMaxGuests(ev.target.value)} />
                            </div>
                            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 shadow-sm">
                                <label className="text-xs font-bold uppercase text-gray-500 mb-1 block">Price per night ($)</label>
                                <input type="number" value={price} onChange={ev => setPrice(ev.target.value)} />
                            </div>
                        </div>
                    </section>
                </div>
            </form>
        </motion.div>
    );
}
