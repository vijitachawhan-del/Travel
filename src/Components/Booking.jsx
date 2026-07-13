import React , {useState} from 'react';
import './Booking.css'

const Booking = () => {
    const [from, setFrom] = useState({
        name: "",
        destination: "",
        date: "",
    });

    const handleChange = (e) => {
        setFrom({...from, [e.target.name] : e.target.value});
    };
    
    const handleSubmit = (e) => {
        setFrom({...form, [e.target.name] : e.target.value});
        alert("Booking Confirmed!"); 
    };

    return(
        <div className='booking'>
          <h2>Book Your Trip</h2>

          <form onSubmit={handleSubmit}>
            <input type='name' placeholder='Your Name' onChange={handleChange} />
            <input type='destination' placeholder='Destination' onChange={handleChange} />
            <input type='date' placeholder='date' onChange={handleChange} />
            <button type='submit'>Book Now</button>
          </form>
        </div>
    );
};

export default Booking;