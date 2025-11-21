import React, { useState } from 'react';
import { View } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import VehicleDetailsScreen from './screens/VehicleScreen';
import Splashscreen from './screens/Splash screen';
import SearchFilterScreen from './screens/SearchFilterScreen';
import OwnerContactDetails from './screens/OwnerContactDetails';
import PostVehicle from './screens/PostVehicle';

export default function App() {
  const [screen, setScreen] = useState("home");

  const navigate = (page) => setScreen(page);

  return (
    <View style={{ flex: 1 }}>
      {screen === "home" && <HomeScreen navigate={navigate} />}
      {screen === "vehicle" && <VehicleDetailsScreen navigate={navigate} />}
      {screen === "splash" && <Splashscreen navigate={navigate} />}
      {screen === "search" && <SearchFilterScreen navigate={navigate} />}
      {screen === "ownerContact" && <OwnerContactDetails navigate={navigate} />}
      {screen === "postVehicle" && <PostVehicle navigate={navigate} />}
    </View>
  );
}
