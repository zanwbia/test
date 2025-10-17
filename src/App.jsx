import { Routes, Route } from 'react-router-dom';
import Avatar from "./components/avatar";
import Card from "./components/card";
import Card1 from "./components/Card1";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Login from "./components/login";
import Nav from "./components/Nav";
import Page from "./components/Page";
import Home from './page/Home';

function App() {
  return (
    <>
      <Nav />
  
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Page" element={<Page />} />
          <Route path="/login" element={<Login/>} />
          <Route path="/new-launch" element={<Page />} />
          <Route path="/Card" element={<Card />} />
          <Route path="/Card1" element={<Card1 />} />
          <Route path="/Avatar" element={<Avatar/>}/>
        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default App;
