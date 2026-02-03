import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Platform, TouchableOpacity } from 'react-native';

interface WebFileInputProps {
  accept: string;
  onFileSelect: (file: File) => void;
  children: React.ReactNode;
  triggerRef?: React.MutableRefObject<(() => void) | null>;
}

export default function WebFileInput({ accept, onFileSelect, children, triggerRef }: WebFileInputProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web' && fileInputRef.current) {
      // @ts-ignore - Web-only DOM element
      const input = fileInputRef.current as HTMLInputElement;
      
      const handleFileChange = (e: Event) => {
        const target = e.target as HTMLInputElement;
        const file = target.files?.[0];
        if (file) {
          onFileSelect(file);
        }
      };

      input.addEventListener('change', handleFileChange);
      return () => {
        input.removeEventListener('change', handleFileChange);
      };
    }
  }, [onFileSelect]);

  const triggerFileInput = () => {
    if (Platform.OS === 'web' && fileInputRef.current) {
      // @ts-ignore - Web-only DOM element
      (fileInputRef.current as HTMLInputElement).click();
    }
  };

  useEffect(() => {
    if (triggerRef) {
      triggerRef.current = triggerFileInput;
    }
  }, [triggerRef]);

  if (Platform.OS !== 'web') {
    return <>{children}</>;
  }

  return (
    <View>
      {/* @ts-ignore - Web-only HTML element */}
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        style={{ display: 'none' }}
      />
      <TouchableOpacity activeOpacity={0.7} onPress={triggerFileInput} style={styles.clickableArea}>
        {children}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  clickableArea: {
    ...Platform.select({
      web: {
        cursor: 'pointer',
      },
    }),
  },
});
