import { View, TouchableOpacity } from 'react-native';
import { colors } from '../data/colors';

// 모달 틀: 화면 위에 어두운 배경을 깔고 가운데(또는 아래)에 상자를 띄운다.
// 화면에서 조건부 렌더링으로 보여준다. {show ? <ModalBox>...</ModalBox> : null}
// props: children, onClose(배경을 누르면 실행, 없으면 안 닫힘), bottom(true면 아래에서 올라온 시트)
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
