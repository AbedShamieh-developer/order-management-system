import { MaxPriceValidator } from '../validators/MaxPriceValidator';
import { Order } from '../models/Order';

describe('MaxPriceValidator', () => {
  let validator: MaxPriceValidator;

  beforeEach(() => {
    validator = new MaxPriceValidator();
  });

  describe('validate', () => {
    it('should pass validation for price under 100', () => {
      // Arrange
      const order: Order = { id: 1, item: 'chocolate', price: 50 };

      // Act & Assert
      expect(() => validator.validate(order)).not.toThrow();
    });

    it('should pass validation for price exactly 100', () => {
      // Arrange
      const order: Order = { id: 1, item: 'birthday', price: 100 };

      // Act & Assert
      expect(() => validator.validate(order)).not.toThrow();
    });

    it('should throw error for price over 100', () => {
      // Arrange
      const order: Order = { id: 1, item: 'luxury', price: 150 };

      // Act & Assert
      expect(() => validator.validate(order)).toThrow('Invalid peice greater than 100');
    });

    it('should throw error for price exactly 101', () => {
      // Arrange
      const order: Order = { id: 1, item: 'expensive', price: 101 };

      // Act & Assert
      expect(() => validator.validate(order)).toThrow('Invalid peice greater than 100');
    });
  });
});