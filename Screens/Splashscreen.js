// Splash Screen Component
  const SplashScreen = () => (
    <View style={styles.splashContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#2563EB" />
      <View style={styles.splashContent}>
        <View style={styles.logoContainer}>
          <View style={styles.logoInner}>
            <View style={styles.logoCircle} />
          </View>
        </View>
        <Text style={styles.appTitle}>RideLanka</Text>
        <Text style={styles.appSubtitle}>Powered by Creavint</Text>
      </View>
      <TouchableOpacity 
        style={styles.continueButton}
        onPress={() => setCurrentScreen('home')}
      >
        <Text style={styles.continueText}>Tap to continue</Text>
      </TouchableOpacity>
    </View>
  );
