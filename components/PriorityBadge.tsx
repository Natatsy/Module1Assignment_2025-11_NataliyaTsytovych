// components/PriorityBadge.tsx
import React from 'react';
import { Text } from 'react-native';

type Props = {
  priority: 'High' | 'Medium' | 'Low';
};

const COLORS = {
  High: 'text-red-600',
  Medium: 'text-orange-500',
  Low: 'text-green-500',
};

export default function PriorityBadge({ priority }: Props) {
  return <Text className={`font-bold ${COLORS[priority]}`}>{priority}</Text>;
}
