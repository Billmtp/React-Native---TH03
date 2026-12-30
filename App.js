import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  Alert,
  Platform,
  StatusBar,
  StyleSheet,
} from 'react-native';
import {
  initDb,
  loadTasks,
  insertTask,
  updateTask,
  toggleTask,
  deleteTask,
} from './src/db/tasksDb';
import TaskRow from './src/components/TaskRow';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [keyword, setKeyword] = useState('');
  const [error, setError] = useState('');
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    async function setup() {
      try {
        await initDb();
        setDbReady(true);
        await refreshTasks('');
      } catch (e) {
        setError('Lỗi khởi tạo CSDL: ' + e.message);
      }
    }
    setup();
  }, []);

  const refreshTasks = async (searchText = keyword) => {
    try {
      const rows = await loadTasks(searchText);
      setTasks(rows);
    } catch (e) {
      setError('Lỗi tải dữ liệu: ' + e.message);
    }
  };

  const handleSearchChange = async (text) => {
    setKeyword(text);
    await refreshTasks(text);
  };

  const handleSubmit = async () => {
    const clean = title.trim();
    if (!clean) {
      setError('Vui lòng nhập tên công việc.');
      return;
    }
    if (clean.length > 120) {
      setError('Tên công việc tối đa 120 ký tự.');
      return;
    }

    try {
      if (editingId !== null) {
        await updateTask(editingId, clean);
        setEditingId(null);
      } else {
        await insertTask(clean);
      }
      setTitle('');
      setError('');
      await refreshTasks(keyword);
    } catch (e) {
      setError('Lỗi lưu công việc: ' + e.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setError('');
  };

  const handleEditClick = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setError('');
  };

  const handleToggleClick = async (task) => {
    try {
      await toggleTask(task.id, task.completed);
      await refreshTasks(keyword);
    } catch (e) {
      setError('Lỗi cập nhật trạng thái: ' + e.message);
    }
  };

  const handleDeleteClick = (task) => {
    Alert.alert(
      'Xác nhận xóa',
      'Xóa công việc "' + task.title + '"?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(task.id);
              await refreshTasks(keyword);
            } catch (e) {
              setError('Lỗi xóa công việc: ' + e.message);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Quản lý công việc SQLite</Text>
        <Text style={styles.headerSub}>
          {dbReady ? `Tổng số: ${tasks.length} công việc` : 'Đang khởi tạo SQLite...'}
        </Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập tên công việc..."
          placeholderTextColor="#888"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (error) setError('');
          }}
        />
        <View style={styles.buttonGroup}>
          <Pressable style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>
              {editingId !== null ? 'Lưu sửa' : 'Thêm'}
            </Text>
          </Pressable>
          {editingId !== null && (
            <Pressable style={styles.cancelButton} onPress={handleCancelEdit}>
              <Text style={styles.cancelButtonText}>Hủy</Text>
            </Pressable>
          )}
        </View>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm kiếm công việc..."
          placeholderTextColor="#888"
          value={keyword}
          onChangeText={handleSearchChange}
        />
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskRow
            task={item}
            onToggle={handleToggleClick}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        )}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {keyword.trim()
              ? 'Không tìm thấy công việc phù hợp.'
              : 'Chưa có công việc nào.'}
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    padding: 16,
    backgroundColor: '#007AFF',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSub: {
    fontSize: 13,
    color: '#e0e0e0',
    marginTop: 4,
  },
  formContainer: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#fafafa',
    marginBottom: 10,
  },
  buttonGroup: {
    flexDirection: 'row',
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 6,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#8E8E93',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  cancelButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    color: '#FF3B30',
    marginHorizontal: 16,
    marginTop: 8,
    fontSize: 14,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 8,
    fontSize: 14,
    backgroundColor: '#ffffff',
  },
  listContainer: {
    padding: 16,
    flexGrow: 1,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 32,
    fontSize: 15,
  },
});
