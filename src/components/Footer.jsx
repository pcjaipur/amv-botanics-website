
const productCategories = [
  "Ayurvedic Juice",
  "Skin Care & Beauty Essentials",
  "Ayurvedic Syrups",
  "Pravahi Kwath's",
  "Pain Management",
  "Ayurvedic Powders",
  "Ayurvedic Drops",
  "Herbal Personal Cares",
  "Ayurvedic Oils",
];

const socialLinks = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@amvbotanics",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/amv_botanics_pvt._ltd",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11H3.5V9Zm5.5 0h3.2v1.5h.1A3.5 3.5 0 0 1 15.5 8c3.5 0 4.1 2.3 4.1 5.2V20h-3.4v-6c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20H9V9Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#102D20] px-6 py-14 text-green-100/75 md:px-12 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

        {/* About AMV */}
        <div>
          <a href="#home" className="inline-block font-serif text-2xl font-semibold text-white">
            AMV Botanics
          </a>

          <p className="mt-5 text-sm leading-7">
            AMV Botanics Pvt. Ltd. is an Ayurvedic and herbal products
            manufacturer offering third-party manufacturing support. We work
            with businesses to develop product solutions inspired by traditional
            Ayurvedic knowledge, careful processes, and dependable service.
            Your trusted manufacturing partner for building herbal and
            Ayurvedic product brands.
          </p>

          <div className="mt-6 flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit AMV Botanics on ${social.name}`}
                title={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#D4B77B] hover:bg-[#D4B77B] hover:text-[#173D2B]"
              >
                <span className="h-5 w-5">{social.icon}</span>
              </a>
            ))}
          </div>

          <p className="mt-3 text-xs text-green-100/45">
            Follow AMV Botanics on social media.
          </p>
        </div>

        {/* Product Categories */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#D4B77B]">
            Our Product Categories
          </h2>

          <ul className="mt-5 space-y-3 text-sm">
            {productCategories.map((category, index) => (
              <li key={category} className="flex gap-2">
                <span className="text-[#D4B77B]">{index + 1}.</span>
                <a href="#products" className="transition hover:text-white">
                  {category}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Manufacturing Address */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#D4B77B]">
            Manufacturing Unit
          </h2>

          <address className="mt-5 not-italic text-sm leading-7">
            J-384, RIICO Industrial Area,
            <br />
            Sitapura, Jaipur,
            <br />
            Rajasthan – 302022, India
          </address>

          <p className="mt-5 text-xs uppercase tracking-wider text-green-100/50">
            Manufacturing & Third-Party Support
          </p>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#D4B77B]">
            Contact Us
          </h2>

          <p className="mt-5 text-sm">
            For product and manufacturing enquiries:
          </p>

          <div className="mt-4 space-y-3">
            <a href="tel:+919664333826" className="block text-sm transition hover:text-white">
              +91 96643 33826
            </a>

            <a href="tel:+917014327621" className="block text-sm transition hover:text-white">
              +91 70143 27621
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-green-100/50">
        © {new Date().getFullYear()} Pawan Singh. All rights reserved.
      </div>
    </footer>
  );
}
