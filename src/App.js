import logo from './logo.svg';
import './App.css';
import BarcodeGenerator from './components/BarcodeGenerator';
import BarcodeApp from './BarcodeApp';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />

        <BarcodeGenerator />
        <BarcodeApp />
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
