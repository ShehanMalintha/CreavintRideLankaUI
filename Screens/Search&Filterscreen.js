// Search Screen Component
  const SearchScreen = () => (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.searchInputContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput 
            placeholder="Search vehicle model"
            style={styles.searchInput}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.filterOption}>
          <Text style={styles.filterLabel}>Vehicle Type</Text>
          <Text style={styles.filterValue}>Car / Van / Bike / Tuk</Text>
        </View>

        <View style={styles.filterOption}>
          <Text style={styles.filterLabel}>Driver Option</Text>
          <Text style={styles.filterValue}>With Driver / Without Driver</Text>
        </View>

        <View style={styles.filterOption}>
          <Text style={styles.filterLabel}>Price Range</Text>
          <Text style={styles.filterValue}>Rs. 2000 - 10,000</Text>
        </View>

        <View style={styles.filterOption}>
          <View style={styles.locationHeader}>
            <Text style={styles.filterLabel}>Location</Text>
            <Text style={styles.pin}>📍</Text>
          </View>
          <Text style={styles.filterValue}>Colombo / Kandy / Galle</Text>
        </View>

        <View style={styles.dateOption}>
          <Text style={styles.calendarIcon}>📅</Text>
          <View>
            <Text style={styles.filterLabel}>Dates</Text>
            <Text style={styles.filterValue}>Select date</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
