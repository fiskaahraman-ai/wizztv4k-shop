'use client';
import { useEffect, useState } from 'react';
import { IconChat, IconClose } from './Icons';
import { waLink, wa } from '@/config/site';

export default function WhatsAppFloat() {
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('wz-tip-closed')) return;
    const t = setTimeout(() => setTip(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const closeTip = () => {
    setTip(false);
    sessionStorage.setItem('wz-tip-closed', '1');
  };

  return (
    <div className="wz-float">
      {tip && (
        <div className="wz-float-tip" role="status">
          <p>Picture soft after setup? Send us your device on WhatsApp, any hour.</p>
          <button type="button" onClick={closeTip} aria-label="Dismiss this tip"><IconClose width={18} height={18} /></button>
        </div>
      )}
      <a className="wz-float-btn" href={waLink(wa.general)} target="_blank" rel="noopener noreferrer" aria-label="Chat with WizzTV on WhatsApp">
        <IconChat width={28} height={28} />
      </a>
    </div>
  );
}
