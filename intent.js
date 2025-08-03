/*
 * intent.js – symbolic emotional states and mapping to audio parameters
 *
 * Defines a collection of "intents" (emotional modes) where each has a
 * unique string ID, an ultrasonic frequency in hertz, an amplitude
 * (gain), and optional metadata.  When an intent is triggered via
 * `triggerIntent()`, the corresponding tone is sent to the beacon
 * module.  You can extend the intents dictionary with new modes.
 */

(function (global) {
  /**
   * A dictionary of known intents.  Each entry maps an intent name to
   * its associated properties.  Frequencies are chosen in the
   * ultrasonic range (~19–22 kHz) to be inaudible to most adults.
   */
  const INTENTS = {
    calm: {
      id: 'calm',
      frequency: 20000, // 20 kHz
      amplitude: 0.12,
      description: 'A soothing, centring tone for relaxation and mindfulness.',
    },
    focus: {
      id: 'focus',
      frequency: 21000, // 21 kHz
      amplitude: 0.15,
      description: 'Sharp and clear – ideal for concentration and study.',
    },
    alert: {
      id: 'alert',
      frequency: 19000, // 19 kHz
      amplitude: 0.18,
      description: 'Slightly lower pitch to maintain wakefulness and vigilance.',
    },
    sleep: {
      id: 'sleep',
      frequency: 22000, // 22 kHz
      amplitude: 0.08,
      description: 'Subtle and gentle, encouraging rest and calm breathing.',
    },
  };

  /**
   * Trigger an intent.  Looks up the intent in the dictionary and
   * instructs the beacon module to emit the corresponding tone.  If
   * the intent is unknown it logs a warning.
   *
   * @param {string} name Name of the intent to trigger
   */
  function triggerIntent(name) {
    const entry = INTENTS[name];
    if (!entry) {
      console.warn(`AmbientSync: unknown intent '${name}'`);
      return;
    }
    if (typeof global.setTone === 'function') {
      global.setTone(entry.frequency, entry.amplitude);
    }
  }

  /**
   * Retrieve the dictionary of intents.  Useful for building UIs or
   * introspection.
   */
  function getIntents() {
    // Return a shallow copy to prevent modification of internals
    return Object.assign({}, INTENTS);
  }

  // Expose API on window
  global.triggerIntent = triggerIntent;
  global.getIntents = getIntents;
})(window);