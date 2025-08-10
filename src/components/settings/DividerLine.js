import React from 'react';
import { View, StyleSheet } from 'react-native';

const DividerLine = ({ style }) => {
  return <View style={[styles.divider, style]} />;
};

const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginVertical: 8,
  },
});

export default DividerLine; 