import * as Notifications from 'expo-notifications';

export const configurarNotificaciones = async () => {
  await Notifications.requestPermissionsAsync();
};

export const crearNotificacion = async (titulo, fecha) => {
  const trigger = new Date(fecha);

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Tarea pendiente',
      body: titulo
    },
    trigger
  });
};