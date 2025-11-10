import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importe as telas de Autenticação
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

// Importe o NAVEGADOR DE ABAS que acabamos de criar
import MainTabNavigator from './MainTabNavigator'; 

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        // Começa sempre na tela de Login
        initialRouteName="Login" 
        screenOptions={{
          headerShown: false // Esconde o cabeçalho em todas as telas
        }}
      >
        {/* Telas da pilha de Autenticação */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        
        {/* Tela Principal (que é o Navegador de Abas) */}
        {/* Quando navegamos para "MainApp", ele abre o Tab Navigator */}
        <Stack.Screen name="MainApp" component={MainTabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;