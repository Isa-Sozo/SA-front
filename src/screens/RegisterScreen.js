import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Button, 
  StyleSheet, 
  Alert, 
  Platform 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

const RegisterScreen = () => {
  const navigation = useNavigation();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  // Assumindo que seu backend não pede mais o CPF (baseado no controller)
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }
    if (senha !== confirmaSenha) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome,
          email,
          senha,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Sucesso', 'Conta criada! Faça o login.');
        navigation.navigate('Login'); // Volta para a tela de Login
      } else {
        Alert.alert('Erro no Cadastro', data.mensagem || 'Não foi possível criar a conta.');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível conectar ao servidor.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar conta</Text>

      <TextInput style={styles.input} placeholder="Nome completo" value={nome} onChangeText={setNome} editable={!isLoading} />
      <TextInput style={styles.input} placeholder="nome de usuário/email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" editable={!isLoading} />
      <TextInput style={styles.input} placeholder="crie uma senha" value={senha} onChangeText={setSenha} secureTextEntry editable={!isLoading} />
      <TextInput style={styles.input} placeholder="confirme sua senha" value={confirmaSenha} onChangeText={setConfirmaSenha} secureTextEntry editable={!isLoading} />

      <Button title={isLoading ? 'Enviando...' : 'ENVIAR'} onPress={handleRegister} disabled={isLoading} />
      <View style={{ marginTop: 10 }} />
      <Button 
        title="Já possui conta? Faça login"
        onPress={() => navigation.navigate('Login')} // Volta para Login
        disabled={isLoading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      padding: 20,
      backgroundColor: '#C5CAE9'
    },
    title: {
      fontSize: 32,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 30,
      color: '#3F51B5'
    },
    input: {
      backgroundColor: 'white',
      borderRadius: 8,
      padding: 15,
      marginBottom: 15,
      fontSize: 16,
    },
  });

export default RegisterScreen;