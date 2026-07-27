import { Link } from "react-router-dom";
import restaurantFood from "../images/restaurant-chef.jpg";

const Hero = () => (
  <section className="hero" aria-labelledby="hero-heading">
    <div className="hero__inner">
      <div className="hero__text">
        <h1 id="hero-heading" className="hero__title">
          Little Lemon
        </h1>
        <p className="hero__city">Chicago</p>
        <p className="hero__description">
          We are a family owned Mediterranean restaurant, focused on traditional
          recipes served with a modern twist.
        </p>
        <Link className="button button--primary" to="/booking">
          Reserve a table
        </Link>
      </div>

      <img
        className="hero__image"
        src={restaurantFood}
        alt="A Little Lemon waiter carrying a plate of freshly made bruschetta"
        width="360"
        height="420"
      />
    </div>
  </section>
);

export default Hero;
