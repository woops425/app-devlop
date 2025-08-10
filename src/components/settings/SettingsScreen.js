import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { 
  ToggleButton, 
  HelpTextIcon
} from '../icons/SettingsIcons';
import SettingsHeader from '../headers/SettingsHeader';
import DividerLine from './DividerLine';
import CustomerServiceIcon from './help/CustomerServiceIcon';
import NoticeIcon from './help/NoticeIcon';
import PrivacyPolicyIcon from './help/PrivacyPolicyIcon';
import TermsOfServiceIcon from './help/TermsOfServiceIcon';
import OpenSourceLicenseIcon from './help/OpenSourceLicenseIcon';
import VersionInfoIcon from './help/VersionInfoIcon';
import LogoutIcon from './logout/LogoutIcon';
import MyInfoIcon from '../icons/MyInfoIcon';
import MyInfoTopIcon from '../icons/MyInfoTopIcon';
import SettingsNewIcon from '../icons/SettingsNewIcon';

const SettingsScreen = ({ onBack }) => {
  const [notificationEnabled, setNotificationEnabled] = React.useState(false);
  const [isToggleActive, setIsToggleActive] = React.useState(false);

  const renderSection = (title, items) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {items.map((item, index) => (
        <TouchableOpacity key={index} style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Text style={styles.settingIcon}>{item.icon}</Text>
            <Text style={styles.settingText}>{item.text}</Text>
          </View>
          {item.type === 'switch' ? (
            <Switch
              value={notificationEnabled}
              onValueChange={setNotificationEnabled}
              trackColor={{ false: '#C2C1C1', true: '#1A275F' }}
              thumbColor={notificationEnabled ? '#FFFFFF' : '#FFFFFF'}
            />
          ) : item.type === 'version' ? (
            <Text style={styles.versionText}>{item.value}</Text>
          ) : (
            <Text style={styles.arrow}>›</Text>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* 상단 헤더 */}
      <SettingsHeader onBack={onBack} />

      <ScrollView style={styles.content}>
        {/* 내 정보 섹션 */}
        <View style={styles.myInfoSection}>
          <MyInfoTopIcon style={styles.myInfoTopIcon} />
          <MyInfoIcon style={styles.myInfoIcon} />
        </View>
        
        {/* 설정 섹션 */}
        <View style={styles.settingsSection}>
          <SettingsNewIcon style={styles.settingsNewIcon} />
          <View style={styles.toggleContainer}>
            <ToggleButton 
              isActive={isToggleActive} 
              onToggle={() => setIsToggleActive(!isToggleActive)}
              style={styles.toggleButton}
            />
          </View>
          {/* 구분선 */}
          <DividerLine style={styles.dividerLine} />
        </View>

        {/* 도움말 섹션 */}
        <View style={styles.section}>
          <View style={styles.sectionTitleContainer}>
            <HelpTextIcon style={styles.helpTitleIcon} />
          </View>
          {/* 고객센터 */}
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <CustomerServiceIcon width={92} height={23} style={styles.customerServiceIcon} />
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          {/* 공지사항 */}
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <NoticeIcon width={92} height={23} style={styles.noticeIcon} />
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          {/* 개인정보처리방침 */}
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <PrivacyPolicyIcon width={151} height={23} style={styles.privacyPolicyIcon} />
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          {/* 서비스이용약관 */}
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <TermsOfServiceIcon width={137} height={23} style={styles.termsOfServiceIcon} />
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          {/* 오픈소스라이센스 */}
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <OpenSourceLicenseIcon width={151} height={23} style={styles.openSourceLicenseIcon} />
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          {/* 버전정보 */}
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <VersionInfoIcon width={335} height={23} style={styles.versionInfoIcon} />
            </View>
          </TouchableOpacity>
        </View>

        {/* 구분선 */}
        <DividerLine style={styles.dividerLine} />

        {/* 로그아웃 섹션 */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <LogoutIcon width={92} height={23} style={styles.logoutIcon} />
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  myInfoSection: {
    marginTop: 20,
    marginBottom: 30,
  },
  myInfoTopIcon: {
    marginBottom: 20,
    marginHorizontal: 30,
  },
  myInfoIcon: {
    marginBottom: 15,
    marginHorizontal: 20,
  },
  settingsSection: {
    marginBottom: 24,
  },
  settingsNewIcon: {
    marginBottom: 15,
    marginHorizontal: 20,
  },
  dividerLine: {
    marginTop: -10,
    marginBottom: 0,
    alignSelf: 'center',
  },
  toggleContainer: {
    position: 'absolute',
    right: 20,
    top: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleButton: {
    marginTop: 0,
  },

  content: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    color: '#707070',
    fontWeight: '600',
    marginBottom: 8,
    paddingHorizontal: 16,
    fontFamily: 'Noto Sans KR',
  },
  sectionTitleContainer: {
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  helpTitleIcon: {
    marginVertical: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  customerServiceIcon: {
    marginRight: 0,
  },
  noticeIcon: {
    marginRight: 0,
  },
  privacyPolicyIcon: {
    marginRight: 0,
  },
  termsOfServiceIcon: {
    marginRight: 0,
  },
  openSourceLicenseIcon: {
    marginRight: 0,
  },
  versionInfoIcon: {
    marginRight: 0,
  },
  logoutIcon: {
    marginRight: 0,
  },
  settingText: {
    fontSize: 16,
    color: '#1C1C1E',
    fontFamily: 'Noto Sans KR',
  },
  arrow: {
    fontSize: 18,
    color: '#C2C1C1',
  },
  versionText: {
    fontSize: 14,
    color: '#707070',
    fontFamily: 'NotoSansKR-Regular',
  },
});

export default SettingsScreen; 