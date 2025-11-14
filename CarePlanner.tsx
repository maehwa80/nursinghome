
import React, { useState } from 'react';
import { getCarePlanSuggestion } from '../services/geminiService';

const CarePlanner: React.FC = () => {
  const [description, setDescription] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!description.trim()) {
      setError('Please describe the patient\'s needs.');
      return;
    }
    setError('');
    setIsLoading(true);
    setSuggestion('');

    try {
      const result = await getCarePlanSuggestion(description);
      setSuggestion(result);
    } catch (err) {
      setError('Failed to get suggestion. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const formatSuggestion = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.startsWith('*')) {
        return <li key={index} className="ml-6 list-disc">{line.substring(1).trim()}</li>;
      }
      if (/^\d+\./.test(line)) {
         return <p key={index} className="font-semibold text-lg text-gray-800 mt-4 mb-2">{line}</p>
      }
      return <p key={index} className="mb-2">{line}</p>;
    });
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">Personalized Care Plan Suggester</h2>
          <p className="text-lg text-gray-600 mt-2">
            Describe the patient's needs, and our AI assistant will suggest a suitable care plan.
          </p>
        </div>
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <div className="space-y-4">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., 'My 80-year-old father needs help with daily medication after a hip surgery. He also has mild diabetes.'"
              className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
              rows={4}
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full bg-cyan-600 text-white font-bold py-3 rounded-lg hover:bg-cyan-700 transition-colors disabled:bg-gray-400 flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Suggestion...
                </>
              ) : (
                'Generate Suggestion'
              )}
            </button>
          </div>
          {suggestion && (
            <div className="mt-8 p-6 bg-cyan-50 border border-cyan-200 rounded-lg">
              <h3 className="text-2xl font-bold text-cyan-800 mb-4">Care Suggestion</h3>
              <div className="text-gray-700 space-y-2">{formatSuggestion(suggestion)}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CarePlanner;
