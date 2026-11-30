const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.transformer = {
  ...config.transformer,
  unstable_transforms: {
    ...config.transformer?.unstable_transforms,
    importMeta: true,
  },
};

module.exports = config;