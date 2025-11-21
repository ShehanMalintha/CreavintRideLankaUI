// Home Screen Component
  const HomeScreen = () => (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Find Your Ride</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setCurrentScreen('post')}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <TouchableOpacity 
        style={styles.searchBar}
        onPress={() => setCurrentScreen('search')}
      >
        <Text style={styles.searchIcon}>🔍</Text>
        <Text style={styles.searchPlaceholder}>Search by vehicle or location</Text>
      </TouchableOpacity>

      {/* Vehicle Type Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.tabsContainer}
      >
        {['Car', 'Van', 'Bike', 'Tuk'].map(type => (
          <TouchableOpacity key={type} style={styles.tab}>
            <Text style={styles.tabText}>{type}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Vehicle Listings */}
      <ScrollView style={styles.scrollView}>
        <VehicleCard 
          name="Toyota Axio 2016"
          rating="4.8"
          location="Colombo"
          price="8,000"
          driver="With Driver"
          emoji="🚗"
          onPress={() => setCurrentScreen('details')}
        />
        <VehicleCard 
          name="Honda Fit 2015"
          rating="4.5"
          location="Maharagama"
          price="10,000"
          driver="With Driver"
          emoji="🚙"
          onPress={() => setCurrentScreen('details')}
        />
        <VehicleCard 
          name="Bajaj Tuk"
          rating="4.9"
          location="Galle"
          price="5,000"
          driver="Without Driver"
          emoji="🛺"
          onPress={() => setCurrentScreen('details')}
        />
      </ScrollView>
    </SafeAreaView>
  );
  
// Vehicle Card Component
  const VehicleCard = ({ name, rating, location, price, driver, emoji, onPress }) => (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardImage}>
        <Text style={styles.cardEmoji}>{emoji}</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{name}</Text>
        <View style={styles.cardInfo}>
          <View style={styles.infoItem}>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.infoText}>{rating}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.pin}>📍</Text>
            <Text style={styles.infoText}>{location}</Text>
          </View>
        </View>
        <View style={styles.cardFooter}>
          <Text style={styles.price}>Rs. {price}/day</Text>
          <Text style={styles.driverText}>{driver}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );