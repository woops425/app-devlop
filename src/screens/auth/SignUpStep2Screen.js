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

const SignUpStep2Screen = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [emailDomain, setEmailDomain] = useState('naver.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState([]);

  const emailDomains = ['naver.com', 'gmail.com', 'daum.net', 'hanmail.net'];

  const validatePassword = (password) => {
    const errors = [];
    
    // 영문, 숫자, 특수문자 포함 10자 이상
    if (password.length < 10) {
      errors.push('영문, 숫자, 특수문자를 포함한 10자 이상 입력해주세요.');
    }
    
    if (!/(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/.test(password)) {
      errors.push('영문, 숫자, 특수문자를 포함한 10자 이상 입력해주세요.');
    }
    
    // 비밀번호 확인
    if (password !== confirmPassword) {
      errors.push('비밀번호가 일치하지 않습니다.');
    }
    
    // 동일한 문자 3자 이상 연속 사용 불가
    if (/(.)\1{2,}/.test(password)) {
      errors.push('동일한 문자를 3자 이상 연속으로 사용 불가능합니다.');
    }
    
    // 아이디에 있는 문자 사용 불가
    const emailId = email.split('@')[0];
    if (emailId && password.includes(emailId)) {
      errors.push('아이디에 있는 문자는 사용 불가능합니다.');
    }
    
    return errors;
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
    if (confirmPassword) {
      const newErrors = validatePassword(text);
      setErrors(newErrors);
    }
  };

  const handleConfirmPasswordChange = (text) => {
    setConfirmPassword(text);
    if (password) {
      const newErrors = validatePassword(password);
      setErrors(newErrors);
    }
  };

  const handleEmailChange = (text) => {
    setEmail(text);
    if (password) {
      const newErrors = validatePassword(password);
      setErrors(newErrors);
    }
  };

  const isFormValid = () => {
    return (
      email.length > 0 &&
      password.length >= 10 &&
      password === confirmPassword &&
      errors.length === 0
    );
  };

  const handleNext = () => {
    if (!isFormValid()) {
      Alert.alert('알림', '모든 필수 항목을 올바르게 입력해주세요.');
      return;
    }
    navigation.navigate('SignUpStep3');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* 헤더 */}
        <SignUpHeader onBack={() => navigation.goBack()} />

        {/* 안내 문구 */}
        <Text style={styles.instruction}>
          이메일과 비밀번호를 입력해 주세요.
        </Text>

        {/* 입력 폼 */}
        <View style={styles.formContainer}>
          {/* 이메일/아이디 */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>마이ID(이메일)</Text>
            <View style={styles.emailContainer}>
              <TextInput
                style={[styles.textInput, styles.emailInput]}
                placeholder="이메일 아이디"
                value={email}
                onChangeText={handleEmailChange}
                autoCapitalize="none"
                keyboardType="email-address"
              />
              <Text style={styles.emailAt}>@</Text>
              <View style={styles.domainContainer}>
                <TouchableOpacity
                  style={styles.domainButton}
                  onPress={() => {
                    // TODO: 도메인 선택 드롭다운 구현
                    Alert.alert('도메인 선택', '도메인 선택 기능은 추후 구현됩니다.');
                  }}>
                  <Text style={styles.domainText}>{emailDomain}</Text>
                  <Text style={styles.domainArrow}>▼</Text>
                </TouchableOpacity>
              </View>
            </View>
            {email.length > 0 && (
              <Text style={styles.checkmark}>✓</Text>
            )}
          </View>

          {/* 비밀번호 */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>
              비밀번호 (영문, 숫자, 특수문자 포함 10자 이상)
            </Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.textInput, styles.passwordInput]}
                placeholder="비밀번호를 입력하세요"
                value={password}
                onChangeText={handlePasswordChange}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}>
                <Text style={styles.eyeText}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
              </TouchableOpacity>
            </View>
            {password.length >= 10 && (
              <Text style={styles.checkmark}>✓</Text>
            )}
          </View>

          {/* 비밀번호 확인 */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>비밀번호 확인</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.textInput, styles.passwordInput]}
                placeholder="비밀번호를 다시 입력하세요"
                value={confirmPassword}
                onChangeText={handleConfirmPasswordChange}
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                <Text style={styles.eyeText}>
                  {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                </Text>
              </TouchableOpacity>
            </View>
            {confirmPassword.length > 0 && password === confirmPassword && (
              <Text style={styles.checkmark}>✓</Text>
            )}
            {confirmPassword.length > 0 && password !== confirmPassword && (
              <Text style={styles.errorText}>지지 않습니다.</Text>
            )}
          </View>
        </View>

        {/* 에러 메시지 */}
        {errors.length > 0 && (
          <View style={styles.errorContainer}>
            {errors.map((error, index) => (
              <Text key={index} style={styles.errorMessage}>
                • {error}
              </Text>
            ))}
          </View>
        )}

        {/* 다음 버튼 */}
        <TouchableOpacity
          style={[styles.nextButton, isFormValid() && styles.nextButtonActive]}
          onPress={handleNext}
          disabled={!isFormValid()}>
          <Text style={[styles.nextButtonText, isFormValid() && styles.nextButtonTextActive]}>
            다음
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
  emailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emailInput: {
    flex: 1,
    marginRight: 4,
  },
  emailAt: {
    fontSize: 16,
    color: '#333333',
    marginHorizontal: 4,
  },
  domainContainer: {
    flex: 1,
  },
  domainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    backgroundColor: '#FFFFFF',
  },
  domainText: {
    fontSize: 16,
    color: '#333333',
  },
  domainArrow: {
    fontSize: 12,
    color: '#666666',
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
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    marginRight: 8,
  },
  eyeButton: {
    padding: 8,
  },
  eyeText: {
    fontSize: 20,
  },
  checkmark: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  errorText: {
    color: '#F44336',
    fontSize: 14,
    marginTop: 4,
  },
  errorContainer: {
    backgroundColor: '#FFEBEE',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
  },
  errorMessage: {
    color: '#F44336',
    fontSize: 14,
    marginBottom: 4,
  },
  nextButton: {
    backgroundColor: '#E0E0E0',
    borderRadius: 8,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonActive: {
    backgroundColor: '#6200EE',
  },
  nextButtonText: {
    color: '#999999',
    fontSize: 18,
    fontWeight: '600',
  },
  nextButtonTextActive: {
    color: '#FFFFFF',
  },
});

export default SignUpStep2Screen; 