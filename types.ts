
export enum TradeDirection {
    LONG = 'Long',
    SHORT = 'Short',
}

export interface FormData {
    entryPrice: string;
    direction: TradeDirection;
    totalCapital: string;
    riskPercentage: string;
    slReferencePrice: string;
    tp1ReferencePrice: string;
    tp2ReferencePrice: string;
    tp3ReferencePrice: string;
}

export interface TakeProfitResult {
    price: number;
    reward: number;
    rrRatio: number;
}

export interface CalculationResult {
    tradeDetails: {
        direction: TradeDirection;
        entryPrice: number;
        positionSize: number;
        totalCapital: number;
        riskPerTrade: number;
    };
    stopLoss: {
        price: number;
        distance: number;
        riskPercentage: number;
    };
    takeProfits: TakeProfitResult[];
}
