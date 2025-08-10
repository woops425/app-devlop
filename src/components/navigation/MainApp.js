import React from 'react';
import { View, StyleSheet } from 'react-native';
import MainNavigation from './MainNavigation';

const MainApp = () => {
  return (
    <View style={styles.container}>
      <MainNavigation />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default MainApp; 