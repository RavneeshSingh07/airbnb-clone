import { useState } from "react";
import axios from "axios";
import { Upload, Trash2, Star, Image as ImageIcon } from "lucide-react";
import { toast } from "react-hot-toast";

export default function PhotosUploader({ addedPhotos, onChange }) {
    const [uploading, setUploading] = useState(false);

    async function uploadPhoto(ev) {
        const files = ev.target.files;
        const data = new FormData();
        for (let i = 0; i < files.length; i++) {
            data.append('photos', files[i]);
        }
        setUploading(true);
        try {
            const response = await axios.post('/upload', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            const { data: filenames } = response;
            onChange(prev => {
                return [...prev, ...filenames];
            });
            toast.success("Photos uploaded!");
        } catch (e) {
            toast.error("Upload failed. Make sure Cloudinary is configured.");
        } finally {
            setUploading(false);
        }
    }

    function removePhoto(ev, filename) {
        ev.preventDefault();
        onChange([...addedPhotos.filter(photo => photo !== filename)]);
    }

    function selectAsMainPhoto(ev, filename) {
        ev.preventDefault();
        onChange([filename, ...addedPhotos.filter(photo => photo !== filename)]);
    }

    return (
        <>
            <div className="grid gap-4 grid-cols-3 md:grid-cols-4 lg:grid-cols-6 mt-4">
                {addedPhotos.length > 0 && addedPhotos.map(link => (
                    <div className="h-32 flex relative group rounded-2xl overflow-hidden border border-gray-100 shadow-sm" key={link}>
                        <img className="object-cover w-full h-full" src={link} alt="" />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <button onClick={ev => removePhoto(ev, link)} className="absolute bottom-2 right-2 p-2 bg-white/90 text-red-500 rounded-lg shadow-md hover:bg-white transition-all transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 duration-200">
                            <Trash2 size={16} />
                        </button>
                        <button onClick={ev => selectAsMainPhoto(ev, link)} className="absolute top-2 left-2 p-2 bg-white/90 text-gray-800 rounded-lg shadow-md hover:bg-white transition-all transform -translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 duration-200">
                            {link === addedPhotos[0] ? (
                                <Star size={16} fill="currentColor" className="text-yellow-500" />
                            ) : (
                                <Star size={16} />
                            )}
                        </button>
                    </div>
                ))}
                
                <label className="h-32 cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl p-4 text-gray-500 hover:border-primary hover:bg-primary/5 transition-all gap-2 group">
                    <input type="file" multiple className="hidden" onChange={uploadPhoto} disabled={uploading} />
                    {uploading ? (
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                    ) : (
                        <>
                            <Upload className="group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-bold uppercase tracking-wider">Upload</span>
                        </>
                    )}
                </label>
            </div>
        </>
    );
}
