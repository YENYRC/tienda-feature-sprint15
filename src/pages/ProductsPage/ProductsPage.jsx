import { useProducts } from '../../hooks/useProducts';

function ProductsPage() {
  const { data, loading, error } = useProducts();

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p>Ha ocurrido un error al cargar los productos.</p>;

  return (
    <div>
      <h1>Catálogo de productos</h1>
      <ul>
        {data.map((product) => (
          <li key={product.id}>
            {product.name} - {product.price}€
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductsPage;