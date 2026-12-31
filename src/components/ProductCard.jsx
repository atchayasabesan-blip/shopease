
function ProductCard({ image, name, price, onAddToCart }) {
  return (
    <div style={{
      backgroundColor: "#d9d9d9",
      padding: "20px",
      textAlign: "center",
      height: "280px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between"
    }}>

      <img
        src={image}
        alt={name}
        style={{
          width: "180px",
          height: "160px",
          objectFit: "contain"
        }}
      />

      <h3>{name}</h3>

      <p>Price: ₹{price}</p>

      <button onClick={onAddToCart}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
