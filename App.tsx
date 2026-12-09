import React from 'react';

import {
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import CompanyHeader from './CompanyHeader';
import EmployeeList from './EmployeeList';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />

        <View style={styles.header}>
          <CompanyHeader />
        </View>

        <View style={styles.employeeList}>
          <EmployeeList />
        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  header: {
    flex: 3,
  },

  employeeList: {
    flex: 7,
  },
});
