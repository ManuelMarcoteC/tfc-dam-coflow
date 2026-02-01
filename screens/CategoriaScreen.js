import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { obtenerTareas } from '../database';

export default function CategoriasScreen() {
  const [tareas, setTareas] = useState([]);
  const [categoria, setCategoria] = useState('');

  useEffect(() => {
    obtenerTareas(setTareas);
  }, []);

  const tareasFiltradas = categoria === ''
    ? tareas
    : tareas.filter(t => t.categoria === categoria);

  return (
    <View style={{ padding: 20 }}>
      <Text>Filtrar por categoría</Text>

      <Button title="Todas" onPress={() => setCategoria('')} />
      <Button title="Estudio" onPress={() => setCategoria('Estudio')} />
      <Button title="Trabajo" onPress={() => setCategoria('Trabajo')} />
      <Button title="Salud" onPress={() => setCategoria('Salud')} />
      <Button title="Hogar" onPress={() => setCategoria('Hogar')} />
      <Button title="Compras" onPress={() => setCategoria('Compras')} />

      <FlatList
        data={tareasFiltradas}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <Text>📌 {item.titulo} ({item.categoria})</Text>
        )}
      />
    </View>
  );
}