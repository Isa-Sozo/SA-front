import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Button,
  StyleSheet, 
  Alert,
  Platform,
  ActivityIndicator // Importa o ActivityIndicator
} from 'react-native';
import { useNavigation } from '@react-navigation/native'; // Para navegar

// A mesma lógica de URL da sua lista de empresas
const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

const LoginScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState(''); // Seu campo é "nome de usuário/email"
  const [senha, setSenha] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Estado de loading

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    // Inicia o loading
    setIsLoading(true); 

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email, 
          senha: senha,
        }),
      });

      const data = await response.json();

      if (response.ok) { // Status 200-299
        // Sucesso!
        Alert.alert('Sucesso', 'Login realizado!');
        
        // --- MUDANÇA AQUI ---
        // Navega para o "MainApp" (que contém as abas)
        // em vez de "Home".
        navigation.replace('MainApp');

      } else {
        // Leia "data.mensagem" (do seu backend)
        Alert.alert('Falha no Login', data.mensagem || 'Email ou senha inválidos.');
      }
    } catch (error) {
      console.error("ERRO DE CONEXÃO NO LOGIN:", error); 
      Alert.alert('Erro de Rede', 'Não foi possível conectar ao servidor. Verifique sua URL e se o servidor está rodando.');
    } finally {
      // Para o loading, independente de sucesso ou falha
      setIsLoading(false); 
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LOGIN</Text>

      <TextInput
        style={styles.input}
        placeholder="nome de usuário/email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        editable={!isLoading} // Desabilita input durante o loading
      />
      
      <TextInput
        style={styles.input}
        placeholder="senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        editable={!isLoading} // Desabilita input durante o loading
      />

      {/* Mostra ou o botão ou o "carregando" */}
      {isLoading ? (
        <ActivityIndicator size="large" color="#3F51B5" />
      ) : (
        <>
          <Button title="ENTRAR" onPress={handleLogin} />
          <View style={{ marginTop: 10 }} />
          <Button 
            title="Não tem conta ainda? Crie uma"
            onPress={() => navigation.navigate('Register')}
            disabled={isLoading} // Desabilita botão durante o loading
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#C5CAE9' // Cor parecida com a sua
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

export default LoginScreen;