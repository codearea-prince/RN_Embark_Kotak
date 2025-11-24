import React from "react";
import { View, Text, StyleSheet } from "react-native";

const TabIcon = ({ Icon, color, name, size }) => {
  return (
    <View style={styles.iconContainer}>
      <Icon width={size} height={size} />
      <Text numberOfLines={1} style={[styles.nameText, { color }]}>
        {name}
      </Text>
    </View>
  );
};

export default TabIcon;

const styles = StyleSheet.create({
  iconContainer: {
    minWidth: 72,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  nameText: {
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16,
  },
});
