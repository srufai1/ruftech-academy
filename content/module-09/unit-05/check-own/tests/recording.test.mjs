import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";

function duration(recording) {
  assert.ok(recording.length >= 44);
  assert.equal(recording.toString("ascii", 0, 4), "RIFF");
  assert.equal(recording.toString("ascii", 8, 12), "WAVE");
  assert.equal(recording.readUInt32LE(4) + 8, recording.length);
  let format;
  let audioBytes;
  for (let offset = 12; offset + 8 <= recording.length;) {
    const tag = recording.toString("ascii", offset, offset + 4);
    const size = recording.readUInt32LE(offset + 4);
    const start = offset + 8;
    assert.ok(start + size <= recording.length, "Truncated WAV chunk");
    if (tag === "fmt ") format = recording.subarray(start, start + size);
    if (tag === "data") audioBytes = size;
    offset = start + size + size % 2;
  }
  assert.ok(format?.length >= 16 && audioBytes > 0, "WAV has a format and audio");
  assert.equal(format.readUInt16LE(0), 1, "Use PCM audio");
  const channels = format.readUInt16LE(2);
  const samplesPerSecond = format.readUInt32LE(4);
  const bytesPerSample = format.readUInt16LE(14) / 8;
  assert.ok(channels >= 1 && channels <= 2 && samplesPerSecond > 0);
  assert.ok([1, 2, 3, 4].includes(bytesPerSample));
  const frameBytes = channels * bytesPerSample;
  assert.equal(format.readUInt16LE(12), frameBytes);
  const bytesPerSecond = frameBytes * samplesPerSecond;
  assert.equal(format.readUInt32LE(8), bytesPerSecond);
  assert.equal(audioBytes % frameBytes, 0);
  return audioBytes / bytesPerSecond;
}

test("The private two-minute recording has a valid length", async () => {
  const recording = await readFile("notes/defence-alternative.wav");
  const seconds = duration(recording);
  assert.ok(seconds >= 90 && seconds <= 120, "Record between 90 and 120 seconds");
});
