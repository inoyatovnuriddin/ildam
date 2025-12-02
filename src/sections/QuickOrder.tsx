import {motion} from "framer-motion";
import {Controller, useForm} from "react-hook-form";
import {PhoneInput} from "react-international-phone";
import 'react-international-phone/style.css';
import {
    PhoneIcon,
    MapPinIcon,
    CheckBadgeIcon,
} from "@heroicons/react/24/solid";
import SuccessPopup from "./SuccessPopup";
import {useState} from "react";

const fadeUp: any = {
    hidden: {opacity: 0, y: 20},
    show: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {delay: i * 0.08, duration: 0.5, ease: "easeOut"},
    }),
};

const services = [
    "Gilam yuvish",
    "Parda yuvish",
    "Mebel yuvish",
    "Joyida yuvish",
    "Adyol yuvish",
    "Ko‘rpacha yuvish",
];

type FormValues = {
    name: string;
    phone: string;
    address: string;
    service: string;
};

const QuickOrder = () => {

    const {
        control,
        register,
        handleSubmit,
        formState: {errors},
        reset
    } = useForm<FormValues>({
        defaultValues: {phone: "", service: services[0]}
    });

    const [showPopup, setShowPopup] = useState(false);
    const onSubmit = async (data: FormValues) => {

        const message = `
🆕 Yangi buyurtma!

👤 Mijoz: ${data.name}
📞 Tel: ${data.phone}
📍 Manzil: ${data.address}
💼 Xizmat: ${data.service}
`;

        const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_TOKEN;
        const chatIds = [
            import.meta.env.VITE_CHAT_ID_1,
            import.meta.env.VITE_CHAT_ID_2,
            import.meta.env.VITE_CHAT_ID_3,
            import.meta.env.VITE_CHAT_ID_4,
        ].filter(Boolean);

        console.log(chatIds)

        await Promise.all(
            chatIds.map(async (chatId) => {
                const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({
                        chat_id: chatId,
                        text: message || "Test",
                        parse_mode: "HTML"
                    }),
                });

                const data = await res.json();
                console.log("ChatID:", chatId, "Response:", data);
            })
        );


        setShowPopup(true);
        reset();
    };


    return (
        <motion.section
            id="quick-order"
            initial="hidden"
            whileInView="show"
            viewport={{once: true}}
            variants={fadeUp}
            className="mx-auto max-w-4xl px-4 -mt-12 mb-20"
        >
            <motion.div
                variants={fadeUp}
                className="rounded-3xl bg-white shadow-2xl border border-slate-100 p-6 sm:p-10 md:p-14"
            >
                <motion.h2
                    variants={fadeUp}
                    custom={2}
                    className="text-2xl sm:text-3xl font-bold mb-2 text-slate-900"
                >
                    Tezkor buyurtma
                </motion.h2>

                <motion.p
                    variants={fadeUp}
                    custom={3}
                    className="text-sm sm:text-base text-slate-600 mb-8"
                >
                    Operatorlarimiz tez orada siz bilan bog‘lanishadi.
                </motion.p>

                <form className="grid gap-6" onSubmit={handleSubmit(onSubmit)}>
                    <motion.div variants={fadeUp} custom={3}>
                        <label className="form-label">Ismingiz</label>
                        <div className="relative">
                            <input
                                {...register("name", {required: true, minLength: 2})}
                                placeholder="Ismingizni yozing..."
                                className="form-input pl-4"
                                autoComplete="off"
                            />
                        </div>
                        {errors.name && (
                            <p className="text-xs text-red-500 mt-1">
                                Ismingizni kiriting
                            </p>
                        )}
                    </motion.div>

                    {/* PHONE */}
                    <motion.div variants={fadeUp} custom={4}>
                        <label className="form-label">Telefon raqam</label>
                        <div className="relative">
                            <PhoneIcon className="form-icon text-ildamBlue"/>

                            <Controller
                                name="phone"
                                control={control}
                                rules={{required: true, minLength: 9}}
                                render={({field}) => (
                                    <div className="relative">
                                        <PhoneIcon className="form-icon text-ildamBlue"/>

                                        <PhoneInput
                                            {...field}
                                            defaultCountry="uz"
                                            inputClassName="form-input pl-12 !pr-3 tracking-wide"
                                            countrySelectorStyleProps={{
                                                buttonClassName: "!pl-2",
                                            }}
                                            inputProps={{
                                                autoComplete: "off",
                                            }}
                                            onChange={(value) => field.onChange(value)}
                                        />
                                    </div>
                                )}
                            />
                            {errors.phone && (
                                <p className="text-xs text-red-500 mt-1">
                                    Telefon raqamni to‘liq kiriting
                                </p>
                            )}

                        </div>
                    </motion.div>

                    {/* ADDRESS */}
                    <motion.div variants={fadeUp} custom={5}>
                        <label className="form-label">Manzil (Toshkent viloyati va Toshkent shahri bo‘ylab)</label>
                        <div className="relative">
                            <MapPinIcon className="form-icon text-red-500"/>
                            <input
                                {...register("address", {required: true})}
                                placeholder="Toshkent, Chilonzor..."
                                className="form-input pl-12"
                                autoComplete="off"
                                data-form-type="other"
                            />
                        </div>
                        {errors.address && (
                            <p className="text-xs text-red-500 mt-1">Manzilni kiriting</p>
                        )}
                    </motion.div>

                    {/* SERVICE */}
                    <motion.div variants={fadeUp} custom={6}>
                        <label className="form-label">Xizmat turi</label>
                        <div className="relative">
                            <CheckBadgeIcon className="form-icon text-ildamBlue"/>
                            <select
                                {...register("service")}
                                className="form-input pl-12 pr-10 cursor-pointer"
                            >
                                {services.map((s) => (
                                    <option key={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </motion.div>

                    {/* SUBMIT CTA */}
                    <motion.div variants={fadeUp} custom={7}>
                        <button
                            type="submit"
                            className="shine-blue w-full btn-primary text-sm sm:text-base py-3 sm:py-4"
                        >
                            <PhoneIcon className="w-5 h-5 sm:w-6 sm:h-6"/>
                            Buyurtma berish
                        </button>
                    </motion.div>

                    <p className="text-center text-xs text-slate-400 mt-2">
                        Ish vaqti: 08:00 — 22:00, har kuni
                    </p>
                </form>
            </motion.div>
            <SuccessPopup show={showPopup} onClose={() => setShowPopup(false)}/>

        </motion.section>
    );
};

export default QuickOrder;
