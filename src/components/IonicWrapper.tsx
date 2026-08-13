"use client";

import { setupIonicReact, IonApp } from '@ionic/react';
import { useState, useEffect } from 'react';
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

if (typeof window !== 'undefined') {
  setupIonicReact({
    mode: 'md' // Material Design style everywhere for consistency
  });
}

export default function IonicWrapper({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // Prevent SSR completely for Ionic components
  }

  // Wrap the entire app in IonApp to provide context for Ionic components
  return <IonApp>{children}</IonApp>;
}
