// components/TaskStats.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Task } from '../types';

type Props = {
  tasks: Task[];
};

export default function TaskStats({ tasks }: Props) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
      <Text>Total: {total}</Text>
      <Text>Completed: {completed}</Text>
    </View>
  );
}
