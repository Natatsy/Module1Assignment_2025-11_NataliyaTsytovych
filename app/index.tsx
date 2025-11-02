import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, Platform } from 'react-native';
import { Task } from '../types';
import { getTasks, initDb, deleteTask, updateTask } from '../services/db';
import TaskItem from '../components/TaskItem';

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = () => {
    getTasks(setTasks);
  };

  useEffect(() => {
    if (Platform.OS !== 'web') {
      initDb();
    }
    loadTasks();
  }, []);

  return (
    <View className="p-4">
      <Text className="text-2xl font-bold mb-4">My Tasks</Text>
      <FlatList
        data={tasks}
        keyExtractor={item => item.id?.toString() || Math.random().toString()}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggleComplete={() => {
              updateTask({ ...item, completed: !item.completed }, loadTasks);
            }}
            onDelete={() => {
              deleteTask(item.id!, loadTasks);
            }}
          />
        )}
      />
      <Button title="Add Task" onPress={() => { /* Navigate to add-task screen */ }} />
    </View>
  );
}
