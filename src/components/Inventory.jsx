import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
} from 'react-native';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';

const { width } = Dimensions.get('window');

// Vehicle Images
const fortuner = require('../Assets/fortuner.png');
const hondaCity = require('../Assets/hondacity.png');
const creta = require('../Assets/creta.png');
const ktmDuke = require('../Assets/ktmduke.png');
const tata407 = require('../Assets/Tata407.png');
const jcb = require('../Assets/JCB3DX2021.png');

// Logo
const logo = require('../Assets/logo.png.png');

const vehicles = [
  {
    id: 1,
    name: 'Toyota Fortuner 2022',
    number: 'MH01AB1234',
    fuel: 'Diesel',
    transmission: 'Automatic',
    branch: 'Mumbai',
    yard: 'Central Yard',
    status: 'Available',
    price: '₹32,50,000',
    image: fortuner,
  },
  {
    id: 2,
    name: 'Honda City 2021',
    number: 'MH15CD5678',
    fuel: 'Petrol',
    transmission: 'Manual',
    branch: 'Nashik',
    yard: 'Branch Yard',
    status: 'In Parking',
    price: '₹13,75,000',
    image: hondaCity,
  },
  {
    id: 3,
    name: 'Hyundai Creta 2022',
    number: 'MH12EF9012',
    fuel: 'Diesel',
    transmission: 'Automatic',
    branch: 'Pune',
    yard: 'Branch Yard',
    status: 'Available',
    price: '₹18,60,000',
    image: creta,
  },
  {
    id: 4,
    name: 'KTM Duke 390',
    number: 'MH01GH3456',
    fuel: 'Petrol',
    transmission: 'Manual',
    branch: 'Mumbai',
    yard: 'Central Yard',
    status: 'Service',
    price: '₹3,20,000',
    image: ktmDuke,
  },
  {
    id: 5,
    name: 'Tata 407',
    number: 'MH20IJ7890',
    fuel: 'Diesel',
    transmission: 'Manual',
    branch: 'Nashik',
    yard: 'Branch Yard',
    status: 'Sold',
    price: '₹8,20,000',
    image: tata407,
  },
  {
    id: 6,
    name: 'JCB 3DX',
    number: 'MH12KL3456',
    fuel: 'Diesel',
    transmission: 'Manual',
    branch: 'Pune',
    yard: 'Branch Yard',
    status: 'Available',
    price: '₹22,50,000',
    image: jcb,
  },
];

const statusColor = (status) => {
  switch (status) {
    case 'Available':
      return { bg: 'transparent', border: '#1F8A3B', text: '#1F8A3B' };

    case 'In Parking':
      return { bg: 'transparent', border: '#1E4FB9', text: '#1E4FB9' };

    case 'Service':
      return { bg: 'transparent', border: '#8D6800', text: '#8D6800' };

    case 'Sold':
      return { bg: 'transparent', border: '#7423A7', text: '#7423A7' };

    default:
      return { bg: 'transparent', border: '#555', text: '#555' };
  }
};

