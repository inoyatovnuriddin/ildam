import {motion} from "framer-motion";
import videomp4 from "../assets/video.mp4";
import {
    PhoneIcon,
    SparklesIcon,
    TruckIcon,
    ShieldCheckIcon,
    CheckBadgeIcon,
    ChatBubbleLeftRightIcon
} from "@heroicons/react/24/solid";

const fadeUp: any = {
    hidden: {opacity: 0, y: 30},
    show: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.15,
            duration: 0.6,
            ease: "easeOut"
        }
    })
};

const Hero = () => {
    return (
        <section className="bg-gradient-to-br from-ildamBlueDark to-ildamBlue text-white">
            <div className="mx-auto max-w-6xl px-4 py-20 grid gap-12 lg:grid-cols-2 items-center">

                {/* LEFT CONTENT */}
                <div className="space-y-7">

                    {/* Kafolat Badge */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        custom={1}
                        className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs sm:text-sm font-semibold"
                    >
                        <ShieldCheckIcon className="w-4 h-4 text-green-300"/>
                        30 kun kafolat beriladi
                    </motion.div>

                    {/* Headline */}

                    <motion.h1
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        custom={2}
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
                    >
                        Gilamlaringizni 3 kunda yuvib beramiz,
                        agar kechiksak —{" "}
                        <span className="text-yellow-300">50% chegirma!</span> 💥
                    </motion.h1>

                    {/* Subtext */}
                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        custom={3}
                        className="text-sm sm:text-base text-blue-100 max-w-lg"
                    >
                        Toshkent bo‘ylab gilamlarni bepul olib ketamiz va toza holda qaytarib yetkazamiz.
                        <br/>
                        <span className="font-bold text-white">
    Agar natija yoqmasa yoki kamchilik topsangiz —
    qayta bepul yuvamiz yoki pulingizni qaytaramiz!
  </span>
                    </motion.p>


                    {/* CTA Buttons */}

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        custom={4}
                        className="flex justify-start w-full"
                    >
                        <a
                            href="#quick-order"
                            className="
      shine-blue
      inline-flex items-center justify-center gap-3
      rounded-full
      bg-white text-ildamBlue
      shadow-xl
      transition-all duration-300
      active:scale-95

      /* Mobile */
      w-full px-10 py-4 text-lg font-bold

      /* Tablet */
      sm:w-auto sm:px-12 sm:py-4 sm:text-lg

      /* Desktop */
      lg:px-14 lg:py-5 lg:text-xl
    "
                        >
                            <ChatBubbleLeftRightIcon className="w-7 h-7 sm:w-7 sm:h-7 lg:w-8 lg:h-8"/>
                            Ariza qoldirish
                        </a>
                    </motion.div>


                    {/* Benefits */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        custom={5}
                        className="flex flex-wrap gap-5 text-xs sm:text-sm text-blue-100"
                    >
                        <div className="flex items-center gap-2">
                            <SparklesIcon className="w-5 h-5 text-yellow-300"/>
                            1000+ mamnun mijozlar
                        </div>
                        <div className="flex items-center gap-2">
                            <TruckIcon className="w-5 h-5 text-green-300"/>
                            Bepul olib ketish va yetkazish
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckBadgeIcon className="w-5 h-5 text-white"/>
                            Antiallergen gigiyena nazorati
                        </div>
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        custom={6}
                        className="grid grid-cols-2 gap-3 mt-2"
                    >
                        {[
                            "Gilam yuvish", "Parda yuvish",
                            "Mebel yuvish", "Joyida yuvish",
                            "Adyol yuvish", "Ko‘rpacha yuvish"
                        ].map((service, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-2 bg-white/15 backdrop-blur rounded-xl px-3 py-2 text-sm font-medium shadow border border-white/10 hover:bg-white/25 transition"
                            >
                                <CheckBadgeIcon className="w-5 h-5 text-yellow-200 drop-shadow"/>
                                {service}
                            </div>
                        ))}
                    </motion.div>

                </div>

                {/* Video Section */}
                <motion.div
                    className="relative"
                    initial={{opacity: 0, scale: 0.92}}
                    animate={{opacity: 1, scale: 1}}
                    transition={{duration: 0.9, ease: "easeOut"}}
                >
                    <div
                        className="aspect-video rounded-3xl bg-white/10 overflow-hidden shadow-2xl border border-white/20">
                        <video
                            src={videomp4}
                            className="w-full h-full object-cover"
                            autoPlay
                            muted
                            loop
                            playsInline
                        />
                    </div>

                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
