 import { View, Text, ScrollView, StyleSheet } from 'react-native'
 import Home from './src/Home'
import { useState } from 'react'

 export default function App() {
  const [data,setData ] = useState( [
    { id: 1, name: 'Rice', stock: 25, unit: 'kg' },
    { id: 2, name: 'Wheat', stock: 40, unit: 'kg' },
    { id: 3, name: 'Sugar', stock: 18, unit: 'kg' },
    { id: 4, name: 'Salt', stock: 12, unit: 'kg' },
    { id: 5, name: 'Milk', stock: 30, unit: 'litre' },
    { id: 6, name: 'Oil', stock: 20, unit: 'litre' },
    { id: 7, name: 'Butter', stock: 10, unit: 'kg' },
    { id: 8, name: 'Bread', stock: 15, unit: 'pcs' },
    { id: 9, name: 'Eggs', stock: 48, unit: 'pcs' },
    { id: 10, name: 'Potato', stock: 60, unit: 'kg' },
  ])
   return (
     <View style={style.container}>
       <Home data={data} setData={setData}/>
     </View>
   )
 }

 const style = StyleSheet.create({
  container:{
    marginTop:40,
    paddingHorizontal:25,
    flex: 1
  }
 })