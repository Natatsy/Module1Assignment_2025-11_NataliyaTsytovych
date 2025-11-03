// components/TaskItem.tsx
import React from 'react';
import { View, Text, Button, Alert, Platform } from 'react-native';
import { Task } from '../types';

type Props = {
  task: Task;
  onToggleComplete: () => void;
  onDelete: () => void;
};

export default function TaskItem({ task, onToggleComplete, onDelete }: Props) {
  const confirmDelete = () => {
    if (Platform.OS === 'web') {
      if (confirm('Delete this task?')) onDelete();
      return;
    }
    Alert.alert('Delete', 'Delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: onDelete },
    ]);
  };

  return (
    <View style={{ padding: 12, backgroundColor: 'white', borderRadius: 8, marginBottom: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontWeight: 'bold', fontSize: 16, textDecorationLine: task.completed ? 'line-through' : 'none' }}>
          {task.title}
        </Text>
        <Text>{task.completed ? '✅' : '❌'}</Text>
      </View>
      {task.description ? <Text style={{ color: 'gray', marginTop: 4 }}>{task.description}</Text> : null}
      <Text style={{ fontSize: 12, color: 'gray' }}>Category: {task.category}</Text>

      <View style={{ flexDirection: 'row', marginTop: 8, justifyContent: 'space-between' }}>
        <Button title={task.completed ? 'Unmark' : 'Complete'} onPress={onToggleComplete} />
        <Button title="Delete" color="#d9534f" onPress={confirmDelete} />
      </View>
    </View>
  );
}
