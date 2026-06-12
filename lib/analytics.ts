import PostHog from 'posthog-react-native';

export const posthog = new PostHog('phc_yAc97BU6FUWTK7xue3iea25YRsbwXc6WLS3v5gupHxFt', {
  host: 'https://us.i.posthog.com',
});

export const track = (event: string, properties?: Record<string, string | number | boolean>) => {
  posthog.capture(event, properties);
};
