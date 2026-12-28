import { useRef, useState } from "react"
import "./Home.scss"
import vegoLogo from "../../assets/vego_logo.png"

const destinations = [
  {
    name: "Kerala",
    detail: "Backwaters, beaches & green hills",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1100&q=85",
  },
  {
    name: "Kashmir",
    detail: "Mountain air & houseboat mornings",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1100&q=85",
  },
  {
    name: "Rajasthan",
    detail: "Fort cities & desert sunsets",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1100&q=85",
  },
  {
    name: "Goa",
    detail: "Easy beach days, your way",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1100&q=85",
  },
    {
    name: "Goa",
    detail: "Easy beach days, your way",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1100&q=85",
  },
    {
    name: "Goa",
    detail: "Easy beach days, your way",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1100&q=85",
  },
  
]

const steps = [
  ["01", "Submit an enquiry", "Tell us where you want to go and what you need."],
  ["02", "Our team contacts you", "We’ll learn a little more and talk through options."],
  ["03", "Confirm your booking", "Review the plan together before confirming."],
  ["04", "Enjoy your trip", "Your journey begins. We’ll help you get ready."],
]

const galleryImages = [
  {
    alt: "Colourful boats resting on a tropical shoreline",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85",
  },
  {
    alt: "Mountain valley beneath a clear sky",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
  },
  {
    alt: "Warm evening light over an old city",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85",
  },
  {
    alt: "Palm trees beside calm blue water",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=85",
  },
]

const testimonials = [
  {
    quote:
      "Everything felt thoughtfully planned, but we still had the freedom to explore at our own pace.",
    name: "A Vego traveller",
    trip: "Family holiday",
  },
  {
    quote:
      "The team made the whole process feel simple, from the first conversation to getting ready to go.",
    name: "A Vego traveller",
    trip: "A first trip to Kerala",
  },
  {
    quote:
      "We came home with the kind of memories that make you start planning the next trip.",
    name: "A Vego traveller",
    trip: "A long weekend away",
  },
]

