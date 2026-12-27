import BreathingControls from '@/components/BreathingControls';
import BreathingRing from '@/components/BreathingRing';
import ExerciseDetailSheet, { ExerciseDetailSheetHandle } from '@/components/ExerciseDetailSheet';
import SettingsSheet, { SettingsSheetHandle } from '@/components/SettingsSheet';
import { useWallpaperForeground } from "@/components/Theme";
import { BreathingPhase } from "@/hooks/useBreathingCycle";
import { sessionStatusLabel } from "@/lib/breathingPhaseLabel";
import { Exercise } from "@/lib/storage";
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { BlurView } from 'expo-blur';
import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { SharedValue } from "react-native-reanimated";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

interface BreathingSessionLayoutProps {
  backgroundImage: string | null;
  currentExercise: Exercise | null;
  phase: BreathingPhase;
  timeLeft: number;
  radius: SharedValue<number>;
  strokeWidth: SharedValue<number>;
  isRunning: boolean;
  isPaused: boolean;
  isUIVisible: boolean;
  isSheetOpen: boolean;
  uiAnimatedStyle: React.ComponentProps<typeof Animated.View>["style"];
  sheetRef: React.RefObject<ExerciseDetailSheetHandle | null>;
  settingsSheetRef: React.RefObject<SettingsSheetHandle | null>;
  onScreenTap: () => void;
  onRingInnerPress: () => void;
  onStopAndExit: () => void;
  onInfoPress: () => void;
  onSettingsPress: () => void;
  onPlayPause: () => void;
  onCloseSheet: () => void;
  onSheetChange: (index: number) => void;
  onSheetDismiss: () => void;
}

export default function BreathingSessionLayout({
  backgroundImage,
  currentExercise,
  phase,
  timeLeft,
  radius,
  strokeWidth,
  isRunning,
  isPaused,
  isUIVisible,
  isSheetOpen,
  uiAnimatedStyle,
  sheetRef,
  settingsSheetRef,
  onScreenTap,
  onRingInnerPress,
  onStopAndExit,
  onInfoPress,
  onSettingsPress,
  onPlayPause,
  onCloseSheet,
  onSheetChange,
  onSheetDismiss,
}: BreathingSessionLayoutProps) {
  const wallpaperFg = useWallpaperForeground();
  const insets = useSafeAreaInsets();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <SafeAreaView
          edges={['bottom', 'left', 'right']}
          style={{ flex: 1, backgroundColor: backgroundImage ? 'transparent' : '#FFFFFF' }}
        >
          {/* Ring stays at visual center — not in flex flow with header/controls/dots. */}
          <Pressable
            testID="breathing.screen-tap"
            accessibilityRole="button"
            accessibilityLabel={sessionStatusLabel(phase, isPaused)}
            accessibilityHint={isPaused ? undefined : "Shows or hides the controls"}
            onPress={onScreenTap}
            style={[
              StyleSheet.absoluteFill,
              { justifyContent: 'center', alignItems: 'center' },
            ]}
          >
            <BreathingRing
              phase={phase}
              timeLeft={timeLeft}
              pattern={
                currentExercise ?? { inhale: 4, hold1: 4, exhale: 4, hold2: 4 }
              }
              isRunning={isRunning}
              isPaused={isPaused}
              radius={radius}
              strokeWidth={strokeWidth}
              onInnerPress={onRingInnerPress}
            />
          </Pressable>

          {/* Header - Back Arrow (Left) and Info Icon (Right) - Overlay, only visible when UI is shown */}
          <Animated.View style={[
            { 
              position: 'absolute',
              top: insets.top,
              left: 0,
              right: 0,
              flexDirection: 'row', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              paddingHorizontal: 24,
              paddingTop: 12,
              paddingBottom: 8,
              pointerEvents: isUIVisible ? 'auto' : 'none',
            },
            uiAnimatedStyle
          ]}>
            {/* Back Arrow */}
            <Pressable
              testID="breathing.back-button"
              accessibilityRole="button"
              accessibilityLabel="Exit session"
              hitSlop={10}
              onPress={onStopAndExit}
            >
              <Text style={{ color: wallpaperFg, fontSize: 28 }}>←</Text>
            </Pressable>
            
            {/* Info Icon */}
            <Pressable
              testID="breathing.info-button"
              accessibilityRole="button"
              accessibilityLabel="About this technique"
              hitSlop={8}
              onPress={onInfoPress}
              style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              borderWidth: 2,
              borderColor: wallpaperFg,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <Text style={{ color: wallpaperFg, fontSize: 16, fontWeight: '600' }}>i</Text>
            </Pressable>
          </Animated.View>

          {/* Bottom Control Buttons Row - Overlay, only visible when UI is shown */}
          <BreathingControls
            isRunning={isRunning}
            isUIVisible={isUIVisible}
            animatedStyle={uiAnimatedStyle}
            onSettingsPress={onSettingsPress}
            onPlayPause={onPlayPause}
            onStopPress={onStopAndExit}
          />

          {/* Blurred backdrop (tap to dismiss) */}
          {isSheetOpen && (
            <Pressable onPress={onCloseSheet} style={StyleSheet.absoluteFill}>
              <BlurView intensity={20} style={StyleSheet.absoluteFill} />
            </Pressable>
          )}

          {/* Bottom Sheet Modals */}
          <ExerciseDetailSheet 
            ref={sheetRef} 
            exercise={currentExercise}
            onChange={onSheetChange}
            onDismiss={onSheetDismiss}
          />
          
          <SettingsSheet 
            ref={settingsSheetRef}
            onChange={onSheetChange}
            onDismiss={onSheetDismiss}
          />
    </SafeAreaView>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
