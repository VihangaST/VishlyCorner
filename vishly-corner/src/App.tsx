import "./App.css";

const greetingCardCategories = [
  { id: "birthday", name: "Birthday", folder: "birthday", designs: ["B1", "B2", "B3", "B4", "B5", "B6", "BT2"] },
  { id: "birthday-father", name: "Birthday for Father", folder: "birthday-father", designs: ["BF1"] },
  { id: "birthday-mother", name: "Birthday for Mother", folder: "birthday-mother", designs: ["BM3"] },
  { id: "anniversary", name: "Anniversary", folder: "anniversary", designs: ["WA1"] },
  { id: "fathers-day", name: "Father's Day", folder: "fathersday", designs: ["BF3"] },
  { id: "christmas", name: "Christmas", folder: "christmas", designs: ["C1", "C2", "C3", "C4", "C5", "C6"] },
];

const diyKits = [
  {
    name: "Cut, Paste & Create",
    images: [
      "DIY_Christmas_Card_Making_Kit_CutPaste&Create_CS-2.jpeg",
      "DIY_Christmas_Card_Making_Kit_CutPaste&Create_CS-3.jpeg",
    ],
  },
  {
    name: "Popup Magic",
    images: [
      "DIY_Christmas_Card_Making_Kit_PopupMagic_CP-1.jpeg",
      "DIY_Christmas_Card_Making_Kit_PopupMagic_CP-2.jpeg",
      "DIY_Christmas_Card_Making_Kit_PopupMagic_CP-3.jpeg",
    ],
  },
  {
    name: "Teen & Adult Edition",
    images: [
      "DIY_Christmas_Card_Making_Kit_Teen&AdultEdition_CT-2.jpeg",
      "DIY_Christmas_Card_Making_Kit_Teen&AdultEdition_CT-3.jpeg",
    ],
  },
];

