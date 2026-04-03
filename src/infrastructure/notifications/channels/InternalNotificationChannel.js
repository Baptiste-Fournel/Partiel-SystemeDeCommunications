const NotificationChannel = require("./NotificationChannel");

class InternalNotificationChannel extends NotificationChannel {
    constructor() {
        super("INTERNE");
    }

    send({eventType, recipient, message}) {
        console.log(
            `[CANAL=${this.channelName}] [EVENEMENT=${eventType}] [DESTINATAIRE=${recipient}] [MESSAGE=${message}]`
        );
    }
}

module.exports = InternalNotificationChannel;
