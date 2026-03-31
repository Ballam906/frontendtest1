import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "../assets/css/Kezdolap.css";

import pizzarenaDivHatter from "../assets/images/KezdolapHEaderDiv.jpg";
import ASF1_SonkasPizza from "../assets/images/ASF1_SonkasPizza.jpg";
import ASF2_tbonesteak from "../assets/images/ASF2_tbonesteak.jpg";
import ASF3_gordonbleu from "../assets/images/ASF3_gordonbleu.jpg";
import Etterem from "../assets/images/Etterem.jpg";

import SauceImg from "../assets/images/ASF1_SonkasPizza.jpg";
import PizzArenaIMG from "../assets/images/Etterem.jpg";
import PotatoImg from "../assets/images/ASF1_SonkasPizza.jpg";
import HamBunImg from "../assets/images/ASF1_SonkasPizza.jpg";

const testimonials = [
  "A PizzAréna elhozta a Olaszország ízvilágát.",
  "Ez a hely a legjobb pizzákat készíti Miskolcon!",
  "Barátságos kiszolgálás és fantasztikus ízek.",
  "Minden alkalommal lenyűgöz a minőség és a hangulat."
];

export default function Kezdolap() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const [chefSpecials, setChefSpecials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://localhost:7218/api/ChefSpecial/GetAll") // Ellenőrizd az URL-t!
      .then(res => res.json())
      .then(data => {
        // Mivel a JSON-ödnek van egy "result" mezője, azt mentjük el
        setChefSpecials(data.result || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Hiba a séf ajánlatának betöltésekor:", err);
        setLoading(false);
      });
  }, []);

  const [restaurants, setRestaurants] = useState([]);
  const [restaurantsLoading, setRestaurantsLoading] = useState(true);

  useEffect(() => {
    fetch("https://localhost:7218/api/Restaurant/GetAll") 
      .then(res => res.json())
      .then(data => {
        // A JSON-öd alapján a "result" tömbben vannak az adatok
        setRestaurants(data.result || []);
        setRestaurantsLoading(false);
      })
      .catch(err => {
        console.error("Hiba az éttermek betöltésekor:", err);
        setRestaurantsLoading(false);
      });
  }, []);

  const prevSlide = () => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex(prevIndex =>
        prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
      );
      setFade(true);
    }, 200);
  };

  const nextSlide = () => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex(prevIndex =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
      setFade(true);
    }, 200);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section
        id="BevezetoKep"
        className="hero"
        style={{ backgroundImage: `url(${pizzarenaDivHatter})` }}
      >
        <div className="hero__overlay" />
        <div className="hero__content">
          <p className="hero__subtitle">
            Ropogós tészta, válogatott alapanyagok és barátságos hangulat – legyen
            szó egy gyors ebédről vagy egy hosszú, beszélgetős estéről.
          </p>
          <div className="hero__actions">
            <Link to="/rendeles" className="btn btn--primary">
              Rendelés
            </Link>
            <Link to="/etlap" className="btn btn--ghost">
              Böngéssz az étlapon
            </Link>
          </div>
        </div>
      </section>

      <section id="ASefAjanlataSzekcio" className="section section--light">
        <div className="container">
          <h2 className="section__title">A séf ajánlata</h2>
          <p className="section__subtitle">
            Különleges fogások, amiket a séfünk szívből ajánl.
          </p>

          <div className="chef-grid">
            {loading ? (
              <p>Ajánlatok betöltése...</p>
            ) : (
              chefSpecials.map((item) => (
                <article key={item.id} className="card chef-card">
                  <div className="card__image-wrapper">
                    {/* Itt a backendből jövő image_Url-t használjuk */}
                    <img 
                      src={item.product.image_Url || "/placeholder.jpg"} 
                      alt={item.product.name} 
                      className="card__image" 
                    />
                  </div>
                  <div className="card__content">
                    <h3 className="card__title">{item.product.name}</h3>
                    <p className="card__text">
                      {item.product.description}
                    </p>
                    {item.customNote && (
                      <p className="card__meta" style={{fontStyle: 'italic', color: '#e67e22'}}>
                         Megjegyzés: {item.customNote}
                      </p>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="section section--light features-section">
        <div className="container">
          <div className="feature">
            <img src={SauceImg} alt="Sauce" />
            <div className="feature__text">
              <h2>Nem hiszed el, hogy ez a valóság!</h2>
              <p>
                  Pizzáinkat egy éven keresztül kisérleteztünk a tökéletes íz eléréshez. 
              </p>
            </div>
          </div>

          <div className="feature feature--reverse">
            <img src={PizzArenaIMG} alt="PizzArena álma" />
            <div className="feature__text">
              <h2>PIZZARÉNA ÁLMA</h2>
              <p>
                Az álmunk egyszerű, az ország legfinomabb pizzáját hozzuk el nektek.
              </p>
            </div>
          </div>

          <div className="feature">
            <img src={PotatoImg} alt="Dutch Fries" />
            <div className="feature__text">
              <h2>Olasz alapanyagokkal dolgozunk!</h2>
              <p>
                  A legnagyobb minőségben hozzuk el a várt minőséget.
              </p>
            </div>
          </div>

          <div className="feature feature--reverse">
            <img src={HamBunImg} alt="Ham Bun" />
            <div className="feature__text">
              <h2>NEM FOGOD ELHINNI, HOGY LÉTEZIK ILYEN IZVILÁG.</h2>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--light carousel-section">
        <div className="container">
          <h2 className="section__title">Tőletek kaptuk</h2>
          <div className="carousel">
            <div className={`carousel__slide ${fade ? "fade-in" : "fade-out"}`}>
              <p>"{testimonials[currentIndex]}"</p>
            </div>
            <div className="carousel__controls">
              <button className="carousel__prev" onClick={prevSlide}>‹</button>
              <button className="carousel__next" onClick={nextSlide}>›</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark" style={{ backgroundColor: '#1a1a1a', color: '#ffffff', padding: '50px 0' }}>
  <div className="container">
    <h2 className="section__title" style={{ color: '#ffffff' }}>Éttermeink</h2>
    <p className="section__subtitle" style={{ color: '#eeeeee' }}>
      Miskolc több pontján várunk, hogy élőben is átélhesd a Pizzarena hangulatot.
    </p>

    <div className="locations-grid">
      {restaurantsLoading ? (
        <p>Éttermek betöltése...</p>
      ) : (
        restaurants.map((place) => (
          <article key={place.id} className="card location-card">
            <div className="card__image-wrapper">
              {/* Ha az imageUrl "errewew" (vagyis nem valódi link), akkor a beimportált Etterem kép jelenik meg */}
              <img 
                src={place.imageUrl && place.imageUrl.startsWith("http") ? place.imageUrl : Etterem} 
                alt={place.name} 
                className="card__image"
              />
            </div>
            <div className="card__content">
              {/* Megjelenítjük a nevet és a címet is */}
              <h3 className="card__title">{place.name}</h3>
              <p className="card__text" style={{ fontWeight: 'bold', color: '#ffcc00' }}>
                {place.address}
              </p>
              <p className="card__text">
                {place.description}
              </p>
              <p className="card__meta">Nyitva: {place.openingHours}</p>
            </div>
          </article>
        ))
      )}
    </div>
  </div>
</section>

      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <h3>Kapcsolat</h3>
              <p>Email: info@pizzarena.hu</p>
              <p>Telefon: +36 70 123 4567</p>
            </div>
            <div>
              <h3>Nyitvatartás</h3>
              <p>H–V 11:00–23:00</p>
            </div>
            <div>
              <h3>Kövess minket</h3>
              <p>Facebook | Instagram</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}