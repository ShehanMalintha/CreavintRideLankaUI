// Details Screen Component
  const DetailsScreen = () => (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <ScrollView>
        <View style={styles.detailsImageContainer}>
          <TouchableOpacity 
            style={styles.detailsBackButton}
            onPress={() => setCurrentScreen('home')}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.detailsEmoji}>🚗</Text>
        </View>

        <View style={styles.detailsContent}>
          <Text style={styles.detailsTitle}>Toyota Axio 2016</Text>
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Key Features</Text>
            <View style={styles.featuresContainer}>
              {['AC', 'Automatic', 'Bluetooth', 'Petrol'].map(feature => (
                <View key={feature} style={styles.featureTag}>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Availability</Text>
            <Text style={styles.sectionText}>From 12 Jan - 20 Jan</Text>
          </View>

          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapIcon}>📍</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Owner Details</Text>
            <Text style={styles.sectionText}>
              Owner details are hidden until you select this vehicle.
            </Text>
          </View>

          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => setCurrentScreen('contact')}
          >
            <Text style={styles.primaryButtonText}>View Contact Details</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
