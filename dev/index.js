import {Implementation} from 'vc-test-suite-implementations/lib/Implementation.js';

export const BlockcertsConfig = {
  name: 'Blockcerts',
  implementation: 'CVJS Docker',
  verifiers: [{
    id: 'http://localhost:9000',
    endpoint: 'http://localhost:9000/credentials/verify',
    tags: ['vc-api']
  }],
  presentationVerifiers: [{
    id: 'http://localhost:9000',
    endpoint: 'http://localhost:9000/presentations/verify',
    tags: ['vc-api']
  }]
};

export const BlockcertsImplementation = [
  [BlockcertsConfig.name, new Implementation(BlockcertsConfig)]
];
