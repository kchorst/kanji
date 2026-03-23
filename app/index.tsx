// app/index.tsx

import { Redirect } from 'expo-router';
import React from 'react';

console.log('App Index: Initializing and redirecting to SelectionMethodScreen.');

const AppRoot: React.FC = () => {
  console.log('App Index: Rendering Redirect component.');
  // The path reflects the file system routing relative to the 'app' directory.
  return <Redirect href="/screens/SelectionMethodScreen" />;
};

export default AppRoot;