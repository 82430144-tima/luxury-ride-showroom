import './App.css';
import NavBar from './components/Navbar';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import CarDetails from './pages/CarDetails';
import Compare from './pages/Compare';
import MyGarage from './pages/MyGarage';
import Footer from './components/Footer';
import './styles/Home.css'

import {BrowserRouter as Router , Routes , Route } from 'react-router-dom'; 

function App() {
  return (
      <div className="App">
      <Router>
        <NavBar /> 
        <Routes>
          <Route path ="/" excat Component={Home}/>          
          <Route path ="/gallery" excat Component={Gallery}/>
          <Route path ="/car/:id" excat Component={CarDetails}/>
          <Route path ="/compare" excat Component={Compare}/>
          <Route path ="/mygarage" excat Component={MyGarage}/>
        </Routes>
        <Footer />
        </Router>     
    </div>
  );
}

export default App;
