import { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Allitems from './Allitems';
import LowStock from './LowStock';
import Create from './Create';
export default function Home({data,setData}) {
  const [preview, setPreview] = useState(0);
  return (
    <View style={style.container}>
      <Text style={style.text}>Dashboard</Text>
      <View style={style.dashboardHeading}>
        <Pressable
          style={[
            style.btnContainer,
            preview === 0 ? { backgroundColor: 'teal' } : null,
          ]}
          onPress={() => setPreview(0)}
        >
          <Text
            style={[style.btnText, preview === 0 ? { color: 'white' } : null]}
          >
            ALL ITEMS
          </Text>
        </Pressable>
        <Pressable
          style={[
            style.btnContainer,
            preview === 1 ? { backgroundColor: 'teal' } : null,
          ]}
          onPress={() => setPreview(1)}
        >
          <Text
            style={[style.btnText, preview === 1 ? { color: 'white' } : null]}
          >
            Low Stock
          </Text>
        </Pressable>
        <Pressable
          style={[
            style.btnContainer,
            preview === 2 ? { backgroundColor: 'teal' } : null,
          ]}
          onPress={() => setPreview(2)}
        >
          <Text
            style={[style.btnText, preview === 2 ? { color: 'white' } : null]}
          >
            Create
          </Text>
        </Pressable>
      </View>

      {preview === 0 && <Allitems data={data} />}
      {preview === 1 && <Allitems data={data.filter((item)=> item.stock < 15)}/>}
      {preview === 2 && <Create data={data} setData={setData}/>}
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    fontSize: 20,
    color: 'white',
  },
  dashboardHeading: {
    flexDirection: 'row',
    gap: 10,
  },
  btnContainer: {
    borderRadius: 50,
    paddingHorizontal: 30,
    paddingVertical: 10,
    marginTop: 10,
    backgroundColor: 'white',
  },
  btnText: {
    color: 'black',
  },
});
