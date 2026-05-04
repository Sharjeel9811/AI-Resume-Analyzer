import axios from "axios";
import { motion } from "framer-motion";
import { Check, CreditCard, Loader2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { setuserData } from "../Store/Slice";

const plans = [
  {
    id: "basic",
    title: "Basic",
    credits: 50,
    amountUsd: 9.99,
    description: "Good for a few resume iterations",
    accent: "from-sky-500/30 to-blue-500/10",
  },
  {
    id: "pro",
    title: "Pro",
    credits: 120,
    amountUsd: 19.99,
    description: "Best value for active job seekers",
    accent: "from-emerald-500/35 to-green-500/10",
    recommended: true,
  },
  {
    id: "elite",
    title: "Elite",
    credits: 350,
    amountUsd: 49.99,
    description: "For heavy usage and multiple resumes",
    accent: "from-amber-500/35 to-yellow-500/10",
  },
];

const Pricing = () => {
  const MotionDiv = motion.div;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const serverUrl = import.meta.env.VITE_SERVER_URL;

  const [selectedPlan, setSelectedPlan] = useState("");
  const [error, setError] = useState("");
  const [loadingPlan, setLoadingPlan] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    const status = searchParams.get("status");

    if (!sessionId || status !== "success") {
      return;
    }

    const verifySession = async () => {
      try {
        setIsVerifying(true);
        const verifyResponse = await axios.post(
          `${serverUrl}/api/user/verify-payment`,
          { sessionId },
          { withCredentials: true }
        );

        if (verifyResponse.data?.success) {
          dispatch(setuserData(verifyResponse.data.user || null));
          navigate("/upload", { replace: true });
          return;
        }

        setError(verifyResponse.data?.message || "Payment verification failed");
      } catch (verifyError) {
        setError(
          verifyError.response?.data?.message ||
            "Payment verification failed. Contact support."
        );
      } finally {
        setIsVerifying(false);
      }
    };

    verifySession();
  }, [dispatch, navigate, searchParams, serverUrl]);

  const handlePayment = async (planId) => {
    try {
      setError("");
      setSelectedPlan(planId);
      setLoadingPlan(planId);

      const checkoutResponse = await axios.post(
        `${serverUrl}/api/user/create-payment-order`,
        { plan: planId },
        { withCredentials: true }
      );

      if (!checkoutResponse.data?.success || !checkoutResponse.data?.checkoutUrl) {
        setError(checkoutResponse.data?.message || "Failed to create Stripe checkout session");
        return;
      }

      window.location.href = checkoutResponse.data.checkoutUrl;
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to start Stripe checkout");
    } finally {
      setLoadingPlan("");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-100 pb-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 -left-28 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="absolute top-36 -right-24 h-80 w-80 rounded-full bg-emerald-300/25 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-amber-300/20 blur-3xl" />
      </div>

      <Navbar />

      <section className="relative z-10 max-w-6xl mx-auto px-4 mt-8 md:mt-10">
        <MotionDiv
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-white/85 backdrop-blur-md border border-white/80 p-6 md:p-8 shadow-xl"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Buy Credits</h1>
              <p className="text-slate-600 mt-2 max-w-2xl">
                Pick a pack, pay with Stripe Checkout, and continue instantly. All prices are billed in USD.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Secure Stripe payment
            </div>
          </div>

          {isVerifying ? (
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700 inline-flex items-center gap-2 shadow-sm">
              <Loader2 className="w-4 h-4 animate-spin" />
              Verifying Stripe payment and updating credits...
            </div>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-7">
            {plans.map((plan) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className={`relative overflow-hidden rounded-2xl border p-5 bg-white shadow-sm transition-all duration-200 ${
                  selectedPlan === plan.id ? "border-slate-900 shadow-lg" : "border-slate-200 hover:border-slate-300 hover:shadow-lg"
                }`}
              >
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b ${plan.accent}`} />
                {plan.recommended ? (
                  <span className="absolute right-4 top-4 rounded-full bg-slate-900 text-white text-xs font-semibold px-2.5 py-1">
                    Most Popular
                  </span>
                ) : null}

                <h2 className="text-xl font-semibold text-slate-900">{plan.title}</h2>
                <p className="text-sm text-slate-600 mt-1">{plan.description}</p>
                <p className="text-3xl font-black mt-5 text-slate-900">${plan.amountUsd.toFixed(2)}</p>
                <p className="text-sm mt-1 text-slate-700">{plan.credits} credits</p>

                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li className="inline-flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" />AI resume analysis</li>
                  <li className="inline-flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" />ATS optimization suggestions</li>
                  <li className="inline-flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" />Improved PDF export</li>
                </ul>

                <button
                  onClick={() => handlePayment(plan.id)}
                  disabled={loadingPlan === plan.id || isVerifying}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800 disabled:opacity-60"
                >
                  {loadingPlan === plan.id ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Redirecting...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      Pay with Stripe
                    </>
                  )}
                </button>
              </motion.div>
            ))}
          </div>

          {error ? <p className="text-sm text-rose-600 mt-4">{error}</p> : null}
        </MotionDiv>
      </section>
    </div>
  );
};

export default Pricing;
