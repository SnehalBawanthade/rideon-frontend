import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import SearchForm from "../components/searchForm";
import Footer from "../components/Footer";
import "../styles/home.css";
import heroImage from "../images/image.png"; 


const Home = () => {
  const navigate = useNavigate();

  const handleSearch = (searchParams) => {
    // Navigate to /rides and pass query parameters
    const query = new URLSearchParams(searchParams).toString();
    navigate(`/rides?${query}`);
  };

  return (
    <>
      <Navbar />

      <section className="hero">
        <h1>Find rides at your convenience</h1>
        <p>Affordable • Reliable • Safe</p>
         <SearchForm onSearch={handleSearch} /> 
        <img src={heroImage} alt="Rides" className="hero-img" />

       
      </section>

      <Footer />
    </>
  );
};

export default Home;
