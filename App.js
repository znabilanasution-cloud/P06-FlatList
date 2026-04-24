import React, { useState, useEffect } from 'react';
import { 
  View, Text, FlatList, TextInput, TouchableOpacity, 
  StyleSheet, SafeAreaView, RefreshControl 
} from 'react-native';
import { PRODUCTS } from './data/products';
import ProductCard from './components/ProductCard';

export default function App() {
  const [search, setSearch] = useState('');
  const [filteredData, setFilteredData] = useState(PRODUCTS);
  const [category, setCategory] = useState('Semua');
  const [isGrid, setIsGrid] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const categories = ['Semua', 'Smartphone', 'Laptop', 'Audio', 'Wearable'];

  // R5: Search & Filter Real-time
  useEffect(() => {
    let data = PRODUCTS.filter(item => 
      item.name.toLowerCase().includes(search.toLowerCase())
    );
    
    if (category !== 'Semua') {
      data = data.filter(item => item.category === category);
    }
    
    setFilteredData(data);
  }, [search, category]);

  // R6: Pull to Refresh
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  // R4: ListEmptyComponent
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🔍</Text>
      <Text style={styles.emptyText}>Waduh, produk nggak ketemu!</Text>
      <Text style={styles.emptyHint}>Coba cari kata kunci lain atau reset filter.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header UI */}
      <View style={styles.header}>
        <Text style={styles.title}>GadgetShop ⚡</Text>
        <Text style={styles.subtitle}>{filteredData.length} Produk ditemukan</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput 
          style={styles.searchInput}
          placeholder="Cari gadget impian..."
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* E1: Filter Chips */}
      <View style={{ height: 50 }}>
        <FlatList 
          horizontal
          data={categories}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={[styles.chip, category === item && styles.chipActive]}
              onPress={() => setCategory(item)}
            >
              <Text style={[styles.chipText, category === item && styles.chipTextActive]}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* E2: Toggle Grid/List */}
      <TouchableOpacity style={styles.toggleBtn} onPress={() => setIsGrid(!isGrid)}>
        <Text style={{ color: '#fff' }}>{isGrid ? '📱 Mode List' : '⏹️ Mode Grid'}</Text>
      </TouchableOpacity>

      {/* R1: FlatList Utama */}
      <FlatList
        key={isGrid ? 'G' : 'L'} // Penting: ganti key saat numColumns berubah
        data={filteredData}
        renderItem={({ item }) => <ProductCard item={item} isGrid={isGrid} />}
        keyExtractor={item => item.id} // R3: String ID
        numColumns={isGrid ? 2 : 1} // E2: Grid View
        ListEmptyComponent={renderEmpty} // R4
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} /> // R6
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  subtitle: { fontSize: 14, color: '#666' },
  searchContainer: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    margin: 15, 
    borderRadius: 10, 
    alignItems: 'center',
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  searchInput: { flex: 1, height: 45 },
  clearBtn: { fontSize: 18, color: '#999', marginLeft: 10 },
  chip: { 
    paddingHorizontal: 20, 
    paddingVertical: 8, 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    marginHorizontal: 5,
    height: 35,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  chipActive: { backgroundColor: '#00AA5B', borderColor: '#00AA5B' },
  chipText: { color: '#666' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  toggleBtn: {
    backgroundColor: '#333',
    padding: 10,
    margin: 15,
    borderRadius: 8,
    alignItems: 'center'
  },
  emptyContainer: { alignItems: 'center', marginTop: 50, padding: 20 },
  emptyIcon: { fontSize: 60, marginBottom: 10 },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  emptyHint: { color: '#888', textAlign: 'center', marginTop: 5 }
});