import React from 'react';
import Svg, { Text } from 'react-native-svg';

const RecommendTabIcon = ({ width = 25, height = 14, style, color = '#0E2A6C' }) => (
  <Svg width={width} height={height} viewBox="0 0 25 14" fill="none" style={style}>
    <Text x="2" y="11" fontSize="13" fontWeight="bold" fill={color} fontFamily="NotoSansKR-Bold">추천</Text>
  </Svg>
);

export default RecommendTabIcon; 