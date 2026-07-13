import React from 'react';
import { Link } from 'react-router-dom';
import bg from '../assets/img1.jpeg'
import './Home.css'
const Home = () => {
    return (
        <div className='home' style={{backgroundImage: `url(${bg})`}}>
            <h1>Explore the World</h1>
            <p>Best Tours & Travel packages</p>
            <Link to="/booking">
            <button>Book Now</button>
            
            </Link>
        </div>
    );
};

export default Home;