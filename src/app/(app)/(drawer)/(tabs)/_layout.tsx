import { Tabs } from 'expo-router/js-tabs';

import { Icon, type IconName } from '@/components/ui';
import { haptics } from '@/lib/haptics';
import { colors, getFontFamily } from '@/theme';

type TabConfig = {
  name: string;
  title: string;
  icon: IconName;
};

const tabs: readonly TabConfig[] = [
  { name: 'index', title: 'Home', icon: 'home' },
  { name: 'products', title: 'Product', icon: 'search' },
  { name: 'events', title: 'Events', icon: 'bag' },
  { name: 'orders', title: 'My Order', icon: 'bag' },
  { name: 'account', title: 'Account', icon: 'user' },
];

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.divider,
          borderTopWidth: 1,
        },
        tabBarLabelStyle: {
          fontFamily: getFontFamily('regular'),
          fontSize: 10,
        },
        tabBarItemStyle: {
          paddingTop: 4,
        },
      }}
      screenListeners={{
        tabPress: () => haptics.selection(),
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color }) => <Icon name={tab.icon} size={21} color={color} />,
          }}
        />
      ))}
    </Tabs>
  );
}
