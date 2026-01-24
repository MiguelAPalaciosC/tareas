// Web Worker para procesamiento de quests fuera del main thread

// Cache de funciones memoizadas
const memo = new Map();

function getDifficultyArrayMemo(difficulty) {
  if (memo.has(difficulty)) {
    return memo.get(difficulty);
  }
  
  const result = [
    difficulty >= 1,
    difficulty >= 2, 
    difficulty >= 3
  ];
  
  memo.set(difficulty, result);
  return result;
}

function processQuest(quest) {
  return {
    ...quest,
    difficultyArray: getDifficultyArrayMemo(quest.difficulty),
    // Pre-calculamos valores para evitar cálculos en el main thread
    glowClass: `glow-${quest.colorClass.split('-')[1]}`,
    iconBgClass: `${quest.colorClass}-bg`,
    progressClass: `${quest.colorClass}-progress`,
    textClass: `${quest.colorClass}-text`
  };
}

function processQuestsBatch(quests, batchSize = 100) {
  const processed = [];
  
  // Procesar en lotes para no bloquear el worker
  for (let i = 0; i < quests.length; i += batchSize) {
    const batch = quests.slice(i, i + batchSize);
    const processedBatch = batch.map(processQuest);
    processed.push(...processedBatch);
    
    // Enviar progreso periódicamente
    if (i % (batchSize * 5) === 0) {
      self.postMessage({
        type: 'progress',
        progress: Math.round((i / quests.length) * 100)
      });
    }
  }
  
  return processed;
}

// Escuchar mensajes del main thread
self.onmessage = function(e) {
  const { type, data } = e.data;
  
  switch (type) {
    case 'PROCESS_QUESTS':
      try {
        const processed = processQuestsBatch(data.quests);
        self.postMessage({
          type: 'QUESTS_PROCESSED',
          data: processed
        });
      } catch (error) {
        self.postMessage({
          type: 'ERROR',
          error: error.message
        });
      }
      break;
      
    case 'CLEAR_CACHE':
      memo.clear();
      self.postMessage({ type: 'CACHE_CLEARED' });
      break;
      
    default:
      self.postMessage({
        type: 'ERROR',
        error: 'Unknown message type'
      });
  }
};