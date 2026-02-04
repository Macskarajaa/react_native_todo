import { useContext, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { data } from "../data/todos"
import { ThemeContext } from "@/constants/ThemeContext";
import Feather from '@expo/vector-icons/Feather';
import AntDesign from '@expo/vector-icons/AntDesign';

//<Feather name="moon" size={24} color="black" /> <AntDesign name="sun" size={24} color="black" />


export default function Index() {
  const {colorScheme, setColorScheme, theme} = useContext(ThemeContext)
  const [text, setText] = useState('')
  const [todos, setTodos] = useState(data)

  const add = () => {
    if(text.trim().length>0){
      const id=(new Date()).getTime()
      const newTodo={id,title:text,completed:false}
      setTodos([...todos,newTodo])
      setText("")
    }
  }

  const deleteTodo = (id) =>{
    setTodos(prev=>prev.filter(obj=>obj.id!=id))

  }
  const toggleTodo = (id) => {
    setTodos(prev => prev.map(obj => obj.id == id ? ({ ...obj, completed: !obj.completed }) : obj))
  }


  const renderItem = ({ item }) => {
    return (
      <View style={styles.todoItem}>
        <Text style={[styles.todoText, item.completed && styles.completed]}
          onPress={() => toggleTodo(item.id)}
        >{item.title}</Text>
        <Pressable>
          <Feather name="trash-2" size={24} color="red" onPress={()=>deleteTodo(item.id)}/>
        </Pressable>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input}
          placeholder="add new todo..."
          value={text}
          onChangeText={setText}
        />
        <Pressable style={styles.button} onPress={add}>
          <Text>
            add...
          </Text>
        </Pressable>
        <Pressable onPress={()=>setColorScheme(colorScheme=='dark' ? "light" : "dark")}>
          {colorScheme=='dark' ?
          <AntDesign name="sun" size={24} color={theme.text} />
          :
          <Feather name="moon" size={24} color={theme.text} />
          } 
        </Pressable>
      </View>
      <FlatList data={todos} renderItem={renderItem} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    padding: 10,
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "center",
    width: '100%',
    maxWidth: 600,
    marginHorizontal: "auto",
    padding: 10
  },
  input: {
    flex: 1,
    color: "white",
    borderWidth: 1,
    borderColor: 'lightgray',
    borderRadius: 5,
    padding: 10,
    marginRight: 10
  },
  button: {
    backgroundColor: "white",
    borderRadius: 5,
    padding: 10
  },
  todoItem: {
    flex: 1,
    color: "white",
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "white",
    padding: 5
  },
  todoText: {
    flex: 1,
    color: theme.text
  },
  completed: {
    textDecorationLine: "line-through",
    color: "gray"
  }

})


