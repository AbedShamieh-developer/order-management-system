import { OrderManagement } from './modules/order/services/OrderManagement';
import { Validator } from './modules/order/validators/Validator';
import { Calculator } from './modules/order/services/Calculator';
import { OrderRepository } from './modules/order/repository/OrderRepository';

console.log("Starting Order Management System Test");

// Create dependencies
const validator = new Validator();
const calculator = new Calculator();
const repository = new OrderRepository();

// Create OrderManagement service
const orderService = new OrderManagement(validator, calculator, repository);

try {
    // Test adding valid orders
    console.log("\n--- Adding valid orders ---");
    orderService.addOrder("chocolate", 25);
    orderService.addOrder("coffee", 15);
    orderService.addOrder("birthday", 50);

    // Test getting all orders
    console.log("\n--- Getting all orders ---");
    const orders = orderService.getOrder();
    console.log("Current orders:", orders);

    // Test getting specific order
    console.log("\n--- Getting order by ID ---");
    const order = orderService.getOrderById(1);
    console.log("Order with ID 1:", order);

    // Test revenue calculation
    console.log("\n--- Calculating revenue ---");
    const revenue = orderService.getRevenue();
    console.log("Total revenue:", revenue);

    // Test average buy power
    console.log("\n--- Calculating average buy power ---");
    const average = orderService.getAverageBuyPower();
    console.log("Average buy power:", average);

    // Test invalid orders (should trigger validation errors and logging)
    console.log("\n--- Testing invalid orders ---");
    try {
        orderService.addOrder("invalid_item", 10); // Invalid item
    } catch (error) {
        const err = error as Error;
        console.log("Caught expected error for invalid item:", err.message);
    }

    try {
        orderService.addOrder("chocolate", 150); // Price too high
    } catch (error) {
        const err = error as Error;
        console.log("Caught expected error for high price:", err.message);
    }

    try {
        orderService.addOrder("coffee", -5); // Negative price
    } catch (error) {
        const err = error as Error;
        console.log("Caught expected error for negative price:", err.message);
    }

    // Test removing order
    console.log("\n--- Removing order ---");
    orderService.removeOrder(2);

    // Get updated orders
    const updatedOrders = orderService.getOrder();
    console.log("Orders after removal:", updatedOrders);

    console.log("\n--- Test completed successfully ---");

} catch (error) {
    const err = error as Error;
    console.error("Unexpected error during test:", err.message);
}