import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ProductCard = ({ item, isGrid }) => {
  return (
    <View style={[styles.card, isGrid ? styles.gridCard : styles.listCard]}>
      <Text style={styles.emoji}>{item.image}</Text>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.price}>Rp {item.price.toLocaleString('id-ID')}</Text>
        <Text style={styles.rating}>⭐ {item.rating}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    margin: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  gridCard: { flex: 1, maxWidth: '46%' },
  listCard: { flexDirection: 'row', alignItems: 'center' },
  emoji: { fontSize: 40, marginRight: 15 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  category: { fontSize: 12, color: '#888', marginVertical: 2 },
  price: { fontSize: 14, fontWeight: 'bold', color: '#00AA5B' }, // Warna khas e-commerce
  rating: { fontSize: 12, marginTop: 4 }
});

export default ProductCard;