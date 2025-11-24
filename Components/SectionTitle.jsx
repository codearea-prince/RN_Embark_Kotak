import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { TYPOGRAPHY,  COLOR, SPACING,} from "../styles";

const SectionTitle = ({ title }) => {
  return (
    <View style={styles.titleSection}>
      <Text style={[TYPOGRAPHY.title.T1, { color: "#666666" , textTransform: 'uppercase'}]}>{title}</Text>
    </View>
  );
};

export default SectionTitle;

const styles = StyleSheet.create({
  titleSection: {
    paddingLeft: SPACING['primitives-spacing-20'],
    paddingRight: SPACING['primitives-spacing-12'],
    paddingVertical: SPACING['primitives-spacing-8'],
  },
});
