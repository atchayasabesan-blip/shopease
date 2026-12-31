
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Single Photo Case", price: 200, image: "/images/single-photo.jpeg" },
  { id: 2, name: "Collage Case", price: 250, image: "/images/collage.jpeg" },
  { id: 3, name: "Pattern Case", price: 300, image: "/images/pattern.jpeg" },
  { id: 4, name: "Aesthetic Case", price: 320, image: "/images/aesthetic.jpeg" },
  { id: 5, name: "Namu Case", price: 280, image: "/images/namu.jpeg" },
  { id: 6, name: "Marble Design Case", price: 349, image: "/images/marble.jpeg" }
];

function Home({ onAddToCart }) {
  return (
    <div>
      <h1>Welcome to CustoCase</h1>
      <h2>Your Memories, Your Style!</h2>

      <p>
        Turn your favourite photos into beautiful customized phone cases.
      </p>

      <h2>Our Featured Products</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        padding: "20px"
      }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
