import { motion } from "framer-motion";
import aparat from "../assets/aparat.png";
import mashina from "../assets/mashina.png";
import { FaTools, FaCogs,  FaShieldAlt } from "react-icons/fa";
import {FaTruckFast} from "react-icons/fa6";

const fadeUp: any = {
    hidden: { opacity: 0, y: 25 },
    show: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
    }),
};

const items = [
    {
        icon: <FaTools className="text-ildamBlue w-6 h-6" />,
        title: "Tajribali ustalar nazorati",
        desc: "Har bir gilam alohida tekshiruvdan o‘tadi.",
    },
    {
        icon: <FaCogs className="text-ildamBlue w-6 h-6" />,
        title: "Sanoat uskunalarida tozalash",
        desc: "Dog‘, hid va allergenlarni chuqur yo‘qotish.",
    },
    {
        icon: <FaTruckFast className="text-green-500 w-6 h-6" />,
        title: "Bepul olib ketish va yetkazish",
        desc: "Toshkent bo‘ylab qulay logistika xizmati.",
    },
    {
        icon: <FaShieldAlt className="text-yellow-500 w-6 h-6" />,
        title: "30 kunlik kafolat",
        desc: "Natijaga 100% ishonch — kafolat bilan.",
    },
];

const About = () => {
    return (
        <section className="py-20 bg-white">
            <div className="mx-auto max-w-6xl px-4 grid gap-12 md:grid-cols-2 items-center">

                {/* LEFT — CARDS */}
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid gap-4"
                >
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            custom={i}
                            variants={fadeUp}
                            whileHover={{ scale: 1.04 }}
                            className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-md border border-slate-100 hover:shadow-xl transition"
                        >
                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shadow-sm">
                                {item.icon}
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-900 text-sm sm:text-base">
                                    {item.title}
                                </h4>
                                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* RIGHT — IMAGES */}
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    custom={2}
                    variants={fadeUp}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 gap-4"
                >
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="rounded-3xl overflow-hidden shadow-xl border border-slate-200"
                    >
                        <img src={aparat} className="w-full h-full object-cover" alt="aparat" />
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="rounded-3xl overflow-hidden shadow-xl border border-slate-200"
                    >
                        <img
                            src={mashina}
                            className="w-full h-full object-contain bg-white p-2"
                            alt="mashina"
                        />
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
};

export default About;
