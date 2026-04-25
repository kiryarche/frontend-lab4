interface PaymentSystem {
    pay(amount: number): void;
}

class OldPaymentService {
    makePayment(sum: number): void {
        console.log(`Old payment service: paid ${sum} rubles`);
    }
}

class PaymentAdapter implements PaymentSystem {
    private oldPaymentService: OldPaymentService;

    constructor(oldPaymentService: OldPaymentService) {
        this.oldPaymentService = oldPaymentService;
    }

    pay(amount: number): void {
        this.oldPaymentService.makePayment(amount);
    }
}

console.log("Adapter example:");

const oldService: OldPaymentService = new OldPaymentService();
const paymentSystem: PaymentSystem = new PaymentAdapter(oldService);

paymentSystem.pay(1000);


interface DeliveryStrategy {
    calculateCost(distance: number): number;
}

class CarDeliveryStrategy implements DeliveryStrategy {
    calculateCost(distance: number): number {
        return distance * 20;
    }
}

class BikeDeliveryStrategy implements DeliveryStrategy {
    calculateCost(distance: number): number {
        return distance * 10;
    }
}

class DeliveryService {
    private strategy: DeliveryStrategy;

    constructor(strategy: DeliveryStrategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy: DeliveryStrategy): void {
        this.strategy = strategy;
    }

    calculate(distance: number): number {
        return this.strategy.calculateCost(distance);
    }
}

console.log("\nStrategy example:");

const deliveryService: DeliveryService = new DeliveryService(new CarDeliveryStrategy());

console.log("Car delivery cost:", deliveryService.calculate(5));

deliveryService.setStrategy(new BikeDeliveryStrategy());

console.log("Bike delivery cost:", deliveryService.calculate(5));


interface Observer {
    update(message: string): void;
}

interface Subject {
    addObserver(observer: Observer): void;
    removeObserver(observer: Observer): void;
    notifyObservers(message: string): void;
}

class NewsChannel implements Subject {
    private observers: Observer[];

    constructor() {
        this.observers = [];
    }

    addObserver(observer: Observer): void {
        this.observers.push(observer);
    }

    removeObserver(observer: Observer): void {
        this.observers = this.observers.filter(
            (currentObserver: Observer): boolean => currentObserver !== observer
        );
    }

    notifyObservers(message: string): void {
        for (const observer of this.observers) {
            observer.update(message);
        }
    }

    publishNews(message: string): void {
        console.log(`News published: ${message}`);
        this.notifyObservers(message);
    }
}

class UserSubscriber implements Observer {
    private name: string;

    constructor(name: string) {
        this.name = name;
    }

    update(message: string): void {
        console.log(`${this.name} received news: ${message}`);
    }
}

console.log("\nObserver example:");

const newsChannel: NewsChannel = new NewsChannel();

const user1: UserSubscriber = new UserSubscriber("Danil");
const user2: UserSubscriber = new UserSubscriber("Ivan");

newsChannel.addObserver(user1);
newsChannel.addObserver(user2);

newsChannel.publishNews("New TypeScript lesson is available");

newsChannel.removeObserver(user2);

newsChannel.publishNews("Observer pattern was implemented");