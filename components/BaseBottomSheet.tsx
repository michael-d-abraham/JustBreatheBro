import { BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from './Theme';

/**
 * Handle type for imperative control of BaseBottomSheet
 * @property {function} open - Opens the bottom sheet
 * @property {function} close - Closes the bottom sheet
 */
export type BaseBottomSheetHandle = {
  open: () => void;
  close: () => void;
};

/**
 * Props for BaseBottomSheet component
 * @property {string} [title] - Main title displayed at top of sheet (default header only)
 * @property {string} [subtitle] - Optional subtitle below title
 * @property {string[]} [snapPoints] - Sheet height snapPoints (default: ['80%'])
 * @property {boolean} [headerless] - Child owns scroll + header (inset grouped layout)
 * @property {React.ReactNode} children - Content to display in sheet
 * @property {function} [onChange] - Callback when sheet index changes
 * @property {function} [onDismiss] - Callback when sheet is dismissed
 */
interface BaseBottomSheetProps {
  title?: string;
  subtitle?: string;
  snapPoints?: string[];
  headerless?: boolean;
  /** Override modal fill — Settings / Scenes use tokens.settingsSheetBackground */
  backgroundColor?: string;
  children: React.ReactNode;
  onChange?: (index: number) => void;
  onDismiss?: () => void;
}

/**
 * BaseBottomSheet - Unified bottom sheet component for the entire app
 * 
 * **IMPORTANT: This is the ONLY component that should directly instantiate BottomSheetModal**
 * 
 * COLOR TOKEN CONTRACT:
 * This component uses ONLY the following tokens from Theme.tsx:
 * - tokens.bottomSheetBg: Base sheet fill (palette surface), blended to ~88% opacity for slight see-through
 * - tokens.bottomSheetText: Primary text color (PlatformColor('label'))
 * - tokens.settingsLabel: Large title in headerless / inset-grouped sheets (PlatformColor('label'))
 * - Handle indicator uses the same color as the sheet title (bottomSheetText or settingsLabel)
 * 
 * These tokens are:
 * - Independent from app theme colors (basic/grounded/calm/uplifting)
 * - Automatically adapt to system light/dark mode
 * - Respect manual appearance override (Settings > Appearance Mode)
 * 
 * CHILD COMPONENTS:
 * All child components should also use ONLY bottomSheet* tokens:
 * - tokens.bottomSheetBg
 * - tokens.bottomSheetText
 * - tokens.bottomSheetSecondaryText
 * - tokens.bottomSheetSeparator
 * 
 * DO NOT USE in bottom sheets:
 * - tokens.sceneBackground, tokens.surface, tokens.accentPrimary, etc.
 * - Raw hex colors for UI elements (feature preview colors are acceptable)
 * 
 * @example
 * ```tsx
 * <BaseBottomSheet
 *   ref={sheetRef}
 *   title="Settings"
 *   subtitle="Configure your preferences"
 *   onChange={handleChange}
 *   onDismiss={handleDismiss}
 * >
 *   <BottomSheetSectionTitle>Audio</BottomSheetSectionTitle>
 *   <BottomSheetToggleButton {...props} />
 * </BaseBottomSheet>
 * ```
 */
const BaseBottomSheet = forwardRef<BaseBottomSheetHandle, BaseBottomSheetProps>(
  (
    {
      title,
      subtitle,
      snapPoints,
      headerless = false,
      backgroundColor,
      children,
      onChange,
      onDismiss,
    },
    ref,
  ) => {
    const { tokens } = useTheme();
    const modalRef = useRef<BottomSheetModal>(null);

    const sheetBackgroundColor = backgroundColor ?? tokens.sceneBackground;

    const handleColor = tokens.bottomSheetText;

    useImperativeHandle(ref, () => ({
      open: () => modalRef.current?.present(),
      close: () => modalRef.current?.dismiss(),
    }));

    return (
      <BottomSheetModal
        ref={modalRef}
        // The library default makes the whole sheet one element, hiding its rows from VoiceOver.
        accessible={false}
        snapPoints={snapPoints || ['80%']}
        index={0}
        enablePanDownToClose={true}
        enableOverDrag={false}
        enableDynamicSizing={false}
        onChange={onChange}
        onDismiss={onDismiss}
        backgroundStyle={{ backgroundColor: sheetBackgroundColor }}
        handleIndicatorStyle={{
          backgroundColor: handleColor,
          width: 36,
          height: 5,
        }}
        handleStyle={{ paddingTop: 8, paddingBottom: 4 }}
      >
        {headerless ? (
          <View style={{ flex: 1 }}>{children}</View>
        ) : (
          <BottomSheetScrollView 
            style={{ flex: 1, paddingHorizontal: 20 }} 
            showsVerticalScrollIndicator={false}
          >
            {title ? (
              <Text style={{ 
                color: tokens.bottomSheetText, 
                fontSize: 28, 
                fontWeight: '700', 
                marginBottom: subtitle ? 8 : 24, 
                textAlign: 'center' 
              }}>
                {title}
              </Text>
            ) : null}

            {subtitle && (
              <Text style={{ 
                color: tokens.bottomSheetText, 
                fontSize: 16, 
                textAlign: 'center', 
                opacity: 0.8,
                marginBottom: 24
              }}>
                {subtitle}
              </Text>
            )}

            {children}

            <View style={{ height: 40 }} />
          </BottomSheetScrollView>
        )}
      </BottomSheetModal>
    );
  }
);

BaseBottomSheet.displayName = 'BaseBottomSheet';

export default BaseBottomSheet;
