# Voice Message Player

A minimal, cyber-aesthetic voice message player designed for secure/hacked interface experiences.

## Features
- Glowing reactive circle visualizer
- Play/Pause controls
- Hacked/Encrypted UI aesthetics
- Responsive layout

## Usage

```tsx
import { VoiceMessagePlayer } from '@/sd-components/3971ef64-a70b-4dd8-aaf8-7c5c6ff3b0ac';

function MyComponent() {
  return (
    <div className="h-screen w-full">
      <VoiceMessagePlayer audioUrl="https://example.com/message.mp3" />
    </div>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `audioUrl` | `string` | `https://melee.design/EscapeChristmas/message.wav` | The URL of the audio file to play |
| `className` | `string` | - | Additional CSS classes |
