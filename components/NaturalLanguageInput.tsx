
import React, { useState } from 'react';
import { generateWorkflowFromPrompt } from '../services/geminiService';
import { Workflow } from '../types';

interface NaturalLanguageInputProps {
  onWorkflowGenerated: (workflow: Partial<Workflow>) => void;
  disabled: boolean;
}

const NaturalLanguageInput: React.FC<NaturalLanguageInputProps> = ({ onWorkflowGenerated, disabled }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const generatedWorkflow = await generateWorkflowFromPrompt(prompt);
      onWorkflowGenerated(generatedWorkflow);
      setPrompt('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
           <img src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/caramel-face.jpeg" alt="Caramel AI" className="h-10 w-10 rounded-full" />
        </div>
        <div className="flex-1">
          <h3 className="text-md font-semibold text-white">Generate Workflow with AI</h3>
          <p className="text-sm text-gray-400 mb-2">Describe the task you want to automate, e.g., "Click the login button, then type my email into the user field."</p>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter task description here..."
            className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-sm text-gray-200 focus:ring-brand-primary focus:border-brand-primary transition"
            rows={2}
            disabled={disabled || isLoading}
          />
        </div>
        <button
          onClick={handleSubmit}
          disabled={disabled || isLoading || !prompt.trim()}
          className="self-center ml-4 px-4 py-2 bg-brand-primary text-gray-900 rounded-lg font-semibold hover:bg-brand-secondary hover:text-white disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors flex items-center"
        >
          {isLoading ? (
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
             'Generate'
          )}
        </button>
      </div>
      {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
    </div>
  );
};

export default NaturalLanguageInput;
