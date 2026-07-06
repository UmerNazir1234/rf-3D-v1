const test = require('node:test');
const assert = require('node:assert/strict');

const { registerValidation } = require('../utils/validation');
const User = require('../models/User');

test('register validation allows a member role to be omitted', () => {
  const result = registerValidation({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
  });

  assert.equal(result.error, undefined);
});

test('new users are active by default so they can log in immediately', () => {
  const user = new User({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
  });

  assert.equal(user.isActive, true);
});
