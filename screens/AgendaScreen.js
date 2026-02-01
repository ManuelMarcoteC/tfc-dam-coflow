import { configurarNotificaciones, crearNotificacion } from '../notifications';

useEffect(() => {
  initDB();
  configurarNotificaciones();
  cargarTareas();
}, []);

const agregarTarea = async () => {
  const tarea = {
    titulo: 'Comprar comida',
    descripcion: 'Ir al supermercado',
    categoria: 'Compras',
    fecha: '2026-02-06T18:00:00',
    prioridad: 'Media'
  };

  insertarTarea(
    tarea.titulo,
    tarea.descripcion,
    tarea.categoria,
    tarea.fecha,
    tarea.prioridad
  );

  await crearNotificacion(tarea.titulo, tarea.fecha);
  cargarTareas();

  const respuesta = await pedirConsejoIA(
    `${tarea.titulo} - ${tarea.categoria}`
  );
  setConsejo(respuesta);
};