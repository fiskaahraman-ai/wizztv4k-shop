'use client';
import { Fragment, ViewTransition, startTransition, useId, useState } from 'react';
import { waLink } from '@/config/site';
import { IconChat, IconSliders } from './Icons';

// Signature element: a 4K settings card. Pick a device and a connection, read the five settings to change.
// The card swaps inside a React <ViewTransition> (cross-fade where supported, plain swap elsewhere).
const Swap = ViewTransition || Fragment;

const devices = {
  firestick: {
    label: 'Fire TV Stick or Cube',
    decoder: 'In the player settings pick hardware decoding (shown as HW or MediaCodec). Software decoding is the usual cause of a soft, stuttering 4K picture on a stick.',
    output: 'Settings, Display and Sounds, Display, Video Resolution: Auto or 2160p. Dynamic Range Setting: Adaptive.',
    frames: 'Settings, Display and Sounds, Display, Match Original Frame Rate: On, so 24 and 25 frame films are not converted to 60.',
  },
  androidtv: {
    label: 'Android TV or Google TV box',
    decoder: 'Choose hardware decoding in the player. Leave any software or FFmpeg option for the one channel that fails.',
    output: 'Settings, Display and Sound, Advanced display settings: resolution Auto or 4K 2160p. Menu names differ by model and version.',
    frames: 'Switch on Match content frame rate (Android 11 and later) in the same display menu.',
  },
  appletv: {
    label: 'Apple TV 4K',
    decoder: 'Apple TV decodes in hardware by default. Pick a player that lists HEVC support and leave its decoder on automatic.',
    output: 'Settings, Video and Audio, Format: 4K SDR or 4K HDR, matching your TV.',
    frames: 'Settings, Video and Audio, Match Content: switch on both Match Frame Rate and Match Dynamic Range.',
  },
  samsung: {
    label: 'Samsung Smart TV (built-in app)',
    decoder: 'The TV decodes in hardware. Pick a player from the Apps panel that accepts Xtream Codes and keep its decoder on automatic.',
    output: 'Set the picture mode to Movie or Filmmaker Mode, and switch off Picture Clarity or Auto Motion Plus: it smears fast motion and sport.',
    frames: 'Keep the player on automatic frame rate. If the player has a Match frame rate switch, turn it on.',
  },
  lg: {
    label: 'LG TV with webOS (built-in app)',
    decoder: 'The TV decodes in hardware. Pick a player from the LG Content Store that accepts Xtream Codes and leave its decoder on automatic.',
    output: 'Set the picture mode to Cinema or Filmmaker Mode, and set TruMotion to Off or a low User setting.',
    frames: 'Keep the player on automatic frame rate. Turn on HDMI Ultra HD Deep Colour only for an external box on an HDMI input.',
  },
  mag: {
    label: 'MAG box (4K model)',
    decoder: 'A MAG box decodes video in hardware and has no decoder switch. Use a 4K model such as the 524w3 or 544w3, with current firmware.',
    output: 'SET, System settings, Video: output mode 2160p at 50 or 60 Hz. Many boxes start at 1080p.',
    frames: 'Switch on automatic frame rate or HDMI refresh matching in the Video menu if your firmware lists it.',
  },
  shield: {
    label: 'Nvidia Shield TV',
    decoder: 'Choose hardware decoding in the player. The Shield decodes HEVC in hardware, so software decoding is for one problem channel only.',
    output: 'Settings, Device Preferences, Display and Sound, Resolution: 2160p at 60 Hz or Auto. Set AI upscaling to Off while you judge a 4K channel.',
    frames: 'Advanced display settings, Match content frame rate: On, so 24 frame films are not converted to 60.',
  },
  streamer: {
    label: 'Google TV Streamer or Chromecast 4K',
    decoder: 'Choose hardware decoding in the player and keep software decoding for one problem channel.',
    output: 'Settings, Display and Sound, Resolution: 4K 2160p or Auto. Set the TV input to its HDR mode for Dolby Vision or HDR10.',
    frames: 'Advanced display settings: switch on the Match content options for frame rate and dynamic range where your version lists them.',
  },
  iphone: {
    label: 'iPhone or iPad, sending to a TV',
    decoder: 'The phone decodes in hardware. Pick a player that lists HEVC support and leave its decoder on automatic.',
    output: 'Use the AirPlay button inside the player rather than screen mirroring, which follows the phone resolution and is usually capped at 1080p.',
    frames: 'On the Apple TV 4K that receives the stream, switch on Match Frame Rate and Match Dynamic Range in Video and Audio.',
  },
  windows: {
    label: 'Windows PC on a TV or projector',
    decoder: 'In the player enable hardware decoding (D3D11 or DXVA). Keep your graphics driver current.',
    output: 'Settings, System, Display: set the TV to its native 3840 x 2160 and a refresh rate of 60 Hz. Switch on Use HDR only if the TV is set to HDR.',
    frames: 'Set the refresh rate to 24 or 60 Hz in the display menu and let the player run full screen, so frames are not resampled.',
  },
};

