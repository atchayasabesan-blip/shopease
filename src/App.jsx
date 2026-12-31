
import { useState } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount((prevCount) => prevCount + 1);
  };

  return (
    <Layout cartCount={cartCount}>
      <Home onAddToCart={addToCart} />
    </Layout>
  );
}

export default App;
