
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, Pressable,ImageBackground,Image,TouchableOpacity 
} 
from 'react-native';
import { validateUser } from '../data/usersDB';

export default function LoginScreen({ navigation }) {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!correo || !password) {
      Alert.alert('Error', 'Debes ingresar correo y contraseña');
      return;
    }

    const result = validateUser(correo, password);
    console.log(result);

    if (!result.ok) {
      if (result.reason === 'not_found') {
        Alert.alert('Error', 'No existe un usuario con ese correo');
      } else if (result.reason === 'wrong_password') {
        Alert.alert('Error', 'Contraseña incorrecta');
      }
      return;
    }

    Alert.alert(
      'Bienvenido',
      `Hola ${result.user.nombre}, has iniciado sesión correctamente`,
      [
        {
          text: 'Continuar',
          onPress: () => navigation.navigate('vista', { user: result.user }),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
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
          <Text style={styles.label}>Correo</Text>
          <TextInput
            style={styles.input}
            placeholder="correo electronico"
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

        <TouchableOpacity style={styles.bt} onPress={handleLogin}>
          <Text style={styles.bt_Tex}>Acceder</Text>
        </TouchableOpacity>

        <Text style={styles.terminos}>
          Al continuar, acepta nuestros Términos y Política de privacidad.
        </Text>

        <Pressable onPress={() => navigation.navigate('Register')}>
          <Text style={styles.linkText}>
            ¿Olvidaste tu contraseña? | <Text style={styles.linkBold}>Crear cuenta</Text>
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