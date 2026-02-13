import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

const TodoItem = ({ item, onToggle, onDelete }) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.text, item.completed && styles.completed]}>
        {item.title}
      </Text>

      <View style={styles.buttons}>
        <TouchableOpacity onPress={() => onToggle(item)}>
          <Text style={styles.done}>
            {item.completed ? 'Undo' : 'Done'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => onDelete(item.id)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default TodoItem

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: 'green',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 120,
  },
  done: {
    color: 'blue',
  },
  delete: {
    color: 'red',
  },
})
