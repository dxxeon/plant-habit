import { View, TouchableOpacity } from 'react-native';
import { colors } from '../data/colors';

export default function ModalBox(props) {
  return (
    <View style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: colors.dim,
      justifyContent: props.bottom ? 'flex-end' : 'center',
      padding: props.bottom ? 0 : 24,
    }}>
      <TouchableOpacity
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        activeOpacity={1}
        onPress={props.onClose}
      />
      <View style={{
        backgroundColor: colors.card,
        borderRadius: 24,
        borderBottomLeftRadius: props.bottom ? 0 : 24,
        borderBottomRightRadius: props.bottom ? 0 : 24,
        padding: 20,
        paddingBottom: props.bottom ? 30 : 20,
      }}>
        {props.children}
      </View>
    </View>
  );
}
