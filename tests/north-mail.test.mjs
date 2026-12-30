import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {lastMail,mail,morningMail} from "../src/js/north-mail.js";
import {expeditionChapters} from "../src/js/expedition.js";
import {excerpts,seaExcerpts,LetterPlayer} from "../src/js/narration.js";

test("Five letters become available from the expedition ledger without a new reward or save field",()=>{
  const game={campJournal:{stamped:9},port160:{open:false,works172:{level:0},done:0,largest:0},
    expedition:{started:false,anchored:false,kits:{}}};
  const row=expected=>{
    const before=structuredClone(game);
    assert.equal(lastMail(game),expected);
    assert.deepEqual(game,before);
  };
  row(-1);
  assert.equal(morningMail(null,game,"ru"),false);
  game.campJournal.stamped=10;
  row(0);
  assert.equal(morningMail(null,game,"en"),false);
  game.expedition.started=true;
  row(0);
  game.expedition.anchored=true;
  row(1);
  Object.assign(game.port160,{open:true,done:1,largest:48});
  row(2);
  game.port160.largest=500;
  game.port160.works172.level=2;
  game.expedition.kits.tractor=1;
  row(2);
  game.expedition.kits.mill=1;
  row(3);
  game.port160.largest=5000;
  row(3);
  game.port160.largest=10000;
  row(4);
  // Previously developed ports have a route even without the guest hall.
  game.campJournal.stamped=7;
  row(4);
});

test("Every letter has its own recording and English copy, while chapter X keeps its coda",async()=>{
  assert.equal(mail.length,expeditionChapters.length);
  assert.equal(mail.length,5);
  assert.equal(mail.length,seaExcerpts.length);
  assert.equal(excerpts.at(-1),"assets/world/voice/11.mp3");
  assert.equal(new Set([...excerpts,...seaExcerpts]).size,16);
  for(const [i,[ru,en]] of mail.entries()) {
    assert.ok(ru.length>85 && ru.length<200 && !/[a-z]/i.test(ru));
    assert.ok(en.length>85 && en.length<225 && !/[а-яё]/i.test(en));
    const path=seaExcerpts[i];
    const clip=await readFile(new URL("../src/"+path,import.meta.url));
    assert.ok(clip.byteLength>20000 && clip.byteLength<160000);
    assert.equal(clip.subarray(0,3).toString(),"ID3");
    let read="";
    const voice=new LetterPlayer(async(ctx,url)=>{read=url;throw Error("offline");});
    const stages=[];
    await voice.start(excerpts.length+i,{ctx:{resume:async()=>{}},sound:true,soundLevel:100},s=>stages.push(s));
    assert.equal(read,path);
    assert.deepEqual(stages,["loading","failed"]);
    assert.equal(voice.current,null);
  }
});
