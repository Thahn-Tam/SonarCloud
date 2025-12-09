import React from 'react';
import { Alert } from 'react-native';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import HomeTab from '../app/(tabs)/index';
import { resetOnboarding } from '../utils/onboarding';
import { useRouter } from 'expo-router';

jest.mock('../utils/onboarding', () => ({
  resetOnboarding: jest.fn(() => Promise.resolve()),
}));

const mockReplace = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: jest.fn(() => ({ replace: mockReplace })),
}));

// Mock các components con để tránh lỗi khi render
jest.mock('../components/home/HomeHeader', () => ({
  HomeHeader: ({ userName }: { userName: string }) => {
    const { Text, View } = require('react-native');
    return (
      <View>
        <Text>Welcome</Text>
        <Text>{userName}</Text>
      </View>
    );
  },
}));

jest.mock('../components/home/TabSelector', () => ({
  TabSelector: () => {
    const { View } = require('react-native');
    return <View />;
  },
}));

jest.mock('../components/home/FeaturedTaskCard', () => ({
  FeaturedTaskCard: ({ task }: any) => {
    const { Text, View } = require('react-native');
    return (
      <View>
        <Text>{task.title}</Text>
      </View>
    );
  },
}));

jest.mock('../components/home/QuickActionRow', () => ({
  QuickActionRow: () => {
    const { View } = require('react-native');
    return <View />;
  },
}));

jest.mock('../components/home/DailyChallengeCard', () => ({
  DailyChallengeCard: () => {
    const { View } = require('react-native');
    return <View />;
  },
}));

jest.mock('../components/home/TaskList', () => ({
  TaskList: () => {
    const { View } = require('react-native');
    return <View />;
  },
}));

describe('HomeTab Screen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render without crashing', () => {
    const { getByText } = render(<HomeTab />);
    expect(getByText('Test lại Onboarding')).toBeTruthy();
  });

  it('should display the reset onboarding button', () => {
    const { getByText } = render(<HomeTab />);
    expect(getByText('Test lại Onboarding')).toBeTruthy();
  });

  it('should reset onboarding when button is pressed and confirmed', async () => {
    jest.spyOn(Alert, 'alert').mockImplementation((_title, _message, buttons) => {
      buttons?.[0]?.onPress?.();
      return undefined;
    });

    const { getByText } = render(<HomeTab />);

    fireEvent.press(getByText('Test lại Onboarding'));

    await waitFor(() => {
      expect(resetOnboarding).toHaveBeenCalledTimes(1);
      expect(mockReplace).toHaveBeenCalledWith('/onboarding');
    });
  });
});
