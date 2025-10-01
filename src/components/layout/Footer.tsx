import Link from "next/link";
import Image from "next/image";
import ContactSection from "./ContactSection";

const footerData = {
  locations: [
    { name: "UAE", href: "#" },
    { name: "Dubai", href: "#" },
    { name: "Ajman", href: "#" },
    { name: "Sharjah", href: "#" },
    { name: "Fujairah", href: "#" },
    { name: "Umm al Quwain", href: "#" },
    { name: "Abu Dhabi", href: "#" },
    { name: "Ras Al Khaimah", href: "#" },
  ],
  services: [
    { name: "Free Zone", href: "#" },
    { name: "Mainland", href: "#" },
    { name: "Golden Visa", href: "#" },
    { name: "Support Services", href: "#" },
  ],
  company: [
    { name: "Blog", href: "/blog" },
    { name: "About G12", href: "/about" },
    { name: "Refer & Earn", href: "#" },
    { name: "Why Dubai", href: "#" },
  ],
  paymentMethods: [
    { name: "Tabby", logo: "tabby" },
    { name: "Visa", logo: "visa" },
    { name: "Mastercard", logo: "mastercard" },
    { name: "Bitcoin", logo: "bitcoin" },
    { name: "PayPal", logo: "paypal" },
    { name: "Stripe", logo: "stripe" },
  ],
};

export default function Footer() {
  return (
    <>
      <ContactSection />
      <footer className="bg-g12-gradient relative overflow-hidden">
        {/* Dubai Skyline Background */}
        <div className="absolute bottom-0 right-0 opacity-30 w-full md:w-1/2 h-full mix-blend-color-burn">
          <Image
            src="/Image/skyline.png"
            alt="Dubai Skyline"
            fill
            style={{ objectFit: "contain", objectPosition: "right bottom" }}
            priority={false}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-42 md:pb-16 pt-16 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-2">
            {/* Left Side - All Sections */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-8">
              {/* UAE Locations */}
              <div>
                <ul className="space-y-3">
                  {footerData.locations.map((location) => (
                    <li key={location.name}>
                      <Link
                        href={location.href}
                        className="text-white hover:text-gray-900 transition-colors duration-200 font-medium"
                      >
                        {location.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services */}
              <div>
                <ul className="space-y-3">
                  {footerData.services.map((service) => (
                    <li key={service.name}>
                      <Link
                        href={service.href}
                        className="text-white hover:text-gray-900 transition-colors duration-200 font-medium"
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <ul className="space-y-3">
                  {footerData.company.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-white hover:text-gray-900 transition-colors duration-200 font-medium"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Side - CTA Section */}
            <div className="flex flex-col items-start">
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3 lg:mb-6 leading-tight">
                ELEVATE YOUR BUSINESS SUCCESS
              </h2>
              <Link
                href="https://heyzine.com/flip-book/49a4f1f705.html"
                target="_blank"
                className="inline-flex items-center px-0 py-0 bg-transparent text-white font-semibold rounded-xl transition-all duration-200text-lg"
              >
                Download Brochure
                <svg
                  className="ml-3 w-5 h-5 bg-white text-gray-900 p-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="border-t border-orange-400/30 pt-4 md:pt-8 mb-4 md:mb-8">
            <div className="flex gap-2">
              <div>
                <Image
                  src="/image/payment-icon/tabby.png"
                  alt="Tabby Logo"
                  width={70}
                  height={42}
                />
              </div>
              <div>
                <Image
                  src="/image/payment-icon/visa.png"
                  alt="Tabby Logo"
                  width={70}
                  height={42}
                />
              </div>
              <div>
                <Image
                  src="/image/payment-icon/mastercard.png"
                  alt="Tabby Logo"
                  width={70}
                  height={42}
                />
              </div>
              <div>
                <Image
                  src="/image/payment-icon/bitcoin.png"
                  alt="Tabby Logo"
                  width={70}
                  height={42}
                />
              </div>
              <div>
                <Image
                  src="/image/payment-icon/paypal.png"
                  alt="Tabby Logo"
                  width={70}
                  height={42}
                />
              </div>
              <div>
                <Image
                  src="/image/payment-icon/stripe.png"
                  alt="Tabby Logo"
                  width={70}
                  height={42}
                />
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div>
            <p className="text-gray-800 font-medium">
              © {new Date().getFullYear()} G12. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
