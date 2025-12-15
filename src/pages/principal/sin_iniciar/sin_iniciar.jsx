import React from "react";
import { useNavigate } from "react-router-dom";
import "./sin_iniciar.css";

const SinIniciar = () => {
  const navigate = useNavigate();

  const goToLogin = () => {
    navigate("/login");
  };

  const goToRegister = () => {
    navigate("/register");
  };

  const goToCompras = () => {
    navigate("/compras");
  };

  return (
    <div style={{width: "100vw", maxWidth: "100%", margin: "0", padding: "0", overflowX: "hidden"}}>
      {/* HEADER */}
      <header className="section1" style={{width: "100vw", maxWidth: "100%"}}>
        <div className="menu-container">
          <div className="menu-button">☰</div>
          <div className="menu-content">
            <button onClick={goToLogin}>Log In</button>
            <button onClick={goToRegister}>Sign Up</button>
          </div>
        </div>

        <img src="/img/logo.png" className="logo" alt="Gym Logo" />

        <div className="center-buttons">
          <button onClick={goToLogin}>Home</button>
          <button onClick={goToLogin}>Our Services</button>
          <button onClick={goToLogin}>Our Plans</button>
          <button onClick={goToLogin}>Contact</button>
        </div>

        <div className="right-buttons">
          <button onClick={goToLogin}>Log In</button>
          <button onClick={goToRegister}>Sign Up</button>
        </div>
      </header>

      {/* SECCIÓN 2 */}
      <section className="section2">
        <br />
        <br />
        <br />
        <h1>Welcome to FitConnet</h1>
        <br />
        <br />
        <img src="/img/Seccion2.png" alt="Gimnasio" />
      </section>

      {/* SECCIÓN 3 - PLANES */}
      <section className="section3">
        <h2>Our Plans</h2>
        <div className="planes-container">
          <div className="plan">
            <img src="/img/plan_1.jpeg" alt="Plan 1" />
            Plan 1 - 1 mes - $50.000
            <button onClick={goToCompras}>Comprar</button>
          </div>
          <div className="plan">
            <img src="/img/plan_2.jpeg" alt="Plan 2" />
            Plan 2 - 6 meses - $275.000
            <button onClick={goToCompras}>Buy</button>
          </div>
          <div className="plan">
            <img src="/img/plan_3.jpeg" alt="Plan 3" />
            Plan 3 - 1 año - $580.000
            <button onClick={goToCompras}>Comprar</button>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4 - SERVICIOS */}
      <section className="section4">
        <h2>Our Services</h2>
        <div className="carousel">
          <div>
            <img src="/img/casa.jpeg" alt="Ejercicio en casa" />
            Home Exercises
            <button onClick={goToLogin}>See more</button>
          </div>
          <div>
            <img src="/img/gym.jpeg" alt="Ejercicio en gym" />
            Gym Exercises
            <button onClick={goToLogin}>See more</button>
          </div>
          <div>
            <img src="/img/calistenia.jpeg" alt="Calistenia" />
            Calisthenics
            <button onClick={goToLogin}>See more</button>
          </div>
        </div>
      </section>

      {/* SECCIÓN 5 - PUBLICACIONES */}
      <section className="section5">
        <h2>User Posts</h2>
        <p>To view user posts, you must:</p>
        <br />
        <button className="login-button" onClick={goToLogin}>
          Log In
        </button>
      </section>

      {/* SECCIÓN 6 */}
      <section className="section6">
        Coming Soon App - Random Information
      </section>

      {/* SECCIÓN 7 - CONTACTO */}
      <section className="section7">
        <h2>Contact</h2>
        <div className="contact-info">
          <p>📧 Correo: contacto@fitconett.com</p>
          <p>📞 Teléfono: +123 456 7890</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="section8">
        <img src="/img/logo.png" className="footer-logo" alt="Footer Logo" />
        <div className="footer-text">
          <div className="schedule-box">
            <ul>
              <li>
                <strong>Business Hours:</strong>
              </li>
              <li>Monday to Friday: 6:00 AM - 10:00 PM</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SinIniciar;
