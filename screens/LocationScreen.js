import React, { useState } from 'react';
import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';

// Bildirim ayarı
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function LocationScreen() {
  const [coords, setCoords] = useState(null);

  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Location access is required.');
      return;
    }
    
    const location = await Location.getCurrentPositionAsync({});
    setCoords(location.coords);

    // Bildirim gönder
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Location Retrieved! 📍",
        body: `Lat: ${location.coords.latitude}, Lng: ${location.coords.longitude}`,
      },
      trigger: null,
    });
  };

  return (
    <View style={styles.container}>
      <Button title="Get Current Location" onPress={getLocation} />
      {coords && (
        <View style={styles.result}>
          <Text style={styles.text}>Latitude: {coords.latitude}</Text>
          <Text style={styles.text}>Longitude: {coords.longitude}</Text>
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    padding: 20,
  },
  result: { marginTop: 20, alignItems: 'center' },
  text: { fontSize: 18, fontWeight: 'bold' },
});