function App() {
  return (
    <div className="site-shell">
      <div className="announcement">
        Little things, made with a lot of love <span aria-hidden="true">♡</span>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Vishly Corner home">
          Vishly<span>Corner</span><i aria-hidden="true">.</i>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#cards">Greeting cards</a>
          <a href="#kits">DIY kits</a>
          <a href="#our-story">Our story</a>
        </nav>
        <a className="header-link" href="#contact">
          Say hello <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero__copy">
            <p className="eyebrow"><span /> THOUGHTFUL PAPER GOODS</p>
            <h1>A little paper<br />can say <em>a lot.</em></h1>
            <p className="hero__description">
              Thoughtful greeting cards for the moments that matter, plus DIY
              kits for making a few of your own.
            </p>
            <div className="hero__actions">
              <a className="button button--dark" href="#cards">
                Browse greeting cards <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#kits">Meet the DIY kits <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero__note">
              <span className="hero__note-icon" aria-hidden="true">✳</span>
              Made for keeping,<br />giving &amp; remembering.
            </div>
          </div>
          <div className="hero__visual" aria-label="Illustration of a handmade greeting card">
            <div className="hero__shape hero__shape--peach" />
            <div className="hero__shape hero__shape--green" />
            <div className="hero-card">
              <span className="hero-card__tape" />
              <span className="hero-card__flower" aria-hidden="true">✿</span>
              <span className="hero-card__text">a note<br />just for<br /><em>you</em></span>
              <span className="hero-card__tiny" aria-hidden="true">♡</span>
            </div>
            <span className="hero__scribble hero__scribble--top" aria-hidden="true">✳</span>
            <span className="hero__scribble hero__scribble--side" aria-hidden="true">✧</span>
            <span className="hero__caption">a little joy, delivered</span>
          </div>
        </section>

        <section className="intro-strip" aria-label="Shop highlights">
          <span>Small-batch, big-hearted</span>
          <i aria-hidden="true">✳</i>
          <span>Made to make someone smile</span>
          <i aria-hidden="true">✳</i>
          <span>Happy mail starts here</span>
        </section>

        <section className="collection section-wrap" id="cards">
          <div className="section-heading">
            <div>
              <p className="eyebrow">BROWSE BY OCCASION</p>
              <h2>Greeting cards, made <em>with heart.</em></h2>
            </div>
            <a className="text-link" href="#contact">Ask about a card <span aria-hidden="true">↗</span></a>
          </div>
          <nav className="category-nav" aria-label="Greeting card categories">
            {greetingCardCategories.map((category) => (
              <a key={category.id} href={`#${category.id}`}>{category.name}</a>
            ))}
          </nav>
          <div className="category-list">
            {greetingCardCategories.map((category) => (
              <section className="card-category" id={category.id} key={category.id}>
                <div className="card-category__heading">
                  <h3>{category.name}</h3>
                  <span>{category.designs.length} {category.designs.length === 1 ? "design" : "designs"}</span>
                </div>
                <div className="product-grid">
                  {category.designs.map((design) => {
                    const imagePath = `${import.meta.env.BASE_URL}images/greeting-cards/${category.folder}/${design}.png`;

                    return (
                      <article className="product-card" key={design}>
                        <a
                          className="product-card__image"
                          href={imagePath}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${category.name} card design ${design}`}
                        >
                          <img
                            src={imagePath}
                            alt={`${category.name} greeting card design ${design}`}
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                        <div className="product-card__details">
                          <div>
                            <p className="product-card__category">GREETING CARD</p>
                            <h4>{category.name} · {design}</h4>
                            <p className="product-card__description">5 × 7 in.</p>
                          </div>
                          <a
                            className="product-card__arrow"
                            href="#contact"
                            aria-label={`Ask about ${category.name} card ${design}`}
                          >
                            ↗
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="kit-catalog" id="kits">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">MAKE SOMETHING BY HAND</p>
                <h2>DIY kits for your <em>creative side.</em></h2>
              </div>
              <a className="text-link" href="#contact">Ask about a kit <span aria-hidden="true">↗</span></a>
            </div>
            <div className="product-grid">
              {diyKits.map((kit) => (
                <article className="product-card kit-card" key={kit.name}>
                  <div className="kit-card__gallery">
                    {kit.images.map((image, index) => {
                      const imagePath = `${import.meta.env.BASE_URL}images/diy-kits/${image}`;

                      return (
                        <a
                          className={`kit-card__image${index === 0 ? " kit-card__image--featured" : ""}`}
                          href={imagePath}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${kit.name} kit photo ${index + 1}`}
                          key={image}
                        >
                          <img
                            src={imagePath}
                            alt={`${kit.name} DIY card-making kit, photo ${index + 1}`}
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                      );
                    })}
                  </div>
                  <div className="product-card__details">
                    <div>
                      <p className="product-card__category">DIY CARD-MAKING KIT</p>
                      <h4>{kit.name}</h4>
                      <p className="product-card__description">
                        Christmas card-making kit · {kit.images.length} photos
                      </p>
                    </div>
                    <a
                      className="product-card__arrow"
                      href="#contact"
                      aria-label={`Ask about the ${kit.name} DIY kit`}
                    >
                      ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="story section-wrap" id="our-story">
          <span className="story__flower" aria-hidden="true">✿</span>
          <p className="eyebrow">A NOTE FROM US</p>
          <h2>For the joy of<br />making someone’s day.</h2>
          <p>
            Vishly Corner is a cozy little corner for heartfelt cards and
            hands-on creativity. Browse the collection, find a favorite, and
            let a little kindness travel.
          </p>
          <a className="text-link" href="#contact">We’d love to hear from you <span aria-hidden="true">↗</span></a>
        </section>

        <section className="contact-banner" id="contact">
          <div>
            <p className="eyebrow">HAVE A QUESTION OR A CUSTOM IDEA?</p>
            <h2>Let’s make it <em>personal.</em></h2>
          </div>
          <p>Get in touch to ask about a card, a kit, or a little something made just for you.</p>
          <span className="contact-banner__note">Contact details coming soon ♡</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#home">Vishly<span>Corner</span><i aria-hidden="true">.</i></a>
        <p>Thoughtful paper goods, made with love.</p>
        <a href="#home">Back to top ↑</a>
        <small>© {new Date().getFullYear()} Vishly Corner</small>
      </footer>
    </div>
  );
}

export default App;
