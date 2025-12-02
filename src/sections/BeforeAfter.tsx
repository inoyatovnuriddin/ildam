import { useState, useRef } from "react";
import { motion } from "framer-motion";

import carpet_1_before from "../assets/carpet_1_before.png";
import carpet_1_after from "../assets/carpet_1_after.png";
import carpet_2_before from "../assets/carpet_2_before.png";
import carpet_2_after from "../assets/carpet_2_after.png";

const cases = [
    {
        before: carpet_1_before,
        after: carpet_1_after,
        text: "Qalin gilamdagi eski dog‘lar chuqur tozalandi.",
    },
    {
        before: carpet_2_before,
        after: carpet_2_after,
        text: "Chang va allergenlar sanoat uskunalarida yo‘qotildi.",
    },
];

const fadeUp: any = {
    hidden: { opacity: 0, y: 30 },
    show: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.12, duration: 0.55, ease: "easeOut" },
    }),
};

const BeforeAfterCard = ({
                             before,
                             after,
                             text,
                             index,
                         }: {
    before: any;
    after: any;
    text: string;
    index: number;
}) => {
    const [value, setValue] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleDrag = (clientX: number) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;

        const newValue = ((clientX - rect.left) / rect.width) * 100;
        setValue(Math.min(Math.max(newValue, 0), 100));
    };

    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={index}
            className="bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl border border-slate-100 p-5 flex flex-col"
        >
            <div
                ref={containerRef}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-200 select-none"
                onMouseDown={(e) => handleDrag(e.clientX)}
                onMouseMove={(e) => e.buttons === 1 && handleDrag(e.clientX)}
                onTouchMove={(e) => handleDrag(e.touches[0].clientX)}
            >
                {/* AFTER */}
                <img src={after} className="absolute inset-0 w-full h-full object-cover" />

                {/* BEFORE */}
                <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ width: `${value}%` }}
                >
                    <img src={before} className="w-full h-full object-cover" />
                </div>

                {/* Divider line */}
                <div
                    className="absolute top-0 bottom-0 w-[2px] bg-white"
                    style={{ left: `${value}%`, transform: "translateX(-50%)" }}
                />

                {/* Handle */}
                <div
                    className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border border-slate-300 shadow-lg
          flex items-center justify-center cursor-ew-resize active:scale-110 transition-all"
                    style={{ left: `${value}%`, transform: "translate(-50%, -50%)" }}
                >
                    <div className="w-1 h-4 bg-slate-500 rounded-full" />
                </div>

                {/* Labels */}
                <div className="absolute top-3 left-3 text-[10px] font-bold px-2 py-1 rounded-full bg-slate-900 text-white">
                    OLDIN
                </div>
                <div className="absolute top-3 right-3 text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-600 text-white">
                    KEYIN
                </div>
            </div>

            <p className="mt-4 text-sm text-slate-700 text-center">{text}</p>
        </motion.div>
    );
};

const BeforeAfter = () => {
    return (
        <section className="py-20 bg-gradient-to-b from-sky-50 to-slate-100">
            <div className="mx-auto max-w-6xl px-4">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={0}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl sm:text-4xl font-bold">
                        Natijani o‘zingiz ko‘ring
                    </h2>
                    <p className="text-slate-600 mt-3">
                        Yuvishdan oldin va keyingi holat — haqiqiy mijoz gilamlari misolida.
                    </p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-2">
                    {cases.map((c, i) => (
                        <BeforeAfterCard key={i} {...c} index={i + 1} />
                    ))}
                </div>

                <motion.div
                    variants={fadeUp}
                    custom={4}
                    className="text-center mt-12"
                >
                    <a
                        href="#quick-order"
                        className="inline-flex items-center justify-center rounded-full bg-ildamBlue px-10 py-4
            text-base font-semibold text-white shadow-xl hover:bg-ildamBlueDark transition"
                    >
                        Men ham shunday natija xohlayman
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default BeforeAfter;
