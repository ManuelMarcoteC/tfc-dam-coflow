import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import AgendaScreen from './screens/AgendaScreen';
import CategoriasScreen from './screens/CategoriasScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Agenda" component={AgendaScreen} />
        <Tab.Screen name="Categorías" component={CategoriasScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}