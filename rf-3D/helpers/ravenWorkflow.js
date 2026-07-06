function normalizeScenesForPersistence(scenes = []) {
  return (scenes || []).map((scene) => {
    const panoramaValue = scene?.panorama;
    const panoramaIdValue = scene?.panoramaId || scene?.panorama?.id || '';

    return {
      ...scene,
      panorama: panoramaValue && typeof panoramaValue === 'object'
        ? panoramaValue.url || ''
        : panoramaValue || '',
      panoramaId: panoramaIdValue,
      hotSpots: Array.isArray(scene?.hotSpots) ? scene.hotSpots : [],
    };
  });
}

module.exports = {
  normalizeScenesForPersistence,
};
