const NotificationChannel = require("./NotificationChannel");

class SmsNotificationChannel extends NotificationChannel {
    constructor() {
        super("SMS");
    }

    send({eventType, recipient, message}) {
        console.log(
            `[CANAL=${this.channelName}] [EVENEMENT=${eventType}] [DESTINATAIRE=${recipient}] [MESSAGE=${message}]`
        );
    }
}

module.exports = SmsNotificationChannel;
