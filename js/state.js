// ============================================================
// Humiint Demo — Global Reactive State (Minimal Pub/Sub)
// ============================================================

const _state = {
  currentUser:    null,
  notifications:  [],
  unreadCount:    0,
  unreadMessages: 0,
};

const _listeners = {};

function subscribe(key, fn) {
  if (!_listeners[key]) _listeners[key] = [];
  _listeners[key].push(fn);
  return () => { _listeners[key] = _listeners[key].filter(f => f !== fn); };
}

function setState(key, value) {
  _state[key] = value;
  if (_listeners[key]) _listeners[key].forEach(fn => fn(value));
}

function getState(key) {
  return _state[key];
}

window.subscribe = subscribe;
window.setState  = setState;
window.getState  = getState;
