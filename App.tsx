import React, { useState, useCallback } from 'react';
import { PredictionResultData } from './types';
import Header from './components/Header';
import FileUpload from './components/InventoryForm';
import PredictionResult from './components/PredictionResult';
import { getDemandPrediction } from './services/analyzerService.ts';
import Loader from './components/Loader';

type AnalysisState = 'idle' | 'loading' | 'complete' | 'error';

const App: React.FC = () => {
    const [predictions, setPredictions] = useState<PredictionResultData[] | null>(null);
    const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
    const [error, setError] = useState<string | null>(null);

    const handleFileProcess = useCallback(async (csvData: string, externalFactors: string) => {
        setAnalysisState('loading');
        setError(null);
        setPredictions(null);

        try {
            const result = await getDemandPrediction(csvData, externalFactors);
            setPredictions(result);
            setAnalysisState('complete');
        } catch (err) {
            console.error(err);
            setError('Failed to fetch prediction. Please check the CSV format or your API key and try again.');
            setAnalysisState('error');
        }
    }, []);

    const handleNewAnalysis = () => {
        setAnalysisState('idle');
        setPredictions(null);
        setError(null);
    }

    const renderContent = () => {
        switch (analysisState) {
            case 'loading':
                return <div className="flex justify-center items-center h-96"><Loader /></div>;
            case 'complete':
                return predictions && <PredictionResult data={predictions} onNewAnalysis={handleNewAnalysis} />;
            case 'error':
                 return (
                    <div className="flex flex-col items-center justify-center text-center h-96 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
                        <div className="bg-red-100 dark:bg-red-900/50 border-l-4 border-red-500 text-red-700 dark:text-red-200 p-4 rounded-lg mb-6" role="alert">
                            <p className="font-bold">An Error Occurred</p>
                            <p>{error}</p>
                        </div>
                        <button
                            onClick={handleNewAnalysis}
                            className="py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            Start New Analysis
                        </button>
                    </div>
                );
            case 'idle':
            default:
                return <FileUpload onFileProcessed={handleFileProcess} />;
        }
    }

    return (
        <div className="min-h-screen text-gray-800 dark:text-gray-200">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                {renderContent()}
            </main>
        </div>
    );
};

export default App;