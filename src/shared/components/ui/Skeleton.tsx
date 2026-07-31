import React from 'react';
import SkeletonContent from 'react-native-skeleton-content';
import { ViewStyle } from 'react-native';

interface SkeletonProps {
  isLoading: boolean;
  layout: any[];
  children: React.ReactNode;
  containerStyle?: ViewStyle;
}

export const Skeleton = ({ isLoading, layout, children, containerStyle }: SkeletonProps) => {
  return (
    <SkeletonContent
      containerStyle={[{ flex: 1, width: '100%' }, containerStyle]}
      isLoading={isLoading}
      layout={layout}
      animationType="shiver"
      highlightColor="#f3f4f6"
      boneColor="#e5e7eb"
    >
      {children}
    </SkeletonContent>
  );
};