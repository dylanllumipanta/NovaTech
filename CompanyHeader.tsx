import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

export default function CompanyHeader() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://i.pinimg.com/736x/a5/e1/93/a5e19359f7a639bd4058e94015c9b1ab.jpg',
        }}
        style={styles.logo}
      />

      <Text style={styles.companyName}>
        NovaTech
      </Text>

      <Text style={styles.slogan}>
        Innovación que transforma el futuro
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E3A8A',
    padding: 10,
  },

  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
  },

  companyName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  slogan: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#E5E7EB',
    marginTop: 8,
    textAlign: 'center',
  },
});
