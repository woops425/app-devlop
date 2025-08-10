import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

const BlockedAccountsIcon = ({ width = 24, height = 24, color = '#2F3233' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.5"/>
    <Path d="M4.93 4.93L19.07 19.07" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <Path
      d="M12 8C13.1046 8 14 8.89543 14 10C14 11.1046 13.1046 12 12 12C10.8954 12 10 11.1046 10 10C10 8.89543 10.8954 8 12 8Z"
      stroke={color}
      strokeWidth="1.5"
    />
    <Path
      d="M6 18C6 15.7909 7.79086 14 10 14H14C16.2091 14 18 15.7909 18 18"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </Svg>
);

export default BlockedAccountsIcon; 