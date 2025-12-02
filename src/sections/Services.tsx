import { motion } from "framer-motion";
import { GiVacuumCleaner, GiSofa } from "react-icons/gi";
import { FaTruckFast, FaWind } from "react-icons/fa6";

const services = [
  {
    title: "Gilam yuvish",
    desc: "Sanoat texnologiyasida chuqur tozalash, dog‘ va hidlarni yo‘qotish.",
    icon: GiVacuumCleaner,
  },
  {
    title: "Parda yuvish",
    desc: "Nozik matolar uchun maxsus yuvish va press rejimi.",
    icon: FaWind,
  },
  {
    title: "Mebel yuvish",
    desc: "Divan, kreslo, stul va yumshoq mebellarni yangilash.",
    icon: GiSofa,
  },
  {
    title: "Joyida yuvish",
    desc: "Uyingizga kelib joyida xavfsiz tozalash.",
    icon: FaTruckFast,
  },
];

const fadeUp :any= {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.55,
      ease: "easeOut",
    },
  }),
};

const Services = () => {
  return (
      <section id="services" className="py-28 bg-white relative">

        {/* Background gradient lights */}
        <div className="absolute inset-0 -z-10 opacity-40 blur-3xl">
          <div className="absolute top-0 left-10 w-60 h-60 bg-ildamBlue rounded-full"></div>
          <div className="absolute bottom-0 right-10 w-60 h-60 bg-ildamBlueDark rounded-full"></div>
        </div>

        <div className="mx-auto max-w-6xl px-4">

          {/* Title */}
          <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
              className="text-center mb-16"
          >
            <h2 className="text-4xl font-extrabold text-slate-900 mb-3">
              Bizning xizmatlar
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto text-sm font-medium">
              Har bir buyumga mos individual tozalash texnologiyasi bilan xizmat ko‘rsatamiz.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid gap-10 md:grid-cols-2">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                  <motion.div
                      key={s.title}
                      variants={fadeUp}
                      custom={i + 1}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                      whileHover={{ y: -8 }}
                      className="group relative bg-white/60 backdrop-blur-xl rounded-3xl p-8 shadow-xl
                           border border-white/40 hover:border-ildamBlue transition-all
                           hover:shadow-[0_20px_45px_-15px_rgba(0,0,0,0.25)] cursor-pointer"
                  >
                    {/* Light Glow Circle */}
                    <div className="absolute -top-8 -left-8 bg-ildamBlue/50 w-24 h-24 rounded-full blur-2xl opacity-0
                                group-hover:opacity-40 transition"></div>

                    {/* Icon Badge */}
                    <div className="mb-6 relative">
                      <div className="bg-white shadow-lg p-4 rounded-2xl inline-flex
                                  group-hover:scale-110 transition-all duration-300">
                        <Icon className="w-9 h-9 text-ildamBlue" />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {s.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed mb-8">
                      {s.desc}
                    </p>

                    {/* CTA Arrow link */}
                    <a
                        href="#quick-order"
                        className="text-ildamBlue font-semibold text-sm inline-flex items-center gap-1.5
                             group-hover:underline underline-offset-4"
                    >
                      Ariza qoldirish
                      <span className="font-bold transition group-hover:translate-x-1">→</span>
                    </a>
                  </motion.div>
              );
            })}
          </div>

        </div>
      </section>
  );
};

export default Services;
