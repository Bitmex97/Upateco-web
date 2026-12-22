const { useState } = React;

const MAP_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1523.4717588454066!2d-65.40313990339563!3d-24.74586166307753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941bc1264c76c971%3A0x5fc7316c3bf2248!2sUPATecO%20-%20Universidad%20Provincial%20de%20Administraci%C3%B3n%2C%20Tecnolog%C3%ADa%20y%20Oficios!5e0!3m2!1ses!2sar!4v1797968001744!5m2!1ses!2sar";

function App() {
  const [verInfo, setVerInfo] = useState(true);

  return (
    <div className="app">
      <header>
        <h1>UPATECO</h1>
        <p>Universidad Provincial de la Administración, Tecnología y Oficios</p>
      </header>

      <main>
        <button
          onClick={() => setVerInfo(!verInfo)}
          style={{
            alignSelf: "flex-start",
            background: "#1e3a5f",
            color: "#fff",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          {verInfo ? "Ocultar información" : "Mostrar información"}
        </button>

        {verInfo && (
          <section className="info">
            <h2>Sobre la universidad</h2>
            <p>
              La UPATECO es la universidad provincial de Salta, creada para brindar
              formación técnica, tecnológica y de oficios de manera gratuita y accesible.
              Cuenta con tecnicaturas y sedes distribuidas en todo el territorio provincial.
            </p>
          </section>
        )}

        <section className="map-card">
          <iframe
            src={MAP_URL}
            title="Ubicación UPATECO Salta"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </section>
      </main>

      <footer>
        <strong>UPATECO</strong> · Salta, Argentina · {new Date().getFullYear()}
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);