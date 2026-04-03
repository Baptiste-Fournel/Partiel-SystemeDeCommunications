const NotificationObserver = require("./NotificationObserver");

class ShipmentDispatchedObserver extends NotificationObserver {
    constructor(smsChannel) {
        super();
        this.smsChannel = smsChannel;
    }

    update(event) {
        const {orderId, clientPhone, trackingNumber} = event.payload;
        const message = `Votre colis pour la commande numero ${orderId}. Voici votre numero de commance : ${trackingNumber}.`;

        this.smsChannel.send({
            eventType: event.type,
            recipient: clientPhone,
            message
        });
    }
}

module.exports = ShipmentDispatchedObserver;
