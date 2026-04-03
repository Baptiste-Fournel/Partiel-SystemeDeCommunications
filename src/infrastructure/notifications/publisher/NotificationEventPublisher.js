class NotificationEventPublisher {
    constructor() {
        this.observersByEventType = new Map();
    }

    subscribe(eventType, observer) {
        if (!this.observersByEventType.has(eventType)) {
            this.observersByEventType.set(eventType, []);
        }

        this.observersByEventType.get(eventType).push(observer);
    }

    publish(event) {
        const observers = this.observersByEventType.get(event.type) || [];

        observers.forEach((observer) => observer.update(event));
    }
}

module.exports = NotificationEventPublisher;
