import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, Image, TouchableOpacity, 
  ScrollView, Dimensions, TextInput, StatusBar 
} from 'react-native'; // Hapus SafeAreaView dari sini
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Sesuaikan IP ini dengan IP laptopmu lagi ya
    const API_URL = "http://192.168.1.17:3000/products"; 
    axios.get(API_URL).then(res => setProducts(res.data)).catch(e => console.log(e));
  }, []);

  return (
    <ScrollView style={styles.mainContainer}>
      {/* StatusBar dibuat transparan supaya warna biru navbar mentok ke atas */}
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* 1. NAVBAR (Sekarang pakai PaddingTop manual) */}
      <View style={styles.navbar}>
        <Ionicons name="menu-outline" size={28} color="white" />
        <Text style={styles.logoText}>RENTOPIA</Text>
        <View style={styles.navRight}>
          <Ionicons name="heart-outline" size={24} color="white" style={{marginRight: 15}} />
          <Ionicons name="notifications-outline" size={24} color="white" style={{marginRight: 15}} />
          <View>
            <Ionicons name="cart-outline" size={24} color="white" />
            <View style={styles.cartBadge}><Text style={styles.badgeText}>0</Text></View>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        
        {/* 2. USER GREETING */}
        <View style={styles.userCard}>
          <View>
            <Text style={styles.userGreeting}>Halo, User!</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location" size={14} color="#007BFF" />
              <Text style={styles.locationText}>Surabaya, ID</Text>
            </View>
          </View>
          <Image 
            source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyHZw4vwI3OD9sE8V0b1bu-R7wXE83KzX9lg&s' }} 
            style={styles.avatar} 
          />
        </View>

        {/* 3. HERO BANNER */}
        <View style={styles.heroContainer}>
            <Image 
                source={{ uri: 'https://i.pinimg.com/736x/a6/81/c8/a681c8503599e815c036e3a6fd21611c.jpg' }} 
                style={styles.heroImage} 
            />
            <View style={styles.heroOverlay}>
                <Text style={styles.heroTitle}>SEWA APA{"\n"}SAJA!</Text>
                <TouchableOpacity style={styles.heroBtn}>
                    <Text style={styles.heroBtnText}>Mulai Sewa Sekarang</Text>
                </TouchableOpacity>
            </View>
        </View>

        {/* 4. SEARCH & FILTER */}
        <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Rekomendasi untukmu</Text>
            <TouchableOpacity style={styles.filterBtn}>
                <Text style={styles.filterBtnText}>Berdasarkan</Text>
                <Ionicons name="chevron-down" size={14} color="#007BFF" />
            </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
            <View style={styles.searchInputRow}>
                <Ionicons name="search" size={20} color="#ccc" style={{marginRight: 10}} />
                <TextInput placeholder="Lagi butuh apa?" placeholderTextColor="#ccc" style={styles.input} />
            </View>
            <View style={styles.filterRow}>
                <View style={styles.miniDropdown}><Text style={styles.dropText}>Semua Kategori</Text><Ionicons name="chevron-down" size={12} color="#007BFF" /></View>
                <View style={styles.miniDropdown}><Text style={styles.dropText}>Urutkan</Text><Ionicons name="chevron-down" size={12} color="#007BFF" /></View>
            </View>
        </View>

        <Text style={[styles.sectionTitle, {marginLeft: 20, marginTop: 20}]}>Eksplor Produk</Text>

        {/* 5. PRODUCT GRID */}
        <View style={styles.grid}>
          {products.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.cardImg} />
              <View style={styles.cardContent}>
                <Text numberOfLines={1} style={styles.pTitle}>{item.title}</Text>
                <Text style={styles.pPrice}>Rp {item.price.toLocaleString()}</Text>
                <TouchableOpacity style={styles.btnSewa}><Text style={styles.btnSewaText}>Sewa</Text></TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* 6. Footer */}
        <View style={{height: 100}} />
        <View style={styles.footer}>
          <Text style={styles.footerLogo}>RENTOPIA</Text>
          <Text style={styles.footerSlogan}>Sewa apa saja, kapan saja, di mana saja.</Text>       
          <View style={styles.socialRow}>
            <Ionicons name="logo-instagram" size={20} color="#833ab4" style={{marginHorizontal: 10}} />
            <Ionicons name="logo-facebook" size={20} color="#1877f2" style={{marginHorizontal: 10}} />
            <Ionicons name="logo-twitter" size={20} color="#1da1f2" style={{marginHorizontal: 10}} />
          </View>

          <Text style={styles.copyright}>© 2026 Rentopia Team 3.</Text>
        </View>

        <View style={{height: 50}} />
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#02214b' }, // Background utama biru navbar
  navbar: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingTop: 50, // Memberi jarak dari jam HP
    paddingBottom: 15,
    backgroundColor: '#02214b' 
  },
  logoText: { color: 'white', fontSize: 20, fontWeight: 'bold', letterSpacing: 1 },
  navRight: { flexDirection: 'row', alignItems: 'center' },
  cartBadge: { position: 'absolute', top: -5, right: -5, backgroundColor: '#dc3545', borderRadius: 10, width: 16, height: 16, justifyContent: 'center', alignItems: 'center' },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },

  content: { flex: 1, backgroundColor: '#0d0232' }, // Background konten lebih gelap
  userCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: '#02214b', margin: 15, borderRadius: 15 },
  userGreeting: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  locationText: { color: 'white', fontSize: 14, marginLeft: 5 },
  avatar: { width: 50, height: 50, borderRadius: 25, borderWidth: 2, borderColor: '#007BFF' },

  heroContainer: { margin: 15, borderRadius: 20, overflow: 'hidden', height: 200 },
  heroImage: { width: '100%', height: '100%' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)', padding: 20, justifyContent: 'center' },
  heroTitle: { color: 'white', fontSize: 32, fontWeight: '900' },
  heroBtn: { backgroundColor: '#007BFF', alignSelf: 'flex-start', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10, marginTop: 15 },
  heroBtnText: { color: 'white', fontWeight: 'bold' },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 10 },
  sectionTitle: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  filterBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#02214b', padding: 8, borderRadius: 10 },
  filterBtnText: { color: '#007BFF', marginRight: 5, fontWeight: 'bold' },

  searchContainer: { backgroundColor: 'white', margin: 15, padding: 15, borderRadius: 15 },
  searchInputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f0f0', padding: 10, borderRadius: 10 },
  input: { flex: 1, color: '#333' },
  filterRow: { flexDirection: 'row', marginTop: 10, justifyContent: 'space-between' },
  miniDropdown: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f0f0', padding: 8, borderRadius: 8, width: '48%', justifyContent: 'space-between' },
  dropText: { fontSize: 12, color: '#666' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 15, marginTop: 10 },
  card: { width: width * 0.44, backgroundColor: '#02214b', borderRadius: 15, marginBottom: 15, overflow: 'hidden' },
  cardImg: { width: '100%', height: 120 },
  cardContent: { padding: 10 },
  pTitle: { color: 'white', fontWeight: 'bold' },
  pPrice: { color: '#007BFF', fontWeight: 'bold', marginVertical: 5 },
  btnSewa: { backgroundColor: '#007BFF', padding: 8, borderRadius: 8, alignItems: 'center' },
  btnSewaText: { color: 'white', fontSize: 12, fontWeight: 'bold' },

  footer: {padding: 40,alignItems: 'center', backgroundColor: '#02214b', marginTop: 20,borderTopWidth: 1,borderTopColor: 'rgba(255,255,255,0.1)'},
  footerLogo: {color: 'white',fontSize: 18,fontWeight: 'bold', marginBottom: 5},
  footerSlogan: {color: '#ccc',fontSize: 12,textAlign: 'center',marginBottom: 15},
  socialRow: {flexDirection: 'row',marginBottom: 15},
  copyright: {color: '#666',fontSize: 10},
});