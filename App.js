// App.js
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import Vista from './src/screens/vistaPrivada';
import MenuAdminScreen from './src/screens/MenuAdminScreen';
import CrearPlatilloScreen from './src/screens/CrearPlatilloScreen';
import EditarPlatilloScreen from './src/screens/EditarPlatilloScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" 
        component={LoginScreen} />

        <Stack.Screen name="Register" 
        component={RegisterScreen} />

        <Stack.Screen name="vista" 
        component={Vista} />

        <Stack.Screen name="MenuAdmin" 
        component={MenuAdminScreen} />

        <Stack.Screen name="CrearPlatillo" 
        component={CrearPlatilloScreen} />

        <Stack.Screen name="EditarPlatillo" 
        component={EditarPlatilloScreen} />
        
      </Stack.Navigator>

    </NavigationContainer>
  );
}