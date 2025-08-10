import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

export const HeartIcon = ({ width = 24, height = 24, color = '#FFFFFF' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z"
      fill={color}
    />
  </Svg>
);

export const StarIcon = ({ width = 24, height = 24, color = '#FFFFFF' }) => (
  <Svg width={width} height={width} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      fill={color}
    />
  </Svg>
);

export const ThumbsUpIcon = ({ width = 24, height = 24, color = '#FFFFFF' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Path
      d="M7 10V18H4V10H7ZM21 10C21 8.89 20.1 8 19 8H14L14.83 4.67C14.91 4.3 14.95 3.91 14.95 3.5C14.95 2.84 14.66 2.24 14.17 1.9L13.5 1.5L7.29 7.71C6.9 8.1 6.7 8.6 6.7 9.1V18C6.7 19.1 7.6 20 8.7 20H17C17.83 20 18.54 19.5 18.84 18.78L21.86 11.73C21.95 11.5 22 11.26 22 11V10.5C22 10.22 21.78 10 21.5 10H21Z"
      fill={color}
    />
  </Svg>
);

const ConsultationBannerIcons = ({ type, width = 24, height = 24, color = '#FFFFFF' }) => {
  switch (type) {
    case 'heart':
      return <HeartIcon width={width} height={height} color={color} />;
    case 'star':
      return <StarIcon width={width} height={height} color={color} />;
    case 'thumbsup':
      return <ThumbsUpIcon width={width} height={height} color={color} />;
    default:
      return <HeartIcon width={width} height={height} color={color} />;
  }
};

export default ConsultationBannerIcons; 