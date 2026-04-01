import { IValidator } from '../validators/IValidator';
import { ICalculator } from './Calculator';
import { IOrderRepository } from '../repository/OrderRepository';
import { Order } from '../models/Order';
import logger from '../../../logging/logger';

export class OrderManagement {
    constructor(private validator: IValidator,private calculator: ICalculator,private repository: IOrderRepository){
        logger.info('OrderManagement service initialized');
    }
    addOrder(item: string,price: number){
        try {
            let tempOrder = {item,price}
            this.validator.validate({...tempOrder,id: 0})
            this.repository.addOrder(tempOrder)
            logger.info(`Order added successfully: ${item} - $${price}`);
        } catch (error) {
            logger.error(`Failed to add order: ${item} - $${price}`, error);
            throw error;
        }
    }
    getOrder(){
        const orders = this.repository.getOrder();
        logger.info(`Retrieved ${orders.length} orders`);
        return orders;
    }
    removeOrder(id: number): void {
        try {
            this.repository.removeOrder(id);
            logger.info(`Order removed: ID ${id}`);
        } catch (error) {
            logger.error(`Failed to remove order: ID ${id}`, error);
            throw error;
        }
    }
    getOrderById(id: number): Order {
        try {
            const order = this.repository.getSpecificOrder(id);
            logger.info(`Retrieved order: ID ${id}`);
            return order;
        } catch (error) {
            logger.error(`Failed to retrieve order: ID ${id}`, error);
            throw error;
        }
    }
    getRevenue(): number {
        const revenue = this.calculator.getRevenue(this.repository.getOrder());
        logger.info(`Calculated revenue: $${revenue}`);
        return revenue;
    }
    getAverageBuyPower(): number {
        const average = this.calculator.averageBuyPower(this.repository.getOrder());
        logger.info(`Calculated average buy power: $${average}`);
        return average;
    }
}