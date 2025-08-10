import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const ConsultationBanner = ({ onPress }) => {
  return (
    <TouchableOpacity style={styles.banner} onPress={onPress}>
      <View style={styles.content}>
        <Text style={styles.title}>전문가 상담</Text>
        <Text style={styles.subtitle}>지금 상담 받아보세요</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#6A74CF',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 10,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
});

export default ConsultationBanner; 