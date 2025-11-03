// nativewind.d.ts
import 'nativewind';
import { TextProps as RNTextProps, ViewProps as RNViewProps, ImageProps as RNImageProps } from 'react-native';

declare module 'react-native' {
  interface TextProps extends RNTextProps {
    className?: string;
  }
  interface ViewProps extends RNViewProps {
    className?: string;
  }
  interface ImageProps extends RNImageProps {
    className?: string;
  }
}
