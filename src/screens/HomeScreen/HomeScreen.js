import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import CategoryTitleIcon from '../../components/icons/CategoryTitleIcon';
import ConsultationBanner from '../../components/banners/ConsultationBanner';
import HomeHeader from '../../components/headers/HomeHeader';
import TabIndicatorIcon from '../../components/tabs/TabIndicatorIcon';
import RecommendTabIcon from '../../components/tabs/RecommendTabIcon';
import FreeTabIcon from '../../components/tabs/FreeTabIcon';
import PopularTabIcon from '../../components/tabs/PopularTabIcon';
import StressIcon from './categories/StressIcon';
import InterpersonalIcon from './categories/InterpersonalIcon';
import AnxietyDepressionIcon from './categories/AnxietyDepressionIcon';
import SelfDevelopmentIcon from './categories/SelfDevelopmentIcon';
import GenderIdentityIcon from './categories/GenderIdentityIcon';
import HealthIcon from './categories/HealthIcon';
import SelfExplorationIcon from './categories/SelfExplorationIcon';
import SelfDiagnosisIcon from './categories/SelfDiagnosisIcon';

const categories = [
  { label: '스트레스', color: '#FF6B6B', icon: 'custom' },
  { label: '불안/우울', color: '#45B7D1', icon: 'anxiety' },
  { label: '대인관계', color: '#4ECDC4', icon: 'interpersonal' },
  { label: '자기개발', color: '#96CEB4', icon: 'selfdev' },
  { label: '성정체성', color: '#FFEAA7', icon: 'gender' },
  { label: '건강', color: '#DDA0DD', icon: 'health' },
  { label: '자아탐구', color: '#A8E6CF', icon: 'exploration' },
  { label: '마음진단', color: '#FFB3BA', icon: 'diagnosis' },
];

