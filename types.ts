export enum StockoutRisk {
    Low = 'Low',
    Medium = 'Medium',
    High = 'High',
}

export interface InventoryData {
    sku: string;
    current_stock: number;
    past_sales_month_1: number;
    past_sales_month_2: number;
    past_sales_month_3: number;
    lead_time_days: number;
}

export interface PredictionResultData {
    sku: string;
    currentStock: number;
    predictedDemand: number;
    stockoutRisk: StockoutRisk;
    reorderQuantity: number;
    pastSales: number[];
    justification: string;
}