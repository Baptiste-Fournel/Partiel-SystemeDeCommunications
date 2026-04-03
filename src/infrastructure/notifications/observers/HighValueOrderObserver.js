const NotificationObserver = require("./NotificationObserver");

class HighValueOrderObserver extends NotificationObserver {
    constructor(internalChannel) {
        super();
        this.internalChannel = internalChannel;
    }

    update(event) {
        const {orderId, totalAmount, logisticsTeam} = event.payload;
        const message = `Commande ${orderId} a montant eleve (${totalAmount})`;

        this.internalChannel.send({
            eventType: event.type,
            recipient: logisticsTeam,
            message
        });
    }
}

module.exports = HighValueOrderObserver;
