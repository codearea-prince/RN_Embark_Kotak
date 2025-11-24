import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import {  COLOR,  CORNERRADIUS,  TYPOGRAPHY,} from "../styles";

export default function ButtonLink({ label, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
      <Text
        style={[
          // TYPOGRAPHY.headline.H4,
          { color: '#3857ff', fontWeight:'500', fontSize:14},
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}


const styles = StyleSheet.create({
  container: {
    // borderTopWidth: 0.5,
    // borderTopColor: "#EEEEEE",
    paddingVertical: 12,
    paddingLeft: 20,
  },

  pressed: {
    opacity: 0.5,
  },
});
