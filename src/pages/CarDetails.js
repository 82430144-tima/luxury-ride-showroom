import React,{ useState, useEffect } from "react";
import { useParams, Link } from 'react-router-dom';
import carsData from '../data/carsData';
import '../styles/CarDetails.css';

function CarDetails(){
    const { id }= useParams();
    const car = carsData.find(c=> c.id ===parseInt(id));

    const [favorites, setFavorites] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [reviewName, setReviewName] = useState('');
    const [reviewText, setreviewText] = useState('');
    const [reviewStars, setReviewStars] = useState(5);
    const [downPayment, setDownPayment] = useState('');
    const [loanYears, setLoanYears] = useState(3);
    const [monthlyPayment, setmonthlyPayment] = useState(null);
    const [audio, setAudio]=useState(null);

    useEffect(() =>{
        const savedFavs = localStorage.getItem('favorites');
        if(savedFavs) setFavorites(JSON.parse(savedFavs));

        const savedReviews=localStorage.getItem(`reviews_${id}`);
        if(savedReviews) setReviews(JSON.parse(savedReviews));
    },[id] );

    if(! car){
        return(
            <div className="notfound text-center">
                <h3>Car not found!!</h3>
                <Link to="/gallery" className="btn btn-gold mt-3">Back to gallery? </Link>
            </div>
        );
    }

    const isFavorite= favorites.includes(car.id);

    const toggleFavorite =()=>{
        let updated;
        if(isFavorite){
            updated = favorites.filter(f => f!==car.id);
        }else{
            updated=[...favorites,car.id];
        }
        setFavorites(updated);
        localStorage.setItem('favorites',JSON.stringify(updated));
    };

    const calculatePayment =()=>{
        const down =parseFloat(downPayment) || 0;
        const principal=car.price-down;
        if(principal<=0){
            setmonthlyPayment(0);
            return;
        }
        const monthlyRate=0.05/12;
        const numPayments=loanYears*12;
        const payment=(principal*monthlyRate* Math.pow(1+ monthlyRate,numPayments)) / (Math.pow(1+monthlyRate,numPayments)-1);
        setmonthlyPayment(payment.toFixed(2));
    };

    const addReview =() =>{
        if(!reviewName.trim() || !reviewText.trim()) return;
        const newReview={id:Date.now(), name:reviewName, text:reviewText ,stars:reviewStars, date: new Date().toLocaleDateString()};
        const updated = [...reviews,newReview];
        setReviews(updated);
        localStorage.setItem(`reviews_${id}`,JSON.stringify(updated));
        setReviewName('');
        setreviewText('');
        setReviewStars(5);
    };

    const deleteReview=(reviewId)=>{
        const updated=reviews.filter(r =>r.id !== reviewId);
        setReviews (updated);
        localStorage.setItem(`reviews_${id}`,JSON.stringify(updated));
    };


    const playEngineSound = () => {
        const newAudio = new Audio(car.sound);
        setAudio(newAudio);
        newAudio.play();
    };

    const stopEngineSound = () => {
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }
    };

    const renderStars =(count) =>{
        return '⭐'.repeat(count);
    };

    return(
        <div className="car-details-page">
            <div className="container py-5">
                <Link to="/gallery" className="btn btn-outline-gold mb-4">Back to Gallery? </Link>
                <div className="row mb-5">
                    <div className="col-md-6 mb-4">
                        <img src={car.image} alt={car.name} className="details-img"/>
                    </div>
                    <div className="col-md-6">
                        <span className="details-badge">{car.type}</span>
                        <h2 className="details-name">{car.name}</h2>
                        <h4 className="details-price">${car.price.toLocaleString()}</h4>
                        <p className="details-desc">{car.description}</p>

                        <div className="specs-grid">
                            <div className="spec-box">
                                <span className="spec-icon">⚡</span>
                                <span className="spec-value">{car.horsepower} HP</span>
                                <span className="spec-label">Horsepower</span>
                            </div>
                            <div className="spec-box">
                                <span className="spec-icon">🚀</span>
                                <span className="spec-value">{car.acceleration}s</span>
                                <span className="spec-label">0-100 km/h</span>
                            </div>
                            <div className="spec-box">
                                <span className="spec-icon">💨</span>
                                <span className="spec-value">{car.topSpeed} </span>
                                <span className="spec-label">Top Speed km/h</span>
                            </div>
                            <div className="spec-box">
                                <span className="spec-icon">📅</span>
                                <span className="spec-value">{car.year} </span>
                                <span className="spec-label">Year</span>
                            </div>
                        </div>
                        <p className="details-engine mt-3">🔧 Engine: <strong>{car.engine}</strong></p>
                        <p className="details-engine">⚙️ Transmission: <strong>{car.transmission}</strong></p>

                        <div className="action-buttons mt-4">
                            <button className={`btn ${isFavorite ? 'btn-danger' : 'btn-gold'} me-3`} onClick={toggleFavorite}>
                                {isFavorite ? '❤️ Remove Favorite ': '🤍Add to Favorite'}
                            </button>
                            <button className="btn btn-engine" onClick={playEngineSound}>
                                🔊 Start Engine
                            </button>
                            <button className="btn btn-engine" onClick={stopEngineSound}>
                                🔇 Stop Engine
                            </button>
                        </div>
                    </div>
                </div>
                <div className="calculator-section mb-5">
                    <h4 className="section-heading">💰 Monthly Payment Calculator</h4>
                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <label className="calc-label">Car Price</label>
                            <input type="text" className="form-control calc-input" value={`$${car.price.toLocaleString()}`}
                            readOnly/>
                        </div>
                        <div className="col-md-4 mb-3">
                            <label className="calc-label">Down Payment($)</label>
                            <input type="number" className="form-control calc-input"  placeholder="Enter down payment" value={downPayment}
                            onChange={(e)=> setDownPayment(e.target.value)}/>
                        </div>
                        <div className="col-md-4 mb-3">
                            <label className="calc-label">Loan Period(Years)</label>
                            <select className="form-select calc-input" value={loanYears} onChange={(e)=> setLoanYears(parseInt(e.target.value))}>
                                <option value={1}> 1 Year</option>
                                <option value={2}> 2 Years</option>
                                <option value={3}> 3 Years</option>
                                <option value={5}> 5 Years</option>
                                <option value={7}> 7 Years</option>
                            </select>
                        </div>
                    </div>
                    <button className="btn btn-gold" onClick={calculatePayment}>Calculate</button>
                    {monthlyPayment !== null &&( 
                        <div className="calc-result mt-3">
                            <p>Estimated monthly payment: <strong className="gold-text">${monthlyPayment}</strong></p>
                            <small>*Based on 5% annual interest rate</small>
                        </div>
                    )}
                </div>

                <div className="review-section">
                    <h4 className="section-heading">⭐ Customer Reviews</h4>

                    <div className="review-form mb-4">
                        <div className="row">
                            <div className="col-md-4 mb-3">
                                <input type="text" className="form-control review-input" placeholder="Your name" value={reviewName} onChange={(e)=> setReviewName(e.target.value)}/>
                            </div>
                            <div className="col-md-2 mb-3">
                                <select className="form-select review-input" value={reviewStars} onChange={(e)=> setReviewStars(parseInt(e.target.value))}>
                                    <option value={1}>⭐ 1</option>
                                    <option value={2}>⭐ 2</option>
                                    <option value={3}>⭐ 3</option>
                                    <option value={4}>⭐ 4</option>
                                    <option value={5}>⭐ 5</option>
                                </select>
                            </div>
                            <div className="col-md-6 mb-3">
                                <textarea className="form-control review-input" rows="1" placeholder="Write ur review..." value={reviewText} onChange={(e)=> setreviewText(e.target.value)}/>
                            </div>
                        </div>
                        <button className="btn btn-gold" onClick={addReview}>Add review</button>
                    </div>

                    {reviews.length===0? (
                        <p className="no-reviews">No reviews yet. Be the first to review!</p>
                    ):(reviews.map(r=>(
                        <div className="review-card"key={r.id}>
                            <div className="review-header">
                                <strong className="review-author">{r.name}</strong>
                                <span className="review-stars">{renderStars(r.stars)}</span>
                                <span className="review-date">{r.date}</span>
                                <button className="btn-delete-review" onClick={()=>deleteReview(r.id)}>
                                    🗑️
                                </button>
                            </div>
                            <p className="review-text">{r.text}</p>
                        </div>
                    )))}
                </div>
            </div>
        </div>
    );
}


export default CarDetails;