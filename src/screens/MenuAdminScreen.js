import React, { useState, useEffect } from 'react';
import {View,Text,StyleSheet,TextInput,FlatList,Image,TouchableOpacity,Alert
} from 'react-native';
import { getAllPlatillos, searchPlatillos, deletePlatillo } from '../data/platillosDB';

export default function MenuAdminScreen({ navigation }) {
  const [platillos, setPlatillos] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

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

  const handleEliminar = (id, nombre) => {
    Alert.alert(
      'Eliminar Platillo',
      `¿Estás seguro de eliminar "${nombre}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            const success = deletePlatillo(id);
            if (success) {
              Alert.alert('Éxito', 'Platillo eliminado');
              cargarPlatillos();
            }
          }
        }
      ]
    );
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

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => navigation.navigate('EditarPlatillo', { platillo: item })}
        >
          <Text style={styles.actionIcon}>✏️</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => handleEliminar(item.id, item.nombre)}
        >
          <Text style={styles.actionIcon}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>El Fogon de Oro Menu</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('CrearPlatillo')}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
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

      {/* Botón Eliminar (decorativo) */}
      {/* <View style={styles.filterContainer}>
        <View style={styles.filterBadge}>
          <TouchableOpacity
          onPress={() => navigation.navigate('vista')}
        >
          <Text style={styles.filterIcon}>b✏️</Text>         
        </TouchableOpacity>
          {/* <Text style={styles.filterText}></Text> *
        </View>
      </View> */}

      <FlatList
        data={platillos}
        renderItem={renderPlatillo}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No hay platillos disponibles</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F6',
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
  addButton: {
    backgroundColor: '#13d376ff',
    width: 40,
    height: 40,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 24,
    color: '#ffffffff',
    fontWeight: 'bold',
    
  },
  searchContainer: {
    margin: 15,
    marginBottom: 10,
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
  filterContainer: {
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  filterBadge: {
    backgroundColor: '#e53935',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  filterText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginRight: 5,
  },
  filterIcon: {
    fontSize: 14,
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 5,
  },
  editButton: {
    backgroundColor: '#FF9800',
  },
  deleteButton: {
    backgroundColor: '#757575',
  },
  actionIcon: {
    fontSize: 20,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#999',
  },
});