import { Order } from '../models/Order';

export interface IValidator {
    validate(order: Order):void
}