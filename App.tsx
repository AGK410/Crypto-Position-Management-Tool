
import React, { useState } from 'react';
import type { FormData, CalculationResult } from './types';
import { TradeDirection } from './types';
import CalculatorForm from './components/CalculatorForm';
import ResultsDisplay from './components/ResultsDisplay';
import { CalculatorIcon } from './components/icons';

const App: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        entryPrice: '',
        direction: TradeDirection.LONG,
        totalCapital: '10000',
        riskPercentage: '1',
        slReferencePrice: '',
        tp1ReferencePrice: '',
        tp2ReferencePrice: '',
        tp3ReferencePrice: '',
    });

    const [results, setResults] = useState<CalculationResult | null>(null);
    const [error, setError] = useState<string>('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleDirectionChange = (direction: TradeDirection) => {
        setFormData(prev => ({ ...prev, direction }));
    };

    const handleReset = () => {
        setFormData({
            entryPrice: '',
            direction: TradeDirection.LONG,
            totalCapital: '10000',
            riskPercentage: '1',
            slReferencePrice: '',
            tp1ReferencePrice: '',
            tp2ReferencePrice: '',
            tp3ReferencePrice: '',
        });
        setResults(null);
        setError('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setResults(null);

        const formValues = Object.fromEntries(
            Object.entries(formData).map(([key, value]) => [
                key,
                key === 'direction' ? value : parseFloat(value as string)
            ])
        ) as Record<keyof Omit<FormData, 'direction'>, number> & { direction: TradeDirection };

        const {
            entryPrice,
            direction,
            totalCapital,
            riskPercentage,
            slReferencePrice,
            tp1ReferencePrice,
            tp2ReferencePrice,
            tp3ReferencePrice
        } = formValues;
        
        if (Object.values(formValues).some(v => typeof v === 'number' && (isNaN(v) || v <= 0))) {
            setError("All input fields must be filled with positive numbers.");
            return;
        }

        // Logical validation
        if (direction === TradeDirection.LONG) {
            if (slReferencePrice >= entryPrice) {
                setError("For a LONG trade, Stop Loss price must be BELOW the Entry Price.");
                return;
            }
            if (tp1ReferencePrice <= entryPrice || tp2ReferencePrice <= entryPrice || tp3ReferencePrice <= entryPrice) {
                setError("For a LONG trade, all Take Profit prices must be ABOVE the Entry Price.");
                return;
            }
        } else { // SHORT
            if (slReferencePrice <= entryPrice) {
                setError("For a SHORT trade, Stop Loss price must be ABOVE the Entry Price.");
                return;
            }
            if (tp1ReferencePrice >= entryPrice || tp2ReferencePrice >= entryPrice || tp3ReferencePrice >= entryPrice) {
                setError("For a SHORT trade, all Take Profit prices must be BELOW the Entry Price.");
                return;
            }
        }

        const riskPerTrade = totalCapital * (riskPercentage / 100);
        const distanceToSl = Math.abs(entryPrice - slReferencePrice);

        if (distanceToSl === 0) {
            setError("Distance to Stop Loss cannot be zero. Please check your Entry and SL prices.");
            return;
        }

        const positionSize = riskPerTrade / distanceToSl;
        const slRiskPercentage = (distanceToSl / entryPrice) * 100;
        
        const calculateTP = (tpPrice: number) => {
            const reward = Math.abs(tpPrice - entryPrice) * positionSize;
            const rrRatio = reward / riskPerTrade;
            return { price: tpPrice, reward, rrRatio };
        };

        setResults({
            tradeDetails: {
                direction,
                entryPrice,
                positionSize,
                totalCapital,
                riskPerTrade,
            },
            stopLoss: {
                price: slReferencePrice,
                distance: distanceToSl,
                riskPercentage: slRiskPercentage,
            },
            takeProfits: [
                calculateTP(tp1ReferencePrice),
                calculateTP(tp2ReferencePrice),
                calculateTP(tp3ReferencePrice),
            ],
        });
    };

    return (
        <div className="min-h-screen font-sans antialiased">
            <main className="container mx-auto px-4 py-8">
                <header className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight flex items-center justify-center gap-3">
                        <CalculatorIcon className="h-10 w-10 text-cyan-400" />
                        Crypto Position Manager
                    </h1>
                    <p className="mt-3 text-lg text-slate-400 max-w-2xl mx-auto">
                        Calculate Stop Loss, Take Profit levels, and Position Size based on your risk profile and technical analysis.
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    <div className="lg:col-span-2">
                        <CalculatorForm 
                            formData={formData} 
                            onInputChange={handleInputChange}
                            onDirectionChange={handleDirectionChange}
                            onSubmit={handleSubmit} 
                            onReset={handleReset}
                        />
                    </div>
                    <div className="lg:col-span-3">
                         <ResultsDisplay results={results} error={error} />
                    </div>
                </div>
                 <footer className="text-center mt-12 text-slate-500">
                    <p>Built for advanced crypto traders. Always do your own research.</p>
                </footer>
            </main>
        </div>
    );
};

export default App;
