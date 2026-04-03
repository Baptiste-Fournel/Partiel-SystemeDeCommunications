# ShopEase (Système de notifications)

## Justifications des choix
J'ai essayé de créer ce projet dans le but de créer une architecture lisible et maintenable pour :
- ajouter facilement de nouveaux canaux de notification
- associer plusieurs notifications à un même événement
- séparer la logique métier de l'infrastructure de notification

## Design patterns utilisés et pourquoi ?
- Observer : ici le pattern principal pour gérer les événements métier et les réactions associées.
- Factory : pour centraliser la création des canaux de notification.
- Facade : pour fournir une interface simple et claire au point d'entrée.
- "NotificationObserver" contrat technique qui impose une méthode "update(event)" à tous les observers.
- "NotificationChannel" contrat technique qui impose une méthode "send(message)" à tous les canaux de notification.