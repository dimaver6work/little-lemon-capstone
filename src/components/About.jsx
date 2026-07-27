import chef from "../images/restaurant-chef.jpg";
import fish from "../images/grilled-fish.jpg";

const About = () => (
  <section className="about" id="about" aria-labelledby="about-heading">
    <div className="about__inner">
      <div className="about__text">
        <h2 id="about-heading">Little Lemon</h2>
        <p className="about__city">Chicago</p>
        <p>
          Little Lemon is owned by two Italian brothers, Mario and Adrian, who
          moved to the United States to pursue their shared dream of owning a
          restaurant. To craft the menu, Mario relies on family recipes and his
          experience as a chef in Italy.
        </p>
        <p>
          Adrian does all the marketing for the restaurant and led the effort to
          expand the menu beyond classic Italian to incorporate additional
          Mediterranean flavours.
        </p>
      </div>

      <div className="about__images">
        <img src={chef} alt="Mario plating bruschetta in the Little Lemon kitchen" width="300" height="360" />
        <img src={fish} alt="Grilled fish being finished over an open flame" width="300" height="360" />
      </div>
    </div>
  </section>
);

export default About;
