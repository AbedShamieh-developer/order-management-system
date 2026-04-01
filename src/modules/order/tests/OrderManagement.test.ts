import { OrderManagement } from '../services/OrderManagement';
import { Validator } from '../validators/Validator';
import { Calculator } from '../services/Calculator';
import { OrderRepository } from '../repository/OrderRepository';
import { Order } from '../models/Order';

// Mock the dependencies
jest.mock('../validators/Validator');
jest.mock('../services/Calculator');
jest.mock('../repository/OrderRepository');

const MockValidator = Validator as jest.MockedClass<typeof Validator>;
const MockCalculator = Calculator as jest.MockedClass<typeof Calculator>;
const MockOrderRepository = OrderRepository as jest.MockedClass<typeof OrderRepository>;

describe('OrderManagement', () => {
  let orderManagement: OrderManagement;
  let mockValidator: jest.Mocked<Validator>;
  let mockCalculator: jest.Mocked<Calculator>;
  let mockRepository: jest.Mocked<OrderRepository>;

  beforeEach(() => {
    // Clear all mocks
    MockValidator.mockClear();
    MockCalculator.mockClear();
    MockOrderRepository.mockClear();

    // Create mock instances
    mockValidator = new MockValidator() as jest.Mocked<Validator>;
    mockCalculator = new MockCalculator() as jest.Mocked<Calculator>;
    mockRepository = new MockOrderRepository() as jest.Mocked<OrderRepository>;

    // Create OrderManagement with mocks
    orderManagement = new OrderManagement(mockValidator, mockCalculator, mockRepository);
  });

  describe('addOrder', () => {
    it('should add a valid order successfully', () => {
      // Arrange
      const item = 'chocolate';
      const price = 25;
      mockValidator.validate.mockImplementation(() => {}); // No throw
      mockRepository.addOrder.mockImplementation(() => {});

      // Act
      orderManagement.addOrder(item, price);

      // Assert
      expect(mockValidator.validate).toHaveBeenCalledWith({ item, price, id: 0 });
      expect(mockRepository.addOrder).toHaveBeenCalledWith({ item, price });
    });

    it('should throw error when validation fails', () => {
      // Arrange
      const item = 'invalid_item';
      const price = 10;
      const validationError = new Error('Invalid item');
      mockValidator.validate.mockImplementation(() => {
        throw validationError;
      });

      // Act & Assert
      expect(() => orderManagement.addOrder(item, price)).toThrow('Invalid item');
      expect(mockRepository.addOrder).not.toHaveBeenCalled();
    });
  });

  describe('getOrder', () => {
    it('should return all orders from repository', () => {
      // Arrange
      const mockOrders: Order[] = [
        { id: 1, item: 'chocolate', price: 25 },
        { id: 2, item: 'coffee', price: 15 }
      ];
      mockRepository.getOrder.mockReturnValue(mockOrders);

      // Act
      const result = orderManagement.getOrder();

      // Assert
      expect(mockRepository.getOrder).toHaveBeenCalled();
      expect(result).toEqual(mockOrders);
    });
  });

  describe('removeOrder', () => {
    it('should remove order successfully', () => {
      // Arrange
      const orderId = 1;
      mockRepository.removeOrder.mockImplementation(() => {});

      // Act
      orderManagement.removeOrder(orderId);

      // Assert
      expect(mockRepository.removeOrder).toHaveBeenCalledWith(orderId);
    });

    it('should throw error when order not found', () => {
      // Arrange
      const orderId = 999;
      const notFoundError = new Error('Order not found');
      mockRepository.removeOrder.mockImplementation(() => {
        throw notFoundError;
      });

      // Act & Assert
      expect(() => orderManagement.removeOrder(orderId)).toThrow('Order not found');
    });
  });

  describe('getOrderById', () => {
    it('should return specific order', () => {
      // Arrange
      const orderId = 1;
      const mockOrder: Order = { id: 1, item: 'chocolate', price: 25 };
      mockRepository.getSpecificOrder.mockReturnValue(mockOrder);

      // Act
      const result = orderManagement.getOrderById(orderId);

      // Assert
      expect(mockRepository.getSpecificOrder).toHaveBeenCalledWith(orderId);
      expect(result).toEqual(mockOrder);
    });

    it('should throw error when order not found', () => {
      // Arrange
      const orderId = 999;
      const notFoundError = new Error('Order not found');
      mockRepository.getSpecificOrder.mockImplementation(() => {
        throw notFoundError;
      });

      // Act & Assert
      expect(() => orderManagement.getOrderById(orderId)).toThrow('Order not found');
    });
  });

  describe('getRevenue', () => {
    it('should return calculated revenue', () => {
      // Arrange
      const mockOrders: Order[] = [
        { id: 1, item: 'chocolate', price: 25 },
        { id: 2, item: 'coffee', price: 15 }
      ];
      const expectedRevenue = 40;
      mockRepository.getOrder.mockReturnValue(mockOrders);
      mockCalculator.getRevenue.mockReturnValue(expectedRevenue);

      // Act
      const result = orderManagement.getRevenue();

      // Assert
      expect(mockRepository.getOrder).toHaveBeenCalled();
      expect(mockCalculator.getRevenue).toHaveBeenCalledWith(mockOrders);
      expect(result).toEqual(expectedRevenue);
    });
  });

  describe('getAverageBuyPower', () => {
    it('should return calculated average buy power', () => {
      // Arrange
      const mockOrders: Order[] = [
        { id: 1, item: 'chocolate', price: 25 },
        { id: 2, item: 'coffee', price: 15 }
      ];
      const expectedAverage = 20;
      mockRepository.getOrder.mockReturnValue(mockOrders);
      mockCalculator.averageBuyPower.mockReturnValue(expectedAverage);

      // Act
      const result = orderManagement.getAverageBuyPower();

      // Assert
      expect(mockRepository.getOrder).toHaveBeenCalled();
      expect(mockCalculator.averageBuyPower).toHaveBeenCalledWith(mockOrders);
      expect(result).toEqual(expectedAverage);
    });
  });
});