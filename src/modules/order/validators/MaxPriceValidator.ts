import { IValidator } from './IValidator';
import { Order } from '../models/Order';
import logger from '../../../logging/logger';

export class MaxPriceValidator implements IValidator{
    validate(order: Order): void {
        if(order.price > 100 ){
            logger.warn(`Order validation failed: price ${order.price} exceeds maximum of 100`);
            throw new Error("Invalid peice greater than 100")
        }
        logger.debug(`MaxPriceValidator passed for order price: ${order.price}`);
    }
}