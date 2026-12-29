import test from 'node:test';
import assert from 'node:assert/strict';
import {gameResource,packageNames} from '../src/js/cache-names.js';

const url='https://example.org/camp/play/';
const names=packageNames(url+'index.html?from=browser');
const read=(key,mode='no-cors',method='GET')=>gameResource({url:new URL(key,url).href,method,mode},url);

test('offline storage is isolated per Pages project and directory',()=>{
  assert.equal(names.scope,url);
  assert.equal(names.worker,url+'camp-worker.js');
  assert.equal(packageNames(url+'?new').prefix,names.prefix);
  assert.notEqual(packageNames('https://example.org/other/play/').prefix,names.prefix);
  assert.notEqual(packageNames('https://example.org/camp/').meta,names.meta);
  assert.ok(!names.meta.startsWith(names.prefix));
});

test('only app navigation and exact static game assets may be served offline',()=>{
  assert.equal(read('./?shortcut','navigate'),url+'index.html');
  assert.equal(read('index.html','navigate'),url+'index.html');
  assert.equal(read('js/main.js?v=123'),url+'js/main.js?v=123');
  assert.equal(read('assets/world/voice/01.mp3'),url+'assets/world/voice/01.mp3');
  assert.equal(read('manifest.webmanifest'),url+'manifest.webmanifest');
  for(const key of ['../','../../assets/icon.png','../play2/assets/icon.png','https://other.invalid/img/test.png',
    'camp-worker.js','camp-files.json','.camp-current','unknown.js','icons/../.camp-current']) assert.equal(read(key),null);
  assert.equal(read('assets/logs','cors','POST'),null);
  assert.equal(read('assets/logs','navigate'),null);
  assert.equal(read('index.html'),null);
});
