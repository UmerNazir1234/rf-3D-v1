const test = require('node:test');
const assert = require('node:assert/strict');

const { normalizeScenesForPersistence } = require('../helpers/ravenWorkflow');

test('normalizeScenesForPersistence stores panorama URLs and ids separately', () => {
  const scenes = [
    {
      id: 'scene-1',
      title: 'Scene 1',
      panorama: { url: 'https://cdn.example/scene.jpg', id: 'uploads/temp/scene.jpg' },
      hotSpots: [],
    },
  ];

  const normalized = normalizeScenesForPersistence(scenes);

  assert.equal(normalized[0].panorama, 'https://cdn.example/scene.jpg');
  assert.equal(normalized[0].panoramaId, 'uploads/temp/scene.jpg');
  assert.deepEqual(normalized[0].hotSpots, []);
});

test('normalizeScenesForPersistence preserves string panorama values', () => {
  const scenes = [
    {
      id: 'scene-2',
      title: 'Scene 2',
      panorama: 'https://cdn.example/scene-2.jpg',
      panoramaId: 'uploads/temp/scene-2.jpg',
      hotSpots: [{ id: 'hotspot-1' }],
    },
  ];

  const normalized = normalizeScenesForPersistence(scenes);

  assert.equal(normalized[0].panorama, 'https://cdn.example/scene-2.jpg');
  assert.equal(normalized[0].panoramaId, 'uploads/temp/scene-2.jpg');
  assert.equal(normalized[0].hotSpots[0].id, 'hotspot-1');
});
