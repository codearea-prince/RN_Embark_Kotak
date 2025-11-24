import { StyleSheet, Text, View, Image } from "react-native";
import {  TYPOGRAPHY, COLOR } from "../styles";
import React from "react";

const FeatureCard = ({ Icon, title, description }) => {
  return (
    <View style={styles.container}>

      {Icon && <Icon width={48} height={48} style={styles.icon}/>}

      {/* Right Content */}
      <View style={styles.textBlock}>
        <Text  style={[TYPOGRAPHY.headline.H3, { color: COLOR["neutral-nc-7"]}]}>{title}</Text>
        {/* <Text  style={styles.title}>{title}</Text> */}
        <Text style={[TYPOGRAPHY.bodycopy.B2, { color: COLOR["neutral-nc-40"]}]}>{description}</Text>
      </View>
    </View>
  );
};

export default FeatureCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    alignItems: "center",
    gap: 12,
  },

  textBlock: {
    flex: 1,
    gap: 4,
  },

  // title: {
  //    fontSize: 16,
  //     lineHeight: 22,
  //     letterSpacing: 0,
  //     fontWeight: "500",
  //   color: "#1A1A1A",
  // },

  // description: {
  //   fontSize: 13,
  //   color: "#555",
  //   marginTop: 2,
  // },
});