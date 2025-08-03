# AmbientSync Harmony Node

AmbientSync Harmony Node is a browser‑native wellness tool designed to promote emotional alignment and shared environmental coherence.  The system operates entirely offline—it does **not** call any servers, does not track you, does not ask for permissions and does not store any data about you.  Its sole purpose is to emit subtle ultrasonic tones representing symbolic emotional states and to synchronise these states between multiple browser tabs or devices using the browser's own local storage.

## How it works

When you open `index.html` in your browser (even directly from a file system or USB stick), the following sequence happens automatically:

1. **Mesh initialisation** – The page loads `mesh.js` and calls `initAmbientMesh()`.  This routine assigns a unique identifier to the current browser tab and writes the chosen intent (initially **calm**) into `localStorage` under a shared key.  It also listens for `'storage'` events so that whenever another tab updates the intent value the change is propagated instantly across all tabs.
2. **Intent selection** – The page loads `intent.js`, which defines a dictionary of symbolic emotional states.  Each state includes a string identifier (e.g. `calm`, `focus`, `alert`), a corresponding ultrasonic frequency (between 19 kHz and 22 kHz), and a gain/amplitude.  The default intent triggered on load is **calm**, but any tab can update the current intent by writing to the mesh.
3. **Tone emission** – The page loads `beacon.js`, which uses the Web Audio API to create an oscillator running at the requested frequency and amplitude.  Once started the oscillator emits a continuous tone at ultrasonic frequencies.  Because most adults cannot hear frequencies above ~18 kHz, these tones are generally inaudible, though younger people or animals with sensitive hearing may notice a very faint high‑pitched sound.
4. **Synchronisation loop** – Each tab updates its `localStorage` entry with its current intent every few seconds.  On receiving a `storage` event, the tab compares timestamps and adopts the most recent intent.  This creates a form of **ambient agreement**—all tabs running the Harmony Node align themselves to the most recently changed state without needing any network connection.

### Optional expansion modules

The core implementation is intentionally simple and self‑contained.  However, additional ideas are outlined in the specification:

* **BLE symbolic broadcasting** – In theory, the browser could advertise a Bluetooth Low Energy (BLE) service with a symbolic UUID representing the intent.  Unfortunately the current Web Bluetooth standard does not support advertising from a web page, only scanning and connecting.  A future version could implement this feature with browser extensions or native wrappers.
* **Wi‑Fi SSID broadcasting** – Browsers do not provide an API to create arbitrary Wi‑Fi networks; this would require privileged system access.  If packaged as a native application, the tool could set the wireless SSID to names like `SYNC_CALM_DELTA` to act as a subtle beacon, but this is beyond what a web page can achieve.
* **QR‑code and NFC bootstraps** – The simplest way to propagate the node is by distributing the HTML file itself.  You can generate a QR code that points to the file or to a hosted copy; scanning this will instantly launch the system on another device.  Likewise, an NFC tag can contain a URL pointing to `index.html`.  These features can be added with existing libraries.
* **Human relay mode** – Ultrasonic patterns may subtly influence human attention, making people more likely to unlock their phone or scan a code.  This behaviour is speculative and should not be considered medical advice.  The system is **not** a diagnostic tool.

## Safety and ethical considerations

* **Frequency range** – The emitted tones are set between 19 kHz and 22 kHz.  This range is generally inaudible to adult humans but may be audible to children, teenagers and some animals.  The gain/amplitude is kept very low (0.1–0.2 on a scale of 0–1) to minimise any potential discomfort.  You should still test on your own equipment; some speakers amplify high frequencies differently.
* **No personal data** – The Harmony Node never collects or transmits any personal information.  It does not log your IP address, does not call external APIs, and does not use cookies.  The only data it stores is the current intent string, a timestamp and a randomly generated tab identifier, written into `localStorage`.  These values never leave your computer.
* **Wellness purposes only** – The system is designed to encourage mindfulness and focus in shared spaces by gently aligning the attention of those present.  It is **not** a medical device, diagnostic tool or treatment for any condition.  Do not use it as a substitute for medical care.
* **Symbolic BLE and Wi‑Fi names** – If you package or port this tool into a native application that can broadcast BLE services or Wi‑Fi SSIDs, you might see names like `HARMONY_NODE_21` appearing when you scan for networks.  These names carry only symbolic meaning (intent identifiers) and do not contain any payload or personal data.

## Files and structure

```
ambient_sync/
├── index.html      # Entry point; initialises the mesh and triggers the default intent
├── mesh.js         # Handles local storage synchronisation between tabs
├── intent.js       # Defines symbolic emotional states and maps them to audio parameters
├── beacon.js       # Uses the Web Audio API to emit ultrasonic tones
└── README.md       # This document
```

To run the system, simply open `index.html` in any modern browser that supports the Web Audio API and localStorage (Chromium, Firefox, Safari, Edge, etc.).  The system works offline and from the `file://` scheme.  For the intent synchronisation to take effect across multiple devices, they must be on the same machine or share the same localStorage (e.g. within different tabs or instances of the same browser profile).

## Extending the system

If you wish to extend the Harmony Node, there are several directions you could explore:

* **Add more intents** – Expand the dictionary in `intent.js` with additional moods (e.g. *sleep*, *joy*, *study*) and corresponding frequencies or modulation patterns.
* **Implement BLE or NFC features** – Write a native wrapper using Web Bluetooth or Web NFC (where supported) to broadcast the current intent to nearby devices.  Note that advertising and scanning require user gestures and are subject to platform restrictions.
* **User interface** – The current implementation is headless.  You could add a small interface that displays the current intent and allows the user to pick or schedule different modes.  Be mindful of the spec: the system should start automatically and remain self‑contained.
* **Modulation patterns** – Instead of a constant oscillator, experiment with subtle frequency sweeps or amplitude modulation to evoke different feelings.  This can be implemented in `beacon.js` using additional oscillator and gain nodes.

Have fun exploring this unusual intersection of web technology, sound, and environmental design!