import React, { useEffect, useState } from "react";
import {Link} from 'react-router-dom';
import carsData from "../data/carsData";
import '../styles/Gallery.css';

function Gallery(){
    const[search, setSearch]= useState('');
    const[brandFilter, setBrandFilter]= useState('All');
    const[typeFilter, setTypeFilter]= useState('All');
    const[favorites, setFavorites]= useState([]);

    useEffect(()=>{
        const saved=localStorage.getItem('favorites');
        if(saved){
            setFavorites(JSON.parse(saved));
        }
    },[]);

    const toggleFavorite=(id)=>{
        let updated;
        if(favorites.includes(id)){
            updated=favorites.filter(f=> f !==id);
        } else{
            updated=[...favorites,id];
        }
        setFavorites(updated);
        localStorage.setItem('favorites',JSON.stringify(updated));
    };
    
    const brands=['All', ...new Set(carsData.map(c=>c.brand))];
    const types=['All', ...new Set(carsData.map(c=>c.type))];
    const filteredCars= carsData.filter(car=>{
        const matchSearch= car.name.toLowerCase().includes(search.toLowerCase());
        const matchBrand =brandFilter==='All' || car.brand=== brandFilter;
        const matchType=typeFilter==='All'||car.type ===typeFilter;
        return matchSearch && matchBrand && matchType;
    });
    
    return(
        <div className="gallery-page">
            <div className="gallery-header">
                <div className="container">
                    <h2 className="gallery-title">Our <span className="gold-text">Collection</span></h2>
                    <p className="gallery-subtitle">Discover the World's most exclusive vehicles</p>
                </div>
            </div>
            <div className="container mt-4">
                <div className="filters-bar row mb-4">
                    <div className="col-md-4 mb-3">
                        <input type="text" className="form-control search-input" placeholder="🔍 Search by name..." value={search} onChange={(e)=> setSearch(e.target.value)}/>
                    </div>
                    <div className="col-md-4 mb-3">
                        <select className="form-select filter-select" value={brandFilter} onChange={(e)=> setBrandFilter(e.target.value)}>
                            {brands.map(b=>(
                                <option key={b} value={b}>{b ==='All' ? 'All Brands': b}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-4 mb-3">
                        <select className="form-select filter-select" value={typeFilter} onChange={(e)=> setTypeFilter(e.target.value)}>
                            {types.map(t=>(
                                <option key={t} value={t}>{t ==='All' ? 'All Types': t}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <p className="results-count">{filteredCars.length} car(s) found</p>
                <div className="row">
                    {filteredCars.length===0?(
                        <div className="col-12 text-center">
                            <p className="no-results">No cars Found. Try a diffrent search</p>
                        </div>
                    ):(
                        filteredCars.map(car=>(
                            <div className="col-md-6 col-lg-4 mb-4" key={car.id}>
                                <div className="car-card">
                                    <div className="car-img-wrapper">
                                        <img src={car.image} alt={car.name} className="car-img" />
                                        <button className={`fav-btn ${favorites.includes(car.id)? 'active' : ''}`}
                                        onClick={()=> toggleFavorite(car.id)}>
                                            {favorites.includes(car.id)? '❤️' : '🤍'}
                                        </button>
                                        <span className="car-type-badge">{car.type}</span>
                                    </div>
                                    <div className="car-card-body">
                                        <h5 className="car-card-name">{car.name}</h5>
                                        <p className="car-card-price">${car.price.toLocaleString()}</p>
                                        <div className="car-specs-row">
                                            <span className="spec-item">⚡ {car.horsepower} HP</span>
                                            <span className="spec-item">🚀 {car.acceleration} s</span>
                                            <span className="spec-item">💨 {car.topSpeed} km/h</span>
                                        </div> 
                                        <Link to={`/car/${car.id}`} className="btn btn-gold w-100 mt-3">
                                        View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default Gallery;