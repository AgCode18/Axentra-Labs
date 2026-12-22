"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const products = [
  {
    name: "Restaurant Management Software",
    description:
      "Manage your orders, billing, inventory and restaurant operations — all in one powerful platform.",
    image: "/projects/restaurant.png",
    link: "https://tably.axentralabs.in/",
  },
  {
    name: "Buddy Companion",
    description:
      "Meet your smart digital companion designed to make everyday life easier, more connected, and engaging through a seamless and personalized experience.",
    image: "/projects/buddy.png",
    link: "https://buddy.axentralabs.in/",
  },
  // {
  //   name: "CRM Management Software",
  //   description:
  //     "Manage your leads, customers, sales and business relationships with our powerful CRM platform.",
  //   image: "/projects/crm.png",
  //   link: "https://your-crm-product-url.com",
  // },
];

export default function ProductLaunchPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const product = products[currentIndex];

  /* ================= NEXT PRODUCT ================= */

  const nextProduct = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  /* ================= PREVIOUS PRODUCT ================= */

  const prevProduct = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  /* ================= OPEN POPUP ================= */

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  /* ================= BODY SCROLL & KEYBOARD ================= */

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }

      if (event.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % products.length);
      }

      if (event.key === "ArrowLeft") {
        setCurrentIndex(
          (prev) => (prev - 1 + products.length) % products.length,
        );
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center
      justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={() => setIsOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-launch-title"
        className="product-launch-popup relative w-full
        max-w-[520px] max-h-[90dvh] overflow-y-auto
        rounded-[28px] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}

        <button
          autoFocus
          onClick={() => setIsOpen(false)}
          aria-label="Close popup"
          className="absolute right-4 top-4 flex h-9 w-9
          items-center justify-center rounded-full
          bg-gray-100 text-gray-600 transition-all
          hover:rotate-90 hover:bg-gray-200"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Launch Badge */}

        <div
          className="mb-5 inline-flex items-center gap-2
          rounded-full bg-violet-50 px-4 py-2 text-[11px]
          font-semibold tracking-wider text-violet-600"
        >
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full
              w-full animate-ping rounded-full
              bg-violet-400 opacity-75"
            />

            <span
              className="relative inline-flex h-2 w-2
              rounded-full bg-violet-600"
            />
          </span>
          NEW PRODUCT LAUNCH
        </div>

        {/* Heading */}

        <h2
          id="product-launch-title"
          className="text-center text-3xl font-bold
          leading-tight tracking-tight text-[#101322]"
        >
          Introducing Our
          <span
            className="block bg-gradient-to-r
            from-blue-600 to-violet-600 bg-clip-text
            text-transparent"
          >
            Latest Products
          </span>
        </h2>

        <p className="mt-3 text-center text-sm text-gray-500">
          Built to simplify your business.
        </p>

        {/* Dynamic Product Content */}

        <div
          key={currentIndex}
          className="product-slide-animation"
          aria-live="polite"
        >
          {/* Product Image */}

          <div
            className="group relative mt-6 aspect-video
            w-full overflow-hidden rounded-2xl bg-gray-100"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 90vw, 456px"
              className="object-cover transition-transform
              duration-700 group-hover:scale-105"
            />

            {/* Product Counter */}

            {/* <div
              className="absolute right-3 top-3 rounded-full
              bg-black/60 px-3 py-1.5 text-xs font-medium
              text-white backdrop-blur-md"
            >
              {String(currentIndex + 1).padStart(2, "0")}
              {" / "}
              {String(products.length).padStart(2, "0")}
            </div> */}
          </div>

          {/* Product Details */}

          <div className="mt-5">
            <h3 className="text-xl font-bold text-[#101322]">{product.name}</h3>

            <p
              className="mt-2 min-h-[60px] text-sm
              leading-relaxed text-gray-500"
            >
              {product.description}
            </p>
          </div>

          {/* Explore Product Button */}

          <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 flex w-full items-center
            justify-center gap-3 rounded-xl bg-gradient-to-r
            from-[#4355ff] to-[#7739e9] px-6 py-4
            text-sm font-semibold text-white transition-all
            duration-300 hover:-translate-y-0.5
            hover:shadow-lg hover:shadow-violet-500/25"
          >
            Explore Product
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="transition-transform duration-300
              group-hover:translate-x-1"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Product Navigation */}

        {products.length > 1 && (
          <div
            className="mt-5 flex items-center
            justify-between gap-3"
          >
            {/* Previous Button */}

            <button
              onClick={prevProduct}
              aria-label="Previous product"
              className="group flex items-center gap-2
              rounded-full border border-gray-200
              px-4 py-2.5 text-xs font-semibold
              text-[#101322] transition-all duration-300
              hover:border-violet-500 hover:bg-violet-50
              hover:text-violet-600"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="transition-transform
                group-hover:-translate-x-1"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Previous
            </button>

            {/* Pagination Dots */}

            <div className="flex items-center gap-2">
              {products.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Show product ${index + 1}`}
                  aria-current={currentIndex === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all
                    duration-300 ${
                      currentIndex === index
                        ? "w-6 bg-violet-600"
                        : "w-2 bg-gray-300 hover:bg-violet-400"
                    }`}
                />
              ))}
            </div>

            {/* Next Button */}

            <button
              onClick={nextProduct}
              aria-label="Next product"
              className="group flex items-center gap-2
              rounded-full border border-gray-200
              px-4 py-2.5 text-xs font-semibold
              text-[#101322] transition-all duration-300
              hover:border-violet-500 hover:bg-violet-50
              hover:text-violet-600"
            >
              Next
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="transition-transform
                group-hover:translate-x-1"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}

        {/* Maybe Later */}

        <button
          onClick={() => setIsOpen(false)}
          className="mt-5 w-full text-center text-sm
          text-gray-400 transition-colors hover:text-black"
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}
