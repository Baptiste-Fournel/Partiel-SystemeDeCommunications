const BusinessEventTypes = require("../../../domain/events/BusinessEventTypes");

class NotificationSystemFacade {
    constructor(eventPublisher, highValueThreshold) {
        this.eventPublisher = eventPublisher;
        this.highValueThreshold = highValueThreshold;
    }

    createOrder({orderId, clientEmail, totalAmount}) {
        this.eventPublisher.publish({
            type: BusinessEventTypes.ORDER_CREATED,
            occurredAt: new Date().toISOString(),
            payload: {orderId, clientEmail, totalAmount}
        });

        if (totalAmount >= this.highValueThreshold) {
            this.detectHighValueOrder({
                orderId,
                totalAmount,
                logisticsTeam: "Equipe Logistique"
            });
        }
    }

    rejectPayment({orderId, supportEmail, reason}) {
        this.eventPublisher.publish({
            type: BusinessEventTypes.PAYMENT_REJECTED,
            occurredAt: new Date().toISOString(),
            payload: {orderId, supportEmail, reason}
        });
    }

    shipParcel({orderId, clientPhone, trackingNumber}) {
        this.eventPublisher.publish({
            type: BusinessEventTypes.SHIPMENT_DISPATCHED,
            occurredAt: new Date().toISOString(),
            payload: {orderId, clientPhone, trackingNumber}
        });
    }

    detectHighValueOrder({orderId, totalAmount, logisticsTeam}) {
        this.eventPublisher.publish({
            type: BusinessEventTypes.HIGH_VALUE_ORDER_DETECTED,
            occurredAt: new Date().toISOString(),
            payload: {orderId, totalAmount, logisticsTeam}
        });
    }
}

module.exports = NotificationSystemFacade;
