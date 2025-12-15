import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, Pressable,ImageBackground,Image,TouchableOpacity 
} 
from 'react-native';
import { saveUser } from '../data/usersDB';

export default function RegisterScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!nombre || !correo || !password) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }

    const ok = saveUser(nombre, correo, password);

    if (!ok) {
      Alert.alert('Error', 'Ya existe un usuario con ese correo');
      return;
    }

    Alert.alert('Registro exitoso', 'Ahora puedes iniciar sesión', [
      {
        text: 'Ir a Login',
        onPress: () => navigation.navigate('Login'),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Imagen de fondo superior */}
      <ImageBackground
        source={require('../img/carne.png')}
        style={styles.headerImg}
        resizeMode="cover"
      >
        <View style={styles.sombra} />
      </ImageBackground>
      
      <View style={styles.Container_form}>
        <Text style={styles.titulo}>El Fogon de Oro</Text>

        <View style={styles.logoContainer}>
          <Image
        source={require('../img/logo.png')}
            
            style={styles.logo}
          />
        </View>

        <View style={styles.Grupo_input}>
          <Text style={styles.label}>Nombre</Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre de Usuario"
            placeholderTextColor="#999"
            value={nombre}
            onChangeText={setNombre}
          />
        </View>

        
        <View style={styles.Grupo_input}>
          <Text style={styles.label}>Correo</Text>
          <TextInput
            style={styles.input}
            placeholder="Correo electronico"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            value={correo}
            onChangeText={setCorreo}
          />
        </View>

        <View style={styles.Grupo_input}>
          <Text style={styles.label}>Contraseña</Text>
          <TextInput
            style={styles.input}
            placeholder="•••••"
            placeholderTextColor="#999"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Botón Registrar */}
        <TouchableOpacity style={styles.bt} onPress={handleRegister}>
          <Text style={styles.bt_Tex}>Registrar</Text>
        </TouchableOpacity>

        <Text style={styles.terminos}>
          Al continuar, acepta nuestros Términos y Política de privacidad.
        </Text>

        <Pressable onPress={() => navigation.navigate('Login')}>
          <Text style={styles.linkText}>
            ¿Ya tienes cuenta? <Text style={styles.linkBold}>Inicia Sesion</Text>
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerImg: {
    width: '100%',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sombra: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  Container_form: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    padding: 30,
    paddingTop: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    color: '#333',
    marginBottom: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#d4a574',
  },
  Grupo_input: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    marginLeft: 5,
  },
  input: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 25,
    fontSize: 14,
    color: '#333',
  },
  bt: {
    backgroundColor: '#000',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15,
  },
  bt_Tex: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  terminos: {
    fontSize: 11,
    color: '#999',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 16,
  },
  linkText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  linkBold: {
    fontWeight: 'bold',
    color: '#000',
  },
});