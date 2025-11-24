import React from 'react'
import { Pressable, StyleSheet } from 'react-native'
import { BACKGROUND, CORNERRADIUS, SPACING } from '../styles'

const IconButton = ({ Icon }) => {
    return (
        <Pressable
            style={({ pressed }) => [
                { opacity: pressed ? 0.7 : 1 },
                styles.container
            ]}>
            <Icon />
        </Pressable>
    )
}

export default IconButton

const styles = StyleSheet.create({
    container: {
        height: 44,
        width: 44,
        alignItems: "center",
        justifyContent: "center",
        padding: SPACING['primitives-spacing-12'],
        backgroundColor: BACKGROUND['background-2-default-base'],
        borderTopLeftRadius: CORNERRADIUS['cr-xxxl'],
        borderTopEndRadius: CORNERRADIUS['cr-xxxl'],
        borderBottomLeftRadius: CORNERRADIUS['cr-xxxl'],
        borderBottomEndRadius: CORNERRADIUS['cr-xxxl'],
    },
})