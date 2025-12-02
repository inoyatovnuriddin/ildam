import {FaInstagram, FaTelegramPlane} from "react-icons/fa";
import {PhoneIcon} from "@heroicons/react/24/solid";

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-6">
            <div
                className="mx-auto max-w-6xl px-4 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    © {new Date().getFullYear()} ILDAM Gilam Yuvish. Barcha huquqlar himoyalangan.
                </div>
                <div className="flex flex-wrap gap-5 items-center text-sm sm:text-base font-medium">

                    <div className="flex items-center gap-2">
                        <PhoneIcon className="w-5 h-5 text-ildamBlue"/>
                        <a href="tel:+998715007171" className="hover:underline">
                            +998 71 500 71 71
                        </a>
                    </div>

                    <a
                        href="https://instagram.com/ildam_gilamyuvish"
                        target="_blank"
                        className="flex items-center gap-2 hover:opacity-80 transition"
                    >
                        <FaInstagram className="text-[#E1306C] w-5 h-5"/>
                        Instagram
                    </a>

                    <a
                        href="https://t.me/ildam_gilamyuvish"
                        target="_blank"
                        className="flex items-center gap-2 hover:opacity-80 transition"
                    >
                        <FaTelegramPlane className="text-[#0088cc] w-5 h-5"/>
                        Telegram
                    </a>

                </div>

            </div>
        </footer>
    );
};

export default Footer;
