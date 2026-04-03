class NotificationChannel {
    constructor(channelName) {
        this.channelName = channelName;
    }

    send() {
        throw new Error("La methode n'est pas implementee");
    }
}

module.exports = NotificationChannel;
