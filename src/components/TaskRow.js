import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function TaskRow({ task, onToggle, onEdit, onDelete }) {
  const isCompleted = task.completed === 1;

  return (
    <View style={styles.row}>
      <Pressable
        style={[styles.checkbox, isCompleted && styles.checkboxCompleted]}
        onPress={() => onToggle(task)}
      >
        {isCompleted && <Text style={styles.checkmark}>✓</Text>}
      </Pressable>

      <View style={styles.textContainer}>
        <Text
          style={[styles.title, isCompleted && styles.titleCompleted]}
          numberOfLines={2}
        >
          {task.title}
        </Text>
        <Text style={styles.date}>{task.created_at}</Text>
      </View>

      <Pressable style={styles.editButton} onPress={() => onEdit(task)}>
        <Text style={styles.editText}>Sửa</Text>
      </Pressable>

      <Pressable style={styles.deleteButton} onPress={() => onDelete(task)}>
        <Text style={styles.deleteText}>Xóa</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxCompleted: {
    backgroundColor: '#007AFF',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  textContainer: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 16,
    color: '#333333',
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#888888',
  },
  date: {
    fontSize: 11,
    color: '#999999',
    marginTop: 2,
  },
  editButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#FF9500',
    borderRadius: 4,
    marginRight: 6,
  },
  editText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  deleteButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#FF3B30',
    borderRadius: 4,
  },
  deleteText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
