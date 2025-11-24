import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";

const LoanCard = ({ Icon, title, amount,expiry }) => {
  return (
    <View style={styles.container}>
      {/* LEFT SIDE */}
      <View style={styles.leftSection}>
        {/* Icon */}
        <View style={styles.iconWrapper}>
          {Icon && <Icon width={48} height={60} />}
        </View>

        {/* Text Block */}
        <View style={styles.textBlock}>
          <Text style={styles.title}>{title}</Text>

          <Text style={styles.amount}>
            <Text style={{fontWeight: 400, lineHeight: 22 }}>₹</Text>
            {amount}
          </Text>

          <Text style={styles.expiry}>{expiry}</Text>
        </View>
      </View>

      {/* RIGHT BUTTON */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Apply now</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoanCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "space-between",
  },

  leftSection: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },

  iconWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },

  textBlock: {
    gap: 4,
  },

  title: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 18,
    letterSpacing: 0,
    color: "#1A1A1A",
  },

  amount: {
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 20,
    color: "#1A1A1A",
    letterSpacing: 0, 
    // asking
  },

  expiry: {
    fontSize: 10,
    fontWeight: "500",
    lineHeight: 12,
    color: "#666666",
    letterSpacing: 0,
  },

  button: {
    backgroundColor: "#3857ff",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 56,
    alignSelf: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500",
  },
});