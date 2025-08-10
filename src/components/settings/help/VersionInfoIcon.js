import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

const VersionInfoIcon = ({ width = 24, height = 24, color = '#2F3233' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.5"/>
    <Path d="M12 16V12" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M12.01 8H11.99" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);

export default VersionInfoIcon; 