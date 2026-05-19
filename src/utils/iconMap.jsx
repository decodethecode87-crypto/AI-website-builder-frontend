import * as Icons from 'lucide-react';
import React from 'react';

export const renderIcon = (iconName, props = {}) => {
  const IconComponent = Icons[iconName] || Icons['HelpCircle']; // fallback icon
  return <IconComponent {...props} />;
};
