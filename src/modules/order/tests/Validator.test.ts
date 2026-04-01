import { Validator } from '../validators/Validator';
import { MaxPriceValidator } from '../validators/MaxPriceValidator';
import { ItemNameValidator } from '../validators/ItemValidator';
import { ValidatePrice } from '../validators/PriceValidator';
import { Order } from '../models/Order';

// Mock individual validators
jest.mock('../validators/MaxPriceValidator');
jest.mock('../validators/ItemValidator');
jest.mock('../validators/PriceValidator');

const MockMaxPriceValidator = MaxPriceValidator as jest.MockedClass<typeof MaxPriceValidator>;
const MockItemNameValidator = ItemNameValidator as jest.MockedClass<typeof ItemNameValidator>;
const MockValidatePrice = ValidatePrice as jest.MockedClass<typeof ValidatePrice>;

describe('Validator (Composite)', () => {
  let validator: Validator;
  let mockMaxPriceValidator: jest.Mocked<MaxPriceValidator>;
  let mockItemNameValidator: jest.Mocked<ItemNameValidator>;
  let mockValidatePrice: jest.Mocked<ValidatePrice>;

  beforeEach(() => {
    MockMaxPriceValidator.mockClear();
    MockItemNameValidator.mockClear();
    MockValidatePrice.mockClear();

    mockMaxPriceValidator = new MockMaxPriceValidator() as jest.Mocked<MaxPriceValidator>;
    mockItemNameValidator = new MockItemNameValidator() as jest.Mocked<ItemNameValidator>;
    mockValidatePrice = new MockValidatePrice() as jest.Mocked<ValidatePrice>;

    validator = new Validator();
    // Override the rules with mocks
    (validator as any).rules = [mockMaxPriceValidator, mockItemNameValidator, mockValidatePrice];
  });

  describe('validate', () => {
    it('should call all validators when all pass', () => {
      // Arrange
      const order: Order = { id: 1, item: 'chocolate', price: 25 };
      mockMaxPriceValidator.validate.mockImplementation(() => {});
      mockItemNameValidator.validate.mockImplementation(() => {});
      mockValidatePrice.validate.mockImplementation(() => {});

      // Act
      validator.validate(order);

      // Assert
      expect(mockMaxPriceValidator.validate).toHaveBeenCalledWith(order);
      expect(mockItemNameValidator.validate).toHaveBeenCalledWith(order);
      expect(mockValidatePrice.validate).toHaveBeenCalledWith(order);
    });

    it('should throw error when any validator fails', () => {
      // Arrange
      const order: Order = { id: 1, item: 'invalid', price: 25 };
      const validationError = new Error('Invalid item');
      mockMaxPriceValidator.validate.mockImplementation(() => {});
      mockItemNameValidator.validate.mockImplementation(() => {
        throw validationError;
      });

      // Act & Assert
      expect(() => validator.validate(order)).toThrow('Invalid item');
      expect(mockMaxPriceValidator.validate).toHaveBeenCalledWith(order);
      expect(mockItemNameValidator.validate).toHaveBeenCalledWith(order);
      expect(mockValidatePrice.validate).not.toHaveBeenCalled(); // Should stop at first failure
    });

    it('should preserve validator error details', () => {
      // Arrange
      const order: Order = { id: 1, item: 'chocolate', price: 150 };
      mockMaxPriceValidator.validate.mockImplementation(() => {
        throw new Error('Price too high');
      });

      // Act & Assert
      expect(() => validator.validate(order)).toThrow('Price too high');
    });
  });
});
