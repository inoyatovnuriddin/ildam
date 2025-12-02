import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqs = [
  {
    q: "Gilamlarim qancha kunda tayyor bo‘ladi?",
    a: "O‘rtacha 1–3 ish kuni. Juda katta gilamlar yoki ko‘p buyurtma bo‘lsa — operatorimiz aniq vaqtni aytadi."
  },
  {
    q: "Olib ketish bepulmi?",
    a: "Ha! Toshkent bo‘ylab bepul olib ketish va qaytarib yetkazib beramiz."
  },
  {
    q: "Gilam qisqarmaydi yoki rangi o‘zgarmaydimi?",
    a: "Sifatli vositalar va optimal temperatura bilan rangini va shaklini himoya qilamiz."
  },
  {
    q: "To‘lovni qanday amalga oshiraman?",
    a: "Naqd, karta yoki click orqali to‘lov qabul qilamiz."
  }
];

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIdx(openIdx === i ? null : i);
  };

  return (
      <section className="py-14 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Ko‘p so‘raladigan savollar
            </h2>
            <p className="text-slate-500">
              Qaror qabul qilishdan oldin kerakli maʼlumotlar — siz uchun.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((item, i) => (
                <motion.div
                    key={item.q}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <button
                      onClick={() => toggle(i)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left"
                  >
                <span className="text-sm sm:text-base font-semibold text-slate-800">
                  {item.q}
                </span>

                    {openIdx === i ? (
                        <FiMinus className="text-ildamBlue text-xl" />
                    ) : (
                        <FiPlus className="text-slate-400 text-xl" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {openIdx === i && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: "easeInOut" }}
                        >
                          <div className="px-5 pb-4 text-slate-600 text-sm leading-relaxed">
                            {item.a}
                          </div>
                        </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
            ))}
          </div>
        </div>
      </section>
  );
};

export default FAQ;
