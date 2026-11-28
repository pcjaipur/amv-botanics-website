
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
  );
}
