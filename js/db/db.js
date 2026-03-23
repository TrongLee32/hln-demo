// ============================================================
// Humiint Demo — IndexedDB Core
// ============================================================

const DB_NAME    = 'humiint_demo';
const DB_VERSION = 12;
let dbInstance   = null;

function openDB() {
  if (dbInstance) return Promise.resolve(dbInstance);

  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);

    req.onupgradeneeded = (e) => {
      const db = e.target.result;

      // Wipe all existing stores on any upgrade so schema is always clean.
      // Seed data will repopulate on next load.
      Array.from(db.objectStoreNames).forEach(name => db.deleteObjectStore(name));

      // Users
      const users = db.createObjectStore('users', { keyPath: 'id' });
      users.createIndex('role',  'role',  { unique: false });
      users.createIndex('email', 'email', { unique: true });

      // Experts
      const experts = db.createObjectStore('experts', { keyPath: 'userId' });
      experts.createIndex('tier',         'tier',         { unique: false });
      experts.createIndex('industry',     'industry',     { unique: false });
      experts.createIndex('availability', 'availability', { unique: false });

      // Clients
      const clients = db.createObjectStore('clients', { keyPath: 'userId' });
      clients.createIndex('industry', 'industry', { unique: false });

      // Jobs
      const jobs = db.createObjectStore('jobs', { keyPath: 'id' });
      jobs.createIndex('clientId', 'clientId', { unique: false });
      jobs.createIndex('status',   'status',   { unique: false });
      jobs.createIndex('industry', 'industry', { unique: false });

      // Applications
      const apps = db.createObjectStore('applications', { keyPath: 'id' });
      apps.createIndex('jobId',    'jobId',    { unique: false });
      apps.createIndex('expertId', 'expertId', { unique: false });
      apps.createIndex('status',   'status',   { unique: false });

      // Service Listings
      const listings = db.createObjectStore('listings', { keyPath: 'id' });
      listings.createIndex('expertId', 'expertId', { unique: false });
      listings.createIndex('status',   'status',   { unique: false });
      listings.createIndex('type',     'type',     { unique: false });

      // Bookings
      const bookings = db.createObjectStore('bookings', { keyPath: 'id' });
      bookings.createIndex('expertId', 'expertId', { unique: false });
      bookings.createIndex('clientId', 'clientId', { unique: false });
      bookings.createIndex('status',   'status',   { unique: false });

      // Contracts
      const contracts = db.createObjectStore('contracts', { keyPath: 'id' });
      contracts.createIndex('jobId',    'jobId',    { unique: false });
      contracts.createIndex('expertId', 'expertId', { unique: false });
      contracts.createIndex('clientId', 'clientId', { unique: false });
      contracts.createIndex('status',   'status',   { unique: false });

      // Assignments
      const assignments = db.createObjectStore('assignments', { keyPath: 'id' });
      assignments.createIndex('contractId', 'contractId', { unique: false });
      assignments.createIndex('status',     'status',     { unique: false });

      // Courses
      const courses = db.createObjectStore('courses', { keyPath: 'id' });
      courses.createIndex('expertId', 'expertId', { unique: false });
      courses.createIndex('status',   'status',   { unique: false });
      courses.createIndex('category', 'category', { unique: false });

      // Conversations
      const convs = db.createObjectStore('conversations', { keyPath: 'id' });
      convs.createIndex('participantA', 'participantA', { unique: false });
      convs.createIndex('participantB', 'participantB', { unique: false });
      convs.createIndex('updatedAt', 'updatedAt', { unique: false });

      // Messages Data
      const messagesData = db.createObjectStore('messages_data', { keyPath: 'id' });
      messagesData.createIndex('conversationId', 'conversationId', { unique: false });
      messagesData.createIndex('createdAt', 'createdAt', { unique: false });

      // Notifications
      const notifs = db.createObjectStore('notifications', { keyPath: 'id' });
      notifs.createIndex('userId', 'userId', { unique: false });
      notifs.createIndex('isRead', 'isRead', { unique: false });

      // Match Scores
      const scores = db.createObjectStore('matchScores', { keyPath: 'id' });
      scores.createIndex('expertId', 'expertId', { unique: false });
      scores.createIndex('jobId',    'jobId',    { unique: false });

      // Wallet (one per user)
      db.createObjectStore('wallet', { keyPath: 'userId' });

      // Transactions
      const txns = db.createObjectStore('transactions', { keyPath: 'id' });
      txns.createIndex('walletId', 'walletId', { unique: false });
      txns.createIndex('type',     'type',     { unique: false });

      // Settings (one per user)
      db.createObjectStore('settings', { keyPath: 'userId' });

      // Featured slots
      const featured = db.createObjectStore('featuredSlots', { keyPath: 'id' });
      featured.createIndex('expertId', 'expertId', { unique: false });
      featured.createIndex('weekOf',   'weekOf',   { unique: false });
      featured.createIndex('tier',     'tier',     { unique: false });

      // Admin config
      db.createObjectStore('adminConfig', { keyPath: 'id' });

      // Social Layer: Posts & Interactions
      const posts = db.createObjectStore('posts', { keyPath: 'id' });
      posts.createIndex('authorId', 'authorId', { unique: false });
      posts.createIndex('type',     'type',     { unique: false });
      posts.createIndex('aiScore',  'aiScore',  { unique: false });
      posts.createIndex('accessLevel', 'accessLevel', { unique: false });

      const comments = db.createObjectStore('comments', { keyPath: 'id' });
      comments.createIndex('postId',   'postId',   { unique: false });
      comments.createIndex('authorId', 'authorId', { unique: false });
      comments.createIndex('parentCommentId', 'parentCommentId', { unique: false });

      const reactions = db.createObjectStore('reactions', { keyPath: 'id' });
      reactions.createIndex('postId', 'postId', { unique: false });
      reactions.createIndex('userId', 'userId', { unique: false });
      reactions.createIndex('type',   'type',   { unique: false });

      // Social Layer: Networking
      const connections = db.createObjectStore('connections', { keyPath: 'id' });
      connections.createIndex('userA',  'userA',  { unique: false });
      connections.createIndex('userB',  'userB',  { unique: false });
      connections.createIndex('status', 'status', { unique: false });

      const follows = db.createObjectStore('follows', { keyPath: 'id' });
      follows.createIndex('followerId', 'followerId', { unique: false });
      follows.createIndex('followedId', 'followedId', { unique: false });

      // CRM / Contacts
      const contacts = db.createObjectStore('contacts', { keyPath: 'id' });
      contacts.createIndex('ownerId', 'ownerId', { unique: false });
      contacts.createIndex('listId',  'listId',  { unique: false });
      contacts.createIndex('type',    'type',    { unique: false });

      const contactLists = db.createObjectStore('contact_lists', { keyPath: 'id' });
      contactLists.createIndex('ownerId', 'ownerId', { unique: false });

      const subscriptions = db.createObjectStore('subscriptions', { keyPath: 'id' });
      subscriptions.createIndex('subscriberId', 'subscriberId', { unique: false });
      subscriptions.createIndex('creatorId',    'creatorId',    { unique: false });

      // Documents (CVs & Cover Letters)
      const documents = db.createObjectStore('documents', { keyPath: 'id' });
      documents.createIndex('userId', 'userId', { unique: false });
      documents.createIndex('type',   'type',   { unique: false });

      // Projects Hub
      const projects = db.createObjectStore('projects', { keyPath: 'id' });
      projects.createIndex('userId', 'userId', { unique: false });
      projects.createIndex('role',   'role',   { unique: false });
      projects.createIndex('status', 'status', { unique: false });

      // Boosts
      const boosts = db.createObjectStore('boosts', { keyPath: 'id' });
      boosts.createIndex('userId',    'userId',    { unique: false });
      boosts.createIndex('status',    'status',    { unique: false });
      boosts.createIndex('placement', 'placement', { unique: false });

      // Forum Questions
      const forumQuestions = db.createObjectStore('forumQuestions', { keyPath: 'id' });
      forumQuestions.createIndex('authorId', 'authorId', { unique: false });
      forumQuestions.createIndex('category', 'category', { unique: false });

      // Course Enrollments
      const enrollments = db.createObjectStore('enrollments', { keyPath: 'id' });
      enrollments.createIndex('userId',   'userId',   { unique: false });
      enrollments.createIndex('courseId', 'courseId', { unique: false });

      db.createObjectStore('cmsPages', { keyPath: 'id' });
    };

    req.onsuccess = (e) => {
      dbInstance = e.target.result;
      resolve(dbInstance);
    };

    req.onerror = (e) => reject(e.target.error);
  });
}

