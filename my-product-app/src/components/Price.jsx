import product from "../product";

function Price() {
  return (
    <h4 style={{ color: "#27ae60" }}>
      {product.price}
    </h4>
  );
}

export default Price;