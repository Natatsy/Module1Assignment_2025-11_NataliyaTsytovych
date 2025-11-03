// app/add-task.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import { addTask } from '../services/db';
import { Task } from '../types';

export default function AddTaskScreen() {
  const router = useRouter();
  const [task, setTask] = useState<Task>({
    title: '',
    description: '',
    priority: 'Medium',
    category: 'Work',
    completed: false,
  });

  const save = async () => {
    if (!task.title) return Alert.alert('Error', 'Title is required.');
    await addTask(task);
    Alert.alert('Added', 'Task added successfully.');
    router.back();
  };

  return (
    <View className="flex-1 p-4 bg-white">
      <Text className="text-xl font-bold mb-2">New Task</Text>

      <TextInput
        className="border p-2 mb-2 rounded"
        placeholder="Title"
        value={task.title}
        onChangeText={(v) => setTask({ ...task, title: v })}
      />
      <TextInput
        className="border p-2 mb-2 rounded"
        placeholder="Description"
        value={task.description}
        onChangeText={(v) => setTask({ ...task, description: v })}
      />

      <Text>Priority</Text>
      <Picker selectedValue={task.priority} onValueChange={(v) => setTask({ ...task, priority: v })}>
        <Picker.Item label="High" value="High" />
        <Picker.Item label="Medium" value="Medium" />
        <Picker.Item label="Low" value="Low" />
      </Picker>

      <Text>Category</Text>
      <Picker selectedValue={task.category} onValueChange={(v) => setTask({ ...task, category: v })}>
        <Picker.Item label="Work" value="Work" />
        <Picker.Item label="Personal" value="Personal" />
        <Picker.Item label="Health" value="Health" />
      </Picker>

      <Button title="Save Task" onPress={save} />
    </View>
  );
}
