import React, { useState, useEffect } from 'react';
import { Plus, X, Upload, MapPin, Image as ImageIcon, Loader2, Edit, Trash2, ArrowRight } from 'lucide-react';
import { auth } from '../lib/firebase';

const PackageManagement = () => {
    const [packages, setPackages] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [loading, setLoading] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        days: '',
        places: '', 
        description: '',
        price: '',
        availableDates: '' 
    });
    const [images, setImages] = useState([]);
    const [previewImages, setPreviewImages] = useState([]);

    const fetchPackages = async () => {
        try {
            const res = await fetch('http://localhost:5007/api/packages');
            if (res.ok) {
                const data = await res.json();
                setPackages(data);
            }
        } catch (error) {
            console.error("Error fetching packages:", error);
        }
    };

    useEffect(() => {
        fetchPackages();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        if (e.target.files) {
            const filesArray = Array.from(e.target.files).slice(0, 5);
            setImages(filesArray);
            const previews = filesArray.map(file => URL.createObjectURL(file));
            setPreviewImages(previews);
        }
    };

    const handleEdit = (pkg) => {
        setFormData({
            title: pkg.title || '',
            days: pkg.days || '',
            places: pkg.places ? pkg.places.join(', ') : '',
            description: pkg.description || '',
            price: pkg.price || '',
            availableDates: pkg.availableDates ? pkg.availableDates.join(', ') : ''
        });
        setEditId(pkg.id);
        setPreviewImages(pkg.images || []);
        setImages([]);
        setIsAdding(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this package?")) return;
        try {
            const token = await auth.currentUser?.getIdToken();
            const res = await fetch(`http://localhost:5007/api/packages/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) fetchPackages();
        } catch (error) { console.error(error); }
    };

    const resetForm = () => {
        setIsAdding(false);
        setEditId(null);
        setFormData({ title: '', days: '', places: '', description: '', price: '', availableDates: '' });
        setImages([]);
        setPreviewImages([]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = await auth.currentUser?.getIdToken();
            const data = new FormData();
            data.append('title', formData.title);
            data.append('days', formData.days);
            data.append('description', formData.description);
            data.append('price', formData.price);
            const placesArr = formData.places.split(',').map(item => item.trim()).filter(Boolean);
            const datesArr = formData.availableDates.split(',').map(item => item.trim()).filter(Boolean);
            data.append('places', JSON.stringify(placesArr));
            data.append('availableDates', JSON.stringify(datesArr));
            images.forEach(img => data.append('images', img));

            const url = editId ? `http://localhost:5007/api/packages/${editId}` : 'http://localhost:5007/api/packages';
            const method = editId ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method: method,
                headers: { 'Authorization': `Bearer ${token}` },
                body: data
            });

            if (res.ok) {
                resetForm();
                fetchPackages();
            }
        } catch (error) { console.error(error); }
        finally { setLoading(false); }
    };

    return (
        <div className="bg-white border border-zinc-200 shadow-sm rounded-2xl p-8 flex flex-col h-full animate-fade-in font-sans">
            <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-black text-white flex items-center justify-center shadow-lg shadow-black/10">
                        <MapPin size={24} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-black">Package Management</h2>
                        <p className="text-xs text-zinc-400 font-medium tracking-wide">Create and manage your travel itineraries.</p>
                    </div>
                </div>
                {!isAdding && (
                    <button
                        onClick={() => { resetForm(); setIsAdding(true); }}
                        className="h-14 px-8 bg-black hover:bg-zinc-800 text-white rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-3 transition-all shadow-xl shadow-black/10 transition-transform active:scale-95"
                    >
                        <Plus size={18} />
                        Add New Package
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-10 custom-scrollbar pr-2">
                {packages.length === 0 ? (
                    <div className="col-span-full py-24 text-center border-2 border-dashed border-zinc-100 rounded-2xl">
                        <MapPin size={48} className="mx-auto text-zinc-100 mb-4" />
                        <p className="text-sm font-bold text-zinc-300 uppercase tracking-widest">No packages found</p>
                    </div>
                ) : (
                    packages.map(pkg => (
                        <div key={pkg.id} className="group bg-white border border-zinc-100 rounded-2xl overflow-hidden transition-all hover:shadow-lg">
                            <div className="h-52 bg-zinc-50 relative overflow-hidden">
                                {pkg.images && pkg.images.length > 0 ? (
                                    <img src={pkg.images[0]} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-zinc-200">
                                        <ImageIcon size={32} />
                                    </div>
                                )}
                                <div className="absolute top-4 left-4 flex flex-col gap-2">
                                    <div className="bg-black text-white text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-xl uppercase tracking-widest">
                                        ${pkg.price || 0}
                                    </div>
                                    <div className="bg-white/90 backdrop-blur-md text-black text-[9px] font-bold px-3 py-1.5 rounded-lg shadow-sm uppercase tracking-widest">
                                        {pkg.days} Days
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-6">
                                <h3 className="font-bold text-lg text-black mb-3 line-clamp-1">{pkg.title}</h3>
                                <div className="flex flex-wrap gap-1.5 mb-6">
                                    {pkg.places?.slice(0, 3).map((place, i) => (
                                        <span key={i} className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest bg-zinc-50 px-2 py-1 rounded">
                                            {place}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between pt-5 border-t border-zinc-50">
                                    <button onClick={() => handleEdit(pkg)} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-black hover:text-emerald-600 transition-colors">
                                        <Edit size={14} />
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(pkg.id)} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-300 hover:text-rose-600 transition-colors">
                                        <Trash2 size={14} />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Modal */}
            {isAdding && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md animate-fade-in font-sans">
                    <div className="bg-white rounded-2xl p-8 md:p-12 relative w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl">
                        <button onClick={resetForm} className="absolute top-8 right-8 text-zinc-400 hover:text-black transition-colors">
                            <X size={24} />
                        </button>

                        <div className="mb-10">
                            <h3 className="text-3xl font-bold tracking-tight text-black mb-2">{editId ? 'Edit Package' : 'Add New Package'}</h3>
                            <p className="text-sm font-medium text-zinc-400">Fill in the details for the travel itinerary.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Package Title</label>
                                    <input required type="text" name="title" value={formData.title} onChange={handleChange} className="w-full h-14 bg-zinc-50 border border-zinc-200 rounded-xl px-4 text-sm font-medium text-black focus:ring-2 focus:ring-black focus:bg-white transition-all" placeholder="e.g. Cultural Triangle" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Duration (Days)</label>
                                    <input required type="number" name="days" value={formData.days} onChange={handleChange} className="w-full h-14 bg-zinc-50 border border-zinc-200 rounded-xl px-4 text-sm font-medium text-black focus:ring-2 focus:ring-black focus:bg-white transition-all" placeholder="7" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Price (USD)</label>
                                    <input required type="number" name="price" value={formData.price} onChange={handleChange} className="w-full h-14 bg-zinc-50 border border-zinc-200 rounded-xl px-4 text-sm font-medium text-black focus:ring-2 focus:ring-black focus:bg-white transition-all" placeholder="1200" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Available Dates (Comma Separated)</label>
                                    <input type="text" name="availableDates" value={formData.availableDates} onChange={handleChange} className="w-full h-14 bg-zinc-50 border border-zinc-200 rounded-xl px-4 text-sm font-medium text-black focus:ring-2 focus:ring-black focus:bg-white transition-all" placeholder="Oct 10, Nov 12" />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Places to Visit (Comma Separated)</label>
                                    <input required type="text" name="places" value={formData.places} onChange={handleChange} className="w-full h-14 bg-zinc-50 border border-zinc-200 rounded-xl px-4 text-sm font-medium text-black focus:ring-2 focus:ring-black focus:bg-white transition-all" placeholder="Kandy, Ella, Sigiriya" />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Description</label>
                                    <textarea required name="description" value={formData.description} onChange={handleChange} rows="4" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-6 text-sm font-medium text-black focus:ring-2 focus:ring-black focus:bg-white transition-all resize-none" placeholder="Brief overview of the tour..." />
                                </div>

                                <div className="md:col-span-2 space-y-4">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Images (Max 5)</label>
                                    <div className="relative group h-40 bg-zinc-50 rounded-2xl border-2 border-dashed border-zinc-200 hover:border-black transition-all flex flex-col items-center justify-center text-center cursor-pointer">
                                        <input type="file" accept="image/*" multiple onChange={handleImageChange} className="hidden" id="package-images-simple" />
                                        <label htmlFor="package-images-simple" className="cursor-pointer space-y-3">
                                            <Upload size={24} className="mx-auto text-zinc-300" />
                                            <div className="space-y-1">
                                                <p className="text-xs font-bold uppercase tracking-widest text-black">Upload Assets</p>
                                                <p className="text-[10px] text-zinc-400 font-medium">Click to select images</p>
                                            </div>
                                        </label>
                                    </div>
                                    {previewImages.length > 0 && (
                                        <div className="flex gap-4 overflow-x-auto py-2 custom-scrollbar">
                                            {previewImages.map((src, i) => (
                                                <img key={i} src={src} alt="preview" className="w-24 h-24 object-cover rounded-xl border border-zinc-100 shadow-sm" />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end pt-8 border-t border-zinc-100">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="h-14 px-10 bg-black hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-widest rounded-xl flex items-center gap-3 transition-all disabled:opacity-50"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 size={16} className="animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            Save Package
                                            <ArrowRight size={16} />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PackageManagement;