const HomeScreen = ({ onCategoryPress, onSettingsPress, onPearlPress }) => {
  const [activeTab, setActiveTab] = useState('추천');

  const renderRecommendedContent = () => (
    <>
      {/* 추천 배너 */}
      <ConsultationBanner style={{ alignSelf: 'center', marginVertical: 16 }} />

      {/* 상담 카테고리 */}
      <CategoryTitleIcon style={styles.categoryTitleIcon} />
      <View style={styles.categoryWSection}>
        <View style={styles.categoryRow}>
          {categories.map((cat, idx) => (
            <TouchableOpacity key={idx} style={styles.categoryItem} onPress={onCategoryPress}>
              {cat.icon === 'custom' ? (
                <StressIcon width={60} height={68} />
              ) : cat.icon === 'interpersonal' ? (
                <InterpersonalIcon width={60} height={68} />
              ) : cat.icon === 'anxiety' ? (
                <AnxietyDepressionIcon width={60} height={68} />
              ) : cat.icon === 'selfdev' ? (
                <SelfDevelopmentIcon width={60} height={68} />
              ) : cat.icon === 'gender' ? (
                <GenderIdentityIcon width={60} height={68} />
              ) : cat.icon === 'health' ? (
                <HealthIcon width={60} height={68} />
              ) : cat.icon === 'exploration' ? (
                <SelfExplorationIcon width={60} height={68} />
              ) : cat.icon === 'diagnosis' ? (
                <SelfDiagnosisIcon width={60} height={68} />
              ) : (
                <View style={[styles.categoryIcon, { backgroundColor: cat.color }]} />
              )}
              <Text style={styles.categoryLabel}>{cat.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </>
  );

  const renderPopularContent = () => (
    <>
      {/* 상담 인기순위 - 좌우 스크롤 */}
      <View style={styles.popularSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionIcon}>🏆</Text>
          <Text style={styles.sectionTitle}>상담 인기순위</Text>
        </View>
        <Text style={styles.sectionSubtitle}>1위에서 10위까지! 전체 상담 인기 순위를 한눈에 확인해 보세요!</Text>

        <ScrollView 
          horizontal 
          pagingEnabled 
          showsHorizontalScrollIndicator={false}
          style={styles.rankingScrollView}
        >
          {/* 1번 탭 */}
          <View style={styles.rankingPage}>
            <View style={styles.rankingList}>
              {[1, 2, 3, 4, 5].map((rank) => (
                <TouchableOpacity key={rank} style={styles.rankingItem} onPress={onCategoryPress}>
                  <View style={styles.rankingNumber}>
                    <Text style={styles.rankingText}>{rank}</Text>
                  </View>
                  <View style={styles.rankingContent}>
                    <Text style={styles.rankingTitle}>스트레스, 괜찮은걸까?</Text>
                    <Text style={styles.rankingSubtitle}>특히 취약한 스트레스 요인과 대처 방안 찾기</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* 2번 탭 */}
          <View style={styles.rankingPage}>
            <View style={styles.rankingList}>
              {[6, 7, 8, 9, 10].map((rank) => (
                <TouchableOpacity key={rank} style={styles.rankingItem} onPress={onCategoryPress}>
                  <View style={styles.rankingNumber}>
                    <Text style={styles.rankingText}>{rank}</Text>
                  </View>
                  <View style={styles.rankingContent}>
                    <Text style={styles.rankingTitle}>인간관계 개선하기</Text>
                    <Text style={styles.rankingSubtitle}>효과적인 소통과 관계 개선 방법</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        <View style={styles.pagination}>
          <View style={[styles.paginationDot, styles.paginationDotActive]} />
          <View style={styles.paginationDot} />
        </View>
      </View>

      {/* 실시간 인기상담 */}
      <View style={styles.realtimeSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionIcon}>⭐</Text>
          <Text style={styles.sectionTitle}>실시간 인기상담</Text>
        </View>
        <Text style={styles.sectionSubtitle}>다른 사람들은 어떤 고민이 있을까? 실시간으로 확인하는 인기상담!</Text>

        <View style={styles.realtimeGrid}>
          {[1, 2, 3, 4].map((item) => (
            <TouchableOpacity key={item} style={styles.realtimeCard} onPress={onCategoryPress}>
              <View style={styles.cardHeader}>
                <View style={styles.ratingContainer}>
                  <Text style={styles.ratingText}>4.5점 | 20진주</Text>
                </View>
                <TouchableOpacity style={styles.bookmarkIcon}>
                  <Text>🔖</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.cardTitle}>스트레스, 괜찮은걸까?</Text>
              <Text style={styles.cardSubtitle}>특히 취약한 스트레스 요인과 대처 방안 찾기</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </>
  );

  const renderFreeContent = () => (
    <View style={styles.freeSection}>
      <Text style={styles.sectionTitle}>무료 상담</Text>
      <Text style={styles.sectionSubtitle}>무료 상담 내용이 여기에 표시됩니다.</Text>
    </View>
  );

  const renderContent = () => {
    switch (activeTab) {
      case '추천':
        return renderRecommendedContent();
      case '무료':
        return renderFreeContent();
      case '인기':
        return renderPopularContent();
      default:
        return renderRecommendedContent();
    }
  };

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <HomeHeader onSettingsPress={onSettingsPress} />

      <ScrollView style={styles.scrollView}>
        {/* 추천/무료/인기 탭 */}
        <View style={styles.tabSection}>
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[styles.tabButton, activeTab === '추천' && styles.activeTabButton]}
              onPress={() => setActiveTab('추천')}
            >
              <RecommendTabIcon 
                color={activeTab === '추천' ? '#0E2A6C' : '#707070'} 
                style={styles.tabTextIcon} 
              />
              {activeTab === '추천' && <TabIndicatorIcon style={styles.tabIndicator} />}
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabButton, activeTab === '무료' && styles.activeTabButton]}
              onPress={() => setActiveTab('무료')}
            >
              <FreeTabIcon 
                color={activeTab === '무료' ? '#0E2A6C' : '#707070'} 
                style={styles.tabTextIcon} 
              />
              {activeTab === '무료' && <TabIndicatorIcon style={styles.tabIndicator} />}
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabButton, activeTab === '인기' && styles.activeTabButton]}
              onPress={() => setActiveTab('인기')}
            >
              <PopularTabIcon 
                color={activeTab === '인기' ? '#0E2A6C' : '#707070'} 
                style={styles.tabTextIcon} 
              />
              {activeTab === '인기' && <TabIndicatorIcon style={styles.tabIndicator} />}
            </TouchableOpacity>
          </View>

          {renderContent()}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFC',
  },

  scrollView: {
    flex: 1,
    paddingBottom: 80, // 네비게이션 바 높이만큼 패딩 추가
  },
  tabSection: {
    flex: 1,
    backgroundColor: '#EBEAEA',
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#EBEAEA',
    marginHorizontal: 0,
    marginTop: 0,
    paddingHorizontal: 20,
    paddingVertical: 15,
    justifyContent: 'flex-start',
  },
  tabButton: {
    flex: 0,
    paddingVertical: 8,
    alignItems: 'center',
    marginHorizontal: 0,
    paddingHorizontal: 15,
  },
  activeTabButton: {
    alignItems: 'center',
  },
  tabText: {
    fontSize: 18,
    color: '#707070',
    fontFamily: 'NotoSansKR-Medium',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#0E2A6C',
    fontFamily: 'NotoSansKR-Bold',
    fontWeight: 'bold',
  },
  tabIndicator: {
    marginTop: 0,
  },
  tabTextIcon: {
    marginBottom: 4,
  },
  categoryTitleIcon: {
    marginBottom: 15,
    marginHorizontal: 20,
  },
  recommendBanner: {
    backgroundColor: '#FFF3E0',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  recommendImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFC107',
    marginRight: 15,
  },
  recommendText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    flex: 1,
    fontFamily: 'NotoSansKR-Bold',
  },
  categoryWSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#999797',
    fontFamily: 'NotoSansKR-Bold',
    marginHorizontal: 20,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  categoryItem: {
    alignItems: 'center',
    marginBottom: 15,
    width: '22%',
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  categoryLabel: {
    fontSize: 14,
    color: '#2F3233',
    fontFamily: 'NotoSansKR-Regular',
  },
  popularSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#707070',
    marginBottom: 15,
    fontFamily: 'NotoSansKR-Regular',
  },
  rankingScrollView: {
    height: 300,
  },
  rankingPage: {
    width: 350,
  },
  rankingList: {
    // 기존 스타일 유지
  },
  rankingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  rankingNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#1A275F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  rankingText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'NotoSansKR-Bold',
  },
  rankingContent: {
    flex: 1,
  },
  rankingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 4,
    fontFamily: 'NotoSansKR-Bold',
  },
  rankingSubtitle: {
    fontSize: 14,
    color: '#707070',
    fontFamily: 'NotoSansKR-Regular',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: '#1A275F',
  },
  realtimeSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  realtimeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  realtimeCard: {
    width: '48%',
    backgroundColor: '#F9FAFC',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingContainer: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    fontSize: 12,
    color: '#1A275F',
    fontFamily: 'NotoSansKR-Medium',
  },
  bookmarkIcon: {
    // 스타일 유지
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 4,
    fontFamily: 'NotoSansKR-Bold',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#707070',
    fontFamily: 'NotoSansKR-Regular',
  },
  freeSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    marginHorizontal: 20,
    marginTop: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  categoryTitleIcon: {
    marginBottom: 15,
    marginHorizontal: 20,
  },
  categoryWSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryItem: {
    width: '22%',
    alignItems: 'center',
    marginBottom: 15,
  },
  categoryIcon: {
    width: 60,
    height: 68,
    borderRadius: 10,
    marginBottom: 8,
  },
  categoryLabel: {
    fontSize: 12,
    color: '#1C1C1E',
    textAlign: 'center',
    fontFamily: 'NotoSansKR-Medium',
  },
});

export default HomeScreen; 