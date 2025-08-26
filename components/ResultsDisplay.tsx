
import React from 'react';
import type { CalculationResult } from '../types';
import { TradeDirection } from '../types';
import { InfoIcon, ShieldCheckIcon, ShieldXIcon, TargetIcon, TrendingDownIcon, TrendingUpIcon, ScaleIcon } from './icons';

interface ResultsDisplayProps {
    results: CalculationResult | null;
    error: string;
}

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; colorClass?: string }> = ({ icon, label, value, colorClass = 'text-white' }) => (
    <div className="flex items-start space-x-3">
        <div className="text-slate-400 mt-1">{icon}</div>
        <div>
            <p className="text-sm text-slate-400">{label}</p>
            <p className={`text-lg font-semibold ${colorClass}`}>{value}</p>
        </div>
    </div>
);

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, error }) => {
    if (error) {
        return (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative flex items-start space-x-3 h-full">
                <ShieldXIcon className="h-6 w-6 mt-1" />
                <div>
                    <strong className="font-bold">Error:</strong>
                    <span className="block sm:inline ml-2">{error}</span>
                </div>
            </div>
        );
    }

    if (!results) {
        return (
            <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-lg flex flex-col items-center justify-center text-center h-full">
                <InfoIcon className="h-12 w-12 text-cyan-500 mb-4" />
                <h3 className="text-xl font-bold text-white">Your Trade Plan Awaits</h3>
                <p className="text-slate-400 mt-2 max-w-sm">Fill in the parameters on the left and click "Calculate" to see your complete position management plan.</p>
            </div>
        );
    }
    
    const isLong = results.tradeDetails.direction === TradeDirection.LONG;
    const directionColor = isLong ? 'text-green-400' : 'text-red-400';
    const directionIcon = isLong ? <TrendingUpIcon className={`h-5 w-5 ${directionColor}`} /> : <TrendingDownIcon className={`h-5 w-5 ${directionColor}`} />;

    return (
        <div className="space-y-6">
            <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <ScaleIcon className="h-6 w-6 text-cyan-400"/>
                    Trade Details
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <StatCard icon={directionIcon} label="Direction" value={results.tradeDetails.direction} colorClass={directionColor} />
                    <StatCard icon={<span className="text-xl">💰</span>} label="Entry Price" value={`$${results.tradeDetails.entryPrice.toLocaleString()}`} />
                    <StatCard icon={<span className="text-xl">📦</span>} label="Position Size" value={results.tradeDetails.positionSize.toFixed(6)} />
                    <StatCard icon={<span className="text-xl">🏦</span>} label="Total Capital" value={`$${results.tradeDetails.totalCapital.toLocaleString()}`} />
                    <StatCard icon={<span className="text-xl">💸</span>} label="Risk per Trade" value={`$${results.tradeDetails.riskPerTrade.toFixed(2)}`} colorClass="text-red-400" />
                </div>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700">
                 <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <ShieldXIcon className="h-6 w-6 text-red-400"/>
                    Stop Loss
                </h3>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <StatCard icon={<span className="text-xl">🚫</span>} label="SL Price" value={`$${results.stopLoss.price.toLocaleString()}`} colorClass="text-red-400" />
                    <StatCard icon={<span className="text-xl">📏</span>} label="Distance to SL" value={`$${results.stopLoss.distance.toFixed(2)}`} />
                    <StatCard icon={<span className="text-xl">📉</span>} label="SL Risk" value={`${results.stopLoss.riskPercentage.toFixed(2)}%`} colorClass="text-red-400" />
                </div>
            </div>

            <div className="space-y-4">
                {results.takeProfits.map((tp, index) => (
                    <div key={index} className="bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700">
                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                             <TargetIcon className="h-6 w-6 text-green-400"/>
                             Take Profit {index + 1}
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <StatCard icon={<span className="text-xl">🎯</span>} label={`TP${index + 1} Price`} value={`$${tp.price.toLocaleString()}`} colorClass="text-green-400" />
                            <StatCard icon={<span className="text-xl">🏆</span>} label="Reward" value={`$${tp.reward.toFixed(2)}`} colorClass="text-green-400" />
                            <StatCard icon={<span className="text-xl">⚖️</span>} label="Risk/Reward Ratio" value={`1 : ${tp.rrRatio.toFixed(2)}`} colorClass={tp.rrRatio >= 2 ? "text-green-400" : "text-yellow-400"} />
                        </div>
                    </div>
                ))}
            </div>

             <div className="bg-cyan-900/50 border border-cyan-700 text-cyan-300 px-4 py-3 rounded-lg flex items-start space-x-3">
                <ShieldCheckIcon className="h-6 w-6 mt-1" />
                <div>
                    <strong className="font-bold">Pro Tip:</strong>
                    <span className="block sm:inline ml-2">Consider moving your Stop Loss to your entry price (Break-Even) once TP1 is reached to secure a risk-free trade.</span>
                </div>
            </div>
        </div>
    );
};

export default ResultsDisplay;
