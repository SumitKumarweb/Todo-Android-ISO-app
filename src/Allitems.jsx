import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';

export default function Allitems({ data, isCreatePage = false ,handleEditButton=()=>{} , handleDeleteButton=()=>{}}) {
  return (
    <View style={styles.container}>
      {isCreatePage ? null : (
        <View style={styles.header}>
          <Text style={styles.headerText}>Items</Text>
          <Text style={styles.headerText}>QTY</Text>
        </View>
      )}

      {
        isCreatePage ? (
            <Text style={styles.createPageTitle}>
                Item List
            </Text>
        ) : null
      }

      <FlatList
        data={data}
        keyExtractor={item => item.id}
        style={styles.flatList}
        contentContainerStyle={styles.flatListContent}
        renderItem={({ item }) => (
          <View
            style={[
              styles.itemRow,
              item.stock < 15 ? { backgroundColor: 'red' } : null,
            ]}
          >
            <Text style={styles.itemText}>{item.name}</Text>
            {
                isCreatePage ? null : (<Text style={styles.itemText}>{item.stock}</Text>)
            }

            {
                isCreatePage ? (
                    <View style={styles.createPageEditDelete}> 
                        <Text style={styles.itemText}>{item.stock}</Text>
                        <Pressable onPress={()=>handleEditButton(item.id)}>
                            <Text style={styles.itemText}>Edit</Text>
                        </Pressable>
                        <Pressable onPress={()=>handleDeleteButton(item.id)}>
                            <Text style={styles.itemText}>Delete</Text>
                        </Pressable>
                    </View>
                ) : null
            }
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  headerText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    backgroundColor: 'teal',
    marginTop: 10,
    borderRadius: 10,
    padding: 10,
  },
  itemText: {
    color: 'white',
    fontSize: 14,
  },
  createPageTitle:{
    color:'white',
    fontSize:28
  },
  createPageEditDelete:{
    flexDirection:'row',
    gap:20
  },
  flatList: {
    flex: 1,
  },
  flatListContent: {
    paddingBottom: 20,
  }
});
