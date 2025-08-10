import React from 'react';
import { Text, StyleSheet } from 'react-native';

const PopularTabIcon = ({ isActive = false }) => {
  return (
    <Text style={[styles.text, isActive && styles.active]}>
      인기
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
    color: '#999999',
    fontWeight: '500',
  },
  active: {
    color: '#0E2A6C',
    fontWeight: 'bold',
  },
});

export default PopularTabIcon; 