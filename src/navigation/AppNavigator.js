import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Telas de Auth
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

// Navegador de Abas
import MainTabNavigator from './MainTabNavigator'; 

// Telas de Formulário
import AdicionarCartaoScreen from '../screens/AdicionarCartaoScreen';
import RecarregarCartaoScreen from '../screens/RecarregarCartaoScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login" 
        screenOptions={{
          headerShown: false // Esconde o cabeçalho por padrão
        }}
      >
        {/* Telas da pilha de Autenticação */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        
        {/* O App principal (que é o Navegador de Abas) */}
        <Stack.Screen name="MainApp" component={MainTabNavigator} />

        {/* Telas de Formulário (empilhadas sobre as abas) */}
        <Stack.Screen 
          name="AdicionarCartao" 
          component={AdicionarCartaoScreen} 
          // Mostra um cabeçalho simples nestas telas
          options={{ 
            headerShown: true, 
            title: 'Adicionar Cartão',
            headerStyle: { backgroundColor: '#3F51B5' },
            headerTintColor: '#fff',
          }} 
        />
        <Stack.Screen 
          name="RecarregarCartao" 
          component={RecarregarCartaoScreen} 
          options={{ 
            headerShown: true, 
            title: 'Recarregar Cartão',
            headerStyle: { backgroundColor: '#3F51B5' },
            headerTintColor: '#fff',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;