import { Calculator } from '../services/Calculator';
import { Order } from '../models/Order';

describe('Calculator', () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('getRevenue', () => {
    it('should calculate total revenue correctly', () => {
      // Arrange
      const orders: Order[] = [
        { id: 1, item: 'chocolate', price: 25 },
        { id: 2, item: 'coffee', price: 15 },
        { id: 3, item: 'birthday', price: 50 }
      ];

      // Act
      const revenue = calculator.getRevenue(orders);

      // Assert
      expect(revenue).toBe(90);
    });

    it('should return 0 for empty orders array', () => {
      // Arrange
      const orders: Order[] = [];

      // Act
      const revenue = calculator.getRevenue(orders);

      // Assert
      expect(revenue).toBe(0);
    });

    it('should handle single order', () => {
      // Arrange
      const orders: Order[] = [{ id: 1, item: 'chocolate', price: 30 }];

      // Act
      const revenue = calculator.getRevenue(orders);

      // Assert
      expect(revenue).toBe(30);
    });
  });

  describe('averageBuyPower', () => {
    it('should calculate average price correctly', () => {
      // Arrange
      const orders: Order[] = [
        { id: 1, item: 'chocolate', price: 20 },
        { id: 2, item: 'coffee', price: 10 },
        { id: 3, item: 'birthday', price: 30 }
      ];

      // Act
      const average = calculator.averageBuyPower(orders);

      // Assert
      expect(average).toBe(20);
    });

    it('should return 0 for empty orders array', () => {
      // Arrange
      const orders: Order[] = [];

      // Act
      const average = calculator.averageBuyPower(orders);

      // Assert
      expect(average).toBe(0);
    });

    it('should handle single order', () => {
      // Arrange
      const orders: Order[] = [{ id: 1, item: 'chocolate', price: 25 }];

      // Act
      const average = calculator.averageBuyPower(orders);

      // Assert
      expect(average).toBe(25);
    });
  });
});