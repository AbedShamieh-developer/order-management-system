import { Order } from "../models/Order";
export interface IOrderRepository {
    getOrder(): Order[];
    addOrder(order: Omit<Order,"id">): void;
    removeOrder(id: number): void;
    getSpecificOrder(id: number): Order
}
export class OrderRepository implements IOrderRepository{
    private orders: Order[] = [];
    private nextId = 1;
    getOrder(){
        return this.orders.map((order) => ({ ...order }));
    }
    addOrder(order:Omit<Order,"id">): void{
        let newOrder: Order = {id:this.nextId++,item: order.item,price: order.price}
        this.orders.push(newOrder)
    }
    removeOrder(id: number){
        this.orders.splice(this.isFoundItem(id),1)
    }
    getSpecificOrder(id: number): Order{
        return {...this.orders[this.isFoundItem(id)]};
    }
    private isFoundItem(id: number): number{
        const foundOrderIndex = this.orders.findIndex(order => order.id === id)
        if(foundOrderIndex === -1){
            throw new Error("Item not found")
        }
        return foundOrderIndex;
    }
}
