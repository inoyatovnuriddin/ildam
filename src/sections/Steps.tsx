import {motion} from "framer-motion";
import {PhoneIcon, TruckIcon, SparklesIcon} from "@heroicons/react/24/solid";

const steps = [
    {
        icon: <PhoneIcon className="w-6 h-6 text-ildamBlue"/>,
        title: "Ariza qoldiring",
        text: "Operatorimiz tez orada sizga aloqaga chiqishadi.",
    },
    {
        icon: <TruckIcon className="w-6 h-6 text-ildamBlue"/>,
        title: "Olib ketish xizmati",
        text: "Ekipajimiz gilamni uyga kelib olib ketadi.",
    },
    {
        icon: <SparklesIcon className="w-6 h-6 text-ildamBlue"/>,
        title: "Toza holatda qaytarib beramiz",
        text: "Sanitariya talablariga to‘liq mos ravishda tozalangan holda.",
    },
];

const fadeUp: any = {
    hidden: {opacity: 0, y: 25},
    show: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {delay: i * 0.15, duration: 5, ease: "easeOut"},
    }),
};

const Steps = () => {
    return (
        <section className="py-20 bg-slate-50">
            <div className="mx-auto max-w-6xl px-4 text-center">

                <motion.h2
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true}}
                    variants={fadeUp}
                    custom={0}
                    className="text-3xl sm:text-4xl font-bold mb-12 text-slate-900"
                >
                    Buyurtma berish juda oson!
                </motion.h2>

                <div className="grid gap-6 sm:grid-cols-3">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial="hidden"
                            whileInView="show"
                            viewport={{once: true}}
                            variants={fadeUp}
                            custom={i + 1}
                            className="bg-white border border-slate-100 rounded-3xl
                         shadow-md hover:shadow-xl transition p-7 flex flex-col items-center text-center
                         hover:-translate-y-1 duration-300"
                        >
                            <div
                                className="w-12 h-12 rounded-full bg-ildamBlue/10
                           flex items-center justify-center mb-4"
                            >
                                {step.icon}
                            </div>

                            <div className="text-lg font-semibold text-slate-900 mb-2">
                                {step.title}
                            </div>

                            <p className="text-sm text-slate-600 leading-relaxed">
                                {step.text}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true}}
                    variants={fadeUp}
                    custom={10}
                    className="mt-12"
                >
                    <a
                        href="#quick-order"
                        className="rounded-full bg-ildamBlue text-white px-10 py-4 text-sm font-semibold shadow-xl hover:bg-ildamBlueDark transition"
                    >
                        Hozir buyurtma beraman
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Steps;
