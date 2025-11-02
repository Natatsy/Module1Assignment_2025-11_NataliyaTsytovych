import React from 'react';
import { View, Text, Button } from 'react-native';
import { Task } from '../types';

const PriorityColor = {
  High: 'red',
  Medium: 'orange',
  Low: 'green',
};

type Props = {
  task: Task;
  onToggleComplete: () => void;
  onDelete: () => void;
};

export default function TaskItem({ task, onToggleComplete, onDelete }: Props) {
  return (
    <View className="p-2 mb-2 border rounded flex-row justify-between items-center">
      <View>
        <Text className={`font-bold text-[${PriorityColor[task.priority]}]`}>
          {task.title} ({task.priority})
        </Text>
        <Text>{task.description}</Text>
        <Text>{task.completed ? '✅ Completed' : '❌ Incomplete'}</Text>
      </View>
      <View>
        <Button title="Toggle" onPress={onToggleComplete} />
        <Button title="Delete" onPress={onDelete} />
      </View>
    </View>
  );
}
