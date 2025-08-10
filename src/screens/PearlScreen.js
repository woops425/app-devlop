import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const PearlScreen = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [userPearlCount, setUserPearlCount] = useState(30);

  const pearlPackages = [
    { pearls: 50, bonus: 20, price: '1,100원' },
    { pearls: 100, bonus: 30, price: '2,200원' },
    { pearls: 300, bonus: 100, price: '6,600원' },
    { pearls: 500, bonus: 200, price: '11,000원' },
    { pearls: 1000, bonus: 500, price: '22,000원' },
  ];

  const renderPearlRechargeContent = () => {
    return pearlPackages.map((item, index) => (
      <TouchableOpacity key={index} style={styles.packageItem}>
        <View style={styles.packageInfo}>
                  <View style={styles.packageMain}>
          <Text style={styles.pearlIconSmall}>💎</Text>
          <Text style={styles.packagePearls}>{item.pearls}진주</Text>
            {item.bonus > 0 && (
              <Text style={styles.packageBonus}> + 보너스 {item.bonus}진주</Text>
            )}
          </View>
          <Text style={styles.packagePrice}>{item.price}</Text>
        </View>
      </TouchableOpacity>
    ));
  };

  const renderFreeChargeContent = () => {
    return (
      <View style={styles.freeContent}>
        <Text style={styles.freeText}>무료 진주 획득 방법</Text>
        <TouchableOpacity style={styles.freeItem}>
          <Text style={styles.freeItemText}>매일 출석체크</Text>
          <Text style={styles.freeItemReward}>+5진주</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.freeItem}>
          <Text style={styles.freeItemText}>친구 초대</Text>
          <Text style={styles.freeItemReward}>+10진주</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* 임시 헤더 */}
      <View style={styles.tempHeader}>
        <Text style={styles.tempHeaderText}>진주 화면 🔍 🔔</Text>
      </View>

      {/* 임시 밸런스 섹션 */}
      <View style={styles.balanceSection}>
        <Text style={styles.balanceLabel}>보유 진주</Text>
        <View style={styles.balanceDisplay}>
          <Text style={styles.pearlIcon}>💎</Text>
          <Text style={styles.balanceAmount}>{userPearlCount}</Text>
        </View>
      </View>

      {/* 새로운 SVG 탭 네비게이션 */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 0 && styles.activeTabButton]}
          onPress={() => setActiveTab(0)}
        >
          <Text style={[styles.tabText, activeTab === 0 && styles.activeTabText]}>
            진주충전
          </Text>
          {activeTab === 0 && (
            <View style={styles.indicatorBar} />
          )}
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 1 && styles.activeTabButton]}
          onPress={() => setActiveTab(1)}
        >
          <Text style={[styles.tabText, activeTab === 1 && styles.activeTabText]}>
            무료충전소1
          </Text>
          {activeTab === 1 && (
            <View style={styles.indicatorBar} />
          )}
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 2 && styles.activeTabButton]}
          onPress={() => setActiveTab(2)}
        >
          <Text style={[styles.tabText, activeTab === 2 && styles.activeTabText]}>
            무료충전소2
          </Text>
          {activeTab === 2 && (
            <View style={styles.indicatorBar} />
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {activeTab === 0 && renderPearlRechargeContent()}
        {activeTab === 1 && renderFreeChargeContent()}
        {activeTab === 2 && renderFreeChargeContent()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  tempHeader: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  tempHeaderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  balanceSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  balanceDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pearlIcon: {
    fontSize: 20,
  },
  balanceAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    position: 'relative',
  },
  activeTabButton: {
    // 활성 상태 스타일
  },
  tabText: {
    fontSize: 14,
    color: '#999999',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#0E2A6C',
    fontWeight: 'bold',
  },
  indicatorBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#0E2A6C',
    borderRadius: 1.5,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  packageItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  packageInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  packageMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pearlIconSmall: {
    fontSize: 18,
  },
  packagePearls: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  packageBonus: {
    fontSize: 14,
    color: '#6A74CF',
    fontWeight: '500',
  },
  packagePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0E2A6C',
  },
  freeContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
  },
  freeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 16,
  },
  freeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  freeItemText: {
    fontSize: 16,
    color: '#1C1C1E',
  },
  freeItemReward: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6A74CF',
  },
});

export default PearlScreen; 