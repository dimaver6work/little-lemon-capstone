const SpecialCard = ({ name, price, image, alt, description }) => (
  <article className="card">
    <img className="card__image" src={image} alt={alt} width="320" height="200" />

    <div className="card__body">
      <div className="card__head">
        <h3 className="card__title">{name}</h3>
        <p className="card__price">{price}</p>
      </div>

      <p className="card__description">{description}</p>

      <p className="card__order">
        Order a delivery
        <span aria-hidden="true"> →</span>
      </p>
    </div>
  </article>
);

export default SpecialCard;
