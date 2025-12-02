import {motion} from "framer-motion";
import {FaStar} from "react-icons/fa";
import {CheckBadgeIcon} from "@heroicons/react/24/solid";

const reviews = [
    {
        name: "Dilshunos Sh",
        text: "Assalomu alaykum gilamlarni konglimizdagidek yuvibsizlar. Kattakon rahmat. Ishlaringga omad charchamanglar",
    },
    {
        name: "Anora S",
        text: "Kotta rahmat gilamlarim top toza qilib yuvib olib keldilar 🔥🔥👏👏",
    },
    {
        name: "Nigora A",
        text: "зур фирма! Олиб кетиш, ювиш, чиройли упаковкалада яна уйизга етказиш- Хаммаси битта туловни ичида! Мебель, гилам, ва яна куп нарсалани топ тоза килиб олиб келиб беришади. Яна кичкина соваям бериб кетишти",
    }
];

const fadeUp:any = {
    hidden: {opacity: 0, y: 25},
    show: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {delay: i * 0.12, duration: 0.6, ease: "easeOut"},
    }),
};

const Reviews = () => {
    return (
        <section className="py-20 bg-gradient-to-b from-ildamBlue to-ildamBlueDark text-white">
            <div className="mx-auto max-w-6xl px-4">

                {/* Title */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true}}
                    custom={0}
                    className="text-center mb-14"
                >
                    <h2 className="text-3xl sm:text-4xl font-bold">Mijozlarimiz biz haqimizda</h2>
                    <p className="text-sky-100 text-sm sm:text-base mt-3">
                        Har kuni Toshkent bo‘ylab 100+ mijozning ishonchi! Siz ham ulardan biriga aylaning.
                    </p>
                </motion.div>

                {/* Cards */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {reviews.map((r, i) => (
                        <motion.div
                            key={i}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="show"
                            viewport={{once: true}}
                            custom={i + 1}
                            className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20
                         p-6 shadow-xl hover:shadow-2xl transition shadow-ildamBlue/20"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div
                                    className="h-10 w-10 rounded-full bg-white/25 flex items-center justify-center text-lg font-bold">
                                    {r.name[0]}
                                </div>
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-semibold">{r.name}</span>
                                        <CheckBadgeIcon className="w-4 h-4 text-green-300"/>
                                    </div>
                                    <span className="text-[10px] text-sky-100/80">Tasdiqlangan mijoz</span>
                                </div>
                            </div>

                            <p className="text-sm leading-relaxed text-white/90 mb-4">{r.text}</p>

                            <div className="flex gap-1 text-amber-400">
                                {[...Array(5)].map((_, idx) => (
                                    <FaStar key={idx} className="w-4 h-4"/>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true}}
                    custom={10}
                    className="text-center mt-12"
                >
                    <a
                        href="#quick-order"
                        className="inline-flex items-center rounded-full bg-white text-ildamBlue
                      px-10 py-4 font-semibold shadow-xl hover:bg-slate-100 transition"
                    >
                        Men ham xizmatga buyurtma bermoqchiman
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Reviews;
