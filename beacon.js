/*
 * beacon.js – ultrasonic tone generation via the Web Audio API
 *
 * This module creates a single oscillator and gain node to emit
 * continuous ultrasonic tones.  When setTone() is called with a
 * frequency and amplitude, the oscillator's frequency and gain are
 * updated.  If the oscillator does not exist yet it will be created
 * on demand.  Calling stopTone() stops the oscillator and releases
 * resources.
 */

(function (global) {
  let audioContext = null;
  let oscillator = null;
  let gainNode = null;

  /**
   * Ensure that an AudioContext exists.  On some platforms the
   * construction of AudioContext must be triggered by a user gesture.
   */
  function ensureAudioContext() {
    if (!audioContext) {
      // Use WebKit prefix for older Safari versions
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioContext = new Ctx();
    }
  }

  /**
   * Set the tone frequency and amplitude.  If the oscillator does not
   * yet exist, it is created.  Subsequent calls update the current
   * oscillator's parameters.  Frequencies should be given in hertz and
   * amplitudes as a value between 0 (silence) and 1 (max).
   *
   * @param {number} frequency Frequency in hertz
   * @param {number} amplitude Linear gain (0–1)
   */
  function setTone(frequency, amplitude) {
    ensureAudioContext();
    // Create oscillator if absent
    if (!oscillator) {
      oscillator = audioContext.createOscillator();
      oscillator.type = 'sine';
      gainNode = audioContext.createGain();
      // Connect oscillator -> gain -> destination
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.start();
    }
    // Clamp amplitude to [0,1]
    const amp = Math.max(0, Math.min(1, amplitude));
    // Update frequency and gain with immediate changes
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    gainNode.gain.setValueAtTime(amp, audioContext.currentTime);
  }

  /**
   * Stop the current tone and clean up nodes.  Once stopped, a new
   * oscillator will be created on the next call to setTone().
   */
  function stopTone() {
    if (oscillator) {
      oscillator.stop();
      oscillator.disconnect();
      gainNode.disconnect();
      oscillator = null;
      gainNode = null;
    }
  }

  // Expose API on window
  global.setTone = setTone;
  global.stopTone = stopTone;
})(window);