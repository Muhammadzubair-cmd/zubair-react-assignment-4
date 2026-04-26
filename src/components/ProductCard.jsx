const ProductCard = ({
  title = "Product Name",
  price = "$0",
  description = "No description available",
  image = "https://via.placeholder.com/150",
  children = "Buy Now"
}) => {
  return (
    <div className="product-card">
      <img src={image} alt={title} className="product-image" />

      <h2 className="product-title">{title}</h2>

      <p className="product-price">{price}</p>

      <p className="product-description">{description}</p>

      <button className="product-button">
        {children}
      </button>
    </div>
  );
};

export default ProductCard;