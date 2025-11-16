import { View, StyleSheet, FlatList} from 'react-native'

const data = [
  { id: 1, backgroundColor: "#FF5733" },
  { id: 2, backgroundColor: "#33FF57" },
  { id: 3, backgroundColor: "#3357FF" },
  { id: 4, backgroundColor: "#FF33A6" },
  { id: 5, backgroundColor: "#FFC300" },
  { id: 6, backgroundColor: "#DAF7A6" },
  { id: 7, backgroundColor: "#FF5733" },
  { id: 8, backgroundColor: "#C70039" },
  { id: 9, backgroundColor: "#900C3F" },
  { id: 10, backgroundColor: "#581845" },
  { id: 11, backgroundColor: "#1ABC9C" },
  { id: 12, backgroundColor: "#2ECC71" },
  { id: 13, backgroundColor: "#3498DB" },
  { id: 14, backgroundColor: "#9B59B6" },
  { id: 15, backgroundColor: "#34495E" },
  { id: 16, backgroundColor: "#16A085" },
  { id: 17, backgroundColor: "#27AE60" },
  { id: 18, backgroundColor: "#2980B9" },
  { id: 19, backgroundColor: "#8E44AD" },
  { id: 20, backgroundColor: "#FF5733" },
  { id: 21, backgroundColor: "#33FF57" },
  { id: 22, backgroundColor: "#3357FF" },
  { id: 23, backgroundColor: "#FF33A6" },
  { id: 24, backgroundColor: "#FFC300" },
  { id: 25, backgroundColor: "#DAF7A6" },
  { id: 26, backgroundColor: "#FF5733" },
  { id: 27, backgroundColor: "#C70039" },
  { id: 28, backgroundColor: "#900C3F" },
  { id: 29, backgroundColor: "#581845" },
  { id: 30, backgroundColor: "#1ABC9C" },
  { id: 31, backgroundColor: "#2ECC71" },
  { id: 32, backgroundColor: "#3498DB" },
  { id: 33, backgroundColor: "#9B59B6" },
  { id: 34, backgroundColor: "#34495E" },
  { id: 35, backgroundColor: "#16A085" },
  { id: 36, backgroundColor: "#27AE60" },
  { id: 37, backgroundColor: "#2980B9" },
  { id: 38, backgroundColor: "#8E44AD" },
  { id: 39, backgroundColor: "#2C3E50" }
];

 
export default function Story() {
  return (
    <FlatList 
      data={data}
      renderItem={({item}) => (
        <View style={[style.box, {backgroundColor: item.backgroundColor}]} />
      )}
      keyExtractor={item => item.id.toString()}
      horizontal={true}
      contentContainerStyle={style.container}
      showsHorizontalScrollIndicator={false}
      ItemSeparatorComponent={() => <View style={{width: 10 }} />}
    />
  )
}


const style = StyleSheet.create({
  container:{
    height:'15%',
    marginTop:50,
    marginHorizontal:40
  },
  image:{
    height:300,
    width:'100%',
    borderRadius:50,
  },
  text:{
    fontSize:20,
  },
  box:{
    borderRadius:50,
    borderColor:'white',
    borderWidth:1,
    width:50,
    height:50
  },
})