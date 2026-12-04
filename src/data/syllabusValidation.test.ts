import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_TOPICS, SYLLABUS_MODULES } from './syllabusIndex';
import { runPython } from '../utils/pythonRunner';
import { normalizePythonOutput } from '../utils/studyProgress';

test('syllabus contains all 4 modules and 43 topics with unique IDs', () => {
  assert.equal(SYLLABUS_MODULES.length, 4);
  assert.equal(SYLLABUS_MODULES[0].topics.length, 8);
  assert.equal(SYLLABUS_MODULES[1].topics.length, 10);
  assert.equal(SYLLABUS_MODULES[2].topics.length, 15);
  assert.equal(SYLLABUS_MODULES[3].topics.length, 10);
  assert.equal(ALL_TOPICS.length, 43);

  const ids = new Set(ALL_TOPICS.map((t) => t.id));
  assert.equal(ids.size, 43);
});

test('every topic pythonLab, outputPrediction, and codingExercise runs cleanly with matching output', () => {
  for (const topic of ALL_TOPICS) {
    const labRes = runPython(topic.pythonLab.code);
    assert.equal(labRes.error, null, `Lab error in ${topic.id}: ${labRes.error}`);
    assert.equal(
      normalizePythonOutput(labRes.stdout),
      normalizePythonOutput(topic.pythonLab.expectedOutput),
      `Lab output mismatch in ${topic.id}`
    );

    const opRes = runPython(topic.outputPrediction.code);
    assert.equal(opRes.error, null, `OutputPrediction error in ${topic.id}: ${opRes.error}`);
    assert.equal(
      normalizePythonOutput(opRes.stdout),
      normalizePythonOutput(topic.outputPrediction.expectedOutput),
      `OutputPrediction mismatch in ${topic.id}`
    );

    const exRes = runPython(topic.codingExercise.solutionCode);
    assert.equal(exRes.error, null, `CodingExercise error in ${topic.id}: ${exRes.error}`);
    assert.equal(
      normalizePythonOutput(exRes.stdout),
      normalizePythonOutput(topic.codingExercise.expectedOutput),
      `CodingExercise mismatch in ${topic.id}`
    );
  }
});
