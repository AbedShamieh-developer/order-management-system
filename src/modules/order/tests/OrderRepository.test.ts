import { OrderRepository } from '../repository/OrderRepository';
import { Order } from '../models/Order';

describe('OrderRepository', () => {
  let repository: OrderRepository;

  beforeEach(() => {
    repository = new OrderRepository();
  });

  describe('addOrder', () => {
    it('should add order with generated ID', () => {
      // Arrange
      const orderInput = { item: 'chocolate', price: 25 };

      // Act
      repository.addOrder(orderInput);

      // Assert
      const orders = repository.getOrder();
      expect(orders).toHaveLength(1);
      expect(orders[0]).toEqual({ id: 1, item: 'chocolate', price: 25 });
    });

    it('should generate sequential IDs', () => {
      // Arrange
      const order1 = { item: 'chocolate', price: 25 };
      const order2 = { item: 'coffee', price: 15 };

      // Act
      repository.addOrder(order1);
      repository.addOrder(order2);

      // Assert
      const orders = repository.getOrder();
      expect(orders).toHaveLength(2);
      expect(orders[0].id).toBe(1);
      expect(orders[1].id).toBe(2);
    });
  });

  describe('getOrder', () => {
    it('should return copy of orders array', () => {
      // Arrange
      repository.addOrder({ item: 'chocolate', price: 25 });

      // Act
      const orders1 = repository.getOrder();
      const orders2 = repository.getOrder();

      // Assert
      expect(orders1).toEqual(orders2);
      expect(orders1).not.toBe(orders2); // Should return new array
    });

    it('should return copies of order objects', () => {
      // Arrange
      repository.addOrder({ item: 'chocolate', price: 25 });

      // Act
      const orders = repository.getOrder();
      orders[0].price = 999;

      // Assert
      expect(repository.getSpecificOrder(1)).toEqual({ id: 1, item: 'chocolate', price: 25 });
    });

    it('should return empty array when no orders', () => {
      // Act
      const orders = repository.getOrder();

      // Assert
      expect(orders).toEqual([]);
    });
  });

  describe('removeOrder', () => {
    beforeEach(() => {
      repository.addOrder({ item: 'chocolate', price: 25 });
      repository.addOrder({ item: 'coffee', price: 15 });
      repository.addOrder({ item: 'birthday', price: 50 });
    });

    it('should remove order by ID', () => {
      // Act
      repository.removeOrder(2);

      // Assert
      const orders = repository.getOrder();
      expect(orders).toHaveLength(2);
      expect(orders.map(o => o.id)).toEqual([1, 3]);
    });

    it('should throw error for non-existent ID', () => {
      // Act & Assert
      expect(() => repository.removeOrder(999)).toThrow('Item not found');
    });
  });

  describe('getSpecificOrder', () => {
    beforeEach(() => {
      repository.addOrder({ item: 'chocolate', price: 25 });
      repository.addOrder({ item: 'coffee', price: 15 });
    });

    it('should return specific order by ID', () => {
      // Act
      const order = repository.getSpecificOrder(1);

      // Assert
      expect(order).toEqual({ id: 1, item: 'chocolate', price: 25 });
    });

    it('should return copy of order object', () => {
      // Act
      const order1 = repository.getSpecificOrder(1);
      const order2 = repository.getSpecificOrder(1);

      // Assert
      expect(order1).toEqual(order2);
      expect(order1).not.toBe(order2); // Should return new object
    });

    it('should throw error for non-existent ID', () => {
      // Act & Assert
      expect(() => repository.getSpecificOrder(999)).toThrow('Item not found');
    });
  });

  describe('repository instances', () => {
    it('should start IDs from 1 for each new repository instance', () => {
      // Arrange
      const firstRepository = new OrderRepository();
      const secondRepository = new OrderRepository();

      // Act
      firstRepository.addOrder({ item: 'chocolate', price: 25 });
      secondRepository.addOrder({ item: 'coffee', price: 15 });

      // Assert
      expect(firstRepository.getSpecificOrder(1)).toEqual({ id: 1, item: 'chocolate', price: 25 });
      expect(secondRepository.getSpecificOrder(1)).toEqual({ id: 1, item: 'coffee', price: 15 });
    });
  });
});
