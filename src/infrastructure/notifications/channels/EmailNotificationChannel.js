const NotificationChannel = require("./NotificationChannel");

class EmailNotificationChannel extends NotificationChannel {
    constructor() {
        super("EMAIL");
    }

    send({eventType, recipient, message}) {
        console.log(
            `[CANAL=${this.channelName}] [EVENEMENT=${eventType}] [DESTINATAIRE=${recipient}] [MESSAGE=${message}]`
        );
    }
}

module.exports = EmailNotificationChannel;
