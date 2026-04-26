import React, { useState } from "react";

type Page =
  | "inicio"
  | "cursos"
  | "nosotros"
  | "metodologia"
  | "precios"
  | "empresas"
  | "faq"
  | "contacto";

export default function App() {
  const [page, setPage] = useState<Page>("inicio");

  return (
    <main style={styles.page}>
      <Header page={page} setPage={setPage} />

      {page === "inicio" && <Home setPage={setPage} />}
      {page === "cursos" && <Courses />}
      {page === "nosotros" && <About />}
      {page === "metodologia" && <Methodology />}
      {page === "precios" && <Prices />}
      {page === "empresas" && <Companies />}
      {page === "faq" && <FAQ />}
      {page === "contacto" && <Contact />}

      <Footer />
    </main>
  );
}

const whatsapp =
  "https://wa.me/5491167209468?text=Hola,%20quiero%20informaci%C3%B3n%20sobre%20Skillear";

function Header({
  page,
  setPage,
}: {
  page: Page;
  setPage: React.Dispatch<React.SetStateAction<Page>>;
}) {
  return (
    <header style={styles.header}>
      <button onClick={() => setPage("inicio")} style={styles.logoButton}>
        <div style={styles.logoCircle}>S</div>
        <strong style={styles.logoText}>Skillear</strong>
      </button>

      <nav style={styles.nav}>
        <NavButton label="Inicio" active={page === "inicio"} onClick={() => setPage("inicio")} />
        <NavButton label="Cursos" active={page === "cursos"} onClick={() => setPage("cursos")} />
        <NavButton label="Nosotros" active={page === "nosotros"} onClick={() => setPage("nosotros")} />
        <NavButton label="Metodología" active={page === "metodologia"} onClick={() => setPage("metodologia")} />
        <NavButton label="Precios" active={page === "precios"} onClick={() => setPage("precios")} />
        <NavButton label="Empresas" active={page === "empresas"} onClick={() => setPage("empresas")} />
        <NavButton label="FAQ" active={page === "faq"} onClick={() => setPage("faq")} />
        <button style={styles.navButton} onClick={() => setPage("contacto")}>
          Quiero info
        </button>
      </nav>
    </header>
  );
}

function NavButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        ...styles.navLink,
        opacity: active ? 1 : 0.78,
        color: active ? "#FFFFFF" : "#CBD5E1",
        borderBottom: active ? "2px solid #FF5E3A" : "2px solid transparent",
      }}
    >
      {label}
    </button>
  );
}

function Home({ setPage }: { setPage: React.Dispatch<React.SetStateAction<Page>> }) {
  return (
    <>
      <section style={styles.hero}>
        <div style={styles.heroText}>
          <span style={styles.badge}>Academia virtual para empleabilidad joven</span>

          <h1 style={styles.h1}>
            Aprendé habilidades reales para conseguir tu primer trabajo.
          </h1>

          <p style={styles.heroP}>
            Skillear entrena jóvenes con cursos prácticos, simulaciones reales y herramientas concretas para entrar al mundo laboral con más seguridad.
          </p>

          <div style={styles.heroActions}>
            <a href={whatsapp} style={styles.primaryButton}>
              Quiero empezar
            </a>

            <button onClick={() => setPage("cursos")} style={styles.secondaryButton}>
              Ver cursos
            </button>
          </div>

          <div style={styles.statsRow}>
            <Stat number="100%" text="online" />
            <Stat number="12 h" text="formación inicial" />
            <Stat number="2" text="clases en vivo" />
          </div>
        </div>

        <div style={styles.heroCard}>
          <p style={styles.blueText}>Curso destacado</p>
          <h2 style={styles.h2}>Ventas desde Cero</h2>
          <p style={styles.text}>
            Aprendé a comunicar, detectar necesidades, manejar objeciones y cerrar oportunidades reales.
          </p>

          <ul style={styles.list}>
            <li>✔ 4 módulos grabados</li>
            <li>✔ 2 clases en vivo</li>
            <li>✔ Scripts de venta</li>
            <li>✔ Certificado Skillear</li>
          </ul>

          <div style={styles.priceBox}>
            <small>Precio lanzamiento</small>
            <strong style={styles.price}>ARS 24.900</strong>
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.grid3}>
          <Card
            title="El problema"
            text="Muchos jóvenes quieren trabajar, pero no saben por dónde empezar ni qué habilidades necesita realmente una empresa."
          />
          <Card
            title="La oportunidad"
            text="El mercado necesita actitud, comunicación, criterio, herramientas digitales y ganas de aprender."
          />
          <Card
            title="La solución"
            text="Skillear conecta formación práctica con oportunidades reales de crecimiento laboral."
          />
        </div>
      </section>
    </>
  );
}

