import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import Onboarding from '../app/onboarding';
import { completeOnboarding } from '../utils/onboarding';
import { useRouter } from 'expo-router';

jest.mock('../utils/onboarding', () => ({
  completeOnboarding: jest.fn(() => Promise.resolve()),
}));

const mockReplace = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: jest.fn(() => ({ replace: mockReplace })),
}));

describe('Onboarding Screen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render without crashing', () => {
    const { getByText } = render(<Onboarding />);
    expect(getByText('DineLex')).toBeTruthy();
  });

  it('should display the first slide description', () => {
    const { getByText } = render(<Onboarding />);
    expect(
      getByText('Manage your study, work, and life in one place')
    ).toBeTruthy();
  });

  it('should complete onboarding when Skip button is pressed', async () => {
    const { getByText } = render(<Onboarding />);

    fireEvent.press(getByText('Skip'));

    await waitFor(() => {
      expect(completeOnboarding).toHaveBeenCalledTimes(1);
      expect(mockReplace).toHaveBeenCalledWith('/');
    });
  });
});
