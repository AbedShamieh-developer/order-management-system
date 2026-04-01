import { ValidatePrice } from '../validators/PriceValidator';
import { Order } from '../models/Order';

describe('ValidatePrice', () => {
  let validator: ValidatePrice;

  beforeEach(() => {
    validator = new ValidatePrice();
  });

  describe('validate', () => {
    it('should pass validation for positive price', () => {
      // Arrange
      const order: Order = { id: 1, item: 'chocolate', price: 25 };

      // Act & Assert
      expect(() => validator.validate(order)).not.toThrow();
    });

    it('should pass validation for price exactly 1', () => {
      // Arrange
      const order: Order = { id: 1, item: 'coffee', price: 1 };

      // Act & Assert
      expect(() => validator.validate(order)).not.toThrow();
    });

    it('should throw error for zero price', () => {
      // Arrange
      const order: Order = { id: 1, item: 'free', price: 0 };

      // Act & Assert
      expect(() => validator.validate(order)).toThrow('Invalid Price...Price <= 0');
    });

    it('should throw error for negative price', () => {
      // Arrange
      const order: Order = { id: 1, item: 'refund', price: -10 };

      // Act & Assert
      expect(() => validator.validate(order)).toThrow('Invalid Price...Price <= 0');
    });
  });
});