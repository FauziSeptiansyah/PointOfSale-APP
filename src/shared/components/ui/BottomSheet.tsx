import React, { forwardRef, useMemo, useCallback } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import BottomSheet, {
  BottomSheetView,
  BottomSheetBackdrop,
  BottomSheetProps as GorhomProps,
} from '@gorhom/bottom-sheet';
import { cn } from '@/src/shared/utils/cn'; // Pastikan path ini sesuai struktur src/ lu

interface CustomBottomSheetProps extends Partial<GorhomProps> {
  children: React.ReactNode;
  snapPoints?: (string | number)[];
  title?: string;
  containerClassName?: string;
  showHandle?: boolean;
}

export const CustomBottomSheet = forwardRef<BottomSheet, CustomBottomSheetProps>(
  (
    {
      children,
      snapPoints,
      title,
      containerClassName,
      showHandle = true,
      ...props
    },
    ref
  ) => {
    // Memastikan snapPoints di-memo agar tidak re-render berat
    const memoSnapPoints = useMemo(
      () => snapPoints ?? ['25%', '50%', '90%'],
      [snapPoints]
    );

    // Backdrop dengan pressBehavior "close" agar user experience lebih natural
    const renderBackdrop = useCallback(
      (props: any) => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          opacity={0.4}
          pressBehavior="close"
        />
      ),
      []
    );

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={memoSnapPoints}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
        handleIndicatorStyle={
          showHandle 
            ? { backgroundColor: '#E5E7EB', width: 40, height: 4 } 
            : { display: 'none' }
        }
        backgroundStyle={styles.background}
        {...props}
      >
        <BottomSheetView 
          // Pakai onLayout agar BottomSheetView bisa mengkalkulasi tinggi konten otomatis
          className={cn(
            "p-6 pb-12", // pb-12 untuk space aman dari gesture bar iOS/Android
            containerClassName
          )}
        >
          {/* Header */}
          {title && (
            <View className="mb-6">
              <Text className="text-xl font-bold text-gray-900 tracking-tight">
                {title}
              </Text>
            </View>
          )}

          {/* Body */}
          <View>
            {children}
          </View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

const styles = StyleSheet.create({
  background: {
    borderRadius: 32,
    backgroundColor: 'white',
    // Shadow halus agar tidak terlihat "kotor"
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 10,
  },
});