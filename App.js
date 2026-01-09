import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import CameraScreen from './screens/CameraScreen';
import LocationScreen from './screens/LocationScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Device Features' }} />
        <Stack.Screen name="Camera" component={CameraScreen} options={{ title: 'Camera & Gallery' }} />
        <Stack.Screen name="Location" component={LocationScreen} options={{ title: 'GPS & Notifications' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}