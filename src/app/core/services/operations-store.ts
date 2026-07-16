import { computed, Injectable, signal } from '@angular/core';
import { Delivery, Driver } from '../models/delivery.models';

@Injectable({
  providedIn: 'root',
})
export class OperationsStore {
  readonly deliveries = signal<readonly Delivery[]>([
    {
      id: 'RP-1048',
      customerName: 'Nadia Perera',
      pickup: 'Colombo 03',
      destination: 'Rajagiriya',
      driverName: 'Kasun Silva',
      status: 'IN_TRANSIT',
      price: 1850,
      eta: '12 min',
      progress: 72,
    },
    {
      id: 'RP-1047',
      customerName: 'Ishara Fernando',
      pickup: 'Nugegoda',
      destination: 'Battaramulla',
      driverName: 'Dilan Jay',
      status: 'PICKED_UP',
      price: 1420,
      eta: '18 min',
      progress: 46,
    },
    {
      id: 'RP-1046',
      customerName: 'Tharushi Sen',
      pickup: 'Wellawatte',
      destination: 'Bambalapitiya',
      driverName: 'Malith Perera',
      status: 'DRIVER_ASSIGNED',
      price: 980,
      eta: '24 min',
      progress: 18,
    },
    {
      id: 'RP-1045',
      customerName: 'Amal Rodrigo',
      pickup: 'Kollupitiya',
      destination: 'Dehiwala',
      status: 'CREATED',
      price: 1260,
      progress: 4,
    },
    {
      id: 'RP-1044',
      customerName: 'Fathima Rizla',
      pickup: 'Borella',
      destination: 'Colombo 07',
      driverName: 'Ruwan Kumara',
      status: 'DELIVERED',
      price: 1150,
      progress: 100,
    },
  ]);

  readonly drivers = signal<readonly Driver[]>([
    {
      id: 'DRV-21',
      name: 'Kasun Silva',
      vehicle: 'Motorcycle · WP BAX 4821',
      status: 'ON_DELIVERY',
    },
    {
      id: 'DRV-08',
      name: 'Dilan Jay',
      vehicle: 'Motorcycle · WP CAT 1290',
      status: 'ON_DELIVERY',
    },
    {
      id: 'DRV-17',
      name: 'Nimal Perera',
      vehicle: 'Three-wheeler · WP QH 8842',
      status: 'AVAILABLE',
    },
    {
      id: 'DRV-12',
      name: 'Amaya Silva',
      vehicle: 'Motorcycle · WP BCJ 3911',
      status: 'AVAILABLE',
    },
  ]);

  readonly activeDeliveries = computed(
    () =>
      this.deliveries().filter(
        (delivery) => delivery.status !== 'DELIVERED' && delivery.status !== 'CANCELLED',
      ).length,
  );

  readonly completedToday = computed(
    () => this.deliveries().filter((delivery) => delivery.status === 'DELIVERED').length,
  );

  readonly availableDrivers = computed(
    () => this.drivers().filter((driver) => driver.status === 'AVAILABLE').length,
  );

  readonly revenueToday = computed(() =>
    this.deliveries().reduce((total, delivery) => total + delivery.price, 0),
  );
}