const links = {
  ethernet: {
    label: 'Ethernet cable',
    buffer: 'Medium buffer. A wired line holds a steady speed, so a bigger buffer only adds waiting at every channel change.',
    network: 'Aim for a steady 25 Mbps or more per 4K stream. Check it once with a speed test on the same device.',
  },
  wifi5: {
    label: 'Wi-Fi, 5 GHz band',
    buffer: 'Large buffer. Wi-Fi speed moves with distance and walls, and a bigger buffer smooths the dips.',
    network: 'Aim for 25 Mbps or more on the TV itself, tested in the room where the TV stands, not next to the router.',
  },
  wifi24: {
    label: 'Wi-Fi, 2.4 GHz band',
    buffer: 'Large buffer, and expect limits: 2.4 GHz is crowded and rarely holds 25 Mbps for long.',
    network: 'Use Full HD labelled channels on this link, or move the device to 5 GHz or a cable before blaming the picture.',
  },
};

export default function SettingsCard({ compact = false }) {
  const uid = useId();
  const [device, setDevice] = useState('firestick');
  const [link, setLink] = useState('ethernet');
  const [copied, setCopied] = useState(false);
  const d = devices[device];
  const l = links[link];
  const rows = [
    ['Decoder', d.decoder],
    ['Output resolution', d.output],
    ['Frame rate', d.frames],
    ['Buffer', l.buffer],
    ['Your connection', l.network],
  ];
  const pick = (setter) => (e) => startTransition(() => { setCopied(false); setter(e.target.value); });
  const text = `WizzTV 4K settings: ${d.label}, ${l.label}\n` + rows.map(([a, b]) => `${a}: ${b}`).join('\n');
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); }
  };

  return (
    <div className={`wz-set${compact ? ' wz-set--compact' : ''}`}>
      <div className="wz-set-pick">
        <label htmlFor={`${uid}-d`}>
          <span>Your screen runs on</span>
          <select id={`${uid}-d`} value={device} onChange={pick(setDevice)}>
            {Object.entries(devices).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </label>
        <label htmlFor={`${uid}-l`}>
          <span>The device connects by</span>
          <select id={`${uid}-l`} value={link} onChange={pick(setLink)}>
            {Object.entries(links).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </label>
      </div>
      <Swap key={`${device}-${link}`} {...(ViewTransition ? { default: 'auto' } : {})}>
        <div className="wz-set-card" aria-live="polite">
          <p className="wz-set-title"><IconSliders width={20} height={20} /> Settings card: {d.label}, {l.label}</p>
          <ol className="wz-set-rows">
            {rows.map(([a, b]) => (
              <li key={a}><strong>{a}</strong><span>{b}</span></li>
            ))}
          </ol>
          <p className="wz-set-note">Menu names follow the system version on your device. If one is missing, search the settings for its first word.</p>
        </div>
      </Swap>
      <div className="wz-set-actions">
        <a className="wz-btn wz-btn--wa" href={waLink(`Hello WizzTV, please send me the 4K settings for ${d.label} on ${l.label}. My exact model is: `)} target="_blank" rel="noopener noreferrer">
          <IconChat width={20} height={20} /> Get my 4K settings on WhatsApp
        </a>
        <button type="button" className="wz-btn wz-btn--ghost" onClick={copy}>{copied ? 'Copied to the clipboard' : 'Copy this card as text'}</button>
      </div>
    </div>
  );
}
