const KEY = 'cogscreen.sessions';

export const listSessions = () => JSON.parse(localStorage.getItem(KEY) || '[]');
export const getSession = (id) => listSessions().find((s) => s.id === id);
export const saveSession = (s) => localStorage.setItem(KEY, JSON.stringify([s, ...listSessions()]));
export const deleteSession = (id) =>
  localStorage.setItem(KEY, JSON.stringify(listSessions().filter((s) => s.id !== id)));