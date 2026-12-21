import { useEffect, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import Reviews from "./Reviews";
import Faq from "./Faq";
import { images, logo, navLinks, phone, phoneHref, posts, services } from "./data";

/* Horizontal arrow — buttons and section links (matches the design) */
const ArrowRight = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={(size * 10) / 14} viewBox="0 0 14 10" aria-hidden="true">
    <path
      d="M1 5h11M8 1l4 4-4 4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* Diagonal arrow — only for the service circle buttons and outbound social links */
const ArrowUpRight = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M2 10 10 2M4 2h6v6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function AppointmentForm() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <form className="appt" onSubmit={submit}>
      <div className="appt-head">
        <span className="appt-kicker">Fill in your details</span>
        <span className="appt-badge">Free</span>
      </div>
      {sent ? (
        <p className="appt-done">
          Thank you — your request is in. Our team will call you back on the number you shared.
        </p>
      ) : (
        <>
          <label className="field">
            <span>Full name</span>
            <input name="name" type="text" placeholder="Your name" autoComplete="name" required />
          </label>
          <label className="field">
            <span>Email Address</span>
            <input name="email" type="email" placeholder="you@email.com" autoComplete="email" required />
          </label>
          <label className="field">
            <span>Phone Number</span>
            <input name="phone" type="tel" placeholder="+91" autoComplete="tel" required />
          </label>
          <label className="field">
            <span>Message</span>
            <input name="message" type="text" placeholder="What would you like help with?" />
          </label>
          <button className="btn btn--dark btn--full" type="submit">
            Submit
            <ArrowRight />
          </button>
        </>
      )}
    </form>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -24px 0px", threshold: 0.06 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const subscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim()) setJoined(true);
  };

  return (
    <div className="page">
      <header className="nav">
        <div className="wrap nav-inner">
          <a className="logo" href="#top" aria-label="LivFit home">
            <img className="logo-img" src={logo} alt="LivFit" />
          </a>

          <nav className={`nav-links${menu ? " is-open" : ""}`} aria-label="Primary">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setMenu(false)}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <a className="btn btn--lime" href="#appointment">
              Book A Consultation
              <ArrowRight size={12} />
            </a>
            <button
              className={`burger${menu ? " is-open" : ""}`}
              onClick={() => setMenu((m) => !m)}
              aria-label="Toggle menu"
              aria-expanded={menu}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <img
            className="hero-bg"
            src={images.heroBg}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="wrap hero-inner">
            <h1 className="hero-title" data-reveal>
              Lose Upto 10Kgs
              <span>in 3 Months</span>
            </h1>

            <div className="hero-foot" data-reveal style={{ "--d": "90ms" } as CSSProperties}>
              <p className="hero-lede">
                Losing up to 10kg in just 3 months is a realistic and achievable goal with the right
                guidance and consistency. Our program focuses on healthy, sustainable weight loss through
                balanced nutrition, simple workout routines, and lifestyle habits you can maintain
                long-term.
              </p>
              <div className="hero-actions">
                <a className="btn btn--lime" href="#services">
                  Get Started
                  <ArrowRight />
                </a>
                <a className="phone-link" href={phoneHref}>
                  <span className="phone-dot" aria-hidden="true" />
                  {phone}
                </a>
              </div>
            </div>

            <div className="hero-chips" data-reveal style={{ "--d": "180ms" } as CSSProperties}>
              <span className="chip chip--lime">10+ years of experience</span>
              <span className="chip chip--bone">Personalised diet plans</span>
            </div>
          </div>
        </section>

        <section className="offer" aria-label="Current offer">
          <div className="wrap offer-inner">
            <p className="offer-title">Lose Upto 10Kgs in 3 Months</p>
            <a
              className="offer-link"
              href="https://wa.me/919972035503?text=Hi%20LivFit,%20I%20would%20like%20to%20know%20more%20about%20the%20current%20promotions.%20Please%20share%20details%20and%20offers."
              target="_blank"
              rel="noreferrer"
            >
              <span>Call/WhatsApp +91 99720 35503 to avail offer</span>
              <ArrowRight />
            </a>
          </div>
        </section>

        <section className="sec services" id="services">
          <div className="wrap services-grid">
            <div className="services-intro" data-reveal>
              <h2 className="h2">What Services do LivFit offer</h2>
              <p className="body-copy">
                LivFit isn’t just a nutrition clinic; it’s a lifestyle transformation hub in Bangalore.
                Our experienced dietitians and nutritionists specialise in weight management, diet
                consultation, and offering personalised meal plans that cater to your nutritional needs.
                LivFit experts stands out among dietitians in Bangalore, providing instant appointment
                booking and a range of services, including sports nutrition and medical nutrition therapy.
              </p>
              <a className="text-link" href="#appointment">
                Book A Consultation
                <ArrowRight />
              </a>
            </div>

            <ol className="service-list">
              {services.map((s, i) => {
                const hot = s.name === "Weight Management Nutrition";
                return (
                  <li key={s.name} className={hot ? "service is-hot" : "service"} data-reveal>
                    <span className="service-index">{String(i + 1).padStart(2, "0")}</span>
                    <span className="service-thumb">
                      <img src={s.image} alt="" loading="lazy" />
                    </span>
                    <a className="service-name" href={s.href} target="_blank" rel="noreferrer">
                      {s.name}
                    </a>
                    <a
                      className="service-go"
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${s.name}`}
                    >
                      <ArrowUpRight size={12} />
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="sec about" id="about">
          <div className="wrap about-grid">
            <div className="about-copy" data-reveal>
              <h2 className="h2 h2--light">Who we are</h2>
              <p className="body-copy body-copy--light">
                With more than 10 years of experience, our dietitians in Bangalore and top nutritionists
                have worked with top institutions. LivFit is committed to helping you live a healthy life
                through customised diets based on your medical history, lifestyle, and nutrition
                requirements. We believe in promoting good nutrition for healthier lives, focusing on
                well-being rather than restrictive diets. When it comes to your health and well-being,
                choosing one of our nutritionists in Bangalore is essential.
              </p>
              <a className="btn btn--lime" href="https://livfit.today/about-us/" target="_blank" rel="noreferrer">
                Know More
                <ArrowRight />
              </a>
            </div>

            <div className="about-media" data-reveal style={{ "--d": "120ms" } as CSSProperties}>
              <img
                className="about-photo"
                src={images.meals}
                alt="Two people preparing a fresh, balanced meal together"
                loading="lazy"
              />
              <div className="stats">
                <div className="stat">
                  <span className="stat-num">0%</span>
                  <span className="stat-label">Weight loss plans</span>
                </div>
                <div className="stat">
                  <span className="stat-num">0%</span>
                  <span className="stat-label">Healthy detox</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mosaic" aria-label="Nutrition moments">
          <div className="wrap mosaic-grid">
            <figure className="mosaic-item mosaic-item--tall" data-reveal>
              <img src={images.fitness} alt="Two friends balancing healthy eating with an active life" loading="lazy" />
              <figcaption>
                <span className="mosaic-dot" aria-hidden="true" />
                Fitness Nutrition
              </figcaption>
            </figure>
            <figure className="mosaic-item" data-reveal style={{ "--d": "90ms" } as CSSProperties}>
              <img src={images.pregnancy} alt="A pregnant woman drinking water" loading="lazy" />
              <figcaption>
                <span className="mosaic-dot" aria-hidden="true" />
                Pregnancy Nutrition
              </figcaption>
            </figure>
            <figure className="mosaic-item mosaic-item--short" data-reveal style={{ "--d": "180ms" } as CSSProperties}>
              <img src={images.kids} alt="Children baking together in a kitchen" loading="lazy" />
              <figcaption>
                <span className="mosaic-dot" aria-hidden="true" />
                Kids Nutrition
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="sec help">
          <div className="wrap">
            <div className="help-head" data-reveal>
              <h2 className="h2">How Can We Help?</h2>
            </div>

            <div className="help-grid">
              <article className="help-card" data-reveal>
                <span className="help-num">01</span>
                <h3>Improving Eating Habits</h3>
                <p>
                  Unhealthy eating habits can have a significant impact on your health. Our dieticians in
                  Bangalore can help you identify and address unhealthy eating habits to improve your
                  overall well-being. We can provide you with strategies to overcome emotional eating, binge
                  eating, and other unhealthy behaviours, allowing you to develop a healthier relationship
                  with food.
                </p>
              </article>

              <article className="help-card help-card--offset" data-reveal style={{ "--d": "110ms" } as CSSProperties}>
                <span className="help-num">02</span>
                <h3>Providing a Balanced Diet</h3>
                <p>
                  A balanced diet is crucial for optimal health. Our celebrity dietitians in Mumbai can
                  guide you towards achieving a well-balanced diet that includes all the essential nutrients
                  your body needs. We will help you understand the importance of each food group and provide
                  you with meal plans that are nutritious, delicious, and easy to follow.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="choose" id="contact">
          <div className="wrap choose-grid">
            <div data-reveal>
              <h2 className="h2 choose-title">
                Choose LivFit <span>— Because Healthy Living is Eating Right!</span>
              </h2>
              <p className="choose-sub">
                Book an appointment now and embark on a journey to a healthier, happier you.
              </p>
            </div>

            <form className="choose-form" onSubmit={subscribe} data-reveal>
              {joined ? (
                <p className="choose-done">Thanks — we’ll be in touch about your appointment.</p>
              ) : (
                <>
                  <label className="choose-field">
                    <span className="sr-only">Email address</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      required
                    />
                  </label>
                  <button className="btn btn--dark" type="submit">
                    Send
                    <ArrowRight />
                  </button>
                </>
              )}
            </form>
          </div>
        </section>

        <section className="sec blog" id="blog">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <div>
                <h2 className="h2">Read our articles to learn about healthy nutrition</h2>
              </div>
              <a className="text-link" href="https://livfit.today/blogs/" target="_blank" rel="noreferrer">
                All articles
                <ArrowRight />
              </a>
            </div>

            <div className="blog-grid">
              {posts.map((p, i) => (
                <a
                  className="post"
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  key={p.title}
                  data-reveal
                  style={{ "--d": `${i * 70}ms` } as CSSProperties}
                >
                  <span className="post-media">
                    <img src={p.image} alt="" loading="lazy" />
                    <span className="post-tag">Blog</span>
                  </span>
                  <span className="post-meta">
                    {p.date} <span aria-hidden="true">·</span> 0 Comments
                  </span>
                  <span className="post-title">{p.title}</span>
                  <span className="post-more">
                    Read article
                    <ArrowRight size={12} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <Reviews />

        <section className="sec consult">
          <div className="wrap">
            <div className="consult-band" data-reveal>
              <div>
                <h2 className="h2 h2--light">Schedule Your Free Consultation</h2>
              </div>
              <div className="consult-actions">
                <a className="btn btn--ghost" href={phoneHref}>
                  Call +91 997 203 5503
                </a>
                <a className="btn btn--lime" href="#appointment">
                  Book Now
                  <ArrowRight />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="sec appointment" id="appointment">
          <div className="wrap appt-grid">
            <div className="appt-copy" data-reveal>
              <h2 className="h2 h2--light">Request Appointment</h2>
              <p>
                Tell us a little about yourself and we’ll call you back to arrange your free consultation
                with one of our dietitians.
              </p>
              <div className="appt-contact">
                <span>Call / WhatsApp</span>
                <a href={phoneHref}>{phone}</a>
              </div>
            </div>

            <div data-reveal style={{ "--d": "120ms" } as CSSProperties}>
              <AppointmentForm />
            </div>
          </div>
        </section>

        <Faq />
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-brand">
              <a className="logo logo--light" href="#top">
                <img className="logo-img" src={logo} alt="LivFit" />
              </a>
              <p>
                LivFit isn’t just a nutrition clinic; it’s a lifestyle transformation hub in Bangalore.
              </p>
              <a className="btn btn--lime" href="#appointment">
                Book A Consultation
                <ArrowRight />
              </a>
            </div>

            <div className="footer-cols">
              <div>
                <h3>Pages</h3>
                {navLinks.map((l) => (
                  <a key={l.label} href={l.href}>
                    {l.label}
                  </a>
                ))}
              </div>
              <div>
                <h3>Follow</h3>
                <a href="https://www.facebook.com/LivFit.StartLiving/" target="_blank" rel="noreferrer">
                  Facebook <ArrowUpRight size={11} />
                </a>
                <a
                  href="https://www.youtube.com/watch?v=KJVQwu932Jc"
                  target="_blank"
                  rel="noreferrer"
                >
                  Youtube <ArrowUpRight size={11} />
                </a>
              </div>
              <div>
                <h3>Call / WhatsApp</h3>
                <a className="footer-phone" href={phoneHref}>
                  {phone}
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© LivFit 2024. All rights reserved.</span>
            <a className="to-top" href="#top">
              Scroll to top
              <span className="to-top-btn" aria-hidden="true">
                <svg width="10" height="12" viewBox="0 0 10 12">
                  <path
                    d="M5 11V1M1 5l4-4 4 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>
        </div>

        <div className="footer-word" aria-hidden="true">
          LivFit
        </div>
      </footer>
    </div>
  );
}
