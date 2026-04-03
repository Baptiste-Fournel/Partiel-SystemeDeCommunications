const configureNotification = require("./configuration/configureNotification");

function runSimulations() {
    const notificationSystem = configureNotification();

    console.log("test de createOrder");
    notificationSystem.createOrder({
        orderId: "1",
        clientEmail: "nouveau@client.com",
        totalAmount: 249
    });

    console.log("test de rejectPayment");
    notificationSystem.rejectPayment({
        orderId: "CMD-1002",
        supportEmail: "contacter@support.com",
        reason: "Carte refusee, t'as plus de sous"
    });

    console.log("test de shipParcel");
    notificationSystem.shipParcel({
        orderId: "2",
        clientPhone: "+3312345678",
        trackingNumber: "998877"
    });

    console.log("createOrder (montant eleve)");
    notificationSystem.createOrder({
        orderId: "12345",
        clientEmail: "leRiche@gucci.com",
        totalAmount: 10000
    });
}

runSimulations();
