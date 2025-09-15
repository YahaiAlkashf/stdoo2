import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import { useTranslation } from "react-i18next";
import { usePage } from "@inertiajs/react";
import axios from "axios";

import { FaPhone, FaFacebook, FaTiktok, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
    const { t } = useTranslation();
    const [media, setMedia] = useState({
        phone: "",
        whatsapp: "",
        facebook: "",
        instagram: "",
        tiktok: ""
    });
    const { app_url } = usePage().props;

    const showAllMedia = async () => {
        try {
            const response = await axios.get(`${app_url}/api/media`);
            setMedia(response.data.media[0]);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        showAllMedia();
    }, []);

    return (
        <footer className="bg-green-700 text-gray-100 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-10 h-10 bg-green-800 rounded-lg flex items-center justify-center">
                                <img src="/icon.jpeg" alt="" />
                            </div>
                            <span className="text-2xl font-bold">
                                {t("BARON DOOR çelik kapısı")}
                            </span>
                        </div>
                        <p className="text-gray-300 mb-6 max-w-md">
                            {t(
                                "Where security meets sophistication. Premium steel door solutions with precision craftsmanship and innovative design"
                            )}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold text-green-200 mb-6">
                            {t("Quick Links")}
                        </h4>
                        <ul className="space-y-3 flex flex-col">
                            <Link
                                href="/"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                {t("Home")}
                            </Link>
                            <Link
                                href="/about_us"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                {t("About Us")}
                            </Link>
                            <Link
                                href="/contact"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                {t("Contact")}
                            </Link>
                            <Link
                                href="/Building_Entrance_Door"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                {t("Building Entrance Door")}
                            </Link>
                            <Link
                                href="/Fire_Door"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                {t("Fire Door")}
                            </Link>
                            <Link
                                href="/Villa_Doors"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                {t("Villa Doors")}
                            </Link>
                            <Link
                                href="/Steel_Door"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                {t("Steel Door")}
                            </Link>
                        </ul>
                    </div>
                    <div>


                        <h4 className="text-lg font-bold text-green-200 mt-6 mb-4">
                            {t("Follow Us")}
                        </h4>
                        <div className="flex space-x-4">
                            <a
                                href={media.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                <FaFacebook className="w-6 h-6" />
                            </a>
                            <a
                                href={media.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                <FaInstagram className="w-6 h-6" />
                            </a>
                            <a
                                href={media.tiktok}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                <FaTiktok className="w-6 h-6" />
                            </a>
                            <a
                                href={`https://wa.me/${media.whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                <FaWhatsapp className="w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-green-800 mt-12 pt-8 text-center">
                    <p className="text-green-200">
                        © 2025 BARON DOOR çelik kapısı. {t("All Rights Reserved.")}
                    </p>
                </div>
            </div>
        </footer>
    );
}
