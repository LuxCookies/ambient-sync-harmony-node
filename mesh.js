/*
 * mesh.js – local intent synchronisation via localStorage
 *
 * This module implements a simple “mesh” where each browser tab running
 * AmbientSync writes its current intent into localStorage and reads
 * updates from other tabs.  Each entry contains a unique instance ID,
 * the current intent name, and a timestamp.  When a tab sees a newer
 * timestamp from another instance it adopts that intent.  This allows
 * for a form of consensus without any network communication.
 */

(function (global) {
  const STORAGE_KEY = 'ambient_sync_state';
  // Generate a semi‑random identifier for this tab
  const instanceId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  // Keep track of the most recent timestamp we have seen
  let lastTimestamp = 0;
  // Our local intent name
  let localIntent = 'calm';

  /**
   * Write our current state to localStorage.  This will trigger a
   * 'storage' event in other tabs.
   */
  function writeState() {
    const data = {
      id: instanceId,
      intent: localIntent,
      timestamp: Date.now(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      // Some browsers may reject writes to localStorage in private mode
      console.warn('AmbientSync: could not write to localStorage', err);
    }
  }

  /**
   * Handle updates from other tabs via the storage event.  If the
   * incoming timestamp is newer than our own, adopt the intent and
   * propagate it through the system.
   */
  function handleStorageEvent(event) {
    if (event.key !== STORAGE_KEY) return;
    try {
      const data = JSON.parse(event.newValue);
      if (!data) return;
      // Ignore our own updates
      if (data.id === instanceId) return;
      if (data.timestamp > lastTimestamp) {
        lastTimestamp = data.timestamp;
        // Update local state and notify intent module
        localIntent = data.intent;
        if (typeof global.triggerIntent === 'function') {
          global.triggerIntent(localIntent);
        }
      }
    } catch (err) {
      console.warn('AmbientSync: error parsing storage data', err);
    }
  }

  /**
   * Initialise the ambient mesh.  Writes initial state and sets up
   * periodic updates and storage listeners.
   */
  function initAmbientMesh() {
    // Immediately write our initial intent
    writeState();
    // Listen for changes from other tabs
    window.addEventListener('storage', handleStorageEvent);
    // Periodically refresh our state to assert liveness (2 s)
    setInterval(writeState, 2000);
  }

  /**
   * Called externally when this tab wants to change the intent.  It
   * updates our local state and writes to localStorage so that other
   * tabs adopt the new intent.
   *
   * @param {string} intentName The name of the intent to set
   */
  function setLocalIntent(intentName) {
    localIntent = intentName;
    writeState();
  }

  // Expose API on window
  global.initAmbientMesh = initAmbientMesh;
  global.setLocalIntent = setLocalIntent;
})(window);