// Contact Screen Component
  const ContactScreen = () => (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setCurrentScreen('details')}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contact Details</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.contactCard}>
          <View style={styles.contactItem}>
            <Text style={styles.contactLabel}>Owner Name:</Text>
            <Text style={styles.contactValue}>Shehan Malintha</Text>
          </View>
          
          <View style={styles.contactRow}>
            <Text style={styles.phoneIcon}>📞</Text>
            <Text style={styles.contactLabel}>Phone:</Text>
            <Text style={styles.contactLink}>+94 71 234 5678</Text>
          </View>
          
          <View style={styles.contactRow}>
            <Text style={styles.whatsappIcon}>💬</Text>
            <Text style={styles.contactLabel}>WhatsApp:</Text>
            <Text style={styles.whatsappLink}>Message on WhatsApp</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.locationHeader}>
            <Text style={styles.sectionTitle}>Pickup Location</Text>
            <Text style={styles.pin}>📍</Text>
          </View>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapIcon}>📍</Text>
          </View>
        </View>

        <View style={styles.notesCard}>
          <View style={styles.notesHeader}>
            <Text style={styles.sectionTitle}>Notes from Owner</Text>
            <Text style={styles.lockIcon}>🔒</Text>
          </View>
          <Text style={styles.notesText}>
            Available for pickup after 8 AM. Please call before arriving.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );