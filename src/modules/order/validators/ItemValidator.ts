import { IValidator } from './IValidator';
import { Order } from '../models/Order';
import logger from '../../../logging/logger';

export class ItemNameValidator implements IValidator{
   
     private static possibleItems = [
    "sponge",
    "chocolate",
    "fruit",
    "red velvet",
    "birthday",
    "carrot",
    "marble",
    "coffee",
  ];
     getPossibleItems(): string[] {
        return [...ItemNameValidator.possibleItems];
    }
    validate(order: Order): void {
        if(!ItemNameValidator.possibleItems.includes(order.item.toLowerCase()) ){
            logger.warn(`Order validation failed: item '${order.item}' not in allowed list`);
            throw new Error("Invalid item not found")
        }
        logger.debug(`ItemNameValidator passed for item: ${order.item}`);
    }
}