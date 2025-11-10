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
import { useNavigation, useRoute } from '@react-navigation/native';

const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

const formatCurrency = (value) => {
  return `R$ ${parseFloat(value).toFixed(2).replace('.', ',')}`;
};

const RecarregarCartaoScreen = () => {
  const [valor, setValor] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();
  const route = useRoute(); // Pega os dados passados na navegação

  const { cartao } = route.params;

  const handleRecarregar = async () => {
    if (!valor || parseFloat(valor) <= 0) {
      Alert.alert('Erro', 'Por favor, insira um valor válido (maior que zero).');
      return;
    }

    setIsLoading(true);
    try {
      const token = await AsyncStorage.getItem('userToken');

      const response = await fetch(`${API_BASE_URL}/recargas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          id_cartao: cartao.id_cartao,
          valor: parseFloat(valor)
        })
      });

      if (response.ok) {
        Alert.alert('Sucesso', 'Recarga realizada!');
        navigation.goBack(); // Volta para a tela anterior (Meus Cartões)
      } else {
        const data = await response.json();
        Alert.alert('Erro', data.erro || 'Não foi possível fazer a recarga.');
      }
    } catch (err) {
      console.error('Erro ao recarregar:', err);
      Alert.alert('Erro', 'Não foi possível conectar ao servidor.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.infoLabel}>Cartão</Text>
        <Text style={styles.infoText}>{cartao.numero_cartao}</Text>

        <Text style={styles.infoLabel}>Saldo Atual</Text>
        <Text style={styles.infoText}>{formatCurrency(cartao.saldo)}</Text>

        <Text style={styles.label}>Valor da Recarga (R$)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 50.00"
          value={valor}
          onChangeText={setValor}
          keyboardType="numeric"
          editable={!isLoading}
        />
        {isLoading ? (
          <ActivityIndicator size="large" color="#3F51B5" />
        ) : (
          <Button 
            title='Confirmar Recarga'
            onPress={handleRecarregar}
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
    paddingTop: 20,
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
    marginTop: 20,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3F51B5',
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    fontSize: 16,
  },
});

export default RecarregarCartaoScreen;