"use client";

import React, { useState } from 'react';
import { IonIcon } from '@ionic/react';
import { languageOutline } from 'ionicons/icons';

export default function LanguageToggle() {
  const [lang, setLang] = useState<'id' | 'en'>('id');

  const toggleLang = () => {
    setLang(lang === 'id' ? 'en' : 'id');
    // In a real app, this would change i18n context/provider
  };

  return (
    <button 
      onClick={toggleLang}
      className="flex items-center gap-1 bg-white/10 hover:bg-white/20 transition-colors px-2 py-1 rounded-full text-xs font-semibold text-white ml-2"
      title="Change Language"
    >
      <IonIcon icon={languageOutline} className="text-base" />
      <span className="uppercase">{lang}</span>
    </button>
  );
}
