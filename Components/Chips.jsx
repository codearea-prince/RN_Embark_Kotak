import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { BACKGROUND, COLOR, CORNERRADIUS, SPACING, TYPOGRAPHY } from "../styles";

const Chip = ({ label, Icon, }) => {
  return (
    <Pressable
      style={({ pressed }) => [
        { opacity: pressed ? 0.7 : 1 },
        styles.container
      ]}>
      {Icon && (
        <View style={styles.iconWrap}>
          <Icon width={14} height={14} />
        </View>
      )}
      <Text style={[TYPOGRAPHY.headline.H4, { color: COLOR['neutral-nc-7'] }]}>{label}</Text>
    </Pressable>
  );
};

export default Chip;

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING['primitives-spacing-4'],
    backgroundColor: BACKGROUND['background-2-default-base'],
    borderRadius: CORNERRADIUS['cr-xl'],
    padding: SPACING['primitives-spacing-12'],
    minWidth: 106,
  },
  iconWrap: {
    width: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});
