import React, { useState } from 'react';
import { PropertyData } from '../services/api';

interface Props {
  onPredict: (data: PropertyData) => void;
  isLoading: boolean;
}

const inputClassName = "w-full bg-dark-bg/50 text-white px-4 py-3 border border-white/10 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 placeholder-slate-500 outline-none";
const labelClassName = "block text-sm font-medium text-slate-400 mb-2 tracking-wide";

const PredictionForm: React.FC<Props> = ({ onPredict, isLoading }) => {
  const [formData, setFormData] = useState<PropertyData>({
    area: 1500,
    bedrooms: 3,
    bathrooms: 2,
    age: 5,
    location: 'Suburb',
    property_type: 'House'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'location' || name === 'property_type' ? value : Number(value)
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-dark-card/40 backdrop-blur-xl rounded-3xl shadow-2xl p-8 space-y-8 border border-white/5 relative overflow-hidden group">
      
      {/* Decorative inner glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        <div className="group/input">
          <label className={labelClassName}>Area (sq ft)</label>
          <input type="number" name="area" value={formData.area} onChange={handleChange} className={inputClassName} required />
        </div>
        <div className="group/input">
          <label className={labelClassName}>Bedrooms</label>
          <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} className={inputClassName} required />
        </div>
        <div className="group/input">
          <label className={labelClassName}>Bathrooms</label>
          <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleChange} className={inputClassName} required />
        </div>
        <div className="group/input">
          <label className={labelClassName}>Property Age (years)</label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} className={inputClassName} required />
        </div>
        <div className="group/input">
          <label className={labelClassName}>Location</label>
          <select name="location" value={formData.location} onChange={handleChange} className={inputClassName}>
            <option value="City Center" className="bg-dark-card text-white">City Center</option>
            <option value="Suburb" className="bg-dark-card text-white">Suburb</option>
            <option value="Rural" className="bg-dark-card text-white">Rural</option>
          </select>
        </div>
        <div className="group/input">
          <label className={labelClassName}>Property Type</label>
          <select name="property_type" value={formData.property_type} onChange={handleChange} className={inputClassName}>
            <option value="House" className="bg-dark-card text-white">House</option>
            <option value="Apartment" className="bg-dark-card text-white">Apartment</option>
            <option value="Villa" className="bg-dark-card text-white">Villa</option>
          </select>
        </div>
      </div>
      
      <button 
        type="submit" 
        disabled={isLoading} 
        className="relative w-full overflow-hidden rounded-xl p-[1px] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-dark-bg disabled:opacity-70 group/btn transition-transform hover:scale-[1.01] active:scale-[0.99]"
      >
        <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#06b6d4_50%,#E2CBFF_100%)] opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
        <div className="relative flex items-center justify-center h-full w-full bg-slate-900/90 hover:bg-slate-900/50 transition-colors backdrop-blur-xl rounded-xl py-4 px-8 text-lg font-bold text-white tracking-wide">
           {isLoading ? (
             <span className="flex items-center space-x-2">
               <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
               Processing...
             </span>
           ) : 'Predict Price'}
        </div>
      </button>
    </form>
  );
};

export default PredictionForm;
