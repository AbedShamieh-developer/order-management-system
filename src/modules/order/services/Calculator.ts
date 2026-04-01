import { Order } from '../models/Order';

export interface ICalculator {
    getRevenue(orders: Order[]): number;
    averageBuyPower(orders: Order[]): number;
}

export class Calculator implements ICalculator {
    getRevenue(orders: Order[]): number {
        return orders.reduce((sum, order) => sum + order.price, 0);
    }

    averageBuyPower(orders: Order[]): number {
        if (orders.length === 0) return 0;
        return this.getRevenue(orders) / orders.length;
    }
}