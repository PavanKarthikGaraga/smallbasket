const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add any custom Metro configuration here
config.resolver.sourceExts = ['js', 'jsx', 'ts', 'tsx', 'json'];

// For web support
config.resolver.alias = {
  'react-native': 'react-native-web',
};

// Fix for nanoid/non-secure import issue
config.resolver.extraNodeModules = {
  'nanoid/non-secure': require.resolve('nanoid/non-secure'),
};

module.exports = config;
