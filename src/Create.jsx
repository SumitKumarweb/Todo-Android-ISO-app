import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import React, { useEffect, useState } from 'react';
import Allitems from './Allitems';

const Create = ({data ,setData}) => {
  const [itemName, setItemName] = useState('');
  const [stock, setStock] = useState(0);
  const [isEdit , setIsEdit] = useState(false)
  const [isCreatePage , setIsCreatePage] = useState(false)


  const handleAddItem = ()=>{
    if(itemName === '' || stock == 0) return;
    const item = {
      id:Date.now(),
      name:itemName,
      stock:stock,
      unit:'kg '
    }
    setData((prev)=>[...prev,item])
    setItemName('')
    setStock(0)
    setIsEdit(false)
  }

  const handleEditButton = (id)=>{
    setIsEdit(true)
    const getData = data.filter((item)=>item.id === id)
    const {name , stock} = getData[0]
    setItemName(name)
    setStock(()=> stock+"")
  }

  const handleDeleteButton = (id)=>{
    setData((prev) => prev.filter((item) => item.id !== id));
    // Reset form if deleting the item being edited
    if (isEdit) {
      setIsEdit(false);
      setItemName('');
      setStock(0);
    }
  }

  useEffect(()=>{
    setIsCreatePage(true)
  },[])

 
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.inputbox}
        placeholder="Enter your Item Name"
        value={itemName}
        onChangeText={setItemName}
        placeholderTextColor={'white'}
      />
      <TextInput
        style={styles.inputbox}
        placeholder="Enter your stock"
        value={stock}
        onChangeText={setStock}
        placeholderTextColor={'white'}
        keyboardType="number-pad"
      />

      <Pressable style={styles.btn} onPress={()=>handleAddItem()}>
        <Text style={styles.btnText}>
          {
            isEdit ? "Edit Item" : 'Add item'
          }
        </Text>
      </Pressable>
      <Allitems data={data} isCreatePage={isCreatePage} handleDeleteButton={handleDeleteButton} handleEditButton={handleEditButton}/>
    </View>
   
  );
};

export default Create;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    gap: 10,
    flex: 1,
  },
  inputbox: { 
    borderColor: 'white',
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    color:'white'
  },
  btn:{
    width:'100%',
    justifyContent:'center',
    alignItems:"center",
    paddingHorizontal:10,
    paddingVertical:5,
    borderRadius:6,
    backgroundColor:'white'
  },
  btnText:{
    color:'black',
    fontWeight:500
  }
});
