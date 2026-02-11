import axios from "axios";
import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <>
      {products.map(p => (
        <div key={p._id}>
          <h3>{p.name}</h3>
          <p>₹{p.price}/month</p>
        </div>
      ))}
    </>
  );
}

export default Products;
