import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  Alert
} from 'react-native';
import { getAllPlatillos, searchPlatillos } from '../data/platillosDB';

export default function Vista({ route, navigation }) {
  const user = route?.params?.user;
  const [platillos, setPlatillos] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  console.log('Datos del usuario:', user);

  useEffect(() => {
    cargarPlatillos();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      cargarPlatillos();
    });
    return unsubscribe;
  }, [navigation]);

  const cargarPlatillos = () => {
    const datos = getAllPlatillos();
    setPlatillos(datos);
  };

  const handleSearch = (text) => {
    setSearchQuery(text);
    const resultados = searchPlatillos(text);
    setPlatillos(resultados);
  };

  const handleCerrarSesion = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar Sesión',
          style: 'destructive',
          onPress: () => navigation.navigate('Login')
        }
      ]
    );
  };

  const handleAdministrarMenu = () => {
    navigation.navigate('MenuAdmin');
  };

  const formatPrice = (price) => {
    return `$${price.toLocaleString('es-CO')}`;
  };

  const renderPlatillo = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.imagen }} style={styles.imagenPlatillo} />
      
      <View style={styles.infoContainer}>
        <Text style={styles.nombrePlatillo}>{item.nombre}</Text>
        <Text style={styles.descripcion}>{item.descripcion}</Text>
        <Text style={styles.precio}>{formatPrice(item.precio)}</Text>
      </View>

      
    </View>
  );

  if (!user) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>El Fogon de Oro Menu</Text>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>No se recibieron datos del usuario</Text>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.backButtonText}>Volver al Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>El Fogon de Oro Menu</Text>
        <View style={styles.userBadge}>
          <Text style={styles.userIcon}>👤</Text>
        </View>
      </View>

      {/* Botones de acción */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.logoutButton]}
          onPress={handleCerrarSesion}
        >
          <Text style={styles.actionIcon}>cerar sesion 🚪</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.adminButton]}
          onPress={handleAdministrarMenu}
        >
          <Text style={styles.actionIcon}>Admin ⚙️</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>¡Bienvenido, {user.nombre}!</Text>
        <Text style={styles.subtitleText}>Explora nuestro delicioso menú</Text>
        
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar platillo..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
        <Text style={styles.searchIcon}>🔍</Text>
      </View>

      <FlatList
        data={platillos}
        renderItem={renderPlatillo}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🍽️</Text>
            <Text style={styles.emptyText}>No hay platillos disponibles</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#000',
    padding: 20,
    paddingTop: 50,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  userBadge: {
    backgroundColor: '#fff',
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userIcon: {
    fontSize: 20,
  },
  welcomeContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitleText: {
    fontSize: 14,
    color: '#666',
  },
  searchContainer: {
    marginHorizontal: 15,
    marginBottom: 15,
    position: 'relative',
  },
  searchInput: {
    backgroundColor: '#e0e0e0',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingRight: 50,
    fontSize: 14,
  },
  searchIcon: {
    position: 'absolute',
    right: 20,
    top: 12,
    fontSize: 18,
  },
  listContent: {
    padding: 15,
    paddingTop: 5,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    flexDirection: 'row',
    padding: 10,
  },
  imagenPlatillo: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  nombrePlatillo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 4,
  },
  descripcion: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },
  precio: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e53935',
  },
  actionsContainer: {
    display: 'flex',
    flexDirection: 'row',
    gap: '10',
    marginTop: '10',
    marginLeft:'20',
    alignItems: 'center',

  },
  actionButton: {
    width: 80,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 5,
  },
  logoutButton: {
    backgroundColor: '#dc3545',
  },
  adminButton: {
    backgroundColor: '#4CAF50',
  },
  actionIcon: {
    fontSize: 10,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#dc3545',
    textAlign: 'center',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#000',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});