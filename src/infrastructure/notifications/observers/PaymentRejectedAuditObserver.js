const NotificationObserver = require("./NotificationObserver");

class PaymentRejectedAuditObserver extends NotificationObserver {
    constructor(internalChannel, auditTeamName) {
        super();
        this.internalChannel = internalChannel;
        this.auditTeamName = auditTeamName;
    }

    update(event) {
        const {orderId, reason} = event.payload;
        const message = `Paiement refuse sur la commande ${orderId}, la raison est : (${reason}).`;

        this.internalChannel.send({
            eventType: event.type,
            recipient: this.auditTeamName,
            message
        });
    }
}

module.exports = PaymentRejectedAuditObserver;
