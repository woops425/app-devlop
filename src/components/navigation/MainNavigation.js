import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, SafeAreaView } from 'react-native';
import HomeScreen from '../../screens/HomeScreen/HomeScreen';
import PearlScreen from '../../screens/PearlScreen';
import ConsultationDetailScreen from '../../screens/ConsultationDetailScreen';
import SettingsScreen from '../settings/SettingsScreen';

// 임시로 텍스트 아이콘 사용
const TextIcon = ({ emoji, isActive, size = 24 }) => (
  <Text style={{ fontSize: size, opacity: isActive ? 1 : 0.6 }}>{emoji}</Text>
);

const MainNavigation = () => {
  const [activeTab, setActiveTab] = useState('home');

  const handleCategoryPress = (category) => {
    console.log('Category pressed:', category);
    // 나중에 상세 화면으로 네비게이션
  };

  const handleSettingsPress = () => {
    setActiveTab('settings');
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen 
            onCategoryPress={handleCategoryPress}
            onSettingsPress={handleSettingsPress}
          />
        );
      case 'consultation':
        return <ConsultationDetailScreen onBack={() => setActiveTab('home')} />;
      case 'pearl':
        return <PearlScreen onBack={() => setActiveTab('home')} />;
      case 'help':
        return <View style={styles.screenContainer}><Text>도움말 화면</Text></View>;
      case 'profile':
        return <View style={styles.screenContainer}><Text>프로필 화면</Text></View>;
      case 'settings':
        return <SettingsScreen onBack={() => setActiveTab('home')} />;
      default:
        return (
          <HomeScreen 
            onCategoryPress={handleCategoryPress}
            onSettingsPress={handleSettingsPress}
          />
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {renderScreen()}
      </View>
      
      {/* 하단 네비게이션 바 */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'home' && styles.activeNavItem]}
          onPress={() => setActiveTab('home')}
        >
          <TextIcon emoji="🏠" isActive={activeTab === 'home'} />
          <Text style={[styles.navText, activeTab === 'home' && styles.activeNavText]}>홈</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'consultation' && styles.activeNavItem]}
          onPress={() => setActiveTab('consultation')}
        >
          <TextIcon emoji="💬" isActive={activeTab === 'consultation'} />
          <Text style={[styles.navText, activeTab === 'consultation' && styles.activeNavText]}>상담</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'pearl' && styles.activeNavItem]}
          onPress={() => setActiveTab('pearl')}
        >
          <TextIcon emoji="💎" isActive={activeTab === 'pearl'} />
          <Text style={[styles.navText, activeTab === 'pearl' && styles.activeNavText]}>진주</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'help' && styles.activeNavItem]}
          onPress={() => setActiveTab('help')}
        >
          <TextIcon emoji="❓" isActive={activeTab === 'help'} />
          <Text style={[styles.navText, activeTab === 'help' && styles.activeNavText]}>도움말</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'profile' && styles.activeNavItem]}
          onPress={() => setActiveTab('profile')}
        >
          <TextIcon emoji="👤" isActive={activeTab === 'profile'} />
          <Text style={[styles.navText, activeTab === 'profile' && styles.activeNavText]}>프로필</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  screenContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeNavItem: {
    // 활성 상태 스타일
  },
  navText: {
    fontSize: 12,
    color: '#999999',
    marginTop: 4,
  },
  activeNavText: {
    color: '#6A74CF',
    fontWeight: 'bold',
  },
});

export default MainNavigation; 