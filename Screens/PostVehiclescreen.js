// Post Vehicle Screen Component
  const PostScreen = () => (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Post Your Vehicle</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.filterOption}>
          <Text style={styles.filterLabel}>Vehicle Type</Text>
          <Text style={styles.filterValue}>Car / Van / Bike / Tuk</Text>
        </View>

        <View style={styles.imageUploadContainer}>
          {[1, 2, 3].map(i => (
            <TouchableOpacity key={i} style={styles.imageUploadBox}>
              <Text style={styles.uploadIcon}>+</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.textAreaContainer}>
          <Text style={styles.textAreaPlaceholder}>"Enter vehicle details..."</Text>
        </View>

        <View style={styles.filterOption}>
          <Text style={styles.filterLabel}>Driver Option</Text>
          <Text style={styles.filterValue}>With Driver / Without Driver</Text>
        </View>

        <View style={styles.filterOption}>
          <View style={styles.locationHeader}>
            <Text style={styles.filterLabel}>Location</Text>
            <Text style={styles.pin}>📍</Text>
          </View>
          <Text style={styles.filterValue}>Enter city or GPS coordinates</Text>
        </View>

        <View style={styles.filterOption}>
          <View style={styles.locationHeader}>
            <Text style={styles.filterLabel}>Contact Number</Text>
            <Text style={styles.phoneIcon}>📞</Text>
          </View>
          <Text style={styles.filterValue}>+94 71 234 5678</Text>
        </View>

        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Submit Listing</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );