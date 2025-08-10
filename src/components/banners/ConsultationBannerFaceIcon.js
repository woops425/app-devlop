import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

const ConsultationBannerFaceIcon = ({ width = 32, height = 32, color = '#FFFFFF' }) => (
  <Svg width={width} height={height} viewBox="0 0 32 32" fill="none">
    <Circle cx="16" cy="16" r="14" fill={color} opacity="0.2" />
    <Circle cx="16" cy="16" r="12" stroke={color} strokeWidth="2" />
    <Circle cx="12" cy="13" r="1.5" fill={color} />
    <Circle cx="20" cy="13" r="1.5" fill={color} />
    <Path 
      d="M12 19C12 19 13.5 21 16 21C18.5 21 20 19 20 19" 
      stroke={color} 
      strokeWidth="2" 
      strokeLinecap="round" 
    />
  </Svg>
);

export default ConsultationBannerFaceIcon; 