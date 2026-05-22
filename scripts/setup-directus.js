const axios = require('axios');
const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });

const baseUrl = process.env.DIRECTUS_URL || 'http://localhost:8055';
const adminEmail = process.env.DIRECTUS_ADMIN_EMAIL || 'admin@example.com';
const adminPassword = process.env.DIRECTUS_ADMIN_PASSWORD || 'admin123!';

const collections = [
  {
    collection: 'roles',
    fields: [
      { field: 'key', type: 'string', schema: { max_length: 64, is_nullable: false }, meta: { interface: 'input', options: {} } },
      { field: 'name', type: 'string', schema: { max_length: 128, is_nullable: false }, meta: { interface: 'input', options: {} } },
      { field: 'description', type: 'text', schema: { is_nullable: true }, meta: { interface: 'textarea', options: {} } }
    ]
  },
  {
    collection: 'departments',
    fields: [
      { field: 'code', type: 'string', schema: { max_length: 32, is_nullable: false }, meta: { interface: 'input', options: {} } },
      { field: 'name', type: 'string', schema: { max_length: 128, is_nullable: false }, meta: { interface: 'input', options: {} } },
      { field: 'description', type: 'text', schema: { is_nullable: true }, meta: { interface: 'textarea', options: {} } }
    ]
  },
  {
    collection: 'employees',
    fields: [
      { field: 'email', type: 'string', schema: { max_length: 320, is_nullable: false }, meta: { interface: 'input', options: {} } },
      { field: 'first_name', type: 'string', schema: { max_length: 128, is_nullable: false }, meta: { interface: 'input', options: {} } },
      { field: 'last_name', type: 'string', schema: { max_length: 128, is_nullable: false }, meta: { interface: 'input', options: {} } },
      { field: 'phone', type: 'string', schema: { max_length: 32, is_nullable: true }, meta: { interface: 'input', options: {} } },
      { field: 'department_id', type: 'integer', schema: { is_nullable: true }, meta: { interface: 'select-dropdown', options: {} } },
      { field: 'role_id', type: 'integer', schema: { is_nullable: false }, meta: { interface: 'select-dropdown', options: {} } },
      { field: 'active', type: 'boolean', schema: { is_nullable: false, default_value: true }, meta: { interface: 'boolean', options: {} } }
    ]
  },
  {
    collection: 'announcements',
    fields: [
      { field: 'title', type: 'string', schema: { max_length: 255, is_nullable: false }, meta: { interface: 'input', options: {} } },
      { field: 'content', type: 'text', schema: { is_nullable: false }, meta: { interface: 'textarea', options: {} } },
      { field: 'published', type: 'boolean', schema: { is_nullable: false, default_value: false }, meta: { interface: 'boolean', options: {} } },
      { field: 'published_at', type: 'datetime', schema: { is_nullable: true }, meta: { interface: 'datetime', options: {} } },
      { field: 'author_id', type: 'integer', schema: { is_nullable: true }, meta: { interface: 'select-dropdown', options: {} } }
    ]
  },
  {
    collection: 'feedback',
    fields: [
      { field: 'author_id', type: 'integer', schema: { is_nullable: false }, meta: { interface: 'select-dropdown', options: {} } },
      { field: 'department_id', type: 'integer', schema: { is_nullable: true }, meta: { interface: 'select-dropdown', options: {} } },
      { field: 'message', type: 'text', schema: { is_nullable: false }, meta: { interface: 'textarea', options: {} } },
      { field: 'status', type: 'string', schema: { max_length: 32, is_nullable: false, default_value: 'pending' }, meta: { interface: 'select-dropdown', options: { choices: [ { value: 'pending', text: 'Pending' }, { value: 'approved', text: 'Approved' }, { value: 'rejected', text: 'Rejected' } ] } } },
      { field: 'moderated_by', type: 'integer', schema: { is_nullable: true }, meta: { interface: 'select-dropdown', options: {} } }
    ]
  }
];

async function login() {
  const response = await axios.post(`${baseUrl}/auth/login`, {
    email: adminEmail,
    password: adminPassword
  });
  return response.data.data.access_token;
}

async function createCollection(token, collection) {
  try {
    await axios.post(
      `${baseUrl}/collections`,
      {
        collection: collection.collection,
        meta: { note: `${collection.collection} collection created by setup script` }
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log('Created collection', collection.collection);
  } catch (error) {
    console.warn('Unable to create collection', collection.collection, error.response?.data || error.message);
  }
}

async function createField(token, collectionName, field) {
  try {
    await axios.post(
      `${baseUrl}/fields`,
      {
        collection: collectionName,
        field: field.field,
        type: field.type,
        schema: field.schema,
        meta: field.meta
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log('Created field', field.field, 'on', collectionName);
  } catch (error) {
    console.warn('Unable to create field', field.field, collectionName, error.response?.data || error.message);
  }
}

async function run() {
  const token = await login();
  for (const collection of collections) {
    await createCollection(token, collection);
    for (const field of collection.fields) {
      await createField(token, collection.collection, field);
    }
  }
  console.log('Directus configuration import attempted. Verify RBAC and collection relationships manually in Directus if needed.');
}

run().catch((error) => {
  console.error('Directus setup failed:', error.response?.data || error.message || error);
  process.exit(1);
});
