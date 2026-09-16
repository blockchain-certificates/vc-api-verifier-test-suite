/*!
 * Copyright (c) 2022 Digital Bazaar, Inc. All rights reserved.
 */
import {
  createPresentationRequestBody,
  testBadRequestError
} from './helpers.js';
import {BlockcertsImplementation} from '../dev/index.js';
// eslint-disable-next-line
import blockcertsVpVector from './vectors/mocknet-verifiable-presentation.json' with {type: 'json'};
import chai from 'chai';
import {filterByTag} from 'vc-test-suite-implementations';
import {klona} from 'klona';

const should = chai.should();
const tag = 'vc-api';

// only use implementations with `vc-api` presentation verifiers.
const {
  match: matchingVerifiers
} = filterByTag({
  implementations: BlockcertsImplementation,
  property: 'presentationVerifiers',
  tags: [tag]
});

describe('Verify Presentation - Data Integrity', function() {
  const summaries = new Set();
  this.summary = summaries;
  const reportData = [];
  // this will tell the report
  // to make an interop matrix with this suite
  this.matrix = true;
  this.report = true;
  this.implemented = [...matchingVerifiers.keys()];
  this.rowLabel = 'Test Name';
  this.columnLabel = 'Verifier';
  // the reportData will be displayed under the test title
  this.reportData = reportData;
  for(const [verifierName, {presentationVerifiers}] of matchingVerifiers) {
    const verifier = presentationVerifiers.find(
      verifier => verifier.tags.has(tag));
    describe(verifierName, function() {
      const validVp = blockcertsVpVector;
      it('MUST verify a valid VP.', async function() {
        // this tells the test report which cell in the interop matrix
        // the result goes in
        this.test.cell = {
          columnId: verifierName,
          rowId: this.test.title
        };
        const body = createPresentationRequestBody({vp: validVp});
        const {result, error} = await verifier.post({json: body});
        should.not.exist(error);
        should.exist(result);
        should.exist(result.status);
        result.status.should.equal(200);
      });
      it('MUST not verify if "@context" property is missing.',
        async function() {
          this.test.cell = {
            columnId: verifierName,
            rowId: this.test.title
          };
          const noContextVp = klona(validVp);
          delete noContextVp['@context'];
          const body = createPresentationRequestBody({vp: noContextVp});
          const {result, error} = await verifier.post({json: body});
          testBadRequestError({result, error});
        });
      it('MUST not verify if "type" property is missing.', async function() {
        this.test.cell = {
          columnId: verifierName,
          rowId: this.test.title
        };
        const noTypeVp = klona(validVp);
        delete noTypeVp.type;
        const body = createPresentationRequestBody({vp: noTypeVp});
        const {result, error} = await verifier.post({json: body});
        testBadRequestError({result, error});
      });
      it('MUST not verify if "proof" property is missing.', async function() {
        this.test.cell = {
          columnId: verifierName,
          rowId: this.test.title
        };
        const noProofVp = klona(validVp);
        delete noProofVp.proof;
        const body = createPresentationRequestBody({vp: noProofVp});
        const {result, error} = await verifier.post({json: body});
        testBadRequestError({result, error});
      });
      it('MUST not verify if "proof.type" property is missing.',
        async function() {
          this.test.cell = {
            columnId: verifierName,
            rowId: this.test.title
          };
          const noProofTypeVp = klona(validVp);
          delete noProofTypeVp.proof.type;
          const body = createPresentationRequestBody({vp: noProofTypeVp});
          const {result, error} = await verifier.post({json: body});
          testBadRequestError({result, error});
        });
      it('MUST not verify if "proof.verificationMethod" property is missing.',
        async function() {
          this.test.cell = {
            columnId: verifierName,
            rowId: this.test.title
          };
          const noProofVerificationMethodVp = klona(validVp);
          delete noProofVerificationMethodVp.proof.verificationMethod;
          const body = createPresentationRequestBody({
            vp: noProofVerificationMethodVp
          });
          const {result, error} = await verifier.post({json: body});
          testBadRequestError({result, error});
        });
      it('MUST not verify if "proof.proofValue" property is missing.',
        async function() {
          this.test.cell = {
            columnId: verifierName,
            rowId: this.test.title
          };
          const noProofValueVp = klona(validVp);
          delete noProofValueVp.proof.proofValue;
          const body = createPresentationRequestBody({vp: noProofValueVp});
          const {result, error} = await verifier.post({json: body});
          testBadRequestError({result, error});
        });
      it('MUST not verify if "@context" is not an array.', async function() {
        this.test.cell = {
          columnId: verifierName,
          rowId: this.test.title
        };
        const copyVp = klona(validVp);
        const invalidContextTypes = [{}, null, 10, true];
        for(const invalidContextType of invalidContextTypes) {
          copyVp['@context'] = invalidContextType;
          const body = createPresentationRequestBody({vp: copyVp});
          const {result, error} = await verifier.post({json: body});
          testBadRequestError({result, error});
        }
      });
      it('MUST not verify if "type" is not an array.', async function() {
        this.test.cell = {
          columnId: verifierName,
          rowId: this.test.title
        };
        const copyVp = klona(validVp);
        const invalidTypes = ['string', {}, null, 10, true, []];
        for(const invalidType of invalidTypes) {
          copyVp.type = invalidType;
          const body = createPresentationRequestBody({vp: copyVp});
          const {result, error} = await verifier.post({json: body});
          testBadRequestError({result, error});
        }
      });
      it('MUST not verify if "type" items are not strings.', async function() {
        this.test.cell = {
          columnId: verifierName,
          rowId: this.test.title
        };
        const copyVp = klona(validVp);
        const invalidTypeItemTypes = [{}];
        for(const invalidItemType of invalidTypeItemTypes) {
          copyVp.type = [invalidItemType];
          const body = createPresentationRequestBody({vp: copyVp});
          const {result, error} = await verifier.post({json: body});
          testBadRequestError({result, error});
        }
      });
      it('MUST not verify if "proof" is not an object.', async function() {
        this.test.cell = {
          columnId: verifierName,
          rowId: this.test.title
        };
        const copyVp = klona(validVp);
        const invalidProofTypes = ['string', null, 10, true, []];
        for(const invalidProofType of invalidProofTypes) {
          copyVp.proof = invalidProofType;
          const body = createPresentationRequestBody({vp: copyVp});
          const {result, error} = await verifier.post({json: body});
          testBadRequestError({result, error});
        }
      });
    });
  }
});
