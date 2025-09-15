import React, { useEffect, useRef, useState } from "react";
import Header from "@/Components/Header";
import Footer from "@/Components/Footer";
import { Head, usePage } from "@inertiajs/react";
import "../../css/contact.css";
import {
    PhoneIcon,
    MapPinIcon,
    ClockIcon,
    ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";
import {
    FaFacebookF,
    FaInstagram,
    FaWhatsapp,
    FaEnvelope,
    FaTiktok
} from "react-icons/fa";
import { useTranslation } from "react-i18next";
import axios from "axios";

const Contact = () => {
    const animatedElements = useRef([]);
    const { t } = useTranslation();
    const { app_url } = usePage().props;
    const [media, setMedia] = useState({
        phone: "",
        whatsapp: "",
        facebook: "",
        instagram: "",
        tiktok: "",
        email: ""
    });

    const showAllMedia = async () => {
        try {
            const response = await axios.get(`${app_url}/api/media`);
            if (response.data.media && response.data.media.length > 0) {
                setMedia(response.data.media[0]);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        showAllMedia();
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            animatedElements.current.forEach((element) => {
                if (element) {
                    const elementTop = element.getBoundingClientRect().top;
                    const elementVisible = 150;
                    if (elementTop < window.innerHeight - elementVisible) {
                        element.classList.add("animate");
                    }
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <Header />
            <Head>
                <title key="title">{t("contact")}</title>
            </Head>

            <header className="contact-header justify-center items-center flex mt-10">
                <div className="container">
                    <h1>{t("Contact Us")}</h1>
                </div>
            </header>

            <main className="contact-content">
                <div className="container">
                    <div className="contact-grid">
                        <div
                            className="contact-info animated"
                            ref={(el) => (animatedElements.current[0] = el)}
                        >
                            <div className="info-item">
                                <div className="info-icon">
                                    <PhoneIcon className="h-6 w-6" />
                                </div>
                                <div className="info-content">
                                    <h3>{t("phone whatsapp ")}</h3>
                                    <p>
                                        {t("phone main")}:{" "}
                                        <strong>{media.phone}</strong>
                                        <br />
                                        {t("phone whatsapp")}:{" "}
                                        <strong>{media.whatsapp}</strong>
                                        <br />
                                        {t("available 24 7 emergencies")}
                                    </p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <ClockIcon className="h-6 w-6" />
                                </div>
                                <div className="info-content">
                                    <h3>{t("business hours title")}</h3>
                                    <ul className="hours-list">
                                        <li>
                                            <span>{t("monday friday")}</span>{" "}
                                            <span>8:00 AM - 6:00 PM</span>
                                        </li>
                                        <li>
                                            <span>{t("saturday")}</span>{" "}
                                            <span>9:00 AM - 4:00 PM</span>
                                        </li>
                                        <li>
                                            <span>{t("sunday")}</span>{" "}
                                            <span>
                                                {t("emergency services only")}
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div
                        className="emergency-contact animated"
                        ref={(el) => (animatedElements.current[2] = el)}
                    >
                        <div className="emergency-icon">
                            <ExclamationTriangleIcon className="h-12 w-12 mx-auto" />
                        </div>

                        <div className="emergency-phone">
                            <PhoneIcon className="h-8 w-8 inline-block mr-2" />{" "}
                            {media.whatsapp}
                        </div>
                        <a href={`https://wa.me/${media.whatsapp}`} className="btn">
                            {t("call now button")}
                        </a>
                    </div>
                </div>
            </main>


            <section className="social-section">
                <div className="container">
                    <h2 className="social-title">{t("follow us title")}</h2>
                    <div className="social-links flex gap-4 justify-center">
                        <a
                            href={media.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-link animated"
                            ref={(el) => (animatedElements.current[4] = el)}
                        >
                            <FaFacebookF className="h-6 w-6 text-blue-600" />
                        </a>
                        <a
                            href={media.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-link animated"
                            ref={(el) => (animatedElements.current[5] = el)}
                        >
                            <FaInstagram className="h-6 w-6 text-pink-500" />
                        </a>
                        <a
                            href={`https://wa.me/${media.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-link animated"
                            ref={(el) => (animatedElements.current[6] = el)}
                        >
                            <FaWhatsapp className="h-6 w-6 text-green-600" />
                        </a>
                        <a
                            href={media.tiktok}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-link animated"
                            ref={(el) => (animatedElements.current[7] = el)}
                        >
                            <FaTiktok className="h-6 w-6 text-black" />
                        </a>

                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Contact;
