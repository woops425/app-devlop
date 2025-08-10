import React from 'react';
import Svg, { Circle } from 'react-native-svg';

const SelfDevelopmentIcon = ({ size = 32, color = '#96CEB4' }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx="16" cy="16" r="14" fill={color} opacity="0.2" />
      <Circle cx="16" cy="16" r="10" fill={color} />
    </Svg>
  );
};

export default SelfDevelopmentIcon; 