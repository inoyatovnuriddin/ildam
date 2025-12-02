import {motion} from "framer-motion";
import {ChatBubbleLeftRightIcon} from "@heroicons/react/24/solid";

const FinalCTA = () => {
  return (
      <section className="py-20 bg-gradient-to-br from-ildamBlueDark to-ildamBlue text-white">
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl px-4 text-center space-y-5"
        >
          <h2 className="text-3xl sm:text-4xl font-bold leading-snug">
            Gilamlaringizni bugun{" "}
            <span className="text-yellow-300">ILDAM</span> ga topshiring!
          </h2>

          <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto">
            Sizga faqat qo‘ng‘iroq qilish qolgan — biz esa olib ketishdan tortib
            qaytarib yetkazishgacha hammasini o‘z zimmmamizga olamiz.
          </p>

          <motion.a
              href="#quick-order"
              whileHover={{ scale: 1.05 }}
              className="relative inline-flex items-center gap-2 rounded-full
          bg-white text-ildamBlue px-10 py-4 text-sm sm:text-base font-bold shadow-2xl
          overflow-hidden shine-blue"
          >
            <ChatBubbleLeftRightIcon className="w-6 h-6 sm:w-5 sm:h-5"/>
            Ariza qoldirish
          </motion.a>

          <div className="text-xs text-blue-200">
            Ish vaqti: 08:00 – 22:00, har kuni
          </div>
        </motion.div>
      </section>
  );
};

export default FinalCTA;
