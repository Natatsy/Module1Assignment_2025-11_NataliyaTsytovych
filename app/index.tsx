// app/index.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Button, TextInput, FlatList, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import TaskItem from '../components/TaskItem';
import TaskStats from '../components/TaskStats';
import { Task } from '../types';
import { getTasks, toggleComplete, deleteTask } from '../services/db';
import { Picker } from '@react-native-picker/picker';

export default function TaskListScreen() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState('');
  const [showCompleted, setShowCompleted] = useState<'all' | 'completed' | 'incomplete'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Work' | 'Personal' | 'Health' | 'Other'>('All');

  // Load tasks from DB
  const loadTasks = async () => {
    const allTasks = await getTasks();
    setTasks(allTasks || []);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Filtered list based on search, completion, category
  const filtered = tasks.filter((t) => {
    if (
      search &&
      !t.title.toLowerCase().includes(search.toLowerCase()) &&
      !(t.description ?? '').toLowerCase().includes(search.toLowerCase())
    )
      return false;
    if (showCompleted === 'completed' && !t.completed) return false;
    if (showCompleted === 'incomplete' && t.completed) return false;
    if (categoryFilter !== 'All' && t.category !== categoryFilter) return false;
    return true;
  });

  return (
    <View className="flex-1 p-4 bg-gray-50">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-2xl font-bold">Tasks</Text>
        <Button title="Add" onPress={() => router.push('/add-task')} />
      </View>

      {/* Task statistics */}
      <TaskStats tasks={tasks} />

      {/* Search */}
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search tasks..."
        className="border px-2 py-2 rounded mb-2 bg-white"
      />

      {/* Filters */}
      <View className="flex-row space-x-2 mb-4">
        {/* Completion filter */}
        <View className="flex-1 border rounded bg-white">
          <Picker
            selectedValue={showCompleted}
            onValueChange={(val) => setShowCompleted(val as 'all' | 'completed' | 'incomplete')}
          >
            <Picker.Item label="All" value="all" />
            <Picker.Item label="Completed" value="completed" />
            <Picker.Item label="Incomplete" value="incomplete" />
          </Picker>
        </View>

        {/* Category filter */}
        <View className="flex-1 border rounded bg-white">
          <Picker
            selectedValue={categoryFilter}
            onValueChange={(val) =>
              setCategoryFilter(val as 'All' | 'Work' | 'Personal' | 'Health' | 'Other')
            }
          >
            <Picker.Item label="All categories" value="All" />
            <Picker.Item label="Work" value="Work" />
            <Picker.Item label="Personal" value="Personal" />
            <Picker.Item label="Health" value="Health" />
            <Picker.Item label="Other" value="Other" />
          </Picker>
        </View>
      </View>

      {/* Task list */}
      <FlatList
  data={filtered}
  keyExtractor={(item) => String(item.id ?? Math.random())} // Always string
  renderItem={({ item }) => (
    <TaskItem
      task={item}
      onToggleComplete={async () => {
        if (item.id != null) await toggleComplete(Number(item.id), !item.completed);
        loadTasks();
      }}
      onDelete={async () => {
        if (item.id != null) await deleteTask(Number(item.id));
        loadTasks();
      }}
    />
  )}
  ItemSeparatorComponent={() => <View className="h-2" />}
  contentContainerStyle={{ paddingBottom: 120 }}
/>

      {/* Settings button */}
      <View className="absolute bottom-6 left-6 right-6">
        <Button title="Settings" onPress={() => router.push('/settings')} />
      </View>
    </View>
  );
}
