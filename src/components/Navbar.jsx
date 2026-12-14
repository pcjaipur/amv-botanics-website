
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const productCategories = [
  {
    name: "Juice Range",
    subcategories: [
      {
        name: "Herbal & Fruit Juices",
        products: [
          "Aloevera Juice",
          "Amla Juice",
          "Triphala Juice",
          "Noni Juice with Garcinia & Black Grape",
          "Karela Juice",
          "Jamun Juice",
          "Aloevera Amla Juice",
          "Aloevera Triphala Juice",
          "Tamarind Juice",
          "Pomegranate Juice",
          "Tulsi Juice",
          "Giloy Juice",
          "Aloevera Wheat Grass Juice with Mint & Tulsi",
          "Wheat Grass Juice with Mint & Tulsi",
          "Tulsi, Ginger & Giloe",
          "Adusa Ras",
          "Satavari Ras",
          "Ashwagandha Ras",
          "Brahmi Ras",
          "Nirgundi Mool Ras",
          "Pattharchatta Ras",
          "Shankhpushpi Ras",
          "Safed Musli Ras",
          "Amla Arjun Ras",
          "Chirayta Ras",
          "Punarnava Ras",
          "Kutki Ras",
          "Neem Patar Ras",
          "Kasni Ras",
          "Karela & Jamun Juice",
          "Haldi Ras",
          "Ginger Ras",
          "Garlic Ras",
          "Pudina Ras",
          "Moringa Ras",
        ],
      },
    ],
  },
  {
    name: "Skin Care",
    subcategories: [
      {
        name: "Gels & Creams",
        products: [
          "Aloevera Gel",
          "Aloevera Rose Gel",
          "Aloevera Saffron Gel",
          "Aloevera Papaya Gel",
          "Aloevera Cucumber Gel",
          "Heal Care Cream",
          "Aloevera Cucumber Cream",
          "Viso Cream - Anti Ageing",
          "Herbal Breast Toner Gel",
          "Aloevera Herbal Face Pack",
          "Aloevera Face Scrub",
          "Aloevera Haldi Gel",
          "Aloevera Sandal Gel",
          "Aloevera Green Lavender Gel",
          "Herbal Face Wash",
          "V.T. Gel",
          "Alo Star Cream",
        ],
      },
    ],
  },
  {
    name: "Hair Care",
    subcategories: [
      {
        name: "Hair Oils, Cleansers & Styling",
        products: [
          "Natural Hair Cleanser",
          "Herbal Hair Oil",
          "Hair Gel",
          "Herbal Mehandi",
        ],
      },
    ],
  },
  {
    name: "Personal Care",
    subcategories: [
      {
        name: "Hygiene & Wash",
        products: [
          "Herbspure Hand Sanitizer",
          "Herbspure Hand Wash",
          "Genowash - Vaginal Wash",
        ],
      },
      {
        name: "Body Care & Bath",
        products: [
          "Body / Face Mist",
          "Body Massage Oil",
          "Glycerine Vetiver Saffron Bath Bar",
          "Aloe Cream Bath Bar",
          "Aloe Haldi Neem Bath Bar",
          "Aloe Lemon Bath Bar",
        ],
      },
    ],
  },
  {
    name: "Powders",
    subcategories: [
      {
        name: "Herbal Powders & Churan",
        products: [
          "Pentolax Churan",
          "Glucowin Powder",
          "Wheat Grass Powder",
          "Herbal Tea",
          "Herbal Mehandi",
          "Ayusvita Powder",
        ],
      },
    ],
  },
  {
    name: "Syrups",
    subcategories: [
      {
        name: "Ayurvedic Syrups & Tonics",
        products: [
          "Livomax - Liver Tonic",
          "Glucowin Ras",
          "Balsudha - Kids Tonic",
          "C-Care - Female Tonic",
          "Trizoxy Syrup",
          "Amcodin Cough Syrup",
          "Orthonil",
          "Vascofit Syrup",
          "Pilonil",
          "Yuvagra Ras",
          "Ayursudha",
          "Tomy Fit",
          "Immulex",
          "BrainTo Ras",
          "Ayursatwadi Ras",
          "Chlorosid",
          "Immuno Parvahi Kwath",
          "Thyrosid",
          "Anestone Ras",
          "Zesto Ras",
        ],
      },
    ],
  },
  {
    name: "Pain Relief",
    subcategories: [
      {
        name: "Oils, Gels, Balms & Roll-ons",
        products: [
          "Dardnashak Oil",
          "Mitigation Gel",
          "Herbal Balm",
          "Somdhara Roll On",
        ],
      },
    ],
  },
  {
    name: "Dental Care",
    subcategories: [
      {
        name: "Oral Care",
        products: [
          "Naturodent Tooth Powder",
          "Naturedent Tooth Cream",
        ],
      },
    ],
  },
  {
    name: "Drops",
    subcategories: [
      {
        name: "Herbal Drops",
        products: [
          "Panch Tulsi Drop",
          "Immuno Drop",
          "Winlife",
        ],
      },
    ],
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Juice Range");

  // Navigation links
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about-us/" },
    { name: "Facilities", href: "/manufacturing-facilities/" },
    { name: "Quality", href: "/quality/" },
    { name: "Contact", href: "/contact/" },
  ];

  const selectedCategory = productCategories.find(
    (category) => category.name === activeCategory
  );

  const closeMenus = () => {
    setMenuOpen(false);
    setProductsOpen(false);
    setMobileProductsOpen(false);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 border-b border-blue-100 bg-[#F8F5EC]/95 px-5 py-4 backdrop-blur-md md:px-10"
    >
      <div className="flex items-center justify-between gap-4">

        {/* COMPANY NAME / LOGO */}
        <a
          href="/"
          onClick={closeMenus}
          className="shrink-0"
        >
          <span className="block whitespace-nowrap text-lg font-extrabold tracking-tight text-[#1769AA] sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl">
            AMV BOTANICS
          </span>

          <span className="block text-[10px] font-semibold tracking-[0.25em] text-[#9A7438] sm:text-xs md:text-sm">
            PRIVATE LIMITED
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-7">

          {/* HOME AND ABOUT */}
          {navLinks.slice(0, 2).map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold text-green-950 transition hover:text-amber-600"
            >
              {link.name}
            </a>
          ))}

          {/* PRODUCTS DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-green-950 transition hover:text-amber-600"
              aria-expanded={productsOpen}
            >
              Products
              <span className="text-xs">
                {productsOpen ? "▲" : "▼"}
              </span>
            </button>

            <AnimatePresence>
              {productsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 top-full z-50 mt-4 w-[850px] max-w-[90vw] -translate-x-1/2 overflow-hidden rounded-2xl border border-green-100 bg-white shadow-2xl"
                >
                  <div className="grid grid-cols-[240px_1fr]">

                    {/* CATEGORY SIDEBAR */}
                    <div className="max-h-[70vh] overflow-y-auto bg-[#F1F3E9] p-4">

                      <p className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-[#9A7438]">
                        Product Categories
                      </p>

                      {productCategories.map((category) => (
                        <button
                          key={category.name}
                          onClick={() =>
                            setActiveCategory(category.name)
                          }
                          className={`mb-1 flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm transition ${
                            activeCategory === category.name
                              ? "bg-green-900 font-semibold text-white"
                              : "text-green-950 hover:bg-white"
                          }`}
                        >
                          {category.name}
                          <span>›</span>
                        </button>
                      ))}
                    </div>

                    {/* CATEGORY PRODUCTS */}
                    <div className="max-h-[70vh] overflow-y-auto p-6">

                      <div className="mb-5 flex items-center justify-between">
                        <h3 className="font-serif text-2xl text-green-950">
                          {selectedCategory?.name}
                        </h3>

                        <a
                          href="/products/"
                          onClick={closeMenus}
                          className="text-xs font-semibold text-amber-700 hover:text-green-900"
                        >
                          View All →
                        </a>
                      </div>

                      {selectedCategory?.subcategories.map(
                        (subcategory) => (
                          <div
                            key={subcategory.name}
                            className="mb-6"
                          >
                            <h4 className="mb-3 border-b border-green-100 pb-2 text-xs font-bold uppercase tracking-wider text-[#9A7438]">
                              {subcategory.name}
                            </h4>

                            <div className="grid grid-cols-2 gap-x-5 gap-y-2">
                              {subcategory.products.map((product) => (
                                <a
                                  key={product}
                                  href="/products/"
                                  onClick={closeMenus}
                                  className="text-sm text-green-900 transition hover:translate-x-1 hover:text-amber-700"
                                >
                                  {product}
                                </a>
                              ))}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* REMAINING NAVIGATION LINKS */}
          {navLinks.slice(2).map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold text-green-950 transition hover:text-amber-600"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP D&B SEAL + BUSINESS ENQUIRY */}
        <div className="hidden xl:flex items-center gap-4 shrink-0">

          <iframe
            id="Iframe1"
            src="https://dunsregistered.dnb.com/SealAuthentication.aspx?Cid=1"
            width="114"
            height="97"
            frameBorder="0"
            scrolling="no"
            title="Dun & Bradstreet Registered Seal"
            className="shrink-0"
          />

          <a
            href="/contact/"
            onClick={closeMenus}
            className="whitespace-nowrap rounded-full bg-green-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            Business Enquiry
          </a>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl text-green-950 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="max-h-[75vh] overflow-y-auto lg:hidden"
          >
            <div className="mt-5 flex flex-col gap-4 border-t border-green-100 pt-5">

              {/* HOME AND ABOUT */}
              {navLinks.slice(0, 2).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenus}
                  className="font-semibold text-green-900"
                >
                  {link.name}
                </a>
              ))}

              {/* MOBILE PRODUCTS ACCORDION */}
              <button
                onClick={() =>
                  setMobileProductsOpen(!mobileProductsOpen)
                }
                className="flex items-center justify-between font-semibold text-green-950"
                aria-expanded={mobileProductsOpen}
              >
                Products
                <span>
                  {mobileProductsOpen ? "−" : "+"}
                </span>
              </button>

              <AnimatePresence>
                {mobileProductsOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-5 rounded-xl bg-white p-4">

                      {productCategories.map((category) => (
                        <div key={category.name}>

                          <h3 className="mb-2 font-bold text-green-900">
                            {category.name}
                          </h3>

                          {category.subcategories.map((subcategory) => (
                            <div
                              key={subcategory.name}
                              className="mb-3 pl-3"
                            >
                              <p className="mb-2 text-xs font-semibold text-amber-700">
                                {subcategory.name}
                              </p>

                              <div className="flex flex-col gap-2 border-l border-green-100 pl-3">
                                {subcategory.products.map((product) => (
                                  <a
                                    key={product}
                                    href="/products/"
                                    onClick={closeMenus}
                                    className="text-sm text-green-800 transition hover:text-amber-700"
                                  >
                                    {product}
                                  </a>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}

                      <a
                        href="/products/"
                        onClick={closeMenus}
                        className="block rounded-full bg-green-900 px-5 py-3 text-center text-sm font-semibold text-white"
                      >
                        View All Products
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* FACILITIES, QUALITY, CONTACT */}
              {navLinks.slice(2).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenus}
                  className="font-semibold text-green-900 transition hover:text-amber-600"
                >
                  {link.name}
                </a>
              ))}

              {/* MOBILE BUSINESS ENQUIRY */}
              <a
                href="/contact/"
                onClick={closeMenus}
                className="rounded-full bg-green-900 px-5 py-3 text-center font-semibold text-white"
              >
                Business Enquiry
              </a>

              {/* MOBILE D&B REGISTERED SEAL */}
              <div className="flex justify-center pt-3 pb-2">
                <iframe
                  id="Iframe1Mobile"
                  src="https://dunsregistered.dnb.com/SealAuthentication.aspx?Cid=1"
                  width="114"
                  height="97"
                  frameBorder="0"
                  scrolling="no"
                  title="Dun & Bradstreet Registered Seal"
                />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;