function Courses() {
  return (
    <section id="cursos" style={styles.whiteSection}>
      <SectionTitle
        title="Cursos diseñados para el trabajo real"
        subtitle="Empezamos con ventas como curso MVP y luego ampliamos hacia finanzas, logística, administración y herramientas digitales."
      />

      <div style={styles.grid3}>
        <Card title="Ventas desde Cero" text="Proceso comercial, objeciones, WhatsApp, Instagram y simulaciones reales." />
        <Card title="Finanzas para jóvenes" text="Costos, flujo de caja, presupuesto y finanzas personales." />
        <Card title="Logística y operaciones" text="Stock, distribución, pedidos y Excel aplicado." />
        <Card title="Administración básica" text="Facturación, procesos, organización y documentos comerciales." />
        <Card title="Excel y herramientas digitales" text="Planillas, dashboards, productividad e IA aplicada." />
        <Card title="Empleabilidad" text="CV, LinkedIn, entrevistas y comunicación profesional." />
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <section id="nosotros" style={styles.section}>
        <div style={styles.twoCols}>
          <div>
            <p style={styles.blueText}>Quiénes somos</p>
            <h2 style={styles.h2}>
              Una academia creada para cerrar la brecha entre estudiar y trabajar.
            </h2>
            <p style={styles.text}>
              Skillear nace para ayudar a jóvenes a desarrollar habilidades prácticas, actuales y aplicables. Creemos que el talento existe, pero muchas veces necesita guía, práctica y oportunidades concretas.
            </p>
          </div>

          <div style={styles.darkBox}>
            <h3>Nuestra esencia</h3>
            <p>
              No enseñamos teoría desconectada. Entrenamos habilidades para resolver situaciones reales: vender, comunicar, organizar, usar herramientas y tomar mejores decisiones.
            </p>
          </div>
        </div>
      </section>

      <section style={styles.whiteSection}>
        <div style={styles.grid2}>
          <Card
            title="Misión"
            text="Formar jóvenes en habilidades prácticas que el mundo laboral necesita hoy, convirtiendo potencial en talento real."
          />
          <Card
            title="Visión"
            text="Ser una academia virtual referente en Latinoamérica por impulsar la empleabilidad joven."
          />
        </div>

        <div style={{ maxWidth: 1180, margin: "40px auto 0" }}>
          <h2 style={styles.h2}>Valores</h2>
          <div style={styles.grid4}>
            <Card title="Acceso" text="La educación práctica debe estar al alcance de más jóvenes." />
            <Card title="Práctica" text="Aprender haciendo, con casos y situaciones reales." />
            <Card title="Innovación" text="Herramientas digitales y metodologías actuales." />
            <Card title="Impacto" text="Transformar trayectorias y abrir oportunidades." />
          </div>
        </div>
      </section>
    </>
  );
}

function Methodology() {
  return (
    <section style={styles.section}>
      <SectionTitle
        title="Cómo se aprende en Skillear"
        subtitle="Nuestro modelo combina contenido grabado, clases en vivo, práctica guiada y recursos aplicables."
      />

      <div style={styles.grid4}>
        <Card title="1. Aprendés" text="Módulos claros, directos y aplicados al trabajo real." />
        <Card title="2. Practicás" text="Ejercicios, casos reales y simulaciones guiadas." />
        <Card title="3. Recibís feedback" text="Clases en vivo con corrección y acompañamiento." />
        <Card title="4. Aplicás" text="Herramientas listas para entrevistas, ventas y trabajo." />
      </div>
    </section>
  );
}

function Prices() {
  return (
    <section id="precios" style={styles.darkSection}>
      <SectionTitle
        light
        title="Precios"
        subtitle="Precio de lanzamiento para la primera cohorte del curso de ventas."
      />

      <div style={styles.grid3}>
        <Price title="Curso grabado" price="ARS 14.900" />
        <Price title="Curso + vivo" price="ARS 24.900" featured />
        <Price title="Premium" price="ARS 49.900" />
      </div>
    </section>
  );
}

