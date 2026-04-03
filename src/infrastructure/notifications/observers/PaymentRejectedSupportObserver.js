const NotificationObserver = require("./NotificationObserver");

class PaymentRejectedSupportObserver extends NotificationObserver {
    constructor(emailChannel) {
        super();
        this.emailChannel = emailChannel;
    }

    update(event) {
        const {orderId, supportEmail, reason} = event.payload;
        const message = `Paiement refuse pour la commande ${orderId}. La raison est : ${reason}.`;

        this.emailChannel.send({
            eventType: event.type,
            recipient: supportEmail,
            message
        });
    }
}

module.exports = PaymentRejectedSupportObserver;
