import React,{useState} from "react";
import carsData from "../data/carsData";
import '../styles/Compare.css';

function Compare(){
    const [car1Id, setCar1Id] =useState('');
    const [car2Id, setCar2Id] =useState('');
    const car1 =carsData.find(c=>c.id ===parseInt(car1Id));
    const car2 =carsData.find(c=>c.id ===parseInt(car2Id));

    const getBetter=(val1, val2, higherIsBetter =true) =>{
        if(!val1 ||!val2) return{c1: '', c2: ''};
        if(higherIsBetter){
            return{
                c1: val1>val2 ?'better': val1<val2 ?'worse':'',
                c2: val2>val1 ?'better': val2<val1 ?'worse':''
            };
        }else{
            return{
                c1: val1<val2 ?'better': val1> val2 ?'worse':'',
                c2: val2<val1 ?'better': val2> val1 ?'worse':''
            };
        }
    };

    return(
        <div className="compare-page">
            <div className="container py-5">
                <h2 className="compare-title text-center">Compare <span className="gold-text">Cars</span></h2>
                <p className="compare-subtitle text-center"> Select two cars to compare !!</p>

                <div className="row justify-content-center mt-4 mb-5">
                    <div className="col-md-4 mb-3">
                        <label className="compare-label">First Car</label>
                        <select className="form-select compare-select" value={car1Id} onChange={(e)=> setCar1Id(e.target.value)}>
                            <option value="">-- Select First Car --</option>
                            {carsData.map(c=>(
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-1 d-flex align-items-end justify-content-center mb-3">
                        <span className="vs-badge">VS</span>
                    </div>
                    <div className="col-md-4 mb-3">
                        <label className="compare-label">Second Car</label>
                        <select className="form-select compare-select" value={car2Id} onChange={(e)=> setCar2Id(e.target.value)}>
                            <option value="">-- Select Second Car --</option>
                            {carsData.map(c=>(
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                </div>
                {(car1 || car2)&&(
                    <div className="row mb-4">
                        <div className="col-md-6 mb-3 text-center">
                            {car1 ?(<img src={car1.image} alt={car1.name} className="compare-car-img"/>):
                            (<div className="empty-car-slot">Select a car</div>)}
                        </div>
                        <div className="col-md-6 mb-3 text-center">
                            {car2 ?(<img src={car2.image} alt={car2.name} className="compare-car-img"/>):
                            (<div className="empty-car-slot">Select a car</div>)}
                        </div>
                    </div>
                )}

                {car1 && car2 &&(
                    <div className="table-responsive compare-table-wrapper">
                        <table className="table compare-table">
                            <thead>
                                <tr>
                                    <th className="spec-col">Specification</th>
                                    <th className="text-center">{car1.name}</th>
                                    <th className="text-center">{car2.name}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>💰 Price</td>
                                    <td className={`text-center ${getBetter(car1.price,car2.price,false).c1}`}>
                                        ${car1.price.toLocaleString()}
                                    </td>
                                    <td className={`text-center ${getBetter(car1.price,car2.price,false).c2}`}>
                                        ${car2.price.toLocaleString()}
                                    </td>
                                </tr>
                                <tr>
                                    <td>⚡ Horsepower</td>
                                    <td className={`text-center ${getBetter(car1.horsepower,car2.horsepower).c1}`}>
                                        {car1.horsepower}HP
                                    </td>
                                    <td className={`text-center ${getBetter(car1.horsepower,car2.horsepower).c2}`}>
                                        {car2.horsepower}HP
                                    </td>
                                </tr>
                                <tr>
                                    <td>🚀 0-100 km/h</td>
                                    <td className={`text-center ${getBetter(car1.acceleration,car2.acceleration,false).c1}`}>
                                        {car1.acceleration}s
                                    </td>
                                    <td className={`text-center ${getBetter(car1.acceleration,car2.acceleration,false).c2}`}>
                                        {car2.acceleration}s
                                    </td>
                                </tr>
                                <tr>
                                    <td>💨 Top Speed</td>
                                    <td className={`text-center ${getBetter(car1.topSpeed,car2.topSpeed).c1}`}>
                                        {car1.topSpeed}km/h
                                    </td>
                                    <td className={`text-center ${getBetter(car1.topSpeed,car2.topSpeed).c2}`}>
                                        {car2.topSpeed}km/h
                                    </td>
                                </tr>
                                <tr>
                                    <td>🔧 Engine</td>
                                    <td className="text-center">{car1.engine}</td>
                                    <td className="text-center">{car2.engine}</td>
                                </tr>
                                <tr>
                                    <td>⚙️ Transmission</td>
                                    <td className="text-center">{car1.transmission}</td>
                                    <td className="text-center">{car2.transmission}</td>
                                </tr>
                                <tr>
                                    <td>🏷️ Type</td>
                                    <td className="text-center">{car1.type}</td>
                                    <td className="text-center">{car2.type}</td>
                                </tr>
                                <tr>
                                    <td>📅 Year</td>
                                    <td className="text-center">{car1.year}</td>
                                    <td className="text-center">{car2.year}</td>
                                </tr> 
                            </tbody>
                        </table>
                        <p className="compare-legend">
                            <span className="legend-better">Green</span> = better value &nbsp;|&nbsp;
                            <span className="legend-worse">Red</span> = lower value
                        </p>
                    </div>
                )}

                {!car1 && !car2 &&(
                    <div className="text-center compare-placeholder">
                        <p>🏎️ Select two cars above to start comparing!</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Compare;