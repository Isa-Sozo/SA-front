import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Button, 
  StyleSheet, 
  Alert, 
  SafeAreaView, 
  Platform,
  ActivityIndicator
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

const AdicionarCartaoScreen = () => {
  const [numeroCartao, setNumeroCartao] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();

  const handleAdicionar = async () => {
    if (!numeroCartao) {
      Alert.alert('Erro', 'Por favor, insira o número do cartão.');
      return;
    }

    setIsLoading(true);
    try {
      const userId = await AsyncStorage.getItem('userId');
      const token = await AsyncStorage.getItem('userToken');

      if (!userId || !token) {
        throw new Error('Usuário não autenticado');
      }

      const response = await fetch(`${API_BASE_URL}/cartoes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          id_usuario: parseInt(userId), 
          numero_cartao: numeroCartao
        })
      });

      if (response.ok) {
        Alert.alert('Sucesso', 'Cartão adicionado!');
        navigation.goBack(); // Volta para a tela anterior (Meus Cartões)
      } else {
        const data = await response.json();
        Alert.alert('Erro', data.erro || 'Não foi possível adicionar o cartão.');
      }
    } catch (err) {
      console.error('Erro ao adicionar cartão:', err);
      Alert.alert('Erro', 'Não foi possível conectar ao servidor.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Número do Cartão</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite os 16 dígitos do cartão"
          value={numeroCartao}
          onChangeText={setNumeroCartao}
          keyboardType="numeric"
          editable={!isLoading}
        />
        {isLoading ? (
          <ActivityIndicator size="large" color="#3F51B5" />
        ) : (
          <Button 
            title='Adicionar Cartão'
            onPress={handleAdicionar}
            color="#3F51B5"
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C5CAE9',
    paddingTop: 20, // Espaço do topo (já que o header é custom)
  },
  form: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    margin: 20,
    borderRadius: 8,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    fontSize: 16,
  },
});

export default AdicionarCartaoScreen;