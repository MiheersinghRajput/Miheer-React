import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  parentContainer: {
    borderWidth: 2,
    padding: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
    justifyContent: 'center',
  },

  childBox: {
    width: 100,
    height: 100,
  },

});

export default styles;