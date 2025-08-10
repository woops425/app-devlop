import React from 'react';
import { View, StyleSheet } from 'react-native';

const TabIndicatorIcon = ({ isActive = false }) => {
  return (
    <View style={[styles.indicator, isActive && styles.active]} />
  );
};

const styles = StyleSheet.create({
  indicator: {
    width: 30,
    height: 3,
    backgroundColor: 'transparent',
    borderRadius: 1.5,
  },
  active: {
    backgroundColor: '#0E2A6C',
  },
});

export default TabIndicatorIcon; 