import React from 'react';
import { TouchableOpacity } from 'react-native';
import { LucideIcon, Plus } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { cn } from '@/src/shared/utils/cn';

interface FloatingButtonProps {
  icon?: LucideIcon;
  onPress: () => void;
  className?: string;
  color?: string;
}

export const FloatingButton = ({ icon: Icon = Plus, onPress, className, color = "white" }: FloatingButtonProps) => {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      className={cn(
        'absolute bottom-8 right-8 w-16 h-16 bg-blue-600 rounded-full items-center justify-center shadow-xl shadow-blue-300',
        className
      )}
      style={{ elevation: 8 }}
    >
      <Icon size={30} color={color} strokeWidth={2.5} />
    </TouchableOpacity>
  );
};