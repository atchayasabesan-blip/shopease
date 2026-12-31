
function Navbar({ cartCount }) {
  return (
    <nav>
      <h2>CustoCase</h2>
      <a href="#">Home</a>{" "}
      <a href="#">Products</a>{" "}
      <a href="#">About</a>{" "}
      <a href="#">Contact</a>{" "}
      <a href="#">Login</a>{" "}
      <a href="#">Cart ({cartCount})</a>
    </nav>
  );
}

export default Navbar;

