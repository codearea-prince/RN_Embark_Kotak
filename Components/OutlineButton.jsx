import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLOR, CORNERRADIUS, SPACING, STROKE, TYPOGRAPHY } from '../styles';

const OutlineButton = ({ title = "See details", type = "outlineLight", onPress }) => {

  const variant = styles[type] || styles.outlineLight;

  return (
    <TouchableOpacity style={[styles.base, variant]} onPress={onPress}>
      <Text style={[TYPOGRAPHY.headline.H5, { color: variant.color }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    paddingVertical: SPACING['primitives-spacing-10'],
    paddingHorizontal: SPACING['primitives-spacing-22'],
    borderWidth: 1,
    borderRadius: CORNERRADIUS['cr-xl'],
  },

  // Variants
  outlineLight: {
    borderColor: STROKE['stroke-1-default-light'],
    color: COLOR['neutral-nc-99'],
    backgroundColor: 'transparent',
  },

  outlineDark: {
    borderColor: STROKE['stroke-1-default-dark'],
    color: COLOR['neutral-nc-7'],
    backgroundColor: 'transparent',
  }
});

export default OutlineButton;
