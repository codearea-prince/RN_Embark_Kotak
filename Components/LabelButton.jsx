import React from 'react'
import { StyleSheet, Text, Pressable } from 'react-native'
import { COLOR, TYPOGRAPHY } from '../styles'

const LabelButton = ({ label }) => {
    return (
        <Pressable
            style={({ pressed }) => [
                { opacity: pressed ? 0.7 : 1 },
                styles.container
            ]}>
            <Text style={[styles.label, TYPOGRAPHY.headline.H4]} >{label || 'Click me'}</Text>
        </Pressable>
    )
}

export default LabelButton

const styles = StyleSheet.create({
    container: {
        height: 28,
    },
    label: {
        color: COLOR['action-blue-blue-70'],
    }
})