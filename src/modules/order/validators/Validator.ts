import { IValidator } from './IValidator';
import { MaxPriceValidator } from './MaxPriceValidator';
import { ItemNameValidator } from './ItemValidator';
import { ValidatePrice } from './PriceValidator';
import { Order } from '../models/Order';

export class Validator implements IValidator{
    private rules: IValidator[] = [new MaxPriceValidator(), new ItemNameValidator(), new ValidatePrice()];
    validate(order: Order): void {
        this.rules.forEach((validator) => validator.validate(order));
    }
    
}
