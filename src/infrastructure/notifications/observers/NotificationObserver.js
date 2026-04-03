class NotificationObserver {
    update() {
        throw new Error("La methode update() doit etre implementee par un observer concret.");
    }
}

module.exports = NotificationObserver;
