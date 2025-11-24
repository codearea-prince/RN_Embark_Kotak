import { StyleSheet, Text, View } from "react-native";
import React from "react";
import RightArrow from "../assets/svg/right-grey-arrow.svg";
import StatusBadges from "./StatusBadges";

const InfoCard = ({ Icon, title, subTitle, cardType, newText }) => {
  return (
    <View style={styles.card}>
      <View
        style={{
          gap: 20,
          flexDirection: "row",
          alignItems: "center",
          width: 280,
        }}
      >
        <View style={styles.iconWrapper}>
          {Icon && <Icon width={20} height={20} />}
        </View>
        {/* */}
        {cardType === "update" ? (
          <View style={{ gap: 8, flexDirection: "row" }}>
            <Text style={[styles.title, { color: "#121212" }]}>{title}</Text>
            <Text style={styles.subTitle}>{subTitle}</Text>
          </View>
        ) : cardType === "new" ? (
          <View
            style={{
              gap: 8,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Text style={[styles.title, { color: "#121212" }]}>{title}</Text>
            <StatusBadges badgeName={newText} type={'info'} />
          </View>
        ) : cardType === "signOut" ? (
          <Text style={[styles.title, { color: "#FF3938" }]}>{title}</Text>
        ) : (
          <Text style={[styles.title, { color: "#121212" }]}>{title}</Text>
        )}
      </View>
      <RightArrow width={20} height={20} />
    </View>
  );
};

export default InfoCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: "#EEEEEE",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
    fontWeight: "400",
  },
  subTitle: {
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
    fontWeight: "400",
    color: "#808080",
  },
});
