import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import BookIcon from '../components/icons/BookIcon';
import DetailHeader from '../components/headers/DetailHeader';

const ConsultationDetailScreen = ({ onBack }) => {
  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <DetailHeader title="스트레스" onBack={onBack} />

      <ScrollView style={styles.scrollView}>
        {/* 메인 이미지 영역 */}
        <View style={styles.mainImageArea}>
          <Text style={styles.mainImageText}>해당 상담 메인 이미지영역</Text>
          <View style={styles.imageShapes}>
            <View style={styles.shape1} />
            <View style={styles.shape2} />
            <View style={styles.shape3} />
          </View>
        </View>

        {/* 상담 개요 섹션 */}
        <View style={styles.overviewSection}>
          <View style={styles.ratingRow}>
            <View style={styles.stars}>
              <Text style={styles.star}>⭐</Text>
              <Text style={styles.star}>⭐</Text>
              <Text style={styles.star}>⭐</Text>
              <Text style={styles.star}>⭐</Text>
              <Text style={styles.starEmpty}>☆</Text>
            </View>
            <Text style={styles.ratingText}>4.0점</Text>
            <TouchableOpacity style={styles.bookmarkButton}>
              <BookIcon width={24} height={24} color="#2F3233" />
            </TouchableOpacity>
          </View>

          <Text style={styles.consultationTitle}>스트레스, 괜찮은걸까?</Text>
          <Text style={styles.consultationSubtitle}>특히 취약한 스트레스 요인과 대처 방안 찾기</Text>
        </View>

        {/* 메인 콘텐츠 설명 */}
        <View style={styles.contentSection}>
          <Text style={styles.contentTitle}>해당 상담에 대한 내용 메인 타이틀 자리입니다~~</Text>
          <Text style={styles.contentDescription}>
            상담 상세 설명이 들어갑니다~~{'\n'}
            상담 상세 설명이 들어갑니다~~{'\n'}
            상담 상세 설명이 들어갑니다~~{'\n'}
            상담 상세 설명이 들어갑니다~~{'\n'}
            상담 상세 설명이 들어갑니다~~{'\n'}
            상담 상세 설명이 들어갑니다~~
          </Text>
        </View>

        {/* 두번째 콘텐츠 타이틀 */}
        <View style={styles.secondContentSection}>
          <Text style={styles.contentTitle}>해당 상담에 대한 내용 두번째 타이틀이 있으면</Text>
          <Text style={styles.contentDescription}>
            이런식으로 들어가는것도 가능합니다~~
          </Text>
        </View>

        {/* 리뷰 섹션 */}
        <View style={styles.reviewSection}>
          <View style={styles.reviewHeader}>
            <Text style={styles.reviewTitle}>총 20개의 리뷰</Text>
            <TouchableOpacity>
              <Text style={styles.moreButton}>더보기 {'>'}</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.reviewScrollView}>
            <View style={styles.reviewCard}>
              <View style={styles.reviewRating}>
                <Text style={styles.reviewStars}>⭐⭐⭐⭐⭐</Text>
                <Text style={styles.reviewScore}>4.5점</Text>
              </View>
              <Text style={styles.reviewContent}>상담 후기 내용 상담 후기 내용...</Text>
            </View>
            <View style={styles.reviewCard}>
              <View style={styles.reviewRating}>
                <Text style={styles.reviewStars}>⭐⭐⭐⭐⭐</Text>
                <Text style={styles.reviewScore}>4.8점</Text>
              </View>
              <Text style={styles.reviewContent}>다른 상담 후기 내용...</Text>
            </View>
          </ScrollView>
        </View>
      </ScrollView>

      {/* 상담하기 버튼 - 네비게이션 바 바로 위로 이동 */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.consultationButton}>
          <Text style={styles.consultationButtonText}>상담하기(20진주)</Text>
        </TouchableOpacity>
      </View>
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
  },
  mainImageArea: {
    height: 200,
    backgroundColor: '#FFE4E1',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mainImageText: {
    fontSize: 16,
    color: '#1A275F',
    fontFamily: 'NotoSansKR-Medium',
  },
  imageShapes: {
    position: 'absolute',
    right: 20,
    top: 50,
  },
  shape1: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFB6C1',
    marginBottom: 10,
  },
  shape2: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFC0CB',
    marginBottom: 10,
  },
  shape3: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFDAB9',
  },
  overviewSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 10,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  stars: {
    flexDirection: 'row',
    marginRight: 10,
  },
  star: {
    fontSize: 18,
    marginRight: 2,
  },
  starEmpty: {
    fontSize: 18,
    marginRight: 2,
    color: '#E0E0E0',
  },
  ratingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A275F',
    fontFamily: 'NotoSansKR-Bold',
  },
  bookmarkButton: {
    marginLeft: 'auto',
  },
  bookmarkIcon: {
    fontSize: 20,
    color: '#1A275F',
  },
  consultationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 8,
    fontFamily: 'NotoSansKR-Bold',
  },
  consultationSubtitle: {
    fontSize: 16,
    color: '#707070',
    fontFamily: 'NotoSansKR-Regular',
  },
  contentSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 10,
  },
  secondContentSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 10,
  },
  contentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 15,
    fontFamily: 'NotoSansKR-Bold',
  },
  contentDescription: {
    fontSize: 16,
    color: '#2F3233',
    lineHeight: 24,
    fontFamily: 'NotoSansKR-Regular',
  },
  reviewSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 20, // 버튼과의 간격 조정
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  reviewTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1C1E',
    fontFamily: 'NotoSansKR-Bold',
  },
  moreButton: {
    fontSize: 14,
    color: '#1A275F',
    fontFamily: 'NotoSansKR-Medium',
  },
  reviewScrollView: {
    // 스타일 유지
  },
  reviewCard: {
    width: 200,
    backgroundColor: '#F9FAFC',
    borderRadius: 10,
    padding: 15,
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  reviewRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  reviewStars: {
    fontSize: 14,
    marginRight: 8,
  },
  reviewScore: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A275F',
    fontFamily: 'NotoSansKR-Bold',
  },
  reviewContent: {
    fontSize: 14,
    color: '#2F3233',
    fontFamily: 'NotoSansKR-Regular',
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  consultationButton: {
    backgroundColor: '#7B4AE2',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  consultationButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: 'NotoSansKR-Bold',
  },
});

export default ConsultationDetailScreen; 