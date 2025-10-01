import { Text, ImageBackground, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import React from 'react';

const colors = {
  primary: '#00CED1',
  white: '#FFFFFF',
  black: '#000000'
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 30,
    paddingBottom: 60,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold' as const,
    color: colors.white,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    color: colors.white,
    marginBottom: 40,
    lineHeight: 24,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 30,
    alignSelf: 'flex-start' as const,
  },
  buttonText: {
    color: colors.black,
    fontSize: 18,
    fontWeight: '600' as const,
  },
})

const App = () => {
  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80' }}
      style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <Text style={styles.title}>Your Next Adventure Starts Here</Text>
      <Text style={styles.subtitle}>
        Life's too short to stay in one place. Find your next favorite city, beach, or mountain and let's get moving!
      </Text>
      
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Start Exploring</Text>
      </TouchableOpacity>
    </ImageBackground>
  )
}

export default App;