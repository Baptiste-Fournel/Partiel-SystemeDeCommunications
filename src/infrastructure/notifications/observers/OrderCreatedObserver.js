const NotificationObserver = require("./NotificationObserver");

class OrderCreatedObserver extends NotificationObserver {
    constructor(emailChannel) {
        super();
        this.emailChannel = emailChannel;
    }

    update(event) {
        const {orderId, clientEmail, totalAmount} = event.payload;
        const message = `Commande ${orderId} confirmee pour un montant de ${totalAmount}.`;

        this.emailChannel.send({
            eventType: event.type,
            recipient: clientEmail,
            message
        });
    }
}

module.exports = OrderCreatedObserver;
