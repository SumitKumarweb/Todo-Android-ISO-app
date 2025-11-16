 import { View, Text, ScrollView, StyleSheet } from 'react-native'
 import Story from './src/Story'
 import Post from './src/Post'
 export default function App() {
   return (
     <ScrollView contentContainerStyle={style.container}>
       <Story/>
       <Post/>
       <Post/>
       <Post/>
       <Post/>
       <Post/>
       <Post/>
       <Post/>
       <Post/>
       <Post/>

     </ScrollView>
   )
 }

 const style = StyleSheet.create({
  container:{
    gap:20,
    justifyContent:'center',
    alignItems:'center'
  }
 })