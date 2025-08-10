import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { SettingsIcon, NotificationIcon, BackIcon } from '../icons/SettingsIcons';
import SettingsTextIcon from '../settings/SettingsTextIcon';

const SettingsHeader = ({ onBack }) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <BackIcon width={24} height={24} />
      </TouchableOpacity>
      <View style={styles.headerCenter}>
        <SettingsTextIcon style={styles.headerTitleIcon} />
      </View>
      <View style={styles.headerRight}>
        <TouchableOpacity style={styles.headerIcon}>
          <SettingsIcon width={24} height={24} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerIcon}>
          <NotificationIcon width={24} height={24} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    padding: 10,
    zIndex: 1,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitleIcon: {
    marginVertical: 2,
  },
  headerRight: {
    flexDirection: 'row',
    marginLeft: 'auto',
  },
  headerIcon: {
    marginLeft: 15,
  },
});

export default SettingsHeader; 