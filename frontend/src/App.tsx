import './styles/App.css';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      
      <Header />

      <section className="hero">
        <h2>Your Voice Matters</h2>
        <p>Report water outages, electricity issues, crime, and more in your community.</p>
        <button>Report Now</button>
      </section>

      <section className="categories">
        <h3>Report Categories</h3>
        <div className="category-grid">
          <div className="category water">💧 Water Issues</div>
          <div className="category electricity">⚡ Electricity</div>
          <div className="category crime">🚨 Crime</div>
          <div className="category other">📝 Other Concerns</div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default App;
