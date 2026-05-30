function AboutPage() {
  return (
    <div style={{ maxWidth: "720px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "8px" }}>
        About Kitchen Book
      </h1>

      <p style={{ lineHeight: "1.7", marginBottom: "24px" }}>
        Kitchen Book is a simple place to save, organize, and revisit your
        favorite recipes. Whether it is a quick weekday meal or something you
        want to cook again later, this app keeps everything easy to find.
      </p>

      <h2 style={{ fontSize: "18px", marginBottom: "12px" }}>
        What you can do
      </h2>
      <p style={{ lineHeight: "1.7", marginBottom: "24px" }}>
        You can browse your recipe collection, open each recipe to see the full
        ingredients and instructions, add new recipes, edit existing ones, mark
        favorites, and remove recipes you no longer need.
      </p>

      <h2 style={{ fontSize: "18px", marginBottom: "12px" }}>
        Why we built it
      </h2>
      <p style={{ lineHeight: "1.7", marginBottom: "24px" }}>
        This project was built to practice React fundamentals like components,
        props, state, forms, conditional rendering, and routing while creating
        something practical and easy to use.
      </p>

      <h2 style={{ fontSize: "18px", marginBottom: "12px" }}>Built by</h2>
      <p style={{ lineHeight: "1.7", marginBottom: "8px" }}>
        Ali & Bousla — Ironhack Web Dev Bootcamp, Module 2.
      </p>
      <p style={{ lineHeight: "1.7" }}>
        <a href="https://github.com/aliihsaad" target="_blank" rel="noreferrer">
          Ali on GitHub
        </a>
        {" | "}
        <a href="https://github.com/beejay321" target="_blank" rel="noreferrer">
          Busola on GitHub
        </a>
      </p>
    </div>
  );
}

export default AboutPage;
