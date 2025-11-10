import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Platform,
  SafeAreaView,
  TouchableOpacity,
  Button
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useIsFocused } from '@react-navigation/native'; // Importa useIsFocused

const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';
const API_URL = `${API_BASE_URL}/cartoes`;

const formatCurrency = (value) => {
  return `R$ ${parseFloat(value).toFixed(2).replace('.', ',')}`;
};

const CartoesScreen = () => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigation = useNavigation();
  const isFocused = useIsFocused(); // Hook para saber se a tela está em foco

  const fetchCartoes = async () => {
    setIsLoading(true); // Mostra o loading sempre que buscar
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        throw new Error('Token de autenticação não encontrado.');
      }

      const response = await fetch(API_URL, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) {
        throw new Error('Falha ao buscar dados: ' + response.statusText);
      }
      
      const json = await response.json();
      setData(json);
      setError(null); // Limpa erros anteriores
    } catch (err) {
      console.error("Erro em fetchCartoes:", err.message);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Só roda o fetch se a tela estiver em foco
    if (isFocused) {
      fetchCartoes();
    }
  }, [isFocused]); // O array [isFocused] faz o useEffect rodar sempre que o foco mudar

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      // Navega para a tela de recarga, passando o objeto 'item' (cartao)
      onPress={() => navigation.navigate('RecarregarCartao', { cartao: item })}
    >
      <View style={styles.cardTextContainer}>
        <Text style={styles.cardTitle}>Cartão final {item.numero_cartao}</Text>
        <Text style={styles.cardSubtitle}>SALDO: {formatCurrency(item.saldo)}</Text>
      </View>
      <Ionicons name="chevron-forward-outline" size={24} color="#3F51B5" />
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#3F51B5" />
        <Text style={styles.loadingText}>Carregando cartões...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>Erro ao carregar dados: {error}</Text>
        <Button title="Tentar Novamente" onPress={fetchCartoes} color="#3F51B5" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MEUS CARTÕES</Text>
      </View>
      
      <View style={styles.addButtonContainer}>
        <Button 
          title="Adicionar Cartão Existente"
          onPress={() => navigation.navigate('AdicionarCartao')}
          color="#3F51B5"
        />
      </View>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id_cartao.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#C5CAE9' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 10, fontSize: 16, color: '#3F51B5' },
  errorText: { fontSize: 16, color: '#D32F2F', textAlign: 'center', marginHorizontal: 20, marginBottom: 10 },
  header: { backgroundColor: '#3F51B5', padding: 20, paddingTop: 40, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: '#303F9F' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', letterSpacing: 1.5 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 20, marginVertical: 8, marginHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  cardTextContainer: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: '500', color: '#333' },
  cardSubtitle: { fontSize: 16, color: '#1B5E20', fontWeight: 'bold', marginTop: 8 },
  addButtonContainer: {
    margin: 16,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 3
  }
});

export default CartoesScreen;