const reviews = [
  { id: 1, name: "Marta R.", rating: 5, quote: "Booked a table on my phone in under a minute and the confirmation arrived instantly." },
  { id: 2, name: "Ken A.", rating: 5, quote: "The Greek salad is exactly as good as everyone keeps telling me it is." },
  { id: 3, name: "Priya S.", rating: 4, quote: "Warm room, quick service, and they remembered it was our anniversary." },
  { id: 4, name: "Tom B.", rating: 5, quote: "Best bruschetta in Chicago, and I have eaten a lot of bruschetta." },
];

/** Star ratings are announced as text so they are not lost on a screen reader. */
const Stars = ({ rating }) => (
  <p className="testimonial__rating">
    <span aria-hidden="true">{"★".repeat(rating) + "☆".repeat(5 - rating)}</span>
    <span className="visually-hidden">{`Rated ${rating} out of 5`}</span>
  </p>
);

const Testimonials = () => (
  <section className="testimonials" aria-labelledby="testimonials-heading">
    <div className="testimonials__inner">
      <h2 id="testimonials-heading">What our guests say</h2>

      <ul className="testimonials__grid">
        {reviews.map(({ id, name, rating, quote }) => (
          <li key={id}>
            <figure className="testimonial">
              <Stars rating={rating} />
              <blockquote className="testimonial__quote">{quote}</blockquote>
              <figcaption className="testimonial__name">{name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Testimonials;
