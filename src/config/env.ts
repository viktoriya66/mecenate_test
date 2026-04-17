const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;
const userUuid = process.env.EXPO_PUBLIC_USER_UUID;

if (!apiBaseUrl) {
  throw new Error('EXPO_PUBLIC_API_BASE_URL is not set');
}

if (!userUuid) {
  throw new Error('EXPO_PUBLIC_USER_UUID is not set');
}

export const env = {
  apiBaseUrl,
  userUuid,
};