import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const DetailHeader = ({ title, onBack, showSearchIcon = true, showNotificationIcon = true }) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backIcon}>‹</Text>
      </TouchableOpacity>
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={styles.headerRight}>
        {showSearchIcon && (
          <TouchableOpacity style={styles.headerIcon}>
            <Text style={styles.iconText}>🔍</Text>
          </TouchableOpacity>
        )}
        {showNotificationIcon && (
          <TouchableOpacity style={styles.headerIcon}>
            <Text style={styles.iconText}>🔔</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    padding: 5,
  },
  backIcon: {
    fontSize: 24,
    color: '#1A275F',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A275F',
    fontFamily: 'NotoSansKR-Bold',
  },
  headerRight: {
    flexDirection: 'row',
  },
  headerIcon: {
    marginLeft: 15,
  },
  iconText: {
    fontSize: 20,
    color: '#1A275F',
  },
});

export default DetailHeader; 