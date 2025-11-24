import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import TabIcon from "../Components/TabIcon";
import icons from "../constants/icons"

import Home from "./Home";
import Deposits from "./Deposits";
import Invest from "./Invest";
import Wallet from "./Wallet";
import Menu from "./Menu";

const Tab = createBottomTabNavigator();

export default function TabsNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#121212",
        tabBarInactiveTintColor: "#666666",
        tabBarStyle: {
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: "#FFFFFF",
          elevation: 8,
          height: 70 + insets.bottom,
          paddingBottom: insets.bottom + 8,
          paddingTop: 16,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              Icon={focused ? icons.homeBlackFilled : icons.homeGreyOutlined}
              color={color}
              name="Home"
              size={20}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Deposits"
        component={Deposits}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              Icon={
                focused
                  ? icons.depositsBlackFilled
                  : icons.depositsGreyOutlined
              }
              color={color}
              name="Deposits"
              size={20}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Invest"
        component={Invest}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              Icon={
                focused ? icons.investBlackFilled : icons.investGreyOutlined
              }
              color={color}
              name="Invest"
              size={20}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Wallet"
        component={Wallet}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              Icon={
                focused ? icons.walletBlackFilled : icons.walletGreyOutlined
              }
              color={color}
              name="Wallet"
              size={20}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Menu"
        component={Menu}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              Icon={focused ? icons.menuBlackFilled : icons.menuGreyOutlined}
              color={color}
              name="Menu"
              size={20}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
