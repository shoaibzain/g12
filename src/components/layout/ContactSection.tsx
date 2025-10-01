import Link from "next/link";

export default function ContactSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* LEFT: Contact Form */}
          <div className="rounded-2xl p-6 shadow-2xl shadow-black/10 md:p-8">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 py-1 text-xs font-semibold uppercase tracking-wide text-secondary">
              GET A FREE
            </span>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              CALLBACK TODAY
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Share a few details and our consultants will reach out within one
              business day.
            </p>
            <iframe
              title="Contact Form"
              className="contactlpmapform w-full h-[440px] rounded-xl"
              frameBorder="0"
              src="https://forms.zohopublic.com/infog1/form/ContactForm1/formperma/EtdlCoDEwxFJhdMSp6ySiDzv-tsAbOkJQ9hL2uGBkpc"
            ></iframe>
          </div>

          {/* RIGHT: Contact Info */}
          <div className="space-y-6">
            <div className="grid gap-4">
              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <span className="text-sm font-semibold text-gray-800">
                  Phone / Email
                </span>
                <div className="mt-2 text-base">
                  <a
                    href="tel:+97112345678"
                    className="block font-medium text-primary hover:underline"
                  >
                    +971 1 234 5678
                  </a>
                  <a
                    href="mailto:hello@g12.ae"
                    className="block font-medium text-primary hover:underline"
                  >
                    hello@g12.ae
                  </a>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <span className="text-sm font-semibold text-gray-800">
                  Head Office
                </span>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Office 2101, Marina Plaza,
                  <br /> Dubai Marina, Dubai, UAE
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <iframe
                  title="G12 on Google Maps"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.760459157978!2d55.1371614761368!3d25.07539143782965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6d2a2c52d0e9%3A0x94770cda902f3573!2sMarina%20Plaza!5e0!3m2!1sen!2sae!4v1696252800000!5m2!1sen!2sae"
                  width="100%"
                  height="190"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                ></iframe>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <span className="text-sm font-semibold text-gray-800">
                  Follow G12
                </span>
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  <Link
                    href="#"
                    className="rounded-full border border-gray-300 px-3 py-1 text-gray-700 transition hover:border-gray-500 hover:text-gray-900"
                  >
                    LinkedIn
                  </Link>
                  <Link
                    href="#"
                    className="rounded-full border border-gray-300 px-3 py-1 text-gray-700 transition hover:border-gray-500 hover:text-gray-900"
                  >
                    Instagram
                  </Link>
                  <Link
                    href="#"
                    className="rounded-full border border-gray-300 px-3 py-1 text-gray-700 transition hover:border-gray-500 hover:text-gray-900"
                  >
                    YouTube
                  </Link>
                  <Link
                    href="#"
                    className="rounded-full border border-gray-300 px-3 py-1 text-gray-700 transition hover:border-gray-500 hover:text-gray-900"
                  >
                    Twitter/X
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
