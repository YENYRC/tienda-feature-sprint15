function ProductCard({ product }) {
  if (!product) return null;

const imageUrl = product.image || 'https://placehold.co/300x300?text=Sin+imagen';

  return (
    <div className="product-card">
      <img src={imageUrl} alt={product.name} className="product-card__image" />
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__price">{product.price}€</p>
    </div>
  );
}

export default ProductCard;