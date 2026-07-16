export type DeliveryStatus =
  'CREATED' | 'DRIVER_ASSIGNED' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED';

export interface Delivery {
  readonly id: string;
  readonly customerName: string;
  readonly pickup: string;
  readonly destination: string;
  readonly driverName?: string;
  readonly status: DeliveryStatus;
  readonly price: number;
  readonly eta?: string;
  readonly progress: number;
}

export interface Driver {
  readonly id: string;
  readonly name: string;
  readonly vehicle: string;
  readonly status: 'AVAILABLE' | 'ON_DELIVERY' | 'OFFLINE';
}
