import React, { useState } from 'react';
import PredictionForm from './PredictionForm';
import { predictPrice, PropertyData } from '../services/api';

const Dashboard: React.FC = () => {
  const [prediction, setPrediction] = useState<any>(null);
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async (data: PropertyData) => {
    setIsLoading(true);
    setError('');
    setPrediction(null);
    try {
      const result = await predictPrice(data);
      // Small artificial delay to show off the loading state
      setTimeout(() => setPrediction(result), 400);
    } catch (err: any) {
      if (err.message === "Network Error") {
         setError('Cannot connect to backend API. Is it running?');
      } else {
         setError(err.response?.data?.detail || 'An error occurred during prediction.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Form Section */}
      <div className="lg:col-span-2">
        <div className="flex items-center space-x-3 mb-6">
           <div className="h-8 w-1 bg-accent rounded-full"></div>
           <h2 className="text-2xl font-bold text-white tracking-wide">Property Details</h2>
        </div>
        <PredictionForm onPredict={handlePredict} isLoading={isLoading} />
      </div>

      {/* Results Section */}
      <div className="lg:col-span-1 flex flex-col h-full">
        <div className="flex items-center space-x-3 mb-6">
           <div className="h-8 w-1 bg-purple-500 rounded-full"></div>
           <h2 className="text-2xl font-bold text-white tracking-wide">Analysis Result</h2>
        </div>

        <div className="flex-grow flex flex-col">
          {error && (
            <div className="bg-red-900/30 text-red-200 p-5 rounded-2xl mb-4 border border-red-500/50 backdrop-blur-sm shadow-lg shadow-red-900/20 animate-fade-in-up">
              <div className="flex items-center space-x-2">
                 <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                 <span className="font-medium">Error</span>
              </div>
              <p className="mt-2 text-sm">{error}</p>
            </div>
          )}

          {!prediction && !error && !isLoading && (
            <div className="bg-dark-card/40 backdrop-blur-xl text-slate-400 p-8 rounded-3xl text-center border border-white/5 shadow-xl flex-grow flex items-center justify-center min-h-[300px]">
              <div className="space-y-4">
                 <svg className="w-16 h-16 mx-auto text-slate-600 animate-pulse-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                 <p className="font-medium">Awaiting Data...</p>
              </div>
            </div>
          )}

          {isLoading && (
            <div className="bg-dark-card/40 backdrop-blur-xl text-accent p-8 rounded-3xl text-center border border-accent/30 shadow-[0_0_30px_rgba(6,182,212,0.15)] flex-grow flex items-center justify-center min-h-[300px]">
               <div className="flex flex-col items-center space-y-4">
                  <div className="w-12 h-12 border-4 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                  <p className="font-semibold animate-pulse">Running ML Models...</p>
               </div>
            </div>
          )}

          {prediction && !isLoading && (
            <div className="relative bg-dark-card/80 backdrop-blur-2xl rounded-3xl shadow-[0_0_40px_rgba(6,182,212,0.2)] border border-white/10 p-8 overflow-hidden animate-fade-in-up">
              {/* Decorative background glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/20 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="relative z-10 flex flex-col space-y-8">
                <div>
                  <p className="text-sm text-accent-light font-semibold uppercase tracking-wider mb-2">Estimated Market Value</p>
                  <h3 className="text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                    ₹{prediction.predicted_price.toLocaleString('en-IN')}
                  </h3>
                </div>

                <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-3">90% Confidence Interval</p>
                  <div className="flex justify-between items-center text-lg font-bold text-slate-200">
                    <span className="text-slate-300">₹{prediction.confidence_interval.lower_bound.toLocaleString('en-IN')}</span>
                    <span className="text-accent px-2">↔</span>
                    <span className="text-slate-300">₹{prediction.confidence_interval.upper_bound.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 font-mono pt-4 border-t border-white/10">
                   <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span> v{prediction.model_version}</span>
                   <span>ID: {prediction.prediction_id.split('-')[0]}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
