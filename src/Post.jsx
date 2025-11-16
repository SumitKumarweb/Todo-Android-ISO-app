import { View, Text, StyleSheet, Image, useColorScheme } from 'react-native';
import React from 'react';

export default function Post() {
    const theme = useColorScheme()
    const isDark = theme === 'dark'
    console.log('Theme:', theme, 'isDark:', isDark)
  return (
    <View style={style.container}>
      <View style={style.userDetails}>
        <Image
          style={style.image}
          source={{
            uri: 'https://images.unsplash.com/photo-1636772523547-5577d04e8dc1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2066',
          }}
        />
        <Text style={[style.text , {color:isDark ? 'white' : 'black'}]}>SumitOnweb</Text>
      </View>
      <Image
        style={{width:'100%' , height:'78%' , borderRadius:5 }}
        resizeMode='cover'
        source={{uri:"https://images.unsplash.com/photo-1636772523547-5577d04e8dc1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2066"}}/>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    width: '90%',
    height: 500,
    borderColor: 'white',
    borderWidth: 1,
    borderRadius:5
  },
  image: {
    margin: 30,
    width: 50,
    height: 50,
    borderRadius: 50,
  },
  userDetails:{
    flexDirection:'row',
    alignItems:"center"
  },
  text:{
    fontSize:20,
    color:'white',
  }
});
