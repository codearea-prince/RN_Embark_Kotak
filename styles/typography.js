export const getLetterSpacing = (tracking) => tracking / 1000;

export const TYPOGRAPHY = {
  fonts: {
    fontFamily: "Roboto",
    system: "System",
  },

  amount: {
    A1: {
      fontSize: 40,
      lineHeight: 48,
      letterSpacing: getLetterSpacing(-3),
      fontWeight: "700",
    },
    A2: {
      fontSize: 36,
      lineHeight: 44,
      letterSpacing: getLetterSpacing(-2),
      fontWeight: "700",
    },
    A3: {
      fontSize: 32,
      lineHeight: 36,
      letterSpacing: getLetterSpacing(-2),
      fontWeight: "700",
    },
    A4: {
      fontSize: 28,
      lineHeight: 32,
      letterSpacing: getLetterSpacing(-2),
      fontWeight: "700",
    },
    A5: {
      fontSize: 24,
      lineHeight: 28,
      letterSpacing: getLetterSpacing(-2),
      fontWeight: "700",
    },
    A6: {
      fontSize: 20,
      lineHeight: 24,
      letterSpacing: getLetterSpacing(-2),
      fontWeight: "700",
    },
    A7: {
      fontSize: 16,
      lineHeight: 20,
      letterSpacing: getLetterSpacing(-2),
      fontWeight: "700",
    },
    A8: {
      fontSize: 14,
      lineHeight: 18,
      letterSpacing: getLetterSpacing(-0.5),
      fontWeight: "700",
    },
  },

  headline: {
    H1: {
      fontSize: 24,
      lineHeight: 32,
      letterSpacing: getLetterSpacing(-0.5),
      fontWeight: "700",
    },
    H2: {
      fontSize: 20,
      lineHeight: 28,
      letterSpacing: 0,
      fontWeight: "600",
    },
    H3: {
      fontSize: 16,
      lineHeight: 22,
      letterSpacing: 0,
      fontWeight: "500",
    },
    H4: {
      fontSize: 14,
      lineHeight: 18,
      letterSpacing: 0,
      fontWeight: "500",
    },
    H5: {
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0,
      fontWeight: "500",
    },
  },

  bodycopy: {
    B1: {
      fontSize: 16,
      lineHeight: 22,
      letterSpacing: 0,
      fontWeight: "400",
    },
    B2: {
      fontSize: 14,
      lineHeight: 18,
      letterSpacing: 0,
      fontWeight: "400",
    },
    B3: {
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0,
      fontWeight: "400",
    },
  },

  title: {
    T1: {
      fontSize: 12,
      lineHeight: 14,
      letterSpacing: 2,
      fontWeight: "500",
    },
    T2: {
      fontSize: 10,
      lineHeight: 12,
      letterSpacing:0,
      fontWeight: "500",
    },
  },
};
