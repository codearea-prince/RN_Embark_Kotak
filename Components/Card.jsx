import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Svg, { Circle } from "react-native-svg";
import { COLOR, TYPOGRAPHY } from "../styles";

const ProgressCircle = ({ Icon }) => {
  return (
    <View style={{ width: 48, height: 48 }}>
      <Svg width={48} height={48}>
        {/* Grey outer ring */}
        <Circle
          cx="24"
          cy="24"
          r="22"
          stroke="#E5E5E5"
          strokeWidth="4"
          fill="none"
        />
        <Circle
          cx="24"
          cy="24"
          r="22"
          stroke="#00C853"
          strokeWidth="4"
          fill="none"
          strokeDasharray="140"
          strokeDashoffset="115"   
          strokeLinecap="round"
          transform="rotate(-80 24 24)"   
        />
      </Svg>

    
      <View style={styles.iconCenter}>
        {Icon && <Icon width={20} height={20} />}
      </View>
    </View>
  );
};

const Card = ({ loanName, emiText, amount, Icon, cardType }) => {
  return (
    <View style={styles.row}>
      <View style={styles.leftSection}>

      
        {cardType === "loan" ? (
          <ProgressCircle Icon={Icon} />
        ) : (
          <View style={styles.iconWrapper}>
            {Icon && <Icon width={20} height={20} />}
          </View>
        )}

        <View style={styles.textBlock}>
          <Text
            style={[TYPOGRAPHY.bodycopy.B1, { color: COLOR["neutral-nc-7"] }]}
          >
            {loanName}
          </Text>

          <Text
            style={[TYPOGRAPHY.bodycopy.B2, { color: COLOR["neutral-nc-40"] }]}
          >
            {emiText}
          </Text>
        </View>
      </View>

      <Text style={styles.currency}>
        ₹
        <Text style={[TYPOGRAPHY.amount.A7, styles.amount]}>
          {amount}
        </Text>
      </Text>
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    alignItems: "center",
  },
  leftSection: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 100,
    backgroundColor: "#EEEEEE",
    justifyContent: "center",
    alignItems: "center",
  },
  textBlock: {
    justifyContent: "center",
    gap: 4,
  },
  currency: {
    fontWeight: "400",
    lineHeight: 22,
    fontSize: 16,
    letterSpacing: 0,
    color: COLOR["neutral-nc-7"],
    textAlign: "right",
  },
  amount: {
    color: COLOR["neutral-nc-7"],
  },
  iconCenter: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
  },
});