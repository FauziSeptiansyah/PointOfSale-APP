import React from 'react';
import { Modal as RNModal, View, Text, TouchableWithoutFeedback, ModalProps as RNModalProps } from 'react-native';
import { BlurView } from 'expo-blur';
import { X } from 'lucide-react-native';
import { Button } from './Button';
import { cn } from '@/src/shared/utils/cn';

interface ModalProps extends RNModalProps {
  isVisible: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
}

export const Modal = ({ isVisible, onClose, title, description, children, footer, ...props }: ModalProps) => {
  return (
    <RNModal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      {...props}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <BlurView intensity={20} tint="dark" className="flex-1 justify-center items-center p-6">
          <TouchableWithoutFeedback>
            <View className="w-full max-w-md bg-white rounded-[32px] p-6 shadow-2xl">
              {/* Header */}
              <View className="flex-row justify-between items-start mb-4">
                <View className="flex-1">
                  {title && <Text className="text-xl font-bold text-gray-900">{title}</Text>}
                  {description && <Text className="text-sm text-gray-500 mt-1">{description}</Text>}
                </View>
                <Button variant="secondary" className="p-2 rounded-full" onPress={onClose} leftIcon={X} />
              </View>

              {/* Body */}
              <View className="mb-6">{children}</View>

              {/* Footer */}
              {footer ? <View>{footer}</View> : (
                <View className="flex-row gap-3">
                  <Button label="Batal" variant="secondary" className="flex-1" onPress={onClose} />
                  <Button label="Konfirmasi" variant="primary" className="flex-1" onPress={onClose} />
                </View>
              )}
            </View>
          </TouchableWithoutFeedback>
        </BlurView>
      </TouchableWithoutFeedback>
    </RNModal>
  );
};