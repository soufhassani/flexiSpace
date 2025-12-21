import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import axios from "axios";
import { useForm } from "react-hook-form";
import { X, CheckCircle, Loader2 } from "lucide-react";
import { formatPrice, PRICE_MAD, PRICE_OLD_MAD } from "../constants";

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface OrderFormData {
  firstName: string;
  lastName: string;
  phone: string;
  city: string;
  address: string;
  color: "white" | "brown" | "wood";
}

const COLOR_LABELS: Record<OrderFormData["color"], string> = {
  white: "Blanc",
  brown: "Brun",
  wood: "Bois",
};

// const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbx6y1L0GsnA_V903aTgjXo-Om54oiYTBjmmeClsfRG8vHh2w7MR-kGQFFBovVPCRBM8Yg/exec";
const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

const formatCreatedAt = () => {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(now.getDate())}/${pad(
    now.getMonth() + 1
  )}/${now.getFullYear()} - ${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

const buildOrderSummary = (data: OrderFormData) =>
  [
    "طلب جديد من FlexiSpace:",
    `الاسم: ${data.firstName} ${data.lastName}`,
    `الهاتف: ${data.phone}`,
    `المدينة: ${data.city}`,
    `العنوان: ${data.address}`,
    `اللون: ${COLOR_LABELS[data.color] || data.color}`,
    "الإجمالي: 1050DH",
  ].join("\n");

const sendTelegramNotification = async (data: OrderFormData) => {
  if (
    !TELEGRAM_BOT_TOKEN ||
    !TELEGRAM_CHAT_ID ||
    TELEGRAM_BOT_TOKEN.includes("YOUR_") ||
    TELEGRAM_CHAT_ID.includes("YOUR_")
  ) {
    return;
  }

  const URL = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  try {
    await axios.post(URL, {
      chat_id: TELEGRAM_CHAT_ID,
      text: buildOrderSummary(data),
    });
  } catch (error) {
    console.error("Telegram notification failed:", error);
  }
};

const OrderDrawer: React.FC<OrderDrawerProps> = ({ isOpen, onClose }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<OrderFormData>({
    defaultValues: { color: "white", city: "" },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [hasTrackedCheckout, setHasTrackedCheckout] = useState(false);

  const selectedColor = watch("color");

  useEffect(() => {
    if (typeof document === "undefined") return;

    const previousOverflow = document.body.style.overflow;
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = previousOverflow || "";
    }

    return () => {
      document.body.style.overflow = previousOverflow || "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setHasTrackedCheckout(false);
      return;
    }

    if (
      !hasTrackedCheckout &&
      typeof window !== "undefined" &&
      typeof (window as any).fbq === "function"
    ) {
      (window as any).fbq("track", "InitiateCheckout");
      setHasTrackedCheckout(true);
    }
  }, [hasTrackedCheckout, isOpen]);

  const onSubmit = async (data: OrderFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    const token = import.meta.env.VITE_GOOGLE_SCRIPT_TOKEN;

    try {
      const payload = {
        token,
        prenom: data.firstName,
        nom: data.lastName,
        telephone: data.phone,
        ville: data.city,
        adresse: data.address,
        couleur: data.color,
        prix: PRICE_MAD,
        source_url: window.location.href,
        created_at: formatCreatedAt(),
      };

      const res = await axios.post(GOOGLE_SCRIPT_URL, JSON.stringify(payload), {
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        timeout: 15000,
      });

      if (res?.data?.ok !== true) {
        throw new Error(res?.data?.error || "Google Sheet write failed");
      }

      if (
        typeof window !== "undefined" &&
        typeof (window as any).fbq === "function"
      ) {
        (window as any).fbq("track", "Lead");
      }

      setIsSuccess(true);
      await sendTelegramNotification(data);

      setTimeout(() => {
        reset({ color: "white", city: "" });
        setIsSuccess(false);
        onClose();
      }, 3000);
    } catch (error: any) {
      const message =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "حدث خطأ ما. يرجى المحاولة مرة أخرى.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />

          {/* Drawer Panel */}
          <motion.div
            className="relative w-full max-w-md bg-white h-full shadow-2xl overflow-y-auto"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 240, damping: 28 }}
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
                <h2 className="text-2xl font-bold text-wood-800">أكمل طلبك</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-in fade-in zoom-in">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    تم استلام الطلب!
                  </h3>
                  <p className="text-gray-600">
                    شكرًا لك،{" "}
                    <span className="font-semibold text-wood-700">
                      FlexiSpace
                    </span>{" "}
                    في الطريق إليك. <br />
                    سنتواصل معك قريبًا لتأكيد التوصيل.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="firstName"
                        className="text-sm font-medium text-gray-700"
                      >
                        الاسم الأول
                      </label>
                      <input
                        id="firstName"
                        {...register("firstName", {
                          required: "الاسم الأول مطلوب",
                        })}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.firstName
                            ? "border-red-500 focus:ring-red-500"
                            : "border-gray-200 focus:ring-wood-500"
                        } focus:outline-none focus:ring-2 transition-all bg-gray-50 rtl:text-right`}
                        placeholder="أحمد"
                      />
                      {errors.firstName && (
                        <span className="text-xs text-red-500">
                          {errors.firstName.message}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="lastName"
                        className="text-sm font-medium text-gray-700"
                      >
                        اسم العائلة
                      </label>
                      <input
                        id="lastName"
                        {...register("lastName", {
                          required: "اسم العائلة مطلوب",
                        })}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.lastName
                            ? "border-red-500 focus:ring-red-500"
                            : "border-gray-200 focus:ring-wood-500"
                        } focus:outline-none focus:ring-2 transition-all bg-gray-50 rtl:text-right`}
                        placeholder="الخش"
                      />
                      {errors.lastName && (
                        <span className="text-xs text-red-500">
                          {errors.lastName.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Color Swatches */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-700">
                      اختر اللون
                    </label>
                    <div className="flex gap-3">
                      {[
                        {
                          value: "white",
                          label: "أبيض",
                          swatch: "bg-white border-gray-200",
                        },
                        {
                          value: "brown",
                          label: "بني دافئ",
                          swatch: "bg-[#673c2f] border-wood-700",
                        },
                        {
                          value: "wood",
                          label: "بني خشبي",
                          swatch: "border-amber-900 bg-[#b97047]",
                          // customColor: "#9a6c4a",
                        },
                      ].map((option) => {
                        const isActive = selectedColor === option.value;
                        return (
                          <label
                            key={option.value}
                            className={`flex-1 flex items-center gap-3 border rounded-lg p-3 cursor-pointer transition-all ${
                              isActive
                                ? "border-wood-600 ring-2 ring-wood-200"
                                : "border-gray-200 hover:border-wood-200"
                            }`}
                          >
                            <input
                              type="radio"
                              value={option.value}
                              {...register("color", {
                                required: "يرجى اختيار لون",
                              })}
                              className="sr-only"
                            />
                            <div className="flex flex-col items-start gap-3 flex-1">
                              <span
                                className={`w-5 h-5 rounded-full border ${option.swatch} shadow-inner md:w-8 md:h-8`}
                                aria-hidden
                              />
                              <span className="text-xs font-medium text-gray-800">
                                {option.label}
                              </span>
                            </div>
                            {isActive && (
                              <div className="flex justify-end  ">
                                <CheckCircle
                                  size={18}
                                  className="text-wood-700"
                                />
                              </div>
                            )}
                          </label>
                        );
                      })}
                    </div>
                    {errors.color && (
                      <span className="text-xs text-red-500">
                        {errors.color.message}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="phone"
                      className="text-sm font-medium text-gray-700"
                    >
                      رقم الهاتف (المغرب)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      {...register("phone", {
                        required: "رقم الهاتف مطلوب",
                        pattern: {
                          value: /^(\+212|0)(5|6|7)\d{8}$/,
                          message:
                            "يرجى إدخال رقم مغربي صحيح (مثال: 0612345678)",
                        },
                      })}
                      className={`w-full px-4 py-3 rounded-lg border rtl:text-right ${
                        errors.phone
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-200 focus:ring-wood-500"
                      } focus:outline-none focus:ring-2 transition-all bg-gray-50`}
                      placeholder="06 12 34 56 78"
                    />
                    {errors.phone && (
                      <span className="text-xs text-red-500">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="city"
                      className="text-sm font-medium text-gray-700"
                    >
                      المدينة
                    </label>
                    <input
                      id="city"
                      {...register("city", { required: "المدينة مطلوبة" })}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.city
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-200 focus:ring-wood-500"
                      } focus:outline-none focus:ring-2 transition-all bg-gray-50 rtl:text-right`}
                      placeholder="الدار البيضاء"
                    />
                    {errors.city && (
                      <span className="text-xs text-red-500">
                        {errors.city.message}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="address"
                      className="text-sm font-medium text-gray-700"
                    >
                      عنوان التوصيل
                    </label>
                    <textarea
                      id="address"
                      rows={4}
                      {...register("address", {
                        required: "عنوان التوصيل مطلوب",
                      })}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.address
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-200 focus:ring-wood-500"
                      } focus:outline-none focus:ring-2 transition-all bg-gray-50 resize-none rtl:text-right`}
                      placeholder="العمارة، الشارع، التفاصيل..."
                    />
                    {errors.address && (
                      <span className="text-xs text-red-500">
                        {errors.address.message}
                      </span>
                    )}
                  </div>

                  {submitError && (
                    <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                      {submitError}
                    </div>
                  )}

                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-600">الإجمالي</span>
                      <div className="flex gap-2 text-xl font-bold text-gray-900">
                        <span className="text-sm text-gray-400 line-through">
                          {formatPrice(PRICE_OLD_MAD)}
                        </span>
                        <span>{formatPrice(PRICE_MAD)}</span>
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-wood-800 text-white py-4 rounded-xl font-bold hover:bg-wood-900 transition-all shadow-lg active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="animate-spin" size={20} /> جارٍ
                          المعالجة...
                        </>
                      ) : (
                        "تأكيد الطلب"
                      )}
                    </button>
                    <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                      <svg
                        className="w-3 h-3"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                      </svg>
                      إرسال آمن ومشفّر
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default OrderDrawer;