function Companies() {
  return (
    <section style={styles.whiteSection}>
      <div style={styles.twoCols}>
        <div>
          <p style={styles.blueText}>Para empresas</p>
          <h2 style={styles.h2}>
            Un semillero de talento joven preparado para trabajar.
          </h2>
          <p style={styles.text}>
            Skillear ayuda a organizaciones a identificar jóvenes con actitud, habilidades prácticas y preparación inicial para posiciones junior, comerciales, administrativas y operativas.
          </p>
        </div>

        <div>
          <Card title="Acceso a talento" text="Perfiles jóvenes formados en habilidades prácticas." />
          <Card title="Capacitación inicial" text="Programas para equipos junior o nuevos ingresos." />
          <Card title="Impacto social" text="Participación en una comunidad que impulsa empleabilidad." />
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section style={styles.section}>
      <SectionTitle
        title="Preguntas frecuentes"
        subtitle="Respuestas simples para alumnos, familias y empresas."
      />

      <Card title="¿Necesito experiencia previa?" text="No. El curso inicial está pensado para personas que empiezan desde cero." />
      <Card title="¿Las clases son online?" text="Sí. Hay módulos grabados y encuentros en vivo para practicar y recibir feedback." />
      <Card title="¿Entregan certificado?" text="Sí. Al completar las actividades principales, recibís certificado Skillear." />
      <Card title="¿Me garantizan trabajo?" text="No prometemos empleo automático. Formamos habilidades reales y conectamos oportunidades, pero el resultado depende también del desempeño del alumno y del mercado." />
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" style={styles.contact}>
      <h2 style={styles.h2}>Empezá a skillear tu futuro</h2>
      <p style={styles.text}>
        Escribinos por WhatsApp para recibir información sobre la primera cohorte.
      </p>

      <a href={whatsapp} style={styles.primaryButton}>
        Hablar por WhatsApp
      </a>

      <p style={{ ...styles.text, fontSize: 14, marginTop: 20 }}>
        Reemplazá el número de WhatsApp en el código antes de compartir la web.
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <strong>Skillear</strong>
      <p>Aprendé. Practicá. Crecé.</p>
    </footer>
  );
}

function SectionTitle({
  title,
  subtitle,
  light = false,
}: {
  title: string;
  subtitle: string;
  light?: boolean;
}) {
  return (
    <div style={{ maxWidth: 850, marginBottom: 40 }}>
      <h2 style={{ ...styles.h2, color: light ? "white" : "#111827" }}>{title}</h2>
      <p style={{ ...styles.text, color: light ? "#CBD5E1" : "#4B5563" }}>{subtitle}</p>
    </div>
  );
}

function Card({ title, text }: { title: string; text: string }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>{title}</h3>
      <p style={styles.text}>{text}</p>
    </div>
  );
}

function Price({
  title,
  price,
  featured = false,
}: {
  title: string;
  price: string;
  featured?: boolean;
}) {
  return (
    <div style={featured ? styles.priceFeatured : styles.priceCard}>
      <h3>{title}</h3>
      <h2>{price}</h2>
      <p>✔ Acceso al curso</p>
      <p>✔ Material descargable</p>
      <p>✔ Certificado</p>
    </div>
  );
}

