import ViewCarts from "./ViewCarts";
import CartItem from "./CartItem";
import Summary from "./Summary";
import ProductDetails from "./ProductDetails"

const Home = () => {
  return (
    <>
      <ViewCarts />
      <CartItem />
      <Summary />
      <ProductDetails />
    </>
  );
};

export default Home;
