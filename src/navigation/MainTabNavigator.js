import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Importa os ícones

// Importe as telas da "área logada"
import HomeScreen from '../screens/HomeScreen'; // Sua tela de Empresas
import CartoesScreen from '../screens/CartoesScreen';
import RecargasScreen from '../screens/RecargasScreen';

const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Define o ícone com base no nome da rota
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Empresas') {
            iconName = focused ? 'business' : 'business-outline';
          } else if (route.name === 'Cartões') {
            iconName = focused ? 'card' : 'card-outline';
          } else if (route.name === 'Recargas') {
            iconName = focused ? 'cash' : 'cash-outline';
          }

          // Retorna o componente de ícone
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        // Define a cor da aba ativa (baseado no seu design)
        tabBarActiveTintColor: '#3F51B5',
        tabBarInactiveTintColor: 'gray',
        // Esconde o cabeçalho do Tab Navigator (pois a HomeScreen já tem o dela)
        headerShown: false,
      })}
    >
      {/* Suas três abas principais */}
      <Tab.Screen 
        name="Empresas" 
        component={HomeScreen} 
        options={{ title: "Empresas" }}
      />
      <Tab.Screen 
        name="Cartões" 
        component={CartoesScreen} 
        options={{ title: "Meus Cartões" }}
      />
      <Tab.Screen 
        name="Recargas" 
        component={RecargasScreen} 
        options={{ title: "Recargas" }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;