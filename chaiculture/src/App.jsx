import "./App.css";

const App = () => {
  return (
    <div className="container">
      <div className="card">
        <h1 className="logo">Chai Culture</h1>

        <h2 className="tagline">Brew the Royal Tradition</h2>

        <p className="description">
          Experience the richness of premium instant chai inspired by royal Indian
          households. A blend of heritage, elegance, and authentic taste — coming
          soon to elevate your daily ritual.
        </p>

        <div className="badge">Launching Soon</div>

        <div className="signup">
          <input type="email" placeholder="Enter your email" />
          <button>Notify Me</button>
        </div>

        <div className="socials">
          <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
          <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </div>
  );
};

export default App;
