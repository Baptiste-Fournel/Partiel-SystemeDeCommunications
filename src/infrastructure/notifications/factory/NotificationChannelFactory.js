const EmailNotificationChannel = require("../channels/EmailNotificationChannel");
const SmsNotificationChannel = require("../channels/SmsNotificationChannel");
const InternalNotificationChannel = require("../channels/InternalNotificationChannel");

class NotificationChannelFactory {
    createChannel(channelType) {
        const constructors = {
            email: EmailNotificationChannel,
            sms: SmsNotificationChannel,
            internal: InternalNotificationChannel
        };

        const ChannelConstructor = constructors[channelType];

        return new ChannelConstructor();
    }
}

module.exports = NotificationChannelFactory;
