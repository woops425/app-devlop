import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import SearchIcon from '../icons/SearchIcon';
import { SettingsIcon, NotificationIcon } from '../icons/SettingsIcons';

const HomeHeader = ({ onSettingsPress }) => {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>로고</Text>
      <View style={styles.headerIcons}>
        <TouchableOpacity style={styles.iconButton}>
          <SearchIcon width={24} height={24} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={onSettingsPress}>
          <SettingsIcon width={24} height={24} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <NotificationIcon width={24} height={24} />
        </TouchableOpacity>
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
    paddingTop: 28,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A275F',
    fontFamily: 'NotoSansKR-Bold',
    marginTop: 6,
    textAlign: 'center',
    flex: 1,
    marginLeft: 120,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: 15,
    marginTop: 6,
  },
});

export default HomeHeader; 