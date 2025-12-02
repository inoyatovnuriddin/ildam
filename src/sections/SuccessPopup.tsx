import {AnimatePresence, motion} from "framer-motion";

const SuccessPopup = ({ show, onClose }: any) => (
    <AnimatePresence>
        {show && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="bg-white rounded-2xl shadow-2xl p-6 w-80 text-center"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="text-ildamBlue text-xl font-bold mb-2">Rahmat!</div>
                    <p className="text-sm text-slate-600">
                        Buyurtmangiz qabul qilindi. Operator tez orada aloqaga chiqadi.
                    </p>

                    <button
                        onClick={onClose}
                        className="mt-4 bg-ildamBlue text-white py-2 px-5 rounded-full text-sm"
                    >
                        Yopish
                    </button>
                </motion.div>
            </motion.div>
        )}
    </AnimatePresence>
);

export default SuccessPopup;
