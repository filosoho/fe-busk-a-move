// The Google Maps key is not stored in the repo. Provide it as the
// GOOGLE_MAPS_API_KEY environment variable (EAS environment variable for
// builds, .env.local for local prebuilds).
module.exports = ({ config }) => {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    console.warn(
      "GOOGLE_MAPS_API_KEY is not set: Android maps will not render."
    );
  }
  return {
    ...config,
    android: {
      ...config.android,
      config: {
        ...config.android?.config,
        googleMaps: { apiKey },
      },
    },
  };
};