function Stat({ number, text }: { number: string; text: string }) {
  return (
    <div style={styles.stat}>
      <strong>{number}</strong>
      <span>{text}</span>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    margin: 0,
    fontFamily: "Arial, sans-serif",
    background: "#F5F7FB",
    color: "#111827",
  },

  header: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: "16px 28px",
    background: "#080B1A",
    color: "white",
    borderBottom: "1px solid rgba(255,255,255,.1)",
    overflowX: "auto",
  },

  logoButton: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    background: "transparent",
    border: "none",
    color: "white",
    cursor: "pointer",
  },

  logoCircle: {
    width: 42,
    height: 42,
    borderRadius: "50%",
    background: "linear-gradient(135deg,#0056FF,#7B2CFF,#FF5E3A)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 900,
  },

  logoText: {
    fontSize: 22,
  },

  nav: {
    marginLeft: "auto",
    display: "flex",
    gap: 18,
    alignItems: "center",
    whiteSpace: "nowrap",
  },

  navLink: {
    background: "transparent",
    border: "none",
    color: "white",
    textDecoration: "none",
    cursor: "pointer",
    padding: "8px 0",
    fontSize: 14,
  },

  navButton: {
    background: "white",
    color: "#080B1A",
    padding: "10px 18px",
    borderRadius: 999,
    border: "none",
    fontWeight: 700,
    cursor: "pointer",
  },

  hero: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 50,
    padding: "110px 28px",
    background:
      "radial-gradient(circle at 85% 20%, rgba(0,86,255,.35), transparent 30%), radial-gradient(circle at 15% 80%, rgba(255,94,58,.28), transparent 30%), #080B1A",
    color: "white",
    minHeight: "calc(100vh - 75px)",
    alignItems: "center",
  },

  heroText: {
    maxWidth: 760,
  },

  badge: {
    display: "inline-block",
    border: "1px solid rgba(255,255,255,.2)",
    borderRadius: 999,
    padding: "10px 18px",
    marginBottom: 28,
    color: "#CBD5E1",
  },

  h1: {
    fontSize: 72,
    lineHeight: 1.03,
    margin: "0 0 24px",
    fontWeight: 900,
    letterSpacing: "-2px",
  },

  h2: {
    fontSize: 42,
    lineHeight: 1.15,
    margin: "0 0 18px",
    fontWeight: 900,
    letterSpacing: "-1px",
  },

  heroP: {
    fontSize: 20,
    lineHeight: 1.7,
    color: "#CBD5E1",
    marginBottom: 34,
  },

  heroActions: {
    display: "flex",
    gap: 16,
    flexWrap: "wrap",
    alignItems: "center",
  },

  primaryButton: {
    display: "inline-block",
    background: "linear-gradient(90deg,#0056FF,#FF5E3A)",
    color: "white",
    padding: "16px 28px",
    borderRadius: 999,
    textDecoration: "none",
    fontWeight: 800,
    border: "none",
    cursor: "pointer",
  },

  secondaryButton: {
    display: "inline-block",
    background: "transparent",
    color: "white",
    padding: "16px 28px",
    borderRadius: 999,
    textDecoration: "none",
    fontWeight: 800,
    border: "1px solid rgba(255,255,255,.25)",
    cursor: "pointer",
  },

  statsRow: {
    display: "flex",
    gap: 16,
    flexWrap: "wrap",
    marginTop: 36,
  },

  stat: {
    border: "1px solid rgba(255,255,255,.15)",
    borderRadius: 20,
    padding: "16px 20px",
    background: "rgba(255,255,255,.06)",
    display: "flex",
    flexDirection: "column",
    minWidth: 120,
  },

  heroCard: {
    background: "white",
    color: "#111827",
    padding: 34,
    borderRadius: 32,
    boxShadow: "0 30px 80px rgba(0,0,0,.25)",
    alignSelf: "center",
  },

  blueText: {
    color: "#0056FF",
    fontWeight: 800,
  },

  text: {
    fontSize: 17,
    lineHeight: 1.7,
    color: "#4B5563",
  },

  list: {
    listStyle: "none",
    padding: 0,
    lineHeight: 2.2,
    fontSize: 18,
  },

  priceBox: {
    background: "#F5F7FB",
    padding: 20,
    borderRadius: 20,
    marginTop: 20,
  },

  price: {
    display: "block",
    fontSize: 32,
    marginTop: 5,
  },

  section: {
    padding: "80px 28px",
    maxWidth: 1180,
    margin: "0 auto",
  },

  whiteSection: {
    padding: "80px 28px",
    background: "white",
  },

  darkSection: {
    padding: "80px 28px",
    background: "#080B1A",
    color: "white",
  },

  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 24,
    maxWidth: 1180,
    margin: "0 auto",
  },

  grid4: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 24,
  },

  grid2: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 24,
    maxWidth: 1180,
    margin: "0 auto",
  },

  twoCols: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 40,
    maxWidth: 1180,
    margin: "0 auto",
    alignItems: "center",
  },

  card: {
    background: "white",
    padding: 28,
    borderRadius: 28,
    boxShadow: "0 12px 35px rgba(0,0,0,.07)",
    marginBottom: 16,
  },

  cardTitle: {
    fontSize: 24,
    marginTop: 0,
  },

  darkBox: {
    background: "#080B1A",
    color: "white",
    padding: 36,
    borderRadius: 30,
  },

  priceCard: {
    background: "rgba(255,255,255,.08)",
    padding: 32,
    borderRadius: 28,
    color: "white",
  },

  priceFeatured: {
    background: "white",
    color: "#111827",
    padding: 32,
    borderRadius: 28,
    boxShadow: "0 0 0 4px #FF5E3A",
  },

  contact: {
    padding: "90px 28px",
    textAlign: "center",
    background: "white",
    minHeight: "60vh",
  },

  footer: {
    background: "#080B1A",
    color: "white",
    padding: 32,
    textAlign: "center",
  },
};