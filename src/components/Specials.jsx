import { Link } from "react-router-dom";

import SpecialCard from "./SpecialCard";
import greekSalad from "../images/greek-salad.jpg";
import bruschetta from "../images/bruschetta.jpg";
import pasta from "../images/pasta-arrabbiata.jpg";

const specials = [
  {
    id: "greek-salad",
    name: "Greek salad",
    price: "$12.99",
    image: greekSalad,
    alt: "Greek salad with crispy lettuce, peppers, olives and feta cheese",
    description:
      "The famous Greek salad of crispy lettuce, peppers, olives and our Chicago-style feta cheese, garnished with crunchy garlic and rosemary croutons.",
  },
  {
    id: "bruschetta",
    name: "Bruschetta",
    price: "$5.99",
    image: bruschetta,
    alt: "Grilled bread topped with tomatoes, garlic and basil",
    description:
      "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
  },
  {
    id: "penne-arrabbiata",
    name: "Penne all'arrabbiata",
    price: "$9.99",
    image: pasta,
    alt: "Penne pasta in a spicy tomato sauce, finished with fresh basil",
    description:
      "Penne tossed in a slow-cooked tomato sauce with garlic and chilli, straight from grandma's recipe book and finished with basil from the window box.",
  },
];

const Specials = () => (
  <section className="specials" id="specials" aria-labelledby="specials-heading">
    <div className="specials__inner">
      <div className="specials__head">
        <h2 id="specials-heading">This week's specials!</h2>
        <Link className="button button--primary" to="/booking">
          Book a table
        </Link>
      </div>

      <ul className="specials__grid">
        {specials.map((special) => (
          <li key={special.id}>
            <SpecialCard {...special} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Specials;
