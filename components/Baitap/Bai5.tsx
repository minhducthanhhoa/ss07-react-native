import React, { useReducer, useState } from 'react'
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  TextInput, 
  TouchableOpacity
} from 'react-native';

interface Todo {
  id: number;
  name: string;
  completed: boolean;
}

type Action = 
  | { type: 'ADD_TODO'; payload: { name: string } }
  | { type: 'TOGGLE_TODO'; payload: { id: number } }
  | { type: 'DELETE_TODO'; payload: { id: number } };

let nextId = 3; 

function todoReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD_TODO':
      if (!action.payload.name.trim()) return state; 
      return [
        ...state,
        {
          id: nextId++,
          name: action.payload.name,
          completed: false,
        },
      ];
    
    case 'TOGGLE_TODO':
      return state.map(todo => 
        todo.id === action.payload.id ? { ...todo, completed: !todo.completed } : todo
      );

    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload.id);
      
    default:
      return state;
  }
}

const initialTodos: Todo[] = [
  { id: 1, name: 'Create API login', completed: false },
  { id: 2, name: 'Update API Register', completed: false },
];

interface TodoItemProps {
    todo: Todo;
    dispatch: React.Dispatch<Action>;
}

function TodoItem({ todo, dispatch }: TodoItemProps) {
  return (
    <View style={styles.itemContainer}>
      <TouchableOpacity 
        style={styles.itemTextContainer} 
        onPress={() => dispatch({ type: 'TOGGLE_TODO', payload: { id: todo.id } })}
      >
        <Text style={[
            styles.itemText, 
            todo.completed && styles.itemTextCompleted 
        ]}>
          {todo.name}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => dispatch({ type: 'DELETE_TODO', payload: { id: todo.id } })}
      >
        <Text style={styles.deleteButtonText}>X</Text>
      </TouchableOpacity>
    </View>
  );
}
export default function Bai5() {
  const [todos, dispatch] = useReducer(todoReducer, initialTodos);
  const [newTodoName, setNewTodoName] = useState('');

  const handleAddTodo = () => {
    if (newTodoName.trim()) {
      dispatch({ type: 'ADD_TODO', payload: { name: newTodoName.trim() } });
      setNewTodoName(''); 
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Trang chủ</Text>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.textInput}
          placeholder="Thêm công việc mới..."
          value={newTodoName}
          onChangeText={setNewTodoName}
          onSubmitEditing={handleAddTodo}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddTodo}>
          <Text style={styles.addButtonText}>THÊM</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <TodoItem todo={item} dispatch={dispatch} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  headerContainer: {
    padding: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    marginBottom: 10,
  },
  textInput: {
    flex: 1,
    height: 40,
    paddingHorizontal: 10,
    backgroundColor: '#f8f8f8',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#3498db', 
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 5,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  
  listContent: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingLeft: 15,
    paddingRight: 5,
    borderRadius: 5,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemTextContainer: {
    flex: 1,
  },
  itemText: {
    fontSize: 16,
    color: '#333',
  },
  itemTextCompleted: {
    textDecorationLine: 'line-through', 
    color: '#888',
  },
  deleteButton: {
    marginLeft: 10,
    padding: 10,
  },
  deleteButtonText: {
    color: 'red',
    fontSize: 16,
    fontWeight: 'bold',
  },
});