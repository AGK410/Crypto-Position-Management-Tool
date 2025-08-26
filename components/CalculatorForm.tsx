
import React from 'react';
import type { FormData } from '../types';
import { TradeDirection } from '../types';

interface CalculatorFormProps {
    formData: FormData;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onDirectionChange: (direction: TradeDirection) => void;
    onSubmit: (e: React.FormEvent) => void;
    onReset: () => void;
}

const InputField: React.FC<{ label: string; name: keyof FormData; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string; type?: string; step?: string }> = ({ label, name, value, onChange, placeholder, type = "number", step="any" }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-slate-300 mb-1">
            {label}
        </label>
        <input
            type={type}
            name={name}
            id={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            step={step}
            min="0"
            className="w-full bg-slate-800 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
            required
        />
    </div>
);


const CalculatorForm: React.FC<CalculatorFormProps> = ({ formData, onInputChange, onDirectionChange, onSubmit, onReset }) => {
    return (
        <form onSubmit={onSubmit} className="bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700 space-y-6">
            <h2 className="text-2xl font-bold text-white mb-4">Trade Parameters</h2>
            
            {/* Trade Direction */}
            <div>
                <span className="block text-sm font-medium text-slate-300 mb-2">Direction</span>
                <div className="grid grid-cols-2 gap-2 bg-slate-900 p-1 rounded-md">
                    <button type="button" onClick={() => onDirectionChange(TradeDirection.LONG)} className={`px-4 py-2 text-sm font-semibold rounded ${formData.direction === TradeDirection.LONG ? 'bg-green-500 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
                        LONG
                    </button>
                    <button type="button" onClick={() => onDirectionChange(TradeDirection.SHORT)} className={`px-4 py-2 text-sm font-semibold rounded ${formData.direction === TradeDirection.SHORT ? 'bg-red-500 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
                        SHORT
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField label="Entry Price ($)" name="entryPrice" value={formData.entryPrice} onChange={onInputChange} placeholder="e.g., 50000" />
                <InputField label="Stop Loss Price ($)" name="slReferencePrice" value={formData.slReferencePrice} onChange={onInputChange} placeholder="e.g., 48500" />
            </div>

            <h3 className="text-xl font-semibold text-white pt-4 border-t border-slate-700">Risk Management</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField label="Total Capital ($)" name="totalCapital" value={formData.totalCapital} onChange={onInputChange} placeholder="e.g., 10000" />
                <InputField label="Risk per Trade (%)" name="riskPercentage" value={formData.riskPercentage} onChange={onInputChange} placeholder="e.g., 1" />
            </div>

            <h3 className="text-xl font-semibold text-white pt-4 border-t border-slate-700">Take Profit Targets</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <InputField label="TP1 Price ($)" name="tp1ReferencePrice" value={formData.tp1ReferencePrice} onChange={onInputChange} placeholder="e.g., 52000" />
                 <InputField label="TP2 Price ($)" name="tp2ReferencePrice" value={formData.tp2ReferencePrice} onChange={onInputChange} placeholder="e.g., 55000" />
                 <InputField label="TP3 Price ($)" name="tp3ReferencePrice" value={formData.tp3ReferencePrice} onChange={onInputChange} placeholder="e.g., 60000" />
            </div>
            
            <div className="flex items-center justify-between pt-6 border-t border-slate-700">
                <button type="button" onClick={onReset} className="px-6 py-2 text-sm font-semibold text-slate-300 bg-slate-700 hover:bg-slate-600 rounded-md shadow-md transition-colors">
                    Reset
                </button>
                <button type="submit" className="px-8 py-2 font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded-md shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500">
                    Calculate
                </button>
            </div>
        </form>
    );
};

export default CalculatorForm;
