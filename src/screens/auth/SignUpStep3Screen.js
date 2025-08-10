import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import SignUpHeader from '../../components/headers/SignUpHeader';

const SignUpStep3Screen = ({navigation}) => {
  const [nickname, setNickname] = useState('');
  const [isNicknameValid, setIsNicknameValid] = useState(false);

  const generateRandomNickname = () => {
    const adjectives = ['행복한', '즐거운', '신나는', '멋진', '아름다운', '훌륭한', '대단한', '특별한'];
    const nouns = ['사람', '친구', '동료', '이웃', '가족', '동반자', '파트너', '동료'];
    const numbers = Math.floor(Math.random() * 999) + 1;
    
    const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
    
    const generatedNickname = `${randomAdjective}${randomNoun}${numbers}`;
    setNickname(generatedNickname);
    validateNickname(generatedNickname);
  };

  const validateNickname = (text) => {
    // 8자 이내
    if (text.length > 8) {
      setIsNicknameValid(false);
      return;
    }
    
    // 비속어, 특수문자, 초성만 있는 경우 체크 (간단한 예시)
    const hasSpecialChars = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(text);
    const hasOnlyConsonants = /^[ㄱ-ㅎㅏ-ㅣ]+$/.test(text);
    
    if (hasSpecialChars || hasOnlyConsonants || text.length === 0) {
      setIsNicknameValid(false);
      return;
    }
    
    setIsNicknameValid(true);
  };

  const handleNicknameChange = (text) => {
    setNickname(text);
    validateNickname(text);
  };

  const handleSignUp = () => {
    if (!isNicknameValid) {
      Alert.alert('알림', '올바른 닉네임을 입력해주세요.');
      return;
    }
    
    // TODO: 실제 회원가입 로직 구현
    Alert.alert('회원가입 완료', '메아리 앱에 오신 것을 환영합니다!', [
      {
        text: '확인',
        onPress: () => navigation.navigate('Welcome'),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* 헤더 */}
        <SignUpHeader onBack={() => navigation.goBack()} />

        {/* 안내 문구 */}
        <Text style={styles.instruction}>
          사용하실 닉네임을 입력해 주세요.
        </Text>

        {/* 입력 폼 */}
        <View style={styles.formContainer}>
          {/* 닉네임 입력 */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>닉네임 입력 (8자 이내)</Text>
            <TextInput
              style={styles.textInput}
              placeholder="닉네임을 입력하세요"
              value={nickname}
              onChangeText={handleNicknameChange}
              maxLength={8}
            />
            {nickname.length > 0 && isNicknameValid && (
              <Text style={styles.checkmark}>✓</Text>
            )}
            {nickname.length > 0 && !isNicknameValid && (
              <Text style={styles.errorMark}>!</Text>
            )}
          </View>

          {/* 닉네임 자동 생성 버튼 */}
          <TouchableOpacity
            style={styles.generateButton}
            onPress={generateRandomNickname}>
            <Text style={styles.generateButtonText}>닉네임 자동 생성</Text>
          </TouchableOpacity>
        </View>

        {/* 닉네임 유효성 안내 */}
        <View style={styles.validationContainer}>
          <View style={styles.validationItem}>
            <View style={[styles.validationIcon, styles.validIcon]}>
              <Text style={styles.validationText}>✓</Text>
            </View>
            <Text style={styles.validationLabel}>사용가능한 닉네임일 때</Text>
          </View>
          
          <View style={styles.validationItem}>
            <View style={[styles.validationIcon, styles.invalidIcon]}>
              <Text style={styles.validationText}>!</Text>
            </View>
            <Text style={styles.validationLabel}>이미 존재하는 닉네임일 때</Text>
          </View>
          
          <View style={styles.validationItem}>
            <View style={[styles.validationIcon, styles.invalidIcon]}>
              <Text style={styles.validationText}>!</Text>
            </View>
            <Text style={styles.validationLabel}>비속어, 특수문자, 초성만 있는 닉네임일 때</Text>
          </View>
        </View>

        {/* 가입하기 버튼 */}
        <TouchableOpacity
          style={[styles.signUpButton, isNicknameValid && styles.signUpButtonActive]}
          onPress={handleSignUp}
          disabled={!isNicknameValid}>
          <Text style={[styles.signUpButtonText, isNicknameValid && styles.signUpButtonTextActive]}>
            가입하기
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },

  instruction: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 30,
    textAlign: 'center',
  },
  formContainer: {
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    fontSize: 16,
    color: '#333333',
    backgroundColor: '#FFFFFF',
  },
  checkmark: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  errorMark: {
    color: '#F44336',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  generateButton: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  generateButtonText: {
    color: '#666666',
    fontSize: 14,
    fontWeight: '500',
  },
  validationContainer: {
    marginBottom: 30,
  },
  validationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  validationIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  validIcon: {
    backgroundColor: '#4CAF50',
  },
  invalidIcon: {
    backgroundColor: '#F44336',
  },
  validationText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  validationLabel: {
    fontSize: 14,
    color: '#666666',
    flex: 1,
  },
  signUpButton: {
    backgroundColor: '#E0E0E0',
    borderRadius: 8,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signUpButtonActive: {
    backgroundColor: '#6200EE',
  },
  signUpButtonText: {
    color: '#999999',
    fontSize: 18,
    fontWeight: '600',
  },
  signUpButtonTextActive: {
    color: '#FFFFFF',
  },
});

export default SignUpStep3Screen; 