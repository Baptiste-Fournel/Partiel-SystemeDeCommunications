const BusinessEventTypes = require("../domain/events/BusinessEventTypes");
const NotificationChannelFactory = require("../infrastructure/notifications/factory/NotificationChannelFactory");
const NotificationEventPublisher = require("../infrastructure/notifications/publisher/NotificationEventPublisher");
const NotificationSystemFacade = require("../infrastructure/notifications/facade/NotificationSystemFacade");
const OrderCreatedObserver = require("../infrastructure/notifications/observers/OrderCreatedObserver");
const PaymentRejectedSupportObserver = require("../infrastructure/notifications/observers/PaymentRejectedSupportObserver");
const PaymentRejectedAuditObserver = require("../infrastructure/notifications/observers/PaymentRejectedAuditObserver");
const ShipmentDispatchedObserver = require("../infrastructure/notifications/observers/ShipmentDispatchedObserver");
const HighValueOrderObserver = require("../infrastructure/notifications/observers/HighValueOrderObserver");

function configureNotification() {
    const channelFactory = new NotificationChannelFactory();
    const emailChannel = channelFactory.createChannel("email");
    const smsChannel = channelFactory.createChannel("sms");
    const internalChannel = channelFactory.createChannel("internal");

    const eventPublisher = new NotificationEventPublisher();

    eventPublisher.subscribe(
        BusinessEventTypes.ORDER_CREATED,
        new OrderCreatedObserver(emailChannel)
    );

    eventPublisher.subscribe(
        BusinessEventTypes.PAYMENT_REJECTED,
        new PaymentRejectedSupportObserver(emailChannel)
    );
    eventPublisher.subscribe(
        BusinessEventTypes.PAYMENT_REJECTED,
        new PaymentRejectedAuditObserver(internalChannel, "Equipe de l'Audit")
    );

    eventPublisher.subscribe(
        BusinessEventTypes.SHIPMENT_DISPATCHED,
        new ShipmentDispatchedObserver(smsChannel)
    );

    eventPublisher.subscribe(
        BusinessEventTypes.HIGH_VALUE_ORDER_DETECTED,
        new HighValueOrderObserver(internalChannel)
    );

    return new NotificationSystemFacade(eventPublisher, 1000);
}

module.exports = configureNotification;

