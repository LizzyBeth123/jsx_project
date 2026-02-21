import product from "../product";

function Description() {
  return (
    <p style={{ fontSize: "16px", color: "#555" }}>
      {product.description}
    </p>
  );
}

export default Description;