const Inventory = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>

        {/* HEADER */}

        <View style={styles.header}>

          <TouchableOpacity style={styles.menuButton}>
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>

          <Image
            source={logo}
            style={styles.logo}
            resizeMode="contain"
          />

          <TouchableOpacity style={styles.notification}>
            <Text style={styles.bellIcon}>🔔</Text>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>

          </TouchableOpacity>

        </View>
                {/* TITLE + SUMMARY */}

        <View style={styles.titleRow}>

          <View style={styles.titleContainer}>
            <Text style={styles.title}>INVENTORY</Text>

            <Text style={styles.subtitle}>
              Manage all your vehicles in stock
            </Text>
          </View>

          <View style={styles.summaryCard}>

            <View style={styles.summaryIcon}>
              <Text style={styles.summaryCar}>🚗</Text>
            </View>

            <View style={styles.summaryTextContainer}>
              <Text style={styles.summaryTitle}>
                TOTAL VEHICLES
              </Text>

              <Text style={styles.summaryCount}>
                1,248
              </Text>

              <Text style={styles.summaryBranch}>
                All Branches
              </Text>
            </View>

          </View>

        </View>

        {/* SEARCH */}

        <View style={styles.searchRow}>

          <View style={styles.searchBox}>

            <Text style={styles.searchIcon}>🔍</Text>

            <TextInput
              placeholder="Search vehicles..."
              placeholderTextColor="#888"
              style={styles.input}
            />

          </View>

          <TouchableOpacity style={styles.filterButton}>

            <Text style={styles.filterIcon}>⚙</Text>

            <Text style={styles.filterText}>
              FILTER
            </Text>

          </TouchableOpacity>

        </View>

        {/* CATEGORY */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}>

          <TouchableOpacity
            style={[
              styles.category,
              styles.activeCategory,
            ]}>

            <Text style={styles.categoryIcon}>🚗</Text>

            <Text style={styles.activeCategoryText}>
              ALL
            </Text>

            <Text style={styles.activeCategoryCount}>
              1248
            </Text>

          </TouchableOpacity>

          <TouchableOpacity style={styles.category}>

            <Text style={styles.categoryIcon}>🚘</Text>

            <Text style={styles.categoryText}>
              CARS
            </Text>

            <Text style={styles.categoryCount}>
              892
            </Text>

          </TouchableOpacity>

          <TouchableOpacity style={styles.category}>

            <Text style={styles.categoryIcon}>🏍</Text>

            <Text style={styles.categoryText}>
              BIKES
            </Text>

            <Text style={styles.categoryCount}>
              215
            </Text>

          </TouchableOpacity>

          <TouchableOpacity style={styles.category}>

            <Text style={styles.categoryIcon}>🚚</Text>

            <Text style={styles.categoryText}>
              TRUCKS
            </Text>

            <Text style={styles.categoryCount}>
              85
            </Text>

          </TouchableOpacity>

          <TouchableOpacity style={styles.category}>

            <Text style={styles.categoryIcon}>🏗</Text>

            <Text style={styles.categoryText}>
              MACHINERY
            </Text>

            <Text style={styles.categoryCount}>
              56
            </Text>

          </TouchableOpacity>

        </ScrollView>

        {/* TABLE HEADER */}

        <View style={styles.tableHeader}>

          <Text
            style={[
              styles.tableText,
              { flex: 2.2 },
            ]}>
            Vehicle Details
          </Text>

          <Text
            style={[
              styles.tableText,
              { flex: 0.8 },
            ]}>
            Branch
          </Text>

          <Text
            style={[
              styles.tableText,
              { flex: 0.9 },
            ]}>
            Status
          </Text>

          <Text
            style={[
              styles.tableText,
              { flex: 1 },
            ]}>
            Price
          </Text>

          <View style={{ width: 24 }} />

        </View>

                {/* VEHICLE LIST */}

        {vehicles.map((item) => (
  <View key={item.id} style={styles.vehicleCard}>

    <Image
      source={item.image}
      style={styles.vehicleImage}
      resizeMode="cover"
    />

    <View style={styles.vehicleContent}>

      <View style={styles.topRow}>
        <Text style={styles.vehicleName}>
          {item.name}
        </Text>

        <Text style={styles.price}>
          {item.price}
        </Text>
      </View>

      <Text style={styles.vehicleNumber}>
        {item.number}
      </Text>

      <Text style={styles.vehicleSpec}>
        {item.fuel} • {item.transmission}
      </Text>

      <View style={styles.bottomRow}>

        <View>
          <Text style={styles.branch}>
            {item.branch}
          </Text>

          <Text style={styles.yard}>
            {item.yard}
          </Text>
        </View>

        <View
          style={[
            styles.status,
            {
              borderColor: statusColor(item.status).border,
              backgroundColor: 'transparent',
            },
          ]}>

          <Text
            style={[
              styles.statusText,
              {color: statusColor(item.status).text},
            ]}>
            {item.status}
          </Text>

        </View>

      </View>

    </View>

  </View>
))}

        {/* ADD VEHICLE */}

        <TouchableOpacity style={styles.addButton}>

          <Text style={styles.plusIcon}>
            ＋
          </Text>

          <Text style={styles.addText}>
            ADD VEHICLE
          </Text>

        </TouchableOpacity>

        {/* STATISTICS */}

        <View style={styles.statsContainer}>

          <View style={styles.statBox}>
            <Text style={styles.statIcon}>🚗</Text>
            <Text style={styles.statTitle}>Available</Text>
            <Text style={styles.statNumber}>892</Text>
            <Text style={styles.statPercent}>71.6%</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statIcon}>🅿️</Text>
            <Text style={styles.statTitle}>Parking</Text>
            <Text style={styles.statNumber}>215</Text>
            <Text style={styles.statPercent}>17.2%</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statIcon}>🔧</Text>
            <Text style={styles.statTitle}>Service</Text>
            <Text style={styles.statNumber}>85</Text>
            <Text style={styles.statPercent}>6.8%</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statIcon}>✅</Text>
            <Text style={styles.statTitle}>Sold</Text>
            <Text style={styles.statNumber}>56</Text>
            <Text style={styles.statPercent}>4.4%</Text>
          </View>

        </View>

        <View style={{ height: 80 }} />

      </ScrollView>

      {/* BOTTOM NAVIGATION */}

      <View style={styles.bottomNav}>

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Text
            style={[
              styles.navIcon,
              { color: '#D4A63A' },
            ]}>
            🚗
          </Text>

          <Text
            style={[
              styles.navText,
              { color: '#D4A63A' },
            ]}>
            Inventory
          </Text>

        </TouchableOpacity>

        <TouchableOpacity style={styles.scanButton}>
          <Text style={styles.scanIcon}>📷</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🅿️</Text>
          <Text style={styles.navText}>Parking</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📊</Text>
          <Text style={styles.navText}>Reports</Text>
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070707',
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 120,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 16,
  },

  menuButton: {
    padding: 8,
  },

  menuIcon: {
    fontSize: 28,
    color: '#D4A63A',
  },

  logo: {
    width: 170,
    height: 75,
    resizeMode: 'contain',
  },

  notification: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#141414',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2C2C2C',
  },

  bellIcon: {
    fontSize: 22,
  },

  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#D4A63A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  badgeText: {
    color: '#000',
    fontSize: 10,
    fontWeight: 'bold',
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },

  titleContainer: {
    flex: 1,
  },

  title: {
    color: '#D4A63A',
    fontSize: 28,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#AAA',
    fontSize: 14,
    marginTop: 4,
  },

  summaryCard: {
    backgroundColor: '#141414',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#2C2C2C',
  },

  summaryTitle: {
    color: '#AAA',
    fontSize: 10,
  },

  summaryCount: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  summaryBranch: {
    color: '#D4A63A',
    fontSize: 11,
  },

  searchRow: {
    flexDirection: 'row',
    marginTop: 16,
    marginBottom: 12,
  },

  searchBox: {
    flex: 1,
    backgroundColor: '#141414',
    borderRadius: 15,
    paddingHorizontal: 15,
    marginRight: 10,
  },

  input: {
    color: '#FFF',
    height: 50,
  },

  filterButton: {
    backgroundColor: '#D4A63A',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
  },

  filterText: {
    color: '#000',
    fontWeight: 'bold',
  },

  categoryScroll: {
    marginVertical: 18,
  },

  category: {
    backgroundColor: '#141414',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginRight: 12,
    width: 95,
  },

  activeCategory: {
    borderWidth: 2,
    borderColor: '#D4A63A',
  },

  categoryText: {
    color: '#FFF',
    fontWeight: 'bold',
    marginTop: 5,
  },

  activeCategoryText: {
    color: '#D4A63A',
    fontWeight: 'bold',
    marginTop: 5,
  },

  categoryCount: {
    color: '#AAA',
    fontSize: 12,
  },

  activeCategoryCount: {
    color: '#D4A63A',
    fontSize: 12,
  },

  tableHeader: {
    flexDirection: 'row',
    marginBottom: 10,
  },

  tableText: {
    color: '#D4A63A',
    fontWeight: 'bold',
    fontSize: 12,
  },

  vehicleCard: {
  flexDirection: 'row',
  backgroundColor: '#141414',
  borderRadius: 18,
  padding: 12,
  marginBottom: 14,
  borderWidth: 1,
  borderColor: '#2C2C2C',
  alignItems: 'center',
},

