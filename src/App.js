import logo from './logo.svg';
import './App.css';

function App() {
  // Composant principal
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Modifiez <code>src/App.js</code> et sauvegardez pour recharger.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Apprendre React
        </a>
      </header>
    </div>
  );
}

export default App;
