import 'nativewind';
import { ViewProps as RNViewProps, TextProps as RNTextProps } from 'react-native';

declare module 'react-native' {
  interface ViewProps extends RNViewProps {
    className?: string;
  }
  interface TextProps extends RNTextProps {
    className?: string;
  }
}
