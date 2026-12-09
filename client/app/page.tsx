import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";

export default function Home() {
  return (
    <main className="landing-shell">
      <header className="landing-nav">
        <Link to="/" className="brand" aria-label="Dynamic Surveys home">
          <span className="brand-mark">D</span>
          <span>Dynamic</span>
        </Link>
        <div className="landing-actions">
          <Link to="/sign-in" className="button button-quiet">
            Sign in
          </Link>
          <Link to="/sign-up" className="button button-dark">
            Start building
          </Link>
        </div>
      </header>

      <section className="hero" id="product">
        <div className="hero-copy">
          <p className="eyebrow">Thoughtful questions. Clearer decisions.</p>
          <h1>Surveys that feel considered.</h1>
          <p className="hero-description">
            Build adaptive surveys, collect responses without friction, and
            understand what people actually mean.
          </p>
          <div className="hero-actions">
            <Link to="/sign-up" className="button button-accent button-large">
              Create your first survey <ArrowRight size={17} />
            </Link>
          </div>
          <div className="trust-row" aria-label="Product highlights">
            <span>
              <Check size={15} /> Draft autosave
            </span>
            <span>
              <Check size={15} /> Conditional paths
            </span>
            <span>
              <Check size={15} /> Clear analytics
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
