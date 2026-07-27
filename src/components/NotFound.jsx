import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="confirmation" aria-labelledby="notfound-heading">
    <div className="confirmation__inner">
      <h1 id="notfound-heading">We could not find that page</h1>
      <p>The link may be out of date. Everything else is still on the menu.</p>
      <Link className="button button--primary" to="/">
        Back to the home page
      </Link>
    </div>
  </section>
);

export default NotFound;
