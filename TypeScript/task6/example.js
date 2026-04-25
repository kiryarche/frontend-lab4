"use strict";
class OldPaymentService {
    makePayment(sum) {
        console.log(`Old payment service: paid ${sum} rubles`);
    }
}
class PaymentAdapter {
    constructor(oldPaymentService) {
        this.oldPaymentService = oldPaymentService;
    }
    pay(amount) {
        this.oldPaymentService.makePayment(amount);
    }
}
console.log("Adapter example:");
const oldService = new OldPaymentService();
const paymentSystem = new PaymentAdapter(oldService);
paymentSystem.pay(1000);
class CarDeliveryStrategy {
    calculateCost(distance) {
        return distance * 20;
    }
}
class BikeDeliveryStrategy {
    calculateCost(distance) {
        return distance * 10;
    }
}
class DeliveryService {
    constructor(strategy) {
        this.strategy = strategy;
    }
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    calculate(distance) {
        return this.strategy.calculateCost(distance);
    }
}
console.log("\nStrategy example:");
const deliveryService = new DeliveryService(new CarDeliveryStrategy());
console.log("Car delivery cost:", deliveryService.calculate(5));
deliveryService.setStrategy(new BikeDeliveryStrategy());
console.log("Bike delivery cost:", deliveryService.calculate(5));
class NewsChannel {
    constructor() {
        this.observers = [];
    }
    addObserver(observer) {
        this.observers.push(observer);
    }
    removeObserver(observer) {
        this.observers = this.observers.filter((currentObserver) => currentObserver !== observer);
    }
    notifyObservers(message) {
        for (const observer of this.observers) {
            observer.update(message);
        }
    }
    publishNews(message) {
        console.log(`News published: ${message}`);
        this.notifyObservers(message);
    }
}
class UserSubscriber {
    constructor(name) {
        this.name = name;
    }
    update(message) {
        console.log(`${this.name} received news: ${message}`);
    }
}
console.log("\nObserver example:");
const newsChannel = new NewsChannel();
const user1 = new UserSubscriber("Danil");
const user2 = new UserSubscriber("Ivan");
newsChannel.addObserver(user1);
newsChannel.addObserver(user2);
newsChannel.publishNews("New TypeScript lesson is available");
newsChannel.removeObserver(user2);
newsChannel.publishNews("Observer pattern was implemented");
