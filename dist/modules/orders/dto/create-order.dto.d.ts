export declare class OrderItemDto {
    itemId: string;
    name: string;
    price: number;
    quantity: number;
}
export declare class CreateOrderDto {
    items: OrderItemDto[];
    phone: string;
    address: string;
}
