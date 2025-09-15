import React, { useEffect, useState } from "react";
import AdminLayout from "../layout";
import axios from "axios";
import { usePage } from "@inertiajs/react";
import {
    XMarkIcon,
    PlusIcon,
    PencilIcon,
    TrashIcon,
    TagIcon,
} from "@heroicons/react/24/outline";

export default function MediaIndex() {
    const { app_url } = usePage().props;

    const [addModal, setAddModal] = useState(false);
    const [editModal, setEditModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [media, setMedia] = useState([]);
    const [selectedMedia, setSelectedMedia] = useState({
        id: null,
        whatsapp: "",
        facebook: "",
        instagram: "",
        tiktok: "",
        phone: ""
    });
    const [newMedia, setNewMedia] = useState({
        whatsapp: "",
        facebook: "",
        instagram: "",
        tiktok: "",
        phone: ""
    });
    const [errors, setErrors] = useState({});

    const showAllMedia = async () => {
        try {
            const response = await axios.get(`${app_url}/api/media`);
            setMedia(response.data.media);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        showAllMedia();
    }, []);

    // Open modals
    const handleDeleteMedia = (media) => {
        setDeleteModal(true);
        setSelectedMedia(media);
    };
    const handleAddMedia = () => setAddModal(true);
    const handleEditMedia = (media) => {
        setEditModal(true);
        setSelectedMedia(media);
    };
    const closeModal = () => {
        setAddModal(false);
        setEditModal(false);
        setDeleteModal(false);
        setErrors({});
    };

    // Create media
    const handleSendAddMedia = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${app_url}/api/media`, {
                whatsapp: newMedia.whatsapp,
                facebook: newMedia.facebook,
                instagram: newMedia.instagram,
                tiktok: newMedia.tiktok,
                phone: newMedia.phone
            });
            closeModal();
            showAllMedia();
            setNewMedia({
                whatsapp: "",
                facebook: "",
                instagram: "",
                tiktok: "",
                phone: ""
            });
        } catch (error) {
            setErrors(error.response?.data?.errors || {});
            console.log(error);
        }
    };

    // Edit media
    const handleSendEditMedia = async (e) => {
        e.preventDefault();
        try {
            console.log()
            await axios.post(
                `${app_url}/api/media/update/${selectedMedia.id}`,
                {
                    whatsapp: selectedMedia.whatsapp,
                    facebook: selectedMedia.facebook,
                    instagram: selectedMedia.instagram,
                    tiktok: selectedMedia.tiktok,
                    phone: selectedMedia.phone
                }
            );
            closeModal();
            showAllMedia();
            setSelectedMedia({
                id: null,
                whatsapp: "",
                facebook: "",
                instagram: "",
                tiktok: "",
                phone: ""
            });
        } catch (error) {
            console.log(error);
            setErrors(error.response?.data?.errors || {});
        }
    };

    // Delete media
    const handleSendDeleteMedia = async (e) => {
        e.preventDefault();
        try {
            await axios.delete(`${app_url}/api/media/${selectedMedia.id}`);
            closeModal();
            showAllMedia();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <AdminLayout>
            <div className="mx-3 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-10 animate-fade-in-up border border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                        <TagIcon className="h-6 w-6 text-green-500" />
                        Media Links
                    </h3>
                    {media?.length === 0 && (
                        <button
                            onClick={handleAddMedia}
                            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                        >
                            <PlusIcon className="h-4 w-4 mr-1.5" />
                            Add Media Link
                        </button>
                    )}
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 rounded-xl overflow-hidden">
                        <thead className="bg-gray-50 dark:bg-gray-700 sticky top-0 z-10">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">WhatsApp</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Facebook</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Instagram</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">TikTok</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Phone</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {media.map((mediaItem, idx) => (
                                <tr
                                    key={mediaItem.id}
                                    className={`transition-colors duration-200 ${idx % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50 dark:bg-gray-700"} hover:bg-green-50 dark:hover:bg-green-900`}
                                >
                                    <td className="px-4 py-4 text-xs font-semibold text-gray-600 dark:text-gray-300 tracking-wider">
                                        {mediaItem.whatsapp || mediaItem.whatsapp}
                                    </td>
                                    <td className="px-4 py-4 text-xs font-semibold text-gray-600 dark:text-gray-300 tracking-wider">
                                        {mediaItem.facebook || mediaItem.facebook}
                                    </td>
                                    <td className="px-4 py-4 text-xs font-semibold text-gray-600 dark:text-gray-300 tracking-wider">
                                        {mediaItem.instagram || mediaItem.instagram}
                                    </td>
                                    <td className="px-4 py-4 text-xs font-semibold text-gray-600 dark:text-gray-300 tracking-wider">
                                        {mediaItem.tiktok}
                                    </td>
                                    <td className="px-4 py-4 text-xs font-semibold text-gray-600 dark:text-gray-300 tracking-wider">
                                        {mediaItem.phone}
                                    </td>
                                    <td className="px-4 py-3 text-xs font-semibold text-gray-600 dark:text-gray-300">
                                        <div className="flex items-center">
                                            <button onClick={() => handleEditMedia(mediaItem)} className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg transition-colors">
                                                <PencilIcon className="h-4 w-4" />
                                            </button>
                                            <button onClick={() => handleDeleteMedia(mediaItem)} className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition-colors">
                                                <TrashIcon className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Media Modal */}
            {addModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full">
                        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">Add Media Links</h3>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 dark:text-gray-300 dark:hover:text-white transition-colors">
                                <XMarkIcon className="h-6 w-6" />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            {Object.keys(errors).length > 0 && Object.entries(errors).map(([field, messages], index) => (
                                <div key={index} className="bg-red-100 text-red-700 p-2 rounded mb-1 text-sm">
                                    {messages.map((msg, i) => <p key={i}>{msg}</p>)}
                                </div>
                            ))}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">WhatsApp Link</label>
                                <input
                                    type="text"
                                    value={newMedia.whatsapp}
                                    onChange={(e) => setNewMedia({ ...newMedia, whatsapp: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter WhatsApp link"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Facebook Link</label>
                                <input
                                    type="text"
                                    value={newMedia.facebook}
                                    onChange={(e) => setNewMedia({ ...newMedia, facebook: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter Facebook link"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Instagram Link</label>
                                <input
                                    type="text"
                                    value={newMedia.instagram}
                                    onChange={(e) => setNewMedia({ ...newMedia, instagram: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter Instagram link"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">TikTok Link</label>
                                <input
                                    type="text"
                                    value={newMedia.tiktok}
                                    onChange={(e) => setNewMedia({ ...newMedia, tiktok: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter TikTok link"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                                <input
                                    type="text"
                                    value={newMedia.phone}
                                    onChange={(e) => setNewMedia({ ...newMedia, phone: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter phone number"
                                />
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button onClick={closeModal} className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors">Cancel</button>
                                <button onClick={handleSendAddMedia} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">Add</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Media Modal */}
            {editModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full">
                        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">Edit Media Links</h3>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 dark:text-gray-300 dark:hover:text-white transition-colors">
                                <XMarkIcon className="h-6 w-6" />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            {Object.keys(errors).length > 0 && Object.entries(errors).map(([field, messages], index) => (
                                <div key={index} className="bg-red-100 text-red-700 p-2 rounded mb-1 text-sm">
                                    {messages.map((msg, i) => <p key={i}>{msg}</p>)}
                                </div>
                            ))}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">WhatsApp Link</label>
                                <input
                                    type="text"
                                    value={selectedMedia.whatsapp}
                                    onChange={(e) => setSelectedMedia({ ...selectedMedia, whatsapp: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter WhatsApp link"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Facebook Link</label>
                                <input
                                    type="text"
                                    value={selectedMedia.facebook}
                                    onChange={(e) => setSelectedMedia({ ...selectedMedia, facebook: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter Facebook link"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Instagram Link</label>
                                <input
                                    type="text"
                                    value={selectedMedia.instagram}
                                    onChange={(e) => setSelectedMedia({ ...selectedMedia, instagram: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter Instagram link"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">TikTok Link</label>
                                <input
                                    type="text"
                                    value={selectedMedia.tiktok}
                                    onChange={(e) => setSelectedMedia({ ...selectedMedia, tiktok: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter TikTok link"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                                <input
                                    type="text"
                                    value={selectedMedia.phone}
                                    onChange={(e) => setSelectedMedia({ ...selectedMedia, phone: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter phone number"
                                />
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button onClick={closeModal} className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors">Cancel</button>
                                <button onClick={handleSendEditMedia} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">Save Changes</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Media Modal */}
            {deleteModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full">
                        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">Delete Media Links</h3>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 dark:text-gray-300 dark:hover:text-white transition-colors">
                                <XMarkIcon className="h-6 w-6" />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <h2 className="text-sm text-gray-800 dark:text-gray-200">Are you sure you want to delete these media links?</h2>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button onClick={closeModal} className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors">Cancel</button>
                                <button onClick={handleSendDeleteMedia} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">Delete</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
