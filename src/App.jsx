
import { useState } from "react";
import { ArrowUpRight, Menu, X, Sparkles } from "lucide-react";


const collections = [
  {
    number: "01",
    name: "The Sculpted",
    type: "LED ROUND MIRRORS",
    image:
      "https://images.royalbathrooms.co.uk/catalog/product/l/m/lm1019_closup_white_light_2.jpg?auto=format&fit=fill&h=825&w=825",
  },
  {
    number: "02",
    name: "The Illuminated",
    type: "BACKLIT LED MIRRORS",
    image:
      "https://ak1.ostkcdn.com/images/products/is/images/direct/33e85a9f892cb9d1f039c292bdcc024ee02f1617/Round-LED-Bathroom-Mirror-with-Lights-Wall-Mount-Vanity.jpg",
  },
  {
    number: "03",
    name: "The Minimal",
    type: "DESIGNER LED MIRRORS",
    image:
      "https://carrefourbr.vtexassets.com/arquivos/ids/213174965/image-0.jpg?v=639081402496170000",
  },
];


export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
const [selectedSize, setSelectedSize] = useState("Medium");
const [selectedFinish, setSelectedFinish] = useState("Gold");
const [enquirySent, setEnquirySent] = useState(false);

  return (
    <main>
      <div className="announcement">
        A NEW PERSPECTIVE ON EVERYDAY LIVING
      </div>

      <header className="navbar">
        <a className="logo" href="#">LUMORA<span>®</span></a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#collection" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#craft" onClick={() => setMenuOpen(false)}>Craftsmanship</a>
        </nav>

        <a className="nav-contact" href="#contact">
          LET'S TALK <ArrowUpRight size={15} />
        </a>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero">
        <div className="hero-image"></div>
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="eyebrow"><Sparkles size={13} /> BEYOND REFLECTION</p>
          <h1>See the beauty<br />in <em>every detail.</em></h1>
          <p className="hero-description">
            Mirrors that do more than reflect. Thoughtfully designed
            pieces that transform the way you experience your space.
          </p>
          <a href="#collection" className="hero-button">
            EXPLORE COLLECTION <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="hero-bottom">
          <span>DESIGNED TO REFLECT YOU.</span>
          <span>01 — 03</span>
        </div>
      </section>

      <section className="intro" id="story">
        <p className="section-label">THE LUMORA PHILOSOPHY</p>
        <h2>
          More than a mirror.<br />
          <em>A statement of space.</em>
        </h2>
        <p className="intro-copy">
          We believe the smallest details create the biggest impressions.
          LUMORA brings together thoughtful design, refined materials
          and the art of reflection.
        </p>
      </section>

      <section className="collection" id="collection">
        <div className="section-heading">
          <div>
            <p className="section-label">DISCOVER LUMORA</p>
            <h2>Designed to <em>stand out.</em></h2>
          </div>
          <p>Three expressions. One design philosophy.</p>
        </div>

        <div className="collection-grid">
          {collections.map((item) => (
          <article
  className="collection-card"
  key={item.number}
  onClick={() => {
    setSelectedProduct(item);
    setEnquirySent(false);
  }}
  style={{ cursor: "pointer" }}
>
              <div className="collection-image">
                <img src={item.image} alt={item.name} />
                <span className="card-number">{item.number}</span>
                <a href="#contact" className="card-arrow">
                  <ArrowUpRight size={20} />
                </a>
              </div>
              <div className="card-info">
                <div>
                  <p>{item.type}</p>
                  <h3>{item.name}</h3>
                </div>
                <span>↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="statement" id="craft">
        <div className="statement-image"></div>
        <div className="statement-content">
          <p className="section-label">THE ART OF DETAIL</p>
          <h2>Created with<br /><em>intention.</em></h2>
          <p>
            Every curve, every edge and every reflection has a purpose.
            Our approach is simple: make everyday spaces feel extraordinary.
          </p>
          <a href="#contact" className="text-link">
            DISCOVER OUR APPROACH <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="section-label">YOUR SPACE, YOUR STORY</p>
        <h2>Let's create something<br /><em>remarkable.</em></h2>
        <p>Have a space in mind? Let's find the perfect reflection for it.</p>
        <a
          href="mailto:hello@lumora.com"
          className="hero-button"
        >
          GET IN TOUCH <ArrowUpRight size={17} />
        </a>
      </section>

      <footer className="footer">
        <a className="logo" href="#">LUMORA<span>®</span></a>
        <p>THE ART OF REFLECTION.</p>
        <span>© 2026 LUMORA. ALL RIGHTS RESERVED.</span>
      </footer>

      {selectedProduct && (
        <div className="product-modal-overlay">
          <div className="product-modal">
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
            >
              <X size={22} />
            </button>

            <div className="modal-image">
              <img src={selectedProduct.image} alt={selectedProduct.name} />
            </div>

            <div className="modal-details">
              <p className="section-label">{selectedProduct.type}</p>
              <h2>{selectedProduct.name}</h2>
              <p className="modal-description">
                A thoughtfully designed mirror that brings elegance,
                character and a refined touch to your space.
              </p>

              <label>SELECT SIZE</label>
              <div className="option-buttons">
                {["Small", "Medium", "Large"].map((size) => (
                  <button
                    key={size}
                    className={selectedSize === size ? "active" : ""}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <label>SELECT FINISH</label>
              <div className="option-buttons">
                {["Gold", "Black", "Silver"].map((finish) => (
                  <button
                    key={finish}
                    className={selectedFinish === finish ? "active" : ""}
                    onClick={() => setSelectedFinish(finish)}
                  >
                    {finish}
                  </button>
                ))}
              </div>

              {enquirySent ? (
                <p className="success-message">
                  Thank you! Your demo enquiry has been submitted.
                </p>
              ) : (
              <button
  className="enquiry-button"
  onClick={() => {
    const message = `Hi LUMORA!

I'm interested in ${selectedProduct.name}.

Product: ${selectedProduct.type}
Size: ${selectedSize}
Finish: ${selectedFinish}

Please share more details.`;

    window.open(
      `https://wa.me/917810015817?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }}
>
  SEND ENQUIRY ON WHATSAPP <ArrowUpRight size={17} />
</button>
              )}
            </div>
          </div>
        </div>
      )}

<a
  href="https://wa.me/917810015817?text=Hi%20LUMORA!%20I%20am%20interested%20in%20your%20mirrors."
  className="whatsapp-float"
  target="_blank"
  rel="noopener noreferrer"
>
  WhatsApp Us ↗
</a>
<a
  className="nav-contact"
  href="https://wa.me/917810015817?text=Hi%20LUMORA!%20I%20would%20like%20to%20know%20more."
  target="_blank"
  rel="noopener noreferrer"
>
  LET'S TALK <ArrowUpRight size={15} />
</a>


    </main>
  );
}
