// Mock genetic analysis utilities
// In a real implementation, this would contain actual SNP analysis logic

export const mockSNPs = {
  'rs12913832': {
    trait: 'Hair Color',
    alleles: ['G', 'A'],
    effects: {
      'GG': 'Brown/Black hair',
      'GA': 'Brown hair',
      'AA': 'Blue eyes (not hair related)'
    }
  },
  'rs1393350': {
    trait: 'Hair Color',
    alleles: ['G', 'A'],
    effects: {
      'GG': 'Dark hair',
      'GA': 'Medium hair',
      'AA': 'Light hair'
    }
  },
  'rs762551': {
    trait: 'Caffeine Metabolism',
    alleles: ['A', 'C'],
    effects: {
      'AA': 'Fast metabolizer',
      'AC': 'Intermediate metabolizer',
      'CC': 'Slow metabolizer'
    }
  },
  'rs1815739': {
    trait: 'Muscle Fiber Type',
    alleles: ['C', 'T'],
    effects: {
      'CC': 'More fast-twitch fibers',
      'CT': 'Balanced fiber type',
      'TT': 'More slow-twitch fibers'
    }
  }
};

export function parseFASTAFile(fileContent) {
  // Mock FASTA parsing - in reality this would be much more complex
  const lines = fileContent.split('\n');
  const sequences = [];
  let currentSequence = '';
  let currentHeader = '';

  for (const line of lines) {
    if (line.startsWith('>')) {
      if (currentSequence && currentHeader) {
        sequences.push({ header: currentHeader, sequence: currentSequence });
      }
      currentHeader = line.substring(1);
      currentSequence = '';
    } else {
      currentSequence += line.trim();
    }
  }

  if (currentSequence && currentHeader) {
    sequences.push({ header: currentHeader, sequence: currentSequence });
  }

  return sequences;
}

export function findSNPs(sequences) {
  // Mock SNP detection - randomly "find" some SNPs for demo
  const foundSNPs = [];
  const availableSNPs = Object.keys(mockSNPs);
  
  // Randomly select 10-20 SNPs for the demo
  const numSNPs = Math.floor(Math.random() * 11) + 10;
  
  for (let i = 0; i < numSNPs; i++) {
    const randomSNP = availableSNPs[Math.floor(Math.random() * availableSNPs.length)];
    const snpData = mockSNPs[randomSNP];
    const randomGenotype = snpData.alleles[0] + snpData.alleles[Math.floor(Math.random() * 2)];
    
    foundSNPs.push({
      id: randomSNP,
      genotype: randomGenotype,
      trait: snpData.trait,
      effect: snpData.effects[randomGenotype] || 'Unknown effect'
    });
  }
  
  return foundSNPs;
}

export function predictTraits(snps) {
  const traitPredictions = [];
  const traitGroups = {};
  
  // Group SNPs by trait
  snps.forEach(snp => {
    if (!traitGroups[snp.trait]) {
      traitGroups[snp.trait] = [];
    }
    traitGroups[snp.trait].push(snp);
  });
  
  // Generate predictions for each trait
  Object.entries(traitGroups).forEach(([trait, snpList]) => {
    const confidence = Math.floor(Math.random() * 30) + 70; // 70-100% confidence
    const prediction = snpList[0].effect; // Simplified - use first SNP effect
    
    traitPredictions.push({
      trait,
      prediction,
      confidence,
      snps: snpList.map(s => s.id),
      evidence: snpList
    });
  });
  
  return traitPredictions;
}