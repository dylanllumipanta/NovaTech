import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import ProfileCard from '../ProfileCard';

const empleados = [
  {
    id: '1',
    nombre: 'Ana Torres',
    cargo: 'Gerente General',
  },
  {
    id: '2',
    nombre: 'Carlos Mendoza',
    cargo: 'Desarrollador',
  },
  {
    id: '3',
    nombre: 'Sofia Ramirez',
    cargo: 'Diseñadora UX/UI',
  },
  {
    id: '4',
    nombre: 'Luis Herrera',
    cargo: 'Analista de Sistemas',
  },
  {
    id: '5',
    nombre: 'Maria Lopez',
    cargo: 'Recursos Humanos',
  },
  {
    id: '6',
    nombre: 'Diego Castro',
    cargo: 'Soporte Técnico',
  },
];

export default function EmployeeList() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Directorio de Empleados
      </Text>

      <FlatList
        data={empleados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProfileCard
            nombre={item.nombre}
            cargo={item.cargo}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginHorizontal: 16,
    marginTop: 15,
    marginBottom: 8,
  },

  list: {
    paddingBottom: 15,
  },
});
