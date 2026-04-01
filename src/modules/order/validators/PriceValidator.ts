import { IValidator } from './IValidator';
import { Order } from '../models/Order';
import logger from '../../../logging/logger';

export class ValidatePrice implements IValidator{
    validate(order: Order): void {
        if(order.price <= 0){
            logger.warn(`Order validation failed: price ${order.price} is not positive`);
            throw new Error("Invalid Price...Price <= 0");
        }
        logger.debug(`ValidatePrice passed for price: ${order.price}`);
    }
    
}