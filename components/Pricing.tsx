"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

declare global {
  interface Window {
    Razorpay?: new (options: any) => {
      open: () => void;
      on: (event: string, callback: (response: any) => void) => void;
    };
  }
}

const PLANS = [
  {
    id: "landing",
    name: "Landing Page",
    desc: "A single high-converting page, designed and built fast.",
    price: "₹5,999",
    // period: "Domain + Hosting",
    period: " ", // fixed the razorpay error dsfsdfsdfsdf
    features: [
      "Live in 5 days",
      "Custom UI, no templates",
      "Fully responsive",
      "Analytics + SEO basics",
      "1 round of revisions",
    ],
    cta: "Book a call",
    featured: false,
  },
  {
    id: "mvp",
    name: "MVP Sprint",
    desc: "Idea to a live, testable product in 21 days flat.",
    price: "₹49,999",
    period: "",
    features: [
      "3–4 core features",
      "Full-stack build (Next.js + MySql)",
      "Auth, billing & admin dashboard",
      "Daily staging updates",
      "Production deploy + handoff",
      "Source code, fully yours",
    ],
    cta: "Start your build",
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    desc: "Tailored to your needs.",
    price: "Custom",
    period: "",
    features: [
      "40 dev hours per month",
      "Weekly strategy call",
      "Priority feature builds",
      "Bug fixes & monitoring",
      "Cancel anytime",
    ],
    cta: "Talk to us",
    featured: false,
  },
] as const;

// Load Razorpay Checkout script
const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");

    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

export function Pricing() {
  const [processingPlan, setProcessingPlan] = useState<string | null>(null);
  const [paymentMessage, setPaymentMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "info">(
    "info",
  );

  const handlePayment = async (planId: "landing" | "mvp") => {
    if (processingPlan) return;

    try {
      setProcessingPlan(planId);
      setPaymentMessage("");

      // Load Razorpay Checkout
      const isLoaded = await loadRazorpayScript();

      if (!isLoaded || !window.Razorpay) {
        throw new Error("Unable to load Razorpay. Please try again.");
      }

      // Create order on backend
      const orderResponse = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          plan: planId,
        }),
      });

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.success) {
        throw new Error(orderData.message || "Unable to create payment order");
      }

      const { order, key } = orderData;

      if (!key || !order?.id) {
        throw new Error("Invalid Razorpay order response");
      }

      // Razorpay Checkout configuration
      const options = {
        key,
        amount: order.amount,
        currency: order.currency,
        name: "Axentra Labs",
        description: `${order.plan} - Full Payment`,
        order_id: order.id,

        theme: {
          color: "#3E6BFF",
        },

        handler: async (response: any) => {
          try {
            setMessageType("info");
            setPaymentMessage("Verifying your payment...");

            // Verify payment on backend
            const verifyResponse = await fetch("/api/razorpay/verify-payment", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok || !verifyData.success) {
              throw new Error(
                "Payment received, but verification is pending. Please contact Axentra Labs.",
              );
            }

            setMessageType("success");
            setPaymentMessage(
              "Payment verified successfully! Thank you for choosing Axentra Labs.",
            );
          } catch (error) {
            setMessageType("error");
            setPaymentMessage(
              error instanceof Error
                ? error.message
                : "Payment verification failed.",
            );
          } finally {
            setProcessingPlan(null);
          }
        },

        modal: {
          ondismiss: () => {
            setProcessingPlan(null);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response: any) => {
        setMessageType("error");
        setPaymentMessage(
          response.error?.description || "Payment failed. Please try again.",
        );
        setProcessingPlan(null);
      });

      razorpay.open();
    } catch (error) {
      setMessageType("error");
      setPaymentMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );

      setProcessingPlan(null);
    }
  };

  return (
    <section id="pricing" className="relative bg-surface py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="font-mono text-xs tracking-[0.25em] text-blue-soft">
            PRICING
          </span>

          <h2 className="font-display font-semibold text-3xl md:text-5xl mt-4 leading-[1.1]">
            Pick your starting point.
          </h2>

          <p className="mt-5 text-muted">
            One clear number. No hourly billing, no scope games.
          </p>
        </Reveal>

        {/* Payment Status */}
        {paymentMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`max-w-2xl mx-auto mt-8 p-4 rounded-xl text-sm text-center border ${
              messageType === "success"
                ? "bg-green-500/10 border-green-500/30 text-green-600"
                : messageType === "error"
                  ? "bg-red-500/10 border-red-500/30 text-red-500"
                  : "bg-blue-500/10 border-blue-500/30 text-blue-500"
            }`}
          >
            {paymentMessage}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6 mt-16">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div
                className={`card-lift relative rounded-2xl p-8 md:p-9 h-full flex flex-col ${
                  p.featured
                    ? "bg-surface-2 border border-blue/40 shadow-glow"
                    : "bg-ink border border-line"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-grad-brand text-white text-[11px] font-mono tracking-wider px-3 py-1 animate-pop-in">
                    MOST POPULAR
                  </span>
                )}

                <h3 className="font-display font-semibold text-xl">{p.name}</h3>

                <p className="text-muted text-sm mt-2 mb-6">{p.desc}</p>

                <div className="flex items-baseline gap-2 mb-8">
                  <span className="font-display font-semibold text-4xl">
                    {p.price}
                  </span>

                  <span className="text-muted-2 text-sm font-mono">
                    {p.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-9 flex-1">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="group/item flex items-start gap-2.5 text-sm text-black"
                    >
                      <svg
                        className="mt-1 shrink-0 transition-transform duration-300 group-hover/item:scale-125"
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                      >
                        <path
                          d="M11.5 3.5L5.5 10.5L2.5 7.5"
                          stroke="#3E6BFF"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <span className="transition-colors duration-300 group-hover/item:text-fog">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {p.id === "enterprise" ? (
                  <a
                    href="#contact"
                    className="shine-wrap text-center rounded-full text-sm font-medium px-6 py-3.5 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 border border-line text-fog hover:border-blue/40"
                  >
                    {p.cta}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled={processingPlan !== null}
                    onClick={() => handlePayment(p.id)}
                    className={`shine-wrap text-center rounded-full text-sm font-medium px-6 py-3.5 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 ${
                      p.featured
                        ? "bg-grad-brand text-white hover:shadow-[0_16px_32px_-10px_rgba(62,107,255,0.45)]"
                        : "border border-line text-fog hover:border-blue/40 hover:shadow-[0_12px_28px_-14px_rgba(21,26,53,0.25)]"
                    }`}
                  >
                    {processingPlan === p.id
                      ? "Processing..."
                      : processingPlan
                        ? "Please wait..."
                        : p.cta}
                  </button>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
