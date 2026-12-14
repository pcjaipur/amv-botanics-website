
export default function ProductMarquee() {
  const products = [
    "Livomax Syrup",
    "Gulucowin",
    "C-Care",
    "Balsudha",
    "Vascofit",
    "Orthonil",
    "Thyronil",
    "Ayursudha",
    "Tomyfit",
    "Panch Tulsi Drop",
    "Naturedent Tooth Cream",
    "Dardnashak Oil",
    "Herbal Hair Oil",
    "Natural Hair Cleanser",
  ];

  return (
    <section id="products" aria-labelledby="products-heading" className="scroll-mt-24 bg-[#F8F5EC] px-6 py-12 md:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9A7438]">Our Product Portfolio</p>
          <h2 id="products-heading" className="mt-3 font-serif text-3xl text-[#173D2B] md:text-4xl">Ayurvedic & Herbal Product Range</h2>
          <p className="mx-auto mt-4 max-w-3xl leading-7 text-[#647267]">Explore selected product names from AMV Botanics’ herbal juice, syrup, personal care, hair care, powder, drops and oral care ranges. Contact our team for current availability, specifications and bulk manufacturing enquiries.</p>
        </div>
      </div>
      <div className="product-marquee">
      <div className="product-marquee-track">

        {/* First set of products */}
        <div className="product-marquee-group">
          {products.map((product, index) => (
            <span key={index} className="product-marquee-item">
              {product}
            </span>
          ))}
        </div>

        {/* Duplicate set for continuous movement */}
        <div className="product-marquee-group" aria-hidden="true">
          {products.map((product, index) => (
            <span key={index} className="product-marquee-item">
              {product}
            </span>
          ))}
        </div>

      </div>
      </div>
    </section>
  );
}
