import { ItemNameValidator } from '../validators/ItemValidator';
import { Order } from '../models/Order';

describe('ItemNameValidator', () => {
  let validator: ItemNameValidator;

  beforeEach(() => {
    validator = new ItemNameValidator();
  });

  describe('validate', () => {
    it('should pass validation for valid items (case insensitive)', () => {
      // Arrange
      const validItems = ['sponge', 'chocolate', 'fruit', 'red velvet', 'birthday', 'carrot', 'marble', 'coffee'];

      validItems.forEach(item => {
        const order: Order = { id: 1, item: item.toUpperCase(), price: 25 };

        // Act & Assert
        expect(() => validator.validate(order)).not.toThrow();
      });
    });

    it('should throw error for invalid item', () => {
      // Arrange
      const order: Order = { id: 1, item: 'invalid_cake', price: 25 };

      // Act & Assert
      expect(() => validator.validate(order)).toThrow('Invalid item not found');
    });

    it('should throw error for empty item', () => {
      // Arrange
      const order: Order = { id: 1, item: '', price: 25 };

      // Act & Assert
      expect(() => validator.validate(order)).toThrow('Invalid item not found');
    });
  });

  describe('getPossibleItems', () => {
    it('should return copy of possible items array', () => {
      // Act
      const items = validator.getPossibleItems();

      // Assert
      expect(items).toEqual([
        'sponge',
        'chocolate',
        'fruit',
        'red velvet',
        'birthday',
        'carrot',
        'marble',
        'coffee'
      ]);
      expect(items).not.toBe(validator.getPossibleItems()); // Should return new array
    });
  });
});