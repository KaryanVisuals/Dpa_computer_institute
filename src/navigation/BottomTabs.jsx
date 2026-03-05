import * as React from "react";
import { useWindowDimensions, Text, StyleSheet, View } from "react-native";
import { TabView, TabBar } from "react-native-tab-view";
import { Ionicons } from "@expo/vector-icons";

// Screens (Path check kar lein)
import HomeScreen from "../screens/HomeScreen";
import CoursesScreen from "../screens/CoursesScreen";
import ProfileScreen from "../screens/ProfileScreen";

export default function BottomTabs() {
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);

  const [routes] = React.useState([
    { key: "home", title: "Home", icon: "home" },
    { key: "courses", title: "Courses", icon: "book" },
    { key: "profile", title: "Profile", icon: "person" },
  ]);

  const renderScene = ({ route }) => {
    switch (route.key) {
      case "home": return <HomeScreen />;
      case "courses": return <CoursesScreen />;
      case "profile": return <ProfileScreen />;
      default: return null;
    }
  };

  const renderTabBar = (props) => (
    <TabBar
      {...props}
      style={styles.tabBar}
      activeColor="#007bff"
      inactiveColor="#8e8e93"
      indicatorStyle={styles.indicator}
      pressColor="#f0f0f0"
      renderIcon={({ route, color }) => (
        // Icon rendering logic
        <Ionicons name={route.icon} size={24} color={color} />
      )}
      renderLabel={({ route, color }) => (
        <Text style={{ color, fontSize: 11, fontWeight: '500' }}>
          {route.title}
        </Text>
      )}
    />
  );

  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      initialLayout={{ width: layout.width }}
      renderTabBar={renderTabBar}
      tabBarPosition="bottom"
    />
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#ffffff",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    height: 75,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0'
  },
  indicator: {
    backgroundColor: "#007bff",
    height: 3,
    position: 'absolute',
    top: 0,
  },
});