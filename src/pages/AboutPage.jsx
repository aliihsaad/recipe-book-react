function AboutPage() {
  return (
    <div style={{ maxWidth: "680px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "8px" }}>
        About Kitchen Book
      </h1>
      <p style={{ color: "#888", marginBottom: "32px" }}>
        A personal recipe manager built with React.
      </p>

      <h2 style={{ fontSize: "18px", marginBottom: "12px" }}>What it does</h2>
      <p style={{ lineHeight: "1.7", marginBottom: "24px" }}>
        Kitchen Book lets you browse your saved recipes, view full details with
        ingredients and instructions, add new recipes via a form, edit existing
        ones, and delete recipes you no longer need.
      </p>

      <h2 style={{ fontSize: "18px", marginBottom: "12px" }}>Tech stack</h2>
      <p style={{ lineHeight: "1.7", marginBottom: "24px" }}>
        Built with React 19, React Router v7, and Vite. No external UI libraries
        — all styles are hand-written CSS.
      </p>

      <h2 style={{ fontSize: "18px", marginBottom: "12px" }}>Built by</h2>
      <p>Ali & Busola — Ironhack Web Dev Bootcamp, Module 2.</p>
    </div>
  );
}

export default AboutPage;
