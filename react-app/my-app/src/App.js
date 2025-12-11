import './App.css';
import welcomeImage from './shruthi.jpg'; // replace with your image name

function App() {
  return (
    <div className="App" style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>
        WELCOME SHRUTHI 
      </h1>
      <img 
        src={welcomeImage} 
        alt="Welcome" 
        style={{ width: '300px', borderRadius: '15px', marginTop: '20px' }} 
      />
    </div>
  );
}

export default App;
