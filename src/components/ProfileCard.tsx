import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

type ProfileCardProps = {
  nombre: string;
  cargo: string;
};

export default function ProfileCard({
  nombre,
  cargo,
}: ProfileCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {nombre.charAt(0)}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.nombre}>
          {nombre}
        </Text>

        <Text style={styles.cargo}>
          {cargo}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 3,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },

  info: {
    marginLeft: 15,
  },

  nombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },

  cargo: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
});