vehicleImage: {
  width: 110,
  height: 85,
  borderRadius: 12,
},

vehicleContent: {
  flex: 1,
  marginLeft: 12,
},

topRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
},

bottomRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 10,
},

vehicleName: {
  color: '#fff',
  fontSize: 16,
  fontWeight: '700',
  flex: 1,
  marginRight: 8,
},

vehicleNumber: {
  color: '#9E9E9E',
  fontSize: 12,
  marginTop: 2,
},

vehicleSpec: {
  color: '#D4A63A',
  fontSize: 12,
  marginTop: 4,
},

branch: {
  color: '#FFFFFF',
  fontSize: 13,
  fontWeight: '600',
},

yard: {
  color: '#A0A0A0',
  fontSize: 11,
},

price: {
  color: '#D4A63A',
  fontSize: 18,
  fontWeight: 'bold',
},

status: {
  borderWidth: 2,
  borderRadius: 20,
  paddingHorizontal: 12,
  paddingVertical: 5,
},

statusText: {
  fontWeight: 'bold',
  fontSize: 11,
},
addButton: {
  flexDirection: 'row',
  backgroundColor: '#D4A63A',
  borderRadius: 16,
  paddingVertical: 16,
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 20,
  marginBottom: 24,
},

addText: {
  color: '#070707',
  fontSize: 16,
  fontWeight: 'bold',
},

statsContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 20,
},

statBox: {
  flex: 1,
  backgroundColor: '#141414',
  borderRadius: 14,
  padding: 12,
  alignItems: 'center',
  marginHorizontal: 4,
},

statTitle: {
  color: '#A5A5A5',
  fontSize: 11,
},

statNumber: {
  color: '#FFFFFF',
  fontSize: 18,
  fontWeight: 'bold',
},

statPercent: {
  color: '#D4A63A',
  fontSize: 11,
},

bottomNav: {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: 80,
  backgroundColor: '#141414',
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  borderTopWidth: 1,
  borderTopColor: '#2C2C2C',
},

navItem: {
  alignItems: 'center',
},

navText: {
  color: '#FFFFFF',
  fontSize: 12,
  marginTop: 4,
},

scanButton: {
  width: 70,
  height: 70,
  borderRadius: 35,
  backgroundColor: '#D4A63A',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: -35,
},

scanIcon: {
  fontSize: 30,
},
});

export default Inventory;