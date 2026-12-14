import { motion } from "motion/react";

const whatsappNumber = "919664333826";

export default function Contact({ headingLevel = "h2" }) {
  const Heading = headingLevel;

  function handleSubmit(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = form.get("name");
    const company = form.get("company");
    const phone = form.get("phone");
    const email = form.get("email");
    const category = form.get("category");
    const quantity = form.get("quantity");
    const packaging = form.get("packaging");
    const message = form.get("message");

    const whatsappMessage = `
AMV Botanics - Business Enquiry

Full Name: ${name}
Company / Brand: ${company}
Phone: ${phone}
Email: ${email}
Product Category: ${category}
Expected Quantity: ${quantity}
Packaging Requirement: ${packaging}

Message:
${message}
    `;

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-[#FCF8F1] px-6 py-20 md:px-16"
    >
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
            Business Enquiry
          </p>

          <Heading className="mt-4 font-serif text-4xl font-bold text-[#713817] md:text-5xl">
            Request a White Label Quote
          </Heading>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
            Share your requirements and our team will guide
            you with the right Ayurvedic manufacturing
            and private label solution.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.5fr]">

          {/* Contact Information */}
          <div className="rounded-3xl border border-[#E7D9C8] bg-white p-8">

            <h3 className="font-serif text-2xl font-semibold text-[#713817]">
              Why Partner with AMV Botanics?
            </h3>

            <div className="mt-8 space-y-6">

              <div className="border-b border-amber-100 pb-5">
                <p className="font-semibold text-gray-800">
                  WhatsApp / Business Enquiry
                </p>

                <a
                  href="https://wa.me/919664333826"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-green-800 hover:text-amber-700"
                >
                  +91 96643 33826
                </a>
              </div>

              <div className="border-b border-amber-100 pb-5">
                <p className="font-semibold text-gray-800">
                  Manufacturing Services
                </p>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Private Label Manufacturing
                  <br />
                  Contract Manufacturing
                  <br />
                  Custom Branding & Packaging
                </p>
              </div>

              <div className="border-b border-amber-100 pb-5">
                <p className="font-semibold text-gray-800">
                  Product Portfolio
                </p>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  150+ Ayurvedic Products
                  <br />
                  Multiple Product Categories
                </p>
              </div>

            </div>

            <div className="mt-8 rounded-2xl bg-[#F8F1E5] p-5">
              <p className="font-semibold text-amber-800">
                Ayurvedic Excellence
              </p>

              <p className="mt-2 text-sm leading-6 text-gray-700">
                Rooted in Nature. Inspired by Ayurveda.
                Dedicated to Responsible Manufacturing.
              </p>
            </div>

          </div>

          {/* Enquiry Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#E7D9C8] bg-white p-6 md:p-9"
          >

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Full Name *
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter Your Full Name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Company / Brand Name *
                </label>

                <input
                  type="text"
                  name="company"
                  required
                  placeholder="Enter Your Brand Name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="Enter Your Phone Number"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Product Category *
                </label>

                <select
                  name="category"
                  required
                  defaultValue=""
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-amber-600"
                >
                  <option value="" disabled>
                    Select Product Category
                  </option>
                  <option>Ayurvedic Syrups</option>
                  <option>Ayurvedic Tablets / Capsules</option>
                  <option>Ayurvedic Oils</option>
                  <option>Herbal Personal Care</option>
                  <option>Herbal Hair Care</option>
                  <option>Dental Care</option>
                  <option>Herbal Drops</option>
                  <option>Other Products</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Expected Quantity
                </label>

                <input
                  type="text"
                  name="quantity"
                  placeholder="Enter Expected Quantity"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Packaging Requirement
                </label>

                <select
                  name="packaging"
                  defaultValue=""
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-amber-600"
                >
                  <option value="" disabled>
                    Select Packaging Requirement
                  </option>
                  <option>Company Standard Packaging</option>
                  <option>Custom Branding</option>
                  <option>Private Label Packaging</option>
                  <option>Bulk Packaging</option>
                  <option>Need Guidance</option>
                </select>
              </div>

            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium">
                Message
              </label>

              <textarea
                name="message"
                rows="5"
                placeholder="Please share your requirements..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
              />
            </div>

            <button
              type="submit"
              className="mt-6 rounded-xl bg-[#713817] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#8B4A20]"
            >
              Submit Enquiry on WhatsApp
            </button>

            <p className="mt-4 text-xs leading-5 text-gray-500">
              Your enquiry will open in WhatsApp. Please press
              Send in WhatsApp to complete the submission.
            </p>

          </form>

        </div>
      </div>
    </section>
  );
}