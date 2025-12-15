import React, { useState } from 'react';
import {View,Text,StyleSheet,TextInput,TouchableOpacity,ScrollView,Image,Alert
} from 'react-native';
import { updatePlatillo } from '../data/platillosDB';

export default function EditarPlatilloScreen({ route, navigation }) {
  const { platillo } = route.params;

  const [nombre, setNombre] = useState(platillo.nombre);
  const [descripcion, setDescripcion] = useState(platillo.descripcion);
  const [precio, setPrecio] = useState(platillo.precio.toString());
  const [imagen, setImagen] = useState(platillo.imagen);

  const handleActualizar = () => {
    // Validaciones
    if (!nombre.trim()) {
      Alert.alert('Error', 'El nombre es obligatorio');
      return;
    }
    if (!descripcion.trim()) {
      Alert.alert('Error', 'La descripción es obligatoria');
      return;
    }
    if (!precio || isNaN(precio) || parseFloat(precio) <= 0) {
      Alert.alert('Error', 'Ingresa un precio válido');
      return;
    }
    if (!imagen.trim()) {
      Alert.alert('Error', 'La URL de la imagen es obligatoria');
      return;
    }

    const success = updatePlatillo(platillo.id, nombre, descripcion, precio, imagen);
    
    if (success) {
      Alert.alert(
        'Éxito',
        'Platillo actualizado correctamente',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack()
          }
        ]
      );
    } else {
      Alert.alert('Error', 'No se pudo actualizar el platillo');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>El Fogon de Oro Menu</Text>
        <View style={styles.iconContainer}>
          <Text style={styles.headerIcon}>✏️</Text>
        </View>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.title}>Editar Platillo</Text>

        {imagen ? (
          <View style={styles.previewContainer}>
            <Image 
              source={{ uri: imagen }} 
              style={styles.preview}
              onError={() => Alert.alert('Error', 'URL de imagen inválida')}
            />
          </View>
        ) : (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>Vista previa de imagen</Text>
          </View>
        )}

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nombre del platillo *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: Lomo al trapo"
              value={nombre}
              onChangeText={setNombre}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Descripción *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe el platillo..."
              value={descripcion}
              onChangeText={setDescripcion}
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Precio (COP) *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: 45000"
              value={precio}
              onChangeText={setPrecio}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>URL de la imagen *</Text>
            <TextInput
              style={styles.input}
              placeholder="https://ejemplo.com/imagen.jpg"
              value={imagen}
              onChangeText={setImagen}
              autoCapitalize="none"
            />
            <Text style={styles.hint}>
              Ingresa una URL válida de imagen
            </Text>
          </View>

          <TouchableOpacity style={styles.updateButton} onPress={handleActualizar}>
            <Text style={styles.updateButtonText}>Guardar Cambios</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.cancelButton} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F6',
    paddingBottom: 50,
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
  backButton: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  iconContainer: {
    backgroundColor: '#fff',
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 20,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  previewContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  preview: {
    width: 200,
    height: 200,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  placeholderContainer: {
    width: 200,
    height: 200,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#ddd',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
    backgroundColor: '#f9f9f9',
  },
  placeholderText: {
    color: '#999',
    fontSize: 14,
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  hint: {
    fontSize: 11,
    color: '#999',
    marginTop: 5,
    fontStyle: 'italic',
  },
  updateButton: {
    backgroundColor: '#FF9800',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
});