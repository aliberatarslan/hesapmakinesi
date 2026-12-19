
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity
} from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>

      <Text style={styles.logo}>Mangal Partisi</Text>

      <Text style={styles.subtitle}>Futbol Topu</Text>

      <Image
        source={{
          uri: 'https://plus.unsplash.com/premium_photo-1663133623858-f9573e2e587b?q=80&w=1170&auto=format&fit=crop'
        }}
        style={styles.image}
      />

      <View style={styles.card}>

        <Text style={styles.welcome}>
          Merhaba küçük Kaşif!
        </Text>

        <Text style={styles.description}>
          Hayvanları tanımaya ve eğlenceli sorular çözmeye hazır mısın?
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Animals')}
        >
          <Text style={styles.buttonText}>
            Hadi Başlayalım
          </Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.footer}>
        Eğlenceye hazır ol!
      </Text>

    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#E9F5FF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#f6ff00',
  },

  subtitle: {
    fontSize: 32,
    color: '#0400ff',
    marginTop: 8,
    marginBottom: 22,
  },

  image: {
    width: '100%',
    height: 250,
    borderRadius: 20,
  },

  card: {
    backgroundColor: 'white',
    width: '100%',
    padding: 22,
    borderRadius: 25,
    marginTop: 20,
    alignItems: 'center',
    elevation: 4,
  },

  welcome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#5534A5',
    textAlign: 'center',
  },

  description: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 18,
    lineHeight: 23,
  },

  button: {
    backgroundColor: '#8B5CF6',
    padding: 16,
    borderRadius: 15,
    width: '100%',
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  footer: {
    marginTop: 20,
    color: '#777',
    fontSize: 15,
  },

});



