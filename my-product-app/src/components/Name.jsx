import product from "../product";

function Name() {
  return (
    <h2 style={{ color: "#2c3e50", fontWeight: "bold" }}>
      {product.name}
    </h2>
  );
}

export default Name;