function ArrowIcon({ diagonal = false }) {
  return diagonal ? (
    <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ) : (
    <svg aria-hidden="true" fill="none" viewBox="0 0 20 12">
      <path
        d="M1 6h17m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function Home() {
  const [submitted, setSubmitted] = useState(false)
  const heroDestinationsRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  function scrollHeroDestinations(direction) {
    heroDestinationsRef.current?.scrollBy({
      left: direction * 270,
      behavior: "smooth",
    })
  }

  return (
    <main>
    

      <section aria-labelledby="hero-title" className="hero" id="home">
        <img
          alt=""
          aria-hidden="true"
          className="hero__background"
          fetchPriority="high"
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2400&q=90"
        />
        <div className="hero__overlay" />
        <div className="hero__timeline" aria-hidden="true">
          <span className="hero__timeline-dot hero__timeline-dot--active" />
          <span className="hero__timeline-dot" />
          <span className="hero__timeline-dot" />
          <span className="hero__timeline-dot" />
          <span className="hero__timeline-count">01 / 04</span>
        </div>
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span />
            A VEGO COLLECTION
          </p>
          <h1 id="hero-title">
            <span>WONDERS</span>
            <span className="hero__title-second">
              <em>of the</em> WORLD
            </span>
          </h1>
          <p className="hero__description">
            Curated journeys to unforgettable places, planned around the way
            you want to travel.
          </p>
          <a className="button button--hero" href="#booking">
            Plan your trip <ArrowIcon />
          </a>
        </div>

        <div
          aria-label="Featured destinations"
          className="hero__destinations"
          ref={heroDestinationsRef}
          role="region"
        >
          {destinations.map((destination, index) => (
            <a
              className="hero-place"
              href="#booking"
              key={destination.name}
              style={{ "--place-image": `url("${destination.image}")` }}
            >
              <span className="hero-place__label">
                <span>{destination.name}</span>
                <span className="hero-place__dots" aria-hidden="true">
                  • • • •
                </span>
              </span>
              <span className="hero-place__image-wrap">
                <img
                  alt=""
                  className="hero-place__image"
                  loading={index > 1 ? "lazy" : "eager"}
                  src={destination.image}
                />
                <span className="hero-place__bookmark" aria-hidden="true">
                  ☆
                </span>
                <span className="hero-place__details">
                  <small>VEGO PICKS · 0{index + 1}</small>
                  <strong>{destination.name}</strong>
                  <span>{destination.detail}</span>
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className="hero__controls">
          <button
            aria-label="Previous destinations"
            className="hero__control"
            onClick={() => scrollHeroDestinations(-1)}
            type="button"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            aria-label="Next destinations"
            className="hero__control"
            onClick={() => scrollHeroDestinations(1)}
            type="button"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
        <div className="hero__progress" aria-hidden="true">
          <span>01</span>
          <span />
          <span>04</span>
        </div>
        <div className="hero__location" aria-hidden="true">
          VEGO HOLIDAY &amp; TRAVEL SERVICES
        </div>
        <a
          className="hero__scroll"
          href="#about"
          aria-label="Scroll to About Vego"
        >
          <span>SCROLL TO EXPLORE</span>
          <span aria-hidden="true">↓</span>
        </a>
      </section>

    <div class="abt_parent parent">
        <div class="abt_cont cont">
<section aria-labelledby="about-title" className=" section-wrap" id="about">
        <div className="section-kicker">
          <span>01</span>
          <span>ABOUT VIGO</span>
        </div>
        <div className="about__content">
          <h2 id="about-title">
            The best trips feel
            <br />
            <em>like they were made for you.</em>
          </h2>
          <div className="about__copy">
            <p>
              At Vego Holiday &amp; Travel Services, we believe travel should
              feel exciting from the very first plan. We listen to what you
              want, help with the arrangements and make it easier to look
              forward to going.
            </p>
            <a className="text-link" href="#how-it-works">
              Get to know how we work <ArrowIcon diagonal />
            </a>
          </div>
        </div>
        <div className="about__facts">
          <span>FLIGHTS</span>
          <i />
          <span>HOTELS</span>
          <i />
          <span>VISAS</span>
          <i />
          <span>TRAVEL INSURANCE</span>
          <i />
          <span>TRIP PLANNING</span>
        </div>
      </section>
        </div>
    </div>

    <div class="destination_parent parent">
        <div class="destination_cont cont">
              <section
        aria-labelledby="destinations-title"
        className="destinations section-wrap"
        id="destinations"
      >
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              <span>02</span>
              <span>POPULAR DESTINATIONS</span>
            </div>
            <h2 id="destinations-title">
              Where to <em>next?</em>
            </h2>
          </div>
          <p>
            A little inspiration for your next escape. Tell us what you love
            and we&apos;ll help you find your place.
          </p>
        </div>
        <div className="destination-grid">
          {destinations.map((destination) => (
            <a
              className="destination-card"
              href="#booking"
              key={destination.name}
              style={{ "--destination-image": `url("${destination.image}")` }}
            >
              <span className="destination-card__content">
                <small>{destination.detail}</small>
                <strong>{destination.name}</strong>
              </span>
              <span className="destination-card__action">
                Explore <ArrowIcon diagonal />
              </span>
            </a>
          ))}
        </div>
      </section>
        </div>
    </div>



      <section
        aria-labelledby="why-title"
        className="why section-wrap parent"
        id="why-vego"
      >
        <div className="why__content cont">
          <h2 id="why-title">
            Why Thousands of Travelers Choose
            <br />
            <em>VEGO</em> for Their Philippine Adventures
          </h2>
          <p className="why__intro">
            Every itinerary is crafted around you, with local knowledge and
            dependable support from the first idea to the return flight.
          </p>

          <div className="why__social" aria-label="Follow Vego">
            <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9c0-.7.3-1 1-1Z" fill="currentColor" />
              </svg>
            </a>
            <a href="https://x.com/" aria-label="X" target="_blank" rel="noreferrer">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M5 4h4l3.6 5.2L17 4h2l-5.5 6.7L20 20h-4l-4.2-6-4.9 6H5l6.2-7.4L5 4Zm3 2 8.2 12H14L7 6h1Z" fill="currentColor" />
              </svg>
            </a>
          </div>

          <div className="why__stats">
            <article>
              <span className="why__stat-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="m8.5 12 2.2 2.2 4.8-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <strong>Personalized</strong>
              <small>Trips for every traveler</small>
            </article>
            <article>
              <span className="why__stat-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M4.5 12h15M12 4.5c2.2 2.2 3.2 4.7 3.2 7.5S14.2 17.3 12 19.5C9.8 17.3 8.8 14.8 8.8 12S9.8 6.7 12 4.5Z" fill="none" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              </span>
              <strong>Local Experts</strong>
              <small>Authentic experiences</small>
            </article>
            <article>
              <span className="why__stat-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M7.5 14.5V10a4.5 4.5 0 0 1 9 0v4.5M7.5 13.5H6v4h3v-4H7.5Zm9 0H18v4h-3v-4h1.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <strong>Always Available</strong>
              <small>Support throughout</small>
            </article>
          </div>
        </div>

        <div className="why__features" aria-label="Vego benefits">
          <article className="why-card why-card--expertise">
            <span className="why-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M7 5V3m10 2V3M7 9h10M7 13h4m3 0h3M7 16h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <h3>Local Expertise</h3>
              <p>Insider knowledge of the Philippines&apos; best destinations and hidden gems.</p>
            </div>
          </article>
          <article className="why-card why-card--booking">
            <span className="why-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="4" y="5" width="16" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M8 3v4m8-4v4M4 9h16m-12 4h3m2 0h3m-8 3h3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <h3>All-in-One Booking</h3>
              <p>Flights, accommodations, and activities in one seamless experience.</p>
            </div>
          </article>
          <article className="why-card why-card--support">
            <span className="why-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13v5a2 2 0 0 0 2 2h3v-7H4Zm16 0v5a2 2 0 0 1-2 2h-3v-7h5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <h3>24/7 Support</h3>
              <p>Dedicated help whenever you need it, wherever your journey takes you.</p>
            </div>
          </article>
        </div>
      </section>

      <section
        aria-labelledby="steps-title"
        className="how-it-works parent"
        id="how-it-works"
      >
        <div className="section-wrap cont">
          <div className="section-kicker section-kicker--light">
            <span>04</span>
            <span>HOW IT WORKS</span>
          </div>
          <div className="how-it-works__heading">
            <h2 id="steps-title">
              Four simple steps.
              <br />
              <em>One lovely trip.</em>
            </h2>
            <p>
              From your first enquiry to the moment you set off, we&apos;ll help
              make the journey feel easy.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map(([number, title, description]) => (
              <article className="step-card" key={number}>
                <span className="step-card__number">{number}</span>
                <span className="step-card__line" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <a className="button button--light" href="#booking">
            Start with an enquiry <ArrowIcon />
          </a>
        </div>
      </section>

   <section class="test_parent parent">
       <section
        aria-labelledby="testimonials-title"
        className="testimonials section-wrap cont"
        id="testimonials"
      >
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              <span>05</span>
              <span>CUSTOMER TESTIMONIALS</span>
            </div>
            <h2 id="testimonials-title">
              Notes from <em>the road.</em>
            </h2>
          </div>
          <p className="testimonial-note">
            Sample reviews — replace with real traveller feedback
          </p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial, index) => (
            <figure className="testimonial-card" key={testimonial.trip}>
              <span className="testimonial-card__quote" aria-hidden="true">
                “
              </span>
              <blockquote>{testimonial.quote}</blockquote>
              <figcaption>
                <span className="testimonial-card__avatar">
                  {index === 0 ? "V" : index === 1 ? "T" : "J"}
                </span>
                <span>
                  <strong>{testimonial.name}</strong>
                  <small>{testimonial.trip}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
   </section>

   <section class="gallery_parent parent">

   <section aria-labelledby="gallery-title cont" className="gallery" id="gallery">
        <div className="section-wrap gallery__heading">
          <div className="section-kicker">
            <span>06</span>
            <span>THE TRAVEL GALLERY</span>
          </div>
          <h2 id="gallery-title">
            A glimpse of <em>elsewhere.</em>
          </h2>
          <p>Save a little inspiration for the trip you haven&apos;t planned yet.</p>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((item) => (
            <img alt={item.alt} key={item.image} src={item.image} loading="lazy" />
          ))}
        </div>
      </section>
   </section>

   

      <section
        aria-labelledby="booking-title"
        className="booking section-wrap"
        id="booking"
      >
        <div className="booking__intro">
          <div className="section-kicker">
            <span>07</span>
            <span>CONTACT &amp; BOOKING ENQUIRY</span>
          </div>
          <h2 id="booking-title">
            Let&apos;s get
            <br />
            you <em>going.</em>
          </h2>
          <p>
            Share a few details and our team can get in touch to help you plan
            your next trip.
          </p>
          <a
            className="whatsapp-link"
            href="https://wa.me/?text=Hi%20Vego%2C%20I%27d%20like%20help%20planning%20a%20trip."
            rel="noreferrer"
            target="_blank"
          >
            <span className="whatsapp-link__icon" aria-hidden="true">
              W
            </span>
            Chat with us on WhatsApp <ArrowIcon diagonal />
          </a>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="booking-form__heading">
            <span>YOUR TRIP STARTS HERE</span>
            <span>All fields marked * are required</span>
          </div>
          <div className="booking-form__grid">
            <label className="form-field">
              <span>Full name *</span>
              <input
                autoComplete="name"
                name="fullName"
                placeholder="Your full name"
                required
              />
            </label>
            <label className="form-field">
              <span>Mobile number *</span>
              <input
                autoComplete="tel"
                name="mobile"
                placeholder="+91 00000 00000"
                required
                type="tel"
              />
            </label>
            <label className="form-field">
              <span>Email address *</span>
              <input
                autoComplete="email"
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
            </label>
            <label className="form-field">
              <span>Destination *</span>
              <input
                autoComplete="off"
                name="destination"
                placeholder="Where would you like to go?"
                required
              />
            </label>
            <label className="form-field">
              <span>Travel date *</span>
              <input name="travelDate" required type="date" />
            </label>
            <label className="form-field">
              <span>Number of travellers *</span>
              <select defaultValue="" name="travellers" required>
                <option disabled value="">
                  Select travellers
                </option>
                <option value="1">1 traveller</option>
                <option value="2">2 travellers</option>
                <option value="3-4">3–4 travellers</option>
                <option value="5-8">5–8 travellers</option>
                <option value="9+">9 or more</option>
              </select>
            </label>
            <label className="form-field form-field--message">
              <span>Message</span>
              <textarea
                name="message"
                placeholder="Anything else you'd like us to know?"
                rows="3"
              />
            </label>
          </div>
          <div className="booking-form__footer">
            <p>By submitting, you agree to be contacted about your enquiry.</p>
            <button className="button button--primary" type="submit">
              Submit enquiry <ArrowIcon />
            </button>
          </div>
          {submitted && (
            <p className="form-success" role="status">
              Your details are validated, but this demo form is not connected
              to Vego yet. Add a booking inbox or WhatsApp number to receive
              enquiries.
            </p>
          )}
        </form>
      </section>

      <footer className="site-footer" id="footer">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <a className="footer-logo" href="#home">
              <img src={vegoLogo} alt="Vego Holiday & Travel Services" />
            </a>
            <p>
              Holidays made personal. Let Vego help you plan the details and
              make room for the moments that matter.
            </p>
            <div className="social-links" aria-label="Social media">
              <a href="https://www.instagram.com/" rel="noreferrer" target="_blank">
                Instagram (add profile URL)
              </a>
              <a href="https://www.facebook.com/" rel="noreferrer" target="_blank">
                Facebook (add profile URL)
              </a>
              <a href="https://www.youtube.com/" rel="noreferrer" target="_blank">
                YouTube (add profile URL)
              </a>
            </div>
          </div>
          <div className="site-footer__column">
            <h2>Quick links</h2>
            <a href="#about">About us</a>
            <a href="#destinations">Popular destinations</a>
            <a href="#why-vego">Why choose us</a>
            <a href="#how-it-works">How it works</a>
            <a href="#gallery">Gallery</a>
          </div>
          <div className="site-footer__column">
            <h2>Popular destinations</h2>
            {destinations.map((destination) => (
              <a href="#destinations" key={destination.name}>
                {destination.name}
              </a>
            ))}
            <a href="#destinations">Explore all destinations</a>
          </div>
          <div className="site-footer__column site-footer__contact">
            <h2>Get in touch</h2>
            <a href="#booking">Send a booking enquiry</a>
            <a
              href="https://wa.me/?text=Hi%20Vego%2C%20I%27d%20like%20help%20planning%20a%20trip."
              rel="noreferrer"
              target="_blank"
            >
              WhatsApp (add business number)
            </a>
            <span>Phone: add Vego contact number</span>
            <span>Email: add Vego contact email</span>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Vego Holiday &amp; Travel Services</span>
          <div>
            <a href="#privacy">Privacy Policy (add page URL)</a>
            <a href="#terms">Terms &amp; Conditions (add page URL)</a>
          </div>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  )
}

export default Home
