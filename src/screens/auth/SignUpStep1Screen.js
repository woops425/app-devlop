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

const SignUpStep1Screen = ({navigation}) => {
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [selectedCarrier, setSelectedCarrier] = useState('SKT');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const [showCarrierOptions, setShowCarrierOptions] = useState(false);
  const [agreements, setAgreements] = useState({
    all: false,
    terms: false,
    privacy: false,
    marketing: false,
    personalInfo: false,
  });

  const carriers = ['SKT', 'KT', 'LG U+', '알뜰폰'];

  const handleVerifyPhone = () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      Alert.alert('알림', '올바른 휴대폰 번호를 입력해주세요.');
      return;
    }
    // TODO: 실제 인증 로직 구현
    Alert.alert('인증', '인증번호가 발송되었습니다.');
  };

  const handleVerifyCode = () => {
    if (!verificationCode || verificationCode.length !== 6) {
      Alert.alert('알림', '6자리 인증번호를 입력해주세요.');
      return;
    }
    // TODO: 실제 인증번호 확인 로직 구현
    setIsPhoneVerified(true);
    Alert.alert('성공', '인증이 완료되었습니다.');
  };

  const handleAgreementChange = (type) => {
    if (type === 'all') {
      const newValue = !agreements.all;
      setAgreements({
        all: newValue,
        terms: newValue,
        privacy: newValue,
        marketing: newValue,
        personalInfo: newValue,
      });
    } else {
      const newAgreements = {...agreements, [type]: !agreements[type]};
      newAgreements.all = newAgreements.terms && newAgreements.privacy;
      setAgreements(newAgreements);
    }
  };

  const handleNext = () => {
    if (!name || !birthDate || !phoneNumber || !isPhoneVerified) {
      Alert.alert('알림', '모든 필수 항목을 입력하고 인증을 완료해주세요.');
      return;
    }
    if (!agreements.terms || !agreements.privacy) {
      Alert.alert('알림', '필수 약관에 동의해주세요.');
      return;
    }
    navigation.navigate('SignUpStep2');
  };

  const isFormValid = () => {
    return (
      name.length > 0 &&
      birthDate.length === 6 &&
      phoneNumber.length >= 10 &&
      isPhoneVerified &&
      agreements.terms &&
      agreements.privacy
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* 헤더 */}
        <SignUpHeader onBack={() => navigation.goBack()} />

        {/* 안내 문구 */}
        <Text style={styles.instruction}>
          본인 확인을 위해 인증을 진행해 주세요.
        </Text>

        {/* 입력 폼 */}
        <View style={styles.formContainer}>
          {/* 이름 */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>이름</Text>
            <TextInput
              style={styles.textInput}
              placeholder="이름을 입력하세요"
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* 생년월일 */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>생년월일 6자리</Text>
            <TextInput
              style={styles.textInput}
              placeholder="생년월일 6자리"
              value={birthDate}
              onChangeText={(text) => setBirthDate(text.replace(/[^0-9]/g, '').slice(0, 6))}
              keyboardType="numeric"
              maxLength={6}
            />
          </View>

          {/* 통신사 선택 */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>통신사</Text>
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setShowCarrierOptions(!showCarrierOptions)}>
              <Text style={styles.dropdownText}>{selectedCarrier}</Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </TouchableOpacity>
            {showCarrierOptions && (
              <View style={styles.dropdownOptions}>
                {carriers.map((carrier) => (
                  <TouchableOpacity
                    key={carrier}
                    style={styles.dropdownOption}
                    onPress={() => {
                      setSelectedCarrier(carrier);
                      setShowCarrierOptions(false);
                    }}>
                    <Text style={styles.dropdownOptionText}>{carrier}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* 휴대폰 번호 */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>휴대폰번호(숫자만 입력)</Text>
            <View style={styles.phoneContainer}>
              <TextInput
                style={[styles.textInput, styles.phoneInput]}
                placeholder="휴대폰 번호"
                value={phoneNumber}
                onChangeText={(text) => setPhoneNumber(text.replace(/[^0-9]/g, ''))}
                keyboardType="numeric"
              />
              <TouchableOpacity
                style={[
                  styles.verifyButton,
                  isPhoneVerified && styles.verifyButtonSuccess,
                ]}
                onPress={handleVerifyPhone}>
                <Text style={styles.verifyButtonText}>
                  {isPhoneVerified ? '✓' : '인증하기'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 인증번호 */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>인증번호 6자리</Text>
            <View style={styles.verificationContainer}>
              <TextInput
                style={[styles.textInput, styles.verificationInput]}
                placeholder="인증번호 6자리"
                value={verificationCode}
                onChangeText={(text) => setVerificationCode(text.replace(/[^0-9]/g, '').slice(0, 6))}
                keyboardType="numeric"
                maxLength={6}
              />
              <TouchableOpacity
                style={styles.verifyCodeButton}
                onPress={handleVerifyCode}>
                <Text style={styles.verifyCodeButtonText}>확인</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* 약관 동의 */}
        <View style={styles.agreementContainer}>
          <TouchableOpacity
            style={styles.agreementRow}
            onPress={() => handleAgreementChange('all')}>
            <View style={[styles.checkbox, agreements.all && styles.checkboxChecked]}>
              {agreements.all && <Text style={styles.checkboxText}>✓</Text>}
            </View>
            <Text style={styles.agreementText}>아래 약관에 모두 동의합니다.</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.agreementRow}
            onPress={() => handleAgreementChange('terms')}>
            <View style={[styles.checkbox, agreements.terms && styles.checkboxChecked]}>
              {agreements.terms && <Text style={styles.checkboxText}>✓</Text>}
            </View>
            <Text style={styles.agreementText}>이용약관 동의 (필수)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.agreementRow}
            onPress={() => handleAgreementChange('privacy')}>
            <View style={[styles.checkbox, agreements.privacy && styles.checkboxChecked]}>
              {agreements.privacy && <Text style={styles.checkboxText}>✓</Text>}
            </View>
            <Text style={styles.agreementText}>개인정보 처리방침 동의 (필수)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.agreementRow}
            onPress={() => handleAgreementChange('marketing')}>
            <View style={[styles.checkbox, agreements.marketing && styles.checkboxChecked]}>
              {agreements.marketing && <Text style={styles.checkboxText}>✓</Text>}
            </View>
            <Text style={styles.agreementText}>마케팅 정보 수신 동의 (선택)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.agreementRow}
            onPress={() => handleAgreementChange('personalInfo')}>
            <View style={[styles.checkbox, agreements.personalInfo && styles.checkboxChecked]}>
              {agreements.personalInfo && <Text style={styles.checkboxText}>✓</Text>}
            </View>
            <Text style={styles.agreementText}>개인정보 수집·이용 동의 (선택)</Text>
          </TouchableOpacity>
        </View>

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
  dropdownButton: {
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
  dropdownText: {
    fontSize: 16,
    color: '#333333',
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#666666',
  },
  dropdownOptions: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    marginTop: 4,
  },
  dropdownOption: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dropdownOptionText: {
    fontSize: 16,
    color: '#333333',
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  phoneInput: {
    flex: 1,
    marginRight: 8,
  },
  verifyButton: {
    backgroundColor: '#6200EE',
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyButtonSuccess: {
    backgroundColor: '#4CAF50',
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  verificationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verificationInput: {
    flex: 1,
    marginRight: 8,
  },
  verifyCodeButton: {
    backgroundColor: '#666666',
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyCodeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  agreementContainer: {
    marginBottom: 30,
  },
  agreementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 4,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#6200EE',
    borderColor: '#6200EE',
  },
  checkboxText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  agreementText: {
    fontSize: 14,
    color: '#333333',
    flex: 1,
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

export default SignUpStep1Screen; 