// ── Generic helpers ──────────────────────────────────────────

async function dbGet(store, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx  = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).get(key);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror   = () => reject(req.error);
  });
}

async function dbPut(store, record) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx  = db.transaction(store, 'readwrite');
    const req = tx.objectStore(store).put(record);
    req.onsuccess = () => resolve(req.result);
    req.onerror   = () => reject(req.error);
  });
}

async function dbAdd(store, record) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx  = db.transaction(store, 'readwrite');
    const req = tx.objectStore(store).add(record);
    req.onsuccess = () => resolve(req.result);
    req.onerror   = () => reject(req.error);
  });
}

async function dbDelete(store, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx  = db.transaction(store, 'readwrite');
    const req = tx.objectStore(store).delete(key);
    req.onsuccess = () => resolve();
    req.onerror   = () => reject(req.error);
  });
}

async function dbGetAll(store) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx  = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror   = () => reject(req.error);
  });
}

async function dbGetByIndex(store, indexName, value) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx    = db.transaction(store, 'readonly');
    const idx   = tx.objectStore(store).index(indexName);
    const req   = idx.getAll(value);
    req.onsuccess = () => resolve(req.result || []);
    req.onerror   = () => reject(req.error);
  });
}

async function dbCount(store) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx  = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).count();
    req.onsuccess = () => resolve(req.result);
    req.onerror   = () => reject(req.error);
  });
}

async function dbClear(store) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx  = db.transaction(store, 'readwrite');
    const req = tx.objectStore(store).clear();
    req.onsuccess = () => resolve();
    req.onerror   = () => reject(req.error);
  });
}

async function dbGetAllByIndexMultiple(store, indexName, values) {
  const results = await Promise.all(values.map(v => dbGetByIndex(store, indexName, v)));
  return results.flat();
}

// Reset entire DB (for demo reset button)
async function resetDB() {
  const stores = [
    'users','experts','clients','jobs','applications','listings',
    'bookings','contracts','assignments','courses','messages_data',
    'conversations','notifications','matchScores','wallet',
    'transactions','settings','featuredSlots','adminConfig',
    'posts','comments','reactions','connections','follows','subscriptions',
    'contacts','contact_lists','documents','projects','boosts','forumQuestions','enrollments'
  ];
  await Promise.all(stores.map(s => dbClear(s)));
  console.log('[DB] All stores cleared');
}

window.dbGet       = dbGet;
window.dbPut       = dbPut;
window.dbAdd       = dbAdd;
window.dbDelete    = dbDelete;
window.dbGetAll    = dbGetAll;
window.dbGetByIndex= dbGetByIndex;
window.dbCount     = dbCount;
window.dbClear     = dbClear;
window.resetDB     = resetDB;
window.openDB      = openDB;
