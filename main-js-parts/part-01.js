/*
 * Лесной Лагерь — основной код игры (ES-модуль).
 * Внутри: движок three.js (лицензия MIT, см. комментарий @license ниже),
 * игровая логика, интерфейс (HUD и окна), звук, сохранения.
 * Файл подключается из index.html; при сборке (npm run build) минифицируется в dist/play/js/main.js.
 */
import { defaultQuality, pixelRatio as Eq, sizeCanvas, softwareRenderer, soilImage } from "./opening.js";
import { millSpray, shelteredFir, millDetails, riverWake, updateWakes, bankside, riverside, winchPose, boomLog, boomWood, brook, streamSurvey, course, timberRows, dockRamp, crossingY, boomY, crossingArt, headwater, bridgeWater, streamBlocked, resolveStream, clearStreamFence, keepYardClear } from "./boom.js";
import { Standins } from "./field-standins.js";
import { modelLibrary } from "./model-library.js";
import { SoundLibrary } from "./audio-bank.js";
import { furRig, fieldHare, harePose, mooseHide } from "./fauna.js";
import { acceptsTrail, completed as trailComplete, restoreTrail, trailSave } from "./trail-state.js";
import { dogGuides } from "./hunt/search-state.js";
import { makeForwarders } from "./forwarder.js";
import { unloadingTime, haulPose, shoreEdge, terraceStart, padHeight, roadHeight, paintSkidways, underTruck, packStump, ridgeArt, skidStones } from "./skidway.js";
import { WharfTiles, tideVertex, tideFragment } from "./tide.js";
import { cargoHold } from "./stowage.js";
import { seatOperator, buildWinch, paintWinch, loadingRamp, clearJib, liftTyre, fitLiftWheels } from "./winch.js";
import { attachBandMill, turnBand, drumSpeed, millRoom } from "./bandmill.js";
import { paintBeacon } from "./beacon.js";
import { northernFir as campNorthPine38 } from "./northern-fir.js";
import { portArrival } from "./rockport.js";
import { portOffice, officeSolids, storehouses, pierPlanks, wharfSolids, crewSolids, freeApron } from "./wharf-yard.js";
import { portMode as campPortShipMode169, sailingRoute as campPortRoute169, hullSections, tickCrossing, shipPilot } from "./sea-route.js";
import { paintPilot } from "./pilot.js";
import { finishBridge, pierLights, shipPennant } from "./shipyard.js";
import { pierCamera, makeShipView } from "./shipview.js";
import { makeExpedition, expeditionZone, expeditionEntry } from "./expedition.js";
import {meetFreight,sidingNav,sidingFixtures,freightOccupies} from "./siding.js";
import {freightModels,oreReceiver,ballastBins,ballastSurface} from "./shunter.js";
import {railPrice,railTime,railPay,railCapacity,readWaybill,railMotion,emptyRun,railBed,quoteFreight,reserveFreight} from "./freight.js";
import {hotShop,advanceForge,roadRate} from "./ironworks.js";
import { tradeRoutes, terms as seaTerms, tonnages, freight, lastFreight, canSign, voyageRestore, saleAtSea, advanceCasting, rate as exportRate, canJoin, joinExpedition, castAnchors, worksQuote, approveWorks, installKit, setRepeat, expeditionStage, castingTime } from "./voyage.js";
import { ramHead, looseOre, helmetLamp, lampLight, archBlocks, makeFoundry, quarryWall, quarrySide, stoneLight, mountainLight, caveLight, pitWater, underFoot, weatherIron, skipFrame, tramWheel, headgear, orePile } from "./stone.js";
import { passSight, shoulderArt, loadingDoors, cabinTrim, mineVerge, northFields, passCamera, viewInput, passGround, rockFace, mineFloor, foundry as oreShop, heatPhase, seamAndScree, railDetails, braceGate, passPick, posePick, fitHammer } from "./pass.js";
import { dressShopper } from "./crowd.js";
import { fitHero, fitMiner, fitRafter } from "./outfit.js";
import { CampStick, bindFieldControls } from "./controls.js";
import { atMillFeed, millStep, valleyLoad, quantityLabel, trailOrder, projectIncome, fieldPost, acceptsWire, matchOrder, useCampTill, chapterSupply, reserveProject, supplyTarget, workAtSite, showWorkBar, crewOffer, valleyWork, buildCountdown } from "./work.js";
import { FieldLighting, lensWidth, printPortrait, fieldBackdrop } from "./photography.js";
import { offlineSetting } from "./offline.js";
import { planCopy, SiteQueue } from "./yard.js";
import { packScale, deck, PackLayout, portageFrame } from "./portage.js";
import { readSeal, payParcel } from "./parcel.js";
import { MarketBell, fairOpen, restoreFair, fairBonus, collectionRate } from "./market.js";
import { stopLetter } from "./narration.js";
import { morningMail } from "./north-mail.js";
import { Wayfinder, arrangeLabels } from "./wayfinding.js";
import { atlasHeight, needleV, finishTimber, timberLight, endGrain, barkStrip, barkUV } from "./bark.js";
import { gladePlan, hearthLogs, paintGlade, barkScars } from "./glade.js";
import { stationNav, stationPath, railTravelFraction as campRailStockFraction218 } from "./station.js";
import { skipEmptyDraws, trunkEnvelope, trunkSupport, trunkPass, trunkPlanes, BoundaryRanges, AutoResolution, terrainNoise, StaticFoliage, ViewBatches, GroundPatches, campField, castsIntoView } from "./quality.js";
import { meadowBorder, districtTextures, districtSoil, villageShadows, sidingShadows, hallShadows, riverLandings, settlementDock, stationVerge, trailDesksMesh, lodgePorch, lightGuestLanterns, litGlass } from "./districts.js";
import { sunlight, WoodlandFX, woodlandFloor } from "./woodland.js";
import { chapters as campJournalChapters, grantChapter, restoredIndex, showCampLetter, campNextPaint, warmCampView, paintLetter, campaignCue, chapterGuide, sameGuideStep, firstDelivery, collectOpeningLogs, remainingSales, openingCopy, letters } from "./campaign.js";
var nt = { hero: { runSpeed: 4.2, bootsSpeeds: [4.2, 4.5, 4.8, 5.1, 5.4, 5.8], walkFrac: 0.3, walkSpeedK: 0.42, accel: 14, decel: 10, turnRate: 14, radius: 0.35, height: 1.2 }, joystick: { baseSize: 120, deadZone: 8, travel: 60, topBlockFrac: 0.3333333333333333, handDelay: 2 }, camera: { pitchDeg: 50, fovPortrait: 40, fovLandscape: 34, distPortrait: 14, distLandscape: 15.5, lag: 0.15, lead: 1.3, yaw: 0 }, selectScreen: { x: 3.7, z: -5.6, sep: 0.62, cam: { pitch: 12, distP: 6.4, distL: 4.6, lookY: 0.95 } }, world: { clearingHalf: 12, walkHalfX: 15, walkHalfZ: 15 }, trees: { pine: { hp: 4, logs: 2, regrow: 20, fallSec: 0.69, sproutDelay: 1, logGap: 0.08 }, birch: { hp: 6, logs: 2, regrow: 25, fallSec: 0.72, sproutDelay: 1, logGap: 0.08 }, oak: { hp: 14, logs: 3, regrow: 40, fallSec: 0.84, sproutDelay: 1, logGap: 0.08 }, spruce: { hp: 22, logs: 3, regrow: 45, fallSec: 0.79, sproutDelay: 1, logGap: 0.08 } }, axes: [{ id: "wood", dps: 2, n: 1, radius: 1.6, price: 0, hitsPerSec: 2 }, { id: "stone", dps: 4, n: 1, radius: 1.7, price: 60, hitsPerSec: 2 }, { id: "stone", sharp: 1, dps: 4.6, n: 1, radius: 1.7, price: 47, hitsPerSec: 2 }, { id: "stone", sharp: 2, dps: 5.2, n: 1, radius: 1.7, price: 47, hitsPerSec: 2 }, { id: "stone", sharp: 3, dps: 5.8, n: 1, radius: 1.7, price: 47, hitsPerSec: 2 }, { id: "copper", dps: 9, n: 2, radius: 1.8, price: 400, hitsPerSec: 2 }, { id: "copper", sharp: 1, dps: 10.35, n: 2, radius: 1.8, price: 233, hitsPerSec: 2 }, { id: "copper", sharp: 2, dps: 11.7, n: 2, radius: 1.8, price: 233, hitsPerSec: 2 }, { id: "copper", sharp: 3, dps: 13.05, n: 2, radius: 1.8, price: 233, hitsPerSec: 2 }, { id: "iron", dps: 18, n: 2, radius: 2, price: 2e3, hitsPerSec: 2, items: { ingot: 10 } }, { id: "iron", sharp: 1, dps: 20.7, n: 2, radius: 2, price: 933, hitsPerSec: 2 }, { id: "iron", sharp: 2, dps: 23.4, n: 2, radius: 2, price: 933, hitsPerSec: 2 }, { id: "iron", sharp: 3, dps: 26.1, n: 2, radius: 2, price: 933, hitsPerSec: 2 }, { id: "steel", dps: 35, n: 3, radius: 2.2, price: 8e3, hitsPerSec: 2, items: { ingot: 25 } }], hunt: [{ id: "none", dps: 0, n: 1, radius: 0, price: 0, hitsPerSec: 2, knockK: 1 }, { id: "club", dps: 5, n: 1, radius: 1.8, price: 150, hitsPerSec: 2, knockK: 1.6 }, { id: "sling", dps: 8, n: 1, radius: 4, price: 700, hitsPerSec: 2, knockK: 1, ranged: !0 }, { id: "spear", dps: 16, n: 1, radius: 2.2, price: 2500, hitsPerSec: 2, knockK: 1.3, items: { ingot: 5 } }], pick: [{ id: "none", dmg: 0, hitsPerSec: 2, radius: 0, price: 0 }, { id: "stone", dmg: 2, hitsPerSec: 2, radius: 1.7, price: 1e3 }, { id: "iron", dmg: 5, hitsPerSec: 2.2, radius: 1.8, price: 6e3, items: { ingot: 10 } }], armor: [{ id: "none", hearts: 0, stunK: 1, price: 0 }, { id: "jacket", hearts: 1, stunK: 1, price: 1500, items: { leather: 10 } }, { id: "furhat", hearts: 1, stunK: 0.5, price: 2e3, items: { fur: 15 } }], axeHideSec: 0.3, heroes: { forester: { treeDmg: 1.2, animalDmg: 1, bonusLogEvery: 10, doubleLootChance: 0 }, goblin: { treeDmg: 1, animalDmg: 1.2, bonusLogEvery: 0, doubleLootChance: 0.15 } }, animals: { hare: { hp: 3, fleeR: 4, calmR: 6, speed: 3.5, wanderSpeed: 0.8, zigSec: 0.5, zigAngle: 0.75, meat: 2, respawn: 25, max: 4, homeR: 2.6, knock: 0.35, firstGap: 6, radius: 0.25, field: { x0: 0.5, x1: 9.4, z0: -8, z1: 3.2 } }, unlock: "workbench", unlockDelay: 18, boar: { hp: 25, max: 3, respawn: 40, meat: 4, hide: 1, tuskChance: 0.1, radius: 0.5, wanderSpeed: 0.9, homeR: 4, warnSec: 0.8, chargeLen: 6, chargeSpeed: 9, recoverSec: 1.5, aggroR: 8, calmR: 12, hitR: 0.85, stunSec: 0.6, knockback: 1.8, dropTop: 3, dropLife: 30 }, deer: { hp: 30, max: 3, respawn: 50, meat: 3, hide: 1, antler: 1, speed: 6, runSec: 4, tiredSec: 2, fleeR: 6, calmR: 10, radius: 0.5, wanderSpeed: 0.8, homeR: 4 }, wolf: { hp: 40, max: 2, respawn: 60, coins: 25, toothChance: 0.2, attackR: 6, giveUpR: 12, speed: 3.6, wanderSpeed: 1, homeR: 3, radius: 0.45, warnSec: 0.6, lungeLen: 3, lungeSpeed: 8, coolSec: 2, hitR: 0.8, fleeSpeed: 6, fleeSec: 3, stunSec: 0.6, knockback: 1.2 }, hareFur: 1, furNeeds: "lodge", mouflon: { shearSec: 2, wool: 3, regrow: 60, max: 3, shearR: 1.7, wanderSpeed: 0.6, homeR: 2.2, sulkSec: 1.6, sulkSpeed: 2.4, radius: 0.45, unlock: "sawmill", unlockDelay: 50 }, shearBelow: 4, huntBelow: 3, huntNear: 9, hideBelow: 4 }, hearts: { base: 3, regenSec: 8, calmSec: 3, campfireR: 2.5, ufSitSec: 1.5, ufCarrySec: 2, ufLossK: 0.25, ufDropLife: 60 }, drops: { pickR: 1, flyGap: 0.08 }, berries: { perBush: 4, regrow: 30, pickR: 1.3, gap: 0.15, need: "jam" }, rocks: { hp: 10, ore: 2, regrow: 40 }, traps: { sec: 45, meat: 2, hide: 1, hideChance: 0.5, box: 6 }, golden: { every: 900, firstAt: 900, hpK: 3, logs: 6, coinsMin: 20, coinsMax: 60, life: 90 }, merchant: { startAt: 900, gapMin: 480, gapMax: 600, timeSec: 180, rewardK: 1.5, gems: 5, qty: [[12, 30], [30, 20], [1 / 0, 10]] }, workers: { lumberjack: { cap: 6, speed: 3, dps: 2, hitsPerSec: 2, radius: 1.1, perHut: 1, recheck: 1, stuckSec: 3, unloadGap: 0.12, bodyR: 0.3, heroGap: 2.4, favSlots: 3, favCheckSec: 5, offlineLogsPerMin: 16.7, visible: 15 }, porter: { cap: 8, speed: 3.2, recheck: 1, stuckSec: 3, unloadGap: 0.12, takeGap: 0.12, bodyR: 0.3, visible: 15, lowFrac: 0.5 }, cashier: { sec: 0.8, withPlayerSec: 0.4 }, hunter: { cap: 6, speed: 3.5, dps: 4, reach: 1.6, recheck: 1, stuckSec: 3, unloadGap: 0.12, bodyR: 0.3, visible: 15, boarNeeds: "lodge3" }, miner: { cap: 6, speed: 3, dps: 3, reach: 1.3, recheck: 1, stuckSec: 3, unloadGap: 0.12, bodyR: 0.3, visible: 15 }, picker: { cap: 10, speed: 3.2, reach: 1.2, pickSec: 0.6, recheck: 1, stuckSec: 3, unloadGap: 0.12, bodyR: 0.3, visible: 15 } }, workerUp: { unlock: "spinning", priceK: 1.6, lumberjack: { speed: { base: 120, vals: [3, 3.25, 3.5, 3.75, 4, 4.2] }, cap: { base: 100, vals: [6, 8, 10, 12, 14, 15] }, power: { base: 140, vals: [2, 3, 4.5, 6.5, 9, 12] } }, porter: { speed: { base: 140, vals: [3.2, 3.45, 3.7, 4, 4.25, 4.5] }, cap: { base: 120, vals: [8, 10, 12, 15, 18, 20] } }, cashier: { speed: { base: 90, vals: [0.8, 0.7, 0.6, 0.5, 0.45, 0.4] } }, hunter: { speed: { base: 260, vals: [3.5, 3.75, 4, 4.25, 4.5, 4.8] }, cap: { base: 220, vals: [6, 8, 10, 12, 14, 15] }, power: { base: 300, vals: [4, 6, 8, 11, 14, 18] } }, miner: { speed: { base: 700, vals: [3, 3.25, 3.5, 3.75, 4, 4.2] }, cap: { base: 600, vals: [6, 8, 10, 12, 14, 15] }, power: { base: 800, vals: [3, 4.5, 6, 8, 10, 13] } }, picker: { speed: { base: 220, vals: [3.2, 3.45, 3.7, 4, 4.25, 4.5] }, cap: { base: 200, vals: [10, 12, 14, 16, 18, 20] } } }, bag: { caps: [10, 13, 16, 20, 24, 30, 36, 44, 52], prices: [0, 20, 50, 150, 400, 1200, 2500, 6e3, 12e3], items: { 5: { leather: 5 }, 7: { ingot: 10 } }, tutorialPadAt: 6, fullSpeedK: 0.9, columnMax: 12 }, upgradeUnlock: { axe: "pad_wool", bag: "workbench", boots: "sawmill", hunt: "cashier_hire", pick: "gate_spruce", armor: "tannery" }, upgradeUnlockLevel: { axe: { 2: "spinning", 5: "sawmill2", 6: "lodge2", 9: "smelter" }, bag: { 2: "pad_meat", 3: "lodge", 4: "sawmill2", 5: "tannery", 7: "smelter" }, boots: { 2: "sawmill2", 3: "lodge2", 4: "smelter" }, hunt: { 2: "gate_spruce", 3: "smelter" }, pick: { 2: "smelter" }, armor: { 2: "lodge2" } }, boots: { prices: [0, 80, 300, 1200, 5e3, 2e4] }, prices: { log_pine: 3, plank_pine: 10, meat: 6, log_birch: 5, plank_birch: 12, wool: 7, meat_smoked: 20, fur: 9, yarn: 22, hide: 30, log_oak: 14, plank_oak: 35, berry: 5, jam: 30, leather: 85, coal: 30, log_spruce: 30, plank_spruce: 90, antler: 50, ore: 25, ingot: 140 }, pads: { cap: 30, warehouseCaps: [30, 60, 100, 160], unloadGap: 0.06, standDelay: 0.25, margin: 0.35 }, guide: { plankPrepK: 0.7, plankPrepKZone: 0.1, saveForHoloK: 1.7, tableMin: 150, tableK: 0.5, tableNearM: 7, dumpOtherLogs: 6, merchCheckSec: 15, merchSpareSec: 30, merchLogRate: 0.12 }, customers: { interval: 6, max: 4, maxByLevel: [4, 4, 5, 6, 8, 9, 10, 11, 12, 12, 12, 12, 12, 12], signInterval: [6, 5.2, 4.4, 3.6, 2.8, 2], signPriceK: 0.1, speed: 2.4, wantMin: 1, wantMax: 3, wantMaxLvl5: 5, firstWant: 4, waitMax: 15, takeGap: 0.2, newItemSec: 120, queueGap: 0.95 }, cashier: { selfSec: 3, playerSec: 0.6, ringR: 0.95, tipFastSec: 5, tipK: 0.1, collectR: 2, collectRate: 30, collectRateM3K: 5, tableVisual: 50 }, holo: { standDelay: 0.25, coinRate: 20, payMaxSec: 2.2, itemGap: 0.08, helpK: 2, visible: 2 }, builds: [{ id: "workbench", coins: 20, items: {}, buildSec: 3, xp: 1, unlock: "sold:4" }, { id: "trail_birch", coins: 40, items: {}, buildSec: 3, xp: 2, unlock: "sold:10" }, { id: "pad_meat", coins: 30, items: {}, buildSec: 3, xp: 1, unlock: "firstHare" }, { id: "sawmill", coins: 80, items: { log_pine: 10 }, buildSec: 10, xp: 2, unlock: "pad_meat" }, { id: "pad_wool", coins: 60, items: {}, buildSec: 3, xp: 1, unlock: "firstShear" }, { id: "hut", coins: 120, items: { plank_pine: 15 }, buildSec: 12, xp: 2, unlock: "sawmill" }, { id: "lodge", coins: 200, items: { plank: 20 }, buildSec: 12, xp: 3, unlock: "hut" }, { id: "cashier_hire", kind: "hire", coins: 250, items: {}, buildSec: 2, xp: 1, unlock: "lodge" }, { id: "warehouse2", kind: "upgrade", upgradeOf: "warehouse", coins: 300, items: {}, buildSec: 8, xp: 2, unlock: "lodge" }, { id: "spinning", coins: 350, items: { plank: 20 }, buildSec: 12, xp: 3, unlock: "warehouse2" }, { id: "sawmill2", kind: "upgrade", upgradeOf: "sawmill", coins: 144, items: {}, buildSec: 10, xp: 1, unlock: "spinning" }, { id: "gate_oak", coins: 600, items: { plank: 30 }, buildSec: 8, xp: 2, unlock: "sawmill2", minLevel: 4 }, { id: "tannery", coins: 900, items: { plank_oak: 30 }, buildSec: 12, xp: 3, unlock: "gate_oak" }, { id: "jam", coins: 1200, items: {}, buildSec: 12, xp: 2, unlock: "tannery" }, { id: "porter_hire", kind: "hire", coins: 800, items: {}, buildSec: 2, xp: 1, unlock: "tannery" }, { id: "sign", coins: 300, items: {}, buildSec: 6, xp: 1, unlock: "gate_oak" }, { id: "hut2", kind: "upgrade", upgradeOf: "hut", coins: 216, items: {}, buildSec: 10, xp: 2, unlock: "porter_hire" }, { id: "lumberjack2_hire", kind: "hire", coins: 1e3, items: {}, buildSec: 2, xp: 1, unlock: "hut2" }, { id: "picker_hire", kind: "hire", coins: 1500, items: {}, buildSec: 2, xp: 1, unlock: "lumberjack2_hire" }, { id: "sign2", kind: "upgrade", upgradeOf: "sign", coins: 600, items: {}, buildSec: 6, xp: 1, unlock: "gate_oak" }, { id: "sawmill3", kind: "upgrade", upgradeOf: "sawmill", coins: 260, items: { plank_oak: 20 }, buildSec: 10, xp: 2, unlock: "lumberjack2_hire" }, { id: "lodge2", kind: "upgrade", upgradeOf: "lodge", coins: 360, items: {}, buildSec: 12, xp: 2, unlock: "lumberjack2_hire" }, { id: "spinning2", kind: "upgrade", upgradeOf: "spinning", coins: 630, items: {}, buildSec: 12, xp: 2, unlock: "lodge2" }, { id: "hut3", kind: "upgrade", upgradeOf: "hut", coins: 389, items: { plank_oak: 10 }, buildSec: 10, xp: 2, unlock: "lodge2" }, { id: "hunter_hire", kind: "hire", coins: 1800, items: {}, buildSec: 2, xp: 1, unlock: "hut3" }, { id: "gate_spruce", coins: 4e3, items: { plank_oak: 40 }, buildSec: 10, xp: 3, unlock: "hunter_hire", minLevel: 7 }, { id: "sign3", kind: "upgrade", upgradeOf: "sign", coins: 1e3, items: {}, buildSec: 6, xp: 1, unlock: "tannery" }, { id: "charcoal", coins: 3e3, items: {}, buildSec: 12, xp: 3, unlock: "gate_spruce" }, { id: "warehouse3", kind: "upgrade", upgradeOf: "warehouse", coins: 2500, items: { plank_oak: 30 }, buildSec: 10, xp: 2, unlock: "gate_spruce" }, { id: "smelter", coins: 6e3, items: { coal: 20 }, buildSec: 14, xp: 3, unlock: "charcoal" }, { id: "sign4", kind: "upgrade", upgradeOf: "sign", coins: 3e3, items: {}, buildSec: 6, xp: 1, unlock: "hunter_hire" }, { id: "miner_hire", kind: "hire", coins: 5e3, items: {}, buildSec: 2, xp: 1, unlock: "smelter" }, { id: "sign5", kind: "upgrade", upgradeOf: "sign", coins: 8e3, items: {}, buildSec: 6, xp: 1, unlock: "gate_spruce" }, { id: "hut4", kind: "upgrade", upgradeOf: "hut", coins: 700, items: { plank_spruce: 20 }, buildSec: 10, xp: 2, unlock: "miner_hire" }, { id: "lodge3", kind: "upgrade", upgradeOf: "lodge", coins: 648, items: { plank_oak: 10 }, buildSec: 12, xp: 2, unlock: "miner_hire" }, { id: "lumberjack3_hire", kind: "hire", coins: 6e3, items: {}, buildSec: 2, xp: 1, unlock: "hut4" }, { id: "tannery2", kind: "upgrade", upgradeOf: "tannery", coins: 1620, items: {}, buildSec: 12, xp: 2, unlock: "smelter" }, { id: "jam2", kind: "upgrade", upgradeOf: "jam", coins: 2160, items: {}, buildSec: 12, xp: 2, unlock: "tannery2" }, { id: "charcoal2", kind: "upgrade", upgradeOf: "charcoal", coins: 5400, items: {}, buildSec: 12, xp: 2, unlock: "jam2" }, { id: "sawmill4", kind: "upgrade", upgradeOf: "sawmill", coins: 468, items: { plank_spruce: 20 }, buildSec: 10, xp: 2, unlock: "lumberjack3_hire" }, { id: "tannery3", kind: "upgrade", upgradeOf: "tannery", coins: 2916, items: { plank_spruce: 20 }, buildSec: 12, xp: 2, unlock: "charcoal2" }, { id: "jam3", kind: "upgrade", upgradeOf: "jam", coins: 3888, items: { plank_spruce: 20 }, buildSec: 12, xp: 2, unlock: "tannery3" }, { id: "smelter2", kind: "upgrade", upgradeOf: "smelter", coins: 10800, items: {}, buildSec: 14, xp: 2, unlock: "jam3" }, { id: "fwd_oak", coins: 2e3, items: { plank_oak: 10 }, buildSec: 10, xp: 2, unlock: "hunter_hire" }, { id: "fwd_spruce", coins: 6e3, items: { plank_spruce: 20 }, buildSec: 10, xp: 2, unlock: "miner_hire" }], campLevels: [0, 3, 6, 12, 18, 24, 30, 38, 46, 52, 56, 62, 68], sawmill: { sec: 3, secBy: { log_oak: 4, log_spruce: 5 }, inCap: 20, outCap: 60, lvlSpeedK: 0.85, inCapByLvl: [20, 30, 40, 50, 60], needOver: 30, keepFree: 6, keepFreeByLvl: [6, 6, 20, 25, 30], keepFreeWood: 16 }, lodge: { sec: 6, inCap: 20, outCap: 30, furCap: 30, lvlSpeedK: 0.85 }, spinning: { sec: 5, woolPer: 2, inCap: 20, outCap: 30, lvlSpeedK: 0.85, inCapByLvl: [20, 30, 40] }, hut: { places: [2, 4, 6, 8] }, factories: { tannery: { ins: [["tan_hide", 1], ["tan_log", 1]], out: "tan_out", item: "leather", sec: 8, inCap: 20, outCap: 30, lvlSpeedK: 0.85 }, jam: { ins: [["jam_berry", 3], ["jam_log", 1]], out: "jam_out", item: "jam", sec: 6, inCap: 30, outCap: 30, lvlSpeedK: 0.85 }, charcoal: { ins: [["coal_in", 2]], out: "coal_out", item: "coal", sec: 8, inCap: 30, outCap: 40, lvlSpeedK: 0.85 }, smelter: { ins: [["smelt_ore", 1], ["smelt_coal", 1]], out: "smelt_out", item: "ingot", sec: 10, inCap: 20, outCap: 30, lvlSpeedK: 0.85 } }, quests: { unlockAt: 585, first: [{ kind: "chop", n: 30 }, { kind: "sellPlanks", n: 20 }, { kind: "hunt", n: 5 }], pool: [{ kind: "chop", n: 30, need: "" }, { kind: "sellPlanks", n: 20, need: "sawmill" }, { kind: "hunt", n: 5, need: "" }, { kind: "shear", n: 5, need: "firstShear" }, { kind: "sell", n: 60, need: "" }, { kind: "smoke", n: 10, need: "lodge" }, { kind: "spin", n: 6, need: "spinning" }], chest: { base: 100, perLevel: 20, gemsMin: 5, gemsMax: 10 } }, offline: { eff: 0.5, maxSec: 7200, minSec: 60, itemsPerSec: 0.16666666666666666, itemsPerSecCashier: 0.3333333333333333 }, save: { autosaveSec: 10 }, quality: { shadowMap: { high: 2048, medium: 1024, lite: 0, low: 0 }, grassTufts: { high: 900, medium: 550, lite: 220, low: 0 }, foliageK: { high: 1, medium: 1, lite: 0.6, low: 0.4 }, particles: { high: 1, medium: 0.7, lite: 0.4, low: 0.25 }, stackVisible: { high: 60, medium: 50, lite: 40, low: 30 }, targetFps: { high: 60, medium: 60, lite: 45, low: 30 }, governorFps: 40, governorSec: 5, probeSec: 5 } }, Qc = ["low", "lite", "medium", "high"], gt = { decor: [{ id: "tent", x: 8.2, z: -5.4, r: 1.2 }, { id: "logpile", x: -7.5, z: -3.1, r: 0.8 }, { id: "stump", x: -1.85, z: -2.65, r: 0.4 }], heroStart: { x: 0, z: 1.6 }, campfire: { x: 0, z: 0 }, warehouse: { id: "warehouse", x: -4.6, z: -4.4, r: 2.1, rot: 0 }, woodPad: { x: -1.2, z: -4 }, cashier: { x: 5.2, z: 3.2, rot: -0.35 }, plots: [{ id: "plot_workbench", x: -4.8, z: 2.6, r: 1.4 }, { id: "plot_meat", x: 1.8, z: -4.2, r: 1 }, { id: "plot_sawmill", x: -6.6, z: 6.2, r: 2.2 }, { id: "plot_hut", x: 2.4, z: 6.8, r: 2 }], gate: { x: 0, z: -15.5 }, paths: [[0, 0, -1.2, -4], [0, 0, 5.2, 3.2], [5.2, 3.2, 10, 7], [10, 7, 16, 12], [0, 0, 0, -15], [-1.2, -4, -4.6, -4.4]] }, ws = [{ id: "p1", x: -2.9, z: -0.9, r: 0.45 }, { id: "p2", x: -7.6, z: -1.6, r: 0.45 }, { id: "p3", x: -8.2, z: -5.2, r: 0.45 }, { id: "p4", x: -6.8, z: -8, r: 0.45 }, { id: "p5", x: -3.6, z: -8.4, r: 0.45 }, { id: "p6", x: -0.6, z: -7.6, r: 0.45 }, { id: "p7", x: -5.6, z: 0.6, r: 0.45 }, { id: "p8", x: -9.4, z: 1.4, r: 0.45 }, { id: "p9", x: 2.6, z: -8.6, r: 0.45 }, { id: "p10", x: -10.2, z: -3.6, r: 0.45 }, { id: "p11", x: -9.8, z: -8.2, r: 0.45 }, { id: "p12", x: -5.6, z: -10.6, r: 0.45 }, { id: "p13", x: -2.4, z: -11, r: 0.45 }, { id: "p14", x: 5.4, z: -9.8, r: 0.45 }, { id: "p15", x: -11, z: 4.2, r: 0.45 }, { id: "p16", x: -8.2, z: 3.4, r: 0.45 }], Uo = [{ id: "pad_wood", x: -1.2, z: -4, hw: 0.95, hd: 0.95, sx: -0.6, sz: -2.75, accepts: ["log_pine", "log_birch", "log_oak", "log_spruce"], sale: !0 }, { id: "saw_in", x: -4.2, z: 5, hw: 0.7, hd: 0.7, sx: 0, sz: 0, accepts: ["log_pine", "log_birch", "log_oak", "log_spruce"], sale: !1, build: "sawmill" }, { id: "saw_out", x: -4.2, z: 7.3, hw: 0.7, hd: 0.7, sx: -3, sz: 7.6, accepts: [], sale: !0, build: "sawmill", out: !0 }, { id: "pad_meat", x: 1.8, z: -4.2, hw: 0.8, hd: 0.8, sx: 1.6, sz: -2.95, accepts: ["meat"], sale: !0, build: "pad_meat" }, { id: "pad_wool", x: 4.6, z: -4.2, hw: 0.8, hd: 0.8, sx: 4.4, sz: -2.95, accepts: ["wool"], sale: !0, build: "pad_wool" }, { id: "lodge_meat", x: -3.3, z: 9.4, hw: 0.55, hd: 0.55, sx: 0, sz: 0, accepts: ["meat"], sale: !1, build: "lodge" }, { id: "lodge_log", x: -2.1, z: 9.4, hw: 0.55, hd: 0.55, sx: 0, sz: 0, accepts: ["log_pine", "log_birch", "log_oak", "log_spruce"], sale: !1, build: "lodge" }, { id: "lodge_out", x: 0.3, z: 9.6, hw: 0.6, hd: 0.6, sx: 0.3, sz: 8.45, accepts: [], sale: !0, build: "lodge", out: !0 }, { id: "pad_fur", x: 1.6, z: 9.6, hw: 0.55, hd: 0.55, sx: 1.5, sz: 8.5, accepts: ["fur"], sale: !0, build: "lodge" }, { id: "spin_in", x: 8.8, z: 1.9, hw: 0.6, hd: 0.6, sx: 0, sz: 0, accepts: ["wool"], sale: !1, build: "spinning" }, { id: "spin_out", x: 11.6, z: 1.9, hw: 0.6, hd: 0.6, sx: 11.6, sz: 3.05, accepts: [], sale: !0, build: "spinning", out: !0 }, { id: "pad_hide", x: -12, z: 8, hw: 0.6, hd: 0.6, sx: -12, sz: 6.85, accepts: ["hide", "antler"], sale: !0, build: "gate_oak" }, { id: "pad_berry", x: 13.3, z: 11.6, hw: 0.55, hd: 0.55, sx: 13.3, sz: 10.5, accepts: ["berry"], sale: !0, build: "jam" }, { id: "pad_ore", x: -13.4, z: -10.8, hw: 0.55, hd: 0.55, sx: -12.2, sz: -10.8, accepts: ["ore"], sale: !0, build: "smelter" }, { id: "tan_hide", x: -8.9, z: 12.6, hw: 0.55, hd: 0.55, sx: 0, sz: 0, accepts: ["hide"], sale: !1, build: "tannery" }, { id: "tan_log", x: -8.9, z: 11.3, hw: 0.55, hd: 0.55, sx: 0, sz: 0, accepts: ["log_oak"], sale: !1, build: "tannery" }, { id: "tan_out", x: -9.4, z: 8.9, hw: 0.6, hd: 0.6, sx: -9.4, sz: 7.8, accepts: [], sale: !0, build: "tannery", out: !0 }, { id: "jam_berry", x: 6.9, z: 10.6, hw: 0.55, hd: 0.55, sx: 0, sz: 0, accepts: ["berry"], sale: !1, build: "jam" }, { id: "jam_log", x: 8.1, z: 10.4, hw: 0.55, hd: 0.55, sx: 0, sz: 0, accepts: ["log_pine", "log_birch", "log_oak", "log_spruce"], sale: !1, build: "jam" }, { id: "jam_out", x: 11.9, z: 10.2, hw: 0.6, hd: 0.6, sx: 11.9, sz: 9.1, accepts: [], sale: !0, build: "jam", out: !0 }, { id: "coal_in", x: 9.2, z: -11.6, hw: 0.6, hd: 0.6, sx: 0, sz: 0, accepts: ["log_pine", "log_birch", "log_oak", "log_spruce"], sale: !1, build: "charcoal" }, { id: "coal_out", x: 12.8, z: -9.9, hw: 0.6, hd: 0.6, sx: 12.8, sz: -8.8, accepts: [], sale: !0, build: "charcoal", out: !0 }, { id: "smelt_ore", x: -9, z: -13.6, hw: 0.55, hd: 0.55, sx: 0, sz: 0, accepts: ["ore"], sale: !1, build: "smelter" }, { id: "smelt_coal", x: -7.8, z: -13.6, hw: 0.55, hd: 0.55, sx: 0, sz: 0, accepts: ["coal"], sale: !1, build: "smelter" }, { id: "smelt_out", x: -13.4, z: -9.2, hw: 0.6, hd: 0.6, sx: -12.2, sz: -9.2, accepts: [], sale: !0, build: "smelter", out: !0 }, { id: "trap_o1", x: -12, z: -22, hw: 0.45, hd: 0.45, sx: 0, sz: 0, accepts: [], sale: !1, build: "lodge2", area: "oak", trap: !0 }, { id: "trap_o2", x: 12, z: -38, hw: 0.45, hd: 0.45, sx: 0, sz: 0, accepts: [], sale: !1, build: "lodge2", area: "oak", trap: !0 }, { id: "trap_o3", x: -12, z: -40, hw: 0.45, hd: 0.45, sx: 0, sz: 0, accepts: [], sale: !1, build: "lodge2", area: "oak", trap: !0 }, { id: "trap_s1", x: -20, z: 12, hw: 0.45, hd: 0.45, sx: 0, sz: 0, accepts: [], sale: !1, build: "lodge2", area: "spruce", trap: !0 }, { id: "trap_s2", x: -44, z: -13, hw: 0.45, hd: 0.45, sx: 0, sz: 0, accepts: [], sale: !1, build: "lodge2", area: "spruce", trap: !0 }, { id: "trap_s3", x: -22, z: -13, hw: 0.45, hd: 0.45, sx: 0, sz: 0, accepts: [], sale: !1, build: "lodge2", area: "spruce", trap: !0 }, { id: "fwd_oak", x: 4.5, z: -19.8, hw: 0.8, hd: 0.8, sx: 0, sz: 0, accepts: ["log_oak", "log_pine", "log_birch", "log_spruce", "meat", "hide", "antler", "berry"], sale: !1, build: "fwd_oak", area: "oak" }, { id: "fwd_spruce", x: -19.8, z: 4.5, hw: 0.8, hd: 0.8, sx: 0, sz: 0, accepts: ["log_spruce", "log_oak", "log_pine", "log_birch", "meat", "hide", "antler", "ore"], sale: !1, build: "fwd_spruce", area: "spruce" }], EA = ["pad_wood", "pad_meat", "pad_wool", "pad_hide", "pad_berry", "pad_ore"], ou = [{ id: "hb1", x: 6.6, z: -2.4, r: 0.6 }, { id: "hb2", x: 9.3, z: -1.4, r: 0.6 }, { id: "hb3", x: 8.4, z: -8.4, r: 0.6 }, { id: "hb4", x: 4.4, z: -6.8, r: 0.6 }], Lo = [{ id: "camp", x0: -15, x1: 15, z0: -15, z1: 15 }, { id: "trail", x0: 13.4, x1: 17, z0: -9.8, z1: -6.2, need: "trail_birch" }, { id: "birch", x0: 16, x1: 27, z0: -15, z1: -2, need: "trail_birch" }, { id: "oak_gate", x0: -1.92, x1: 1.92, z0: -17.65, z1: -14.15, need: "gate_oak" }, { id: "oak", x0: -15, x1: 15, z0: -45, z1: -16.6, need: "gate_oak" }, { id: "spruce_gate", x0: -17.65, x1: -14.15, z0: -1.92, z1: 1.92, need: "gate_spruce" }, { id: "spruce", x0: -46, x1: -16.6, z0: -15, z1: 15, need: "gate_spruce" }], SA = { camp: "camp", trail: "birch", birch: "birch", oak_gate: "oak", oak: "oak", spruce_gate: "spruce", spruce: "spruce" }, ru = { x0: -46, x1: 27, z0: -45, z1: 15 }, VA = [{ id: "b1", x: 17.8, z: -4.6, r: 0.42 }, { id: "b2", x: 20.4, z: -3.6, r: 0.42 }, { id: "b3", x: 23.2, z: -4.2, r: 0.42 }, { id: "b4", x: 25.6, z: -5.2, r: 0.42 }, { id: "b5", x: 18.6, z: -10.6, r: 0.42 }, { id: "b6", x: 21.2, z: -11.8, r: 0.42 }, { id: "b7", x: 24, z: -10.8, r: 0.42 }, { id: "b8", x: 26, z: -8.6, r: 0.42 }, { id: "b9", x: 17.4, z: -13.4, r: 0.42 }, { id: "b10", x: 20, z: -14, r: 0.42 }, { id: "b11", x: 23, z: -13.6, r: 0.42 }, { id: "b12", x: 25.8, z: -13, r: 0.42 }], yA = [{ id: "o1", x: 10, z: -17.7, r: 0.5 }, { id: "o2", x: -5.2, z: -18.6, r: 0.5 }, { id: "o3", x: 6.1, z: -20.7, r: 0.5 }, { id: "o4", x: -13.6, z: -21.8, r: 0.5 }, { id: "o5", x: -5.8, z: -23.6, r: 0.5 }, { id: "o6", x: 0.6, z: -24.4, r: 0.5 }, { id: "o7", x: 5.8, z: -24.4, r: 0.5 }, { id: "o8", x: -13.4, z: -27.7, r: 0.5 }, { id: "o9", x: 7.2, z: -28.3, r: 0.5 }, { id: "o10", x: -7.3, z: -29.6, r: 0.5 }, { id: "o11", x: 9.4, z: -31.4, r: 0.5 }, { id: "o12", x: 13.9, z: -31.5, r: 0.5 }, { id: "o13", x: -8.5, z: -33.2, r: 0.5 }, { id: "o14", x: -3.8, z: -35.7, r: 0.5 }, { id: "o15", x: 6.8, z: -34.35, r: 0.5 }, { id: "o16", x: -6.7, z: -37.8, r: 0.5 }, { id: "o17", x: -10.2, z: -38.2, r: 0.5 }, { id: "o18", x: 6, z: -38.4, r: 0.5 }, { id: "o19", x: -2.5, z: -40, r: 0.5 }, { id: "o20", x: 10.6, z: -41.4, r: 0.5 }, { id: "o21", x: 3.5, z: -42.3, r: 0.5 }, { id: "o22", x: -13.4, z: -42.4, r: 0.5 }, { id: "o23", x: -5.6, z: -43.2, r: 0.5 }, { id: "o24", x: 7.6, z: -43.3, r: 0.5 }], wA = [{ id: "s1", x: -17.6, z: 11.9, r: 0.5 }, { id: "s2", x: -18, z: 4.6, r: 0.5 }, { id: "s3", x: -19.2, z: -7.8, r: 0.5 }, { id: "s4", x: -19.2, z: -3.6, r: 0.5 }, { id: "s5", x: -19.7, z: -9.8, r: 0.5 }, { id: "s6", x: -19.7, z: 8.7, r: 0.5 }, { id: "s7", x: -20.8, z: 13.8, r: 0.5 }, { id: "s8", x: -22.8, z: 4, r: 0.5 }, { id: "s9", x: -22.8, z: 9.6, r: 0.5 }, { id: "s10", x: -22.9, z: -7.4, r: 0.5 }, { id: "s11", x: -23.5, z: -3.4, r: 0.5 }, { id: "s12", x: -24.7, z: -5.6, r: 0.5 }, { id: "s13", x: -24.8, z: 13.1, r: 0.5 }, { id: "s14", x: -25.8, z: -11.3, r: 0.5 }, { id: "s15", x: -27.7, z: 10.3, r: 0.5 }, { id: "s16", x: -29.4, z: 13, r: 0.5 }, { id: "s17", x: -31.9, z: 8, r: 0.5 }, { id: "s18", x: -33.1, z: 12.8, r: 0.5 }, { id: "s19", x: -35.3, z: 9.9, r: 0.5 }, { id: "s20", x: -36.9, z: 5.8, r: 0.5 }, { id: "s21", x: -37.6, z: 0.8, r: 0.5 }, { id: "s22", x: -40.3, z: 4, r: 0.5 }, { id: "s23", x: -42.6, z: 0.1, r: 0.5 }, { id: "s24", x: -43.5, z: 4.4, r: 0.5 }], vA = [{ id: "br1", x: 8, z: -19.6, r: 0.55 }, { id: "br2", x: 10.4, z: -20.2, r: 0.55 }, { id: "br3", x: 12.6, z: -19.4, r: 0.55 }, { id: "br4", x: 8.6, z: -22.6, r: 0.55 }, { id: "br5", x: 11.2, z: -23.2, r: 0.55 }, { id: "br6", x: 13, z: -22, r: 0.55 }, { id: "br7", x: 9.4, z: -25.6, r: 0.55 }, { id: "br8", x: 12.2, z: -26, r: 0.55 }], TA = [{ id: "ore1", x: -29.15, z: -4.9, r: 0.7 }, { id: "ore2", x: -35, z: -10.4, r: 0.7 }, { id: "ore3", x: -40, z: -8.5, r: 0.7 }, { id: "ore4", x: -43, z: -7, r: 0.7 }, { id: "ore5", x: -38, z: -5, r: 0.7 }, { id: "ore6", x: -34.2, z: -4.8, r: 0.7 }], ir = { boar: { x0: -7, x1: 7, z0: -35, z1: -25, zone: "oak" }, deer: { x0: -36, x1: -24, z0: -8, z1: 8, zone: "spruce" }, wolf: { x0: -45, x1: -37, z0: 5, z1: 14.5, zone: "spruce" } }, CA = [{ id: "m1", x: 19.6, z: -7.8, r: 0.5 }, { id: "m2", x: 22.4, z: -6.6, r: 0.5 }, { id: "m3", x: 23.6, z: -9, r: 0.5 }], kA = { x0: 17.2, x1: 25.4, z0: -10.2, z1: -5 }, RA = [[0, 2.2], [-2, 1.6], [-3.6, -2.2], [-1, -2.6], [2.2, -2.4], [-6, -3.4], [-4.2, -6.6], [-1.6, -6.2], [-7.2, 1.4], [-2.6, 4.2], [0.6, 4], [-8.8, -1], [-3.6, -9.6], [0.8, -9.6], [-1, 8.6], [6.4, 0.6], [4, 9], [13, -8], [17, -8], [20, -8.4], [23, -7.6], [0, -13], [0, -18.5], [0, -26], [-9, -30], [9, -34], [0, -41], [-13, 0], [-18.5, 0], [-27, 0], [-30, -10], [-40, 0], [-30, 11], [10.4, 8.6], [-7.4, 8.4], [10, -8.6], [-9, -10.8]], Gc = [[1.25, 1.45], [-1.35, 1.35], [1.5, -0.6]], Oe = { workbench: { x: -4.8, z: 2.6, r: 1.3, obst: [{ x: -4.8, z: 2.3, r: 0.75 }, { x: -3.69, z: 1.88, r: 0.26 }, { x: -2.72, z: 1.8, r: 0.26 }] }, sawmill: { x: -6.6, z: 6.2, r: 1.7, obst: [{ x: -6.8, z: 6.1, r: 1.35 }] }, pad_meat: { x: 1.8, z: -4.2, r: 1, obst: [] }, hut: { x: 2.4, z: 6.8, r: 1.6, obst: [{ x: 2.4, z: 6.6, r: 1.4 }] }, trail_birch: { x: 14, z: -8, r: 1.3, obst: [] }, pad_wool: { x: 4.6, z: -4.2, r: 1, obst: [] }, lodge: { x: -1, z: 12, r: 1.8, obst: [{ x: -1, z: 12.2, r: 1.9 }] }, cashier_hire: { x: 7, z: 1.2, r: 0.9, obst: [] }, warehouse2: { x: -5.6, z: -1.5, r: 1, obst: [] }, spinning: { x: 10.2, z: 0.4, r: 1.3, obst: [{ x: 10.2, z: 0.2, r: 0.95 }] }, sawmill2: { x: -6.6, z: 8.9, r: 0.9, obst: [] }, porter_hire: { x: 4.9, z: 8.6, r: 0.9, obst: [] }, hut2: { x: 4.9, z: 8.6, r: 0.9, obst: [] }, lumberjack2_hire: { x: 4.9, z: 8.6, r: 0.9, obst: [] }, lodge2: { x: -3.9, z: 12.6, r: 0.9, obst: [] }, spinning2: { x: 12.2, z: -1.2, r: 0.9, obst: [] }, gate_oak: { x: 0, z: -13.4, r: 1.3, obst: [] }, sign: { x: 7.8, z: 4.6, r: 0.9, obst: [{ x: 7.8, z: 4.6, r: 0.35 }] }, sign2: { x: 7.8, z: 4.6, r: 0.9, obst: [] }, sign3: { x: 7.8, z: 4.6, r: 0.9, obst: [] }, sign4: { x: 7.8, z: 4.6, r: 0.9, obst: [] }, sign5: { x: 7.8, z: 4.6, r: 0.9, obst: [] }, gate_spruce: { x: -13.4, z: 0, r: 1.3, obst: [] }, tannery: { x: -11.4, z: 10.8, r: 1.7, obst: [{ x: -11.6, z: 11, r: 1.4 }] }, jam: { x: 9.4, z: 12.2, r: 1.6, obst: [{ x: 9.4, z: 12.4, r: 1.2 }] }, charcoal: { x: 11.6, z: -12.4, r: 1.6, obst: [{ x: 11.8, z: -12.6, r: 1.3 }] }, smelter: { x: -11.6, z: -12.2, r: 1.7, obst: [{ x: -11.8, z: -12.4, r: 1.5 }] }, sawmill3: { x: -6.6, z: 8.9, r: 0.9, obst: [] }, sawmill4: { x: -6.6, z: 8.9, r: 0.9, obst: [] }, lodge3: { x: -3.9, z: 12.6, r: 0.9, obst: [] }, warehouse3: { x: -5.6, z: -1.5, r: 1, obst: [] }, hut3: { x: 4.9, z: 8.6, r: 0.9, obst: [] }, hut4: { x: 4.9, z: 8.6, r: 0.9, obst: [] }, picker_hire: { x: 4.9, z: 8.6, r: 0.9, obst: [] }, hunter_hire: { x: 4.9, z: 8.6, r: 0.9, obst: [] }, miner_hire: { x: 4.9, z: 8.6, r: 0.9, obst: [] }, lumberjack3_hire: { x: 4.9, z: 8.6, r: 0.9, obst: [] }, tannery2: { x: -13.4, z: 13.4, r: 0.9, obst: [] }, tannery3: { x: -13.4, z: 13.4, r: 0.9, obst: [] }, jam2: { x: 11.6, z: 13.8, r: 0.9, obst: [] }, jam3: { x: 11.6, z: 13.8, r: 0.9, obst: [] }, charcoal2: { x: 13.6, z: -13.8, r: 0.9, obst: [] }, smelter2: { x: -13.8, z: -13.8, r: 0.9, obst: [] }, fwd_oak: { x: 4.5, z: -19.8, r: 1.2, obst: [] }, fwd_spruce: { x: -19.8, z: 4.5, r: 1.2, obst: [] } }, qs = { id: "merchant", x: 13.3, z: 5.2, hw: 0.75, hd: 0.75, cartX: 15.2, cartZ: 6.8 }, ks = { x: 2.4, z: 4.7, r: 0.75 }, Kn = { x: 4.76, z: 2.3, rot: 0.045 }, Cn = { x: -4.8, z: 3.75, r: 0.75 }, ei = { spawn: [17.5, 13], enter: [[10, 7], [7.4, 5.9], [3.4, 4.9]], queueFront: [4.85, 4.45], queueDir: [0.84, 0.54], playerRing: [5.63, 2.03], hub: [2.4, 0.4], west: [0.6, 4], east: [9.4, 4.6] }, Oc = { jam_out: [[7.6, 8]], pad_berry: [[7.6, 8], [10.4, 8.6]], tan_out: [[0.6, 4], [-2.4, 8.4], [-7.4, 8.4]], pad_hide: [[0.6, 4], [-2.4, 8.4], [-7.4, 8.4], [-10.6, 7]], coal_out: [[2.4, 0.4], [10.8, -3]], smelt_out: [[2.4, 0.4], [-1.6, -6.2], [-3.6, -9.6], [-8, -10.2]], pad_ore: [[2.4, 0.4], [-1.6, -6.2], [-3.6, -9.6], [-8, -10.2]] }, Ls = { log_pine: { cat: "wood", color: "#C9733A", nameKey: "item.log_pine", h: 0.2 }, plank_pine: { cat: "wood", color: "#E3A867", nameKey: "item.plank_pine", h: 0.085 }, meat: { cat: "food", color: "#D9644A", nameKey: "item.meat", h: 0.19 }, log_birch: { cat: "wood", color: "#EDE6D9", nameKey: "item.log_birch", h: 0.2 }, plank_birch: { cat: "wood", color: "#F3E7C9", nameKey: "item.plank_birch", h: 0.085 }, wool: { cat: "fiber", color: "#B5835A", nameKey: "item.wool", h: 0.22 }, yarn: { cat: "fiber", color: "#C96B5B", nameKey: "item.yarn", h: 0.18 }, fur: { cat: "fiber", color: "#A86E45", nameKey: "item.fur", h: 0.12 }, meat_smoked: { cat: "food", color: "#9C4A2E", nameKey: "item.meat_smoked", h: 0.19 }, log_oak: { cat: "wood", color: "#7A5230", nameKey: "item.log_oak", h: 0.22 }, plank_oak: { cat: "wood", color: "#A9773F", nameKey: "item.plank_oak", h: 0.09 }, log_spruce: { cat: "wood", color: "#8C5A3C", nameKey: "item.log_spruce", h: 0.21 }, plank_spruce: { cat: "wood", color: "#D9B07A", nameKey: "item.plank_spruce", h: 0.09 }, hide: { cat: "fiber", color: "#8E6343", nameKey: "item.hide", h: 0.12 }, antler: { cat: "fiber", color: "#E8D9B5", nameKey: "item.antler", h: 0.16 }, berry: { cat: "food", color: "#5B3FA8", nameKey: "item.berry", h: 0.1 }, jam: { cat: "food", color: "#B23A5E", nameKey: "item.jam", h: 0.18 }, leather: { cat: "fiber", color: "#9A5B2E", nameKey: "item.leather", h: 0.1 }, coal: { cat: "ore", color: "#3A3A40", nameKey: "item.coal", h: 0.13 }, ore: { cat: "ore", color: "#8C7B6B", nameKey: "item.ore", h: 0.14 }, ingot: { cat: "ore", color: "#B9C2CC", nameKey: "item.ingot", h: 0.08 } }, nr = Object.keys(Ls), is = (a) => typeof a == "string" && a in Ls, BA = { log: ["log_pine", "log_birch", "log_oak", "log_spruce"], plank: ["plank_pine", "plank_birch", "plank_oak", "plank_spruce"] }, Yc = { log_pine: "plank_pine", log_birch: "plank_birch", log_oak: "plank_oak", log_spruce: "plank_spruce" }, ns = { plank_pine: "log_pine", plank_birch: "log_birch", plank_oak: "log_oak", plank_spruce: "log_spruce" }, Es = (a) => a.startsWith("log_"), ji = (a, t) => a === t || (BA[a]?.includes(t) ?? !1), Wc = () => nt.animals, IA = class {
  constructor(t) {
    this.rng = t;
    for (let e of ["boar", "deer", "wolf"]) {
      let i = Wc()[e];
      for (let n = 0; n < i.max; n++) {
        let s = ir[e], o = (s.x0 + s.x1) / 2, r = (s.z0 + s.z1) / 2;
        this.list.push({ id: this.nextId++, kind: e, x: o, z: r, rot: 0, speed: 0, hp: i.hp, maxHp: i.hp, alive: !1, state: "gone", t: n * 1.5, tx: o, tz: r, cx: 0, cz: 1, sx: o, sz: r, aggro: !1, struck: !1, hitT: 0, runT: 0 });
      }
    }
  }
  list = [];
  started = { boar: !1, deer: !1, wolf: !1 };
  nextId = 1;
  start(t) {
    this.started[t] = !0;
  }
  nearest(t, e, i = 1 / 0, n) {
    let s = null, o = i;
    for (let r of this.list) {
      if (!r.alive || r.state === "runaway" || n && !n(r)) continue;
      let l = Math.hypot(r.x - t, r.z - e);
      l < o && (o = l, s = r);
    }
    return s;
  }
  spawnPoint(t) {
    let e = ir[t];
    return [e.x0 + this.rng.next() * (e.x1 - e.x0), e.z0 + this.rng.next() * (e.z1 - e.z0)];
  }
  step(t, e, i, n, s, o) {
    let r = [];
    for (let l of this.list) {
      let c = Wc()[l.kind];
      if (l.hitT = Math.max(0, l.hitT - t), !l.alive) {
        if (!this.started[l.kind]) continue;
        if (l.t += t, l.t >= c.respawn) {
          if (l.kind === "wolf" && this.list.some((M) => M.kind === "wolf" && M !== l && !M.alive && M.t < c.respawn && this.started.wolf)) continue;
          let [f, x] = this.spawnPoint(l.kind);
          Object.assign(l, { alive: !0, hp: l.maxHp, x: f, z: x, tx: f, tz: x, state: "idle", t: 0.5 + this.rng.next(), aggro: !1, struck: !1, runT: 0 }), r.push({ type: "spawn", b: l });
        }
        continue;
      }
      let h = Math.hypot(l.x - e, l.z - i), d = 0, u = 0, A = 0, p = ir[l.kind], g = () => {
        if (l.t -= t, l.state === "idle" && l.t <= 0) {
          let f = this.rng.next() * Math.PI * 2, x = this.rng.next() * c.homeR;
          l.tx = Math.max(p.x0, Math.min(p.x1, l.x + Math.cos(f) * x)), l.tz = Math.max(p.z0, Math.min(p.z1, l.z + Math.sin(f) * x)), l.state = "wander";
        }
        if (l.state === "wander") {
          let f = Math.hypot(l.tx - l.x, l.tz - l.z);
          f < 0.2 ? (l.state = "idle", l.t = 1.5 + this.rng.next() * 2.5) : (d = (l.tx - l.x) / f, u = (l.tz - l.z) / f, A = c.wanderSpeed);
        }
      }, m = () => {
        l.state = "warn", l.t = c.warnSec;
        let f = h || 1;
        l.cx = (e - l.x) / f, l.cz = (i - l.z) / f, l.sx = l.x, l.sz = l.z, l.struck = !1, l.rot = Math.atan2(l.cx, l.cz), r.push({ type: "warn", b: l });
      };
      if (l.kind === "boar") {
        let f = nt.animals.boar;
        l.aggro && (h > f.calmR || !n || s) && l.state !== "charge" && (l.aggro = !1, l.state = "idle", l.t = 1), l.aggro ? l.state === "warn" ? (l.t -= t, l.t <= 0 && (l.state = "charge", l.t = f.chargeLen / f.chargeSpeed)) : l.state === "charge" ? (l.t -= t, d = l.cx, u = l.cz, A = f.chargeSpeed, !l.struck && n && h < f.hitR && (l.struck = !0, r.push({ type: "strike", b: l })), l.t <= 0 && (l.state = "recover", l.t = f.recoverSec)) : l.state === "recover" ? (l.t -= t, l.t <= 0 && (h <= f.aggroR ? m() : (l.state = "idle", l.t = 0.5))) : h <= f.aggroR ? m() : (d = (e - l.x) / (h || 1), u = (i - l.z) / (h || 1), A = f.wanderSpeed * 1.5) : g();
      } else if (l.kind === "deer") {
        let f = nt.animals.deer;
        if (l.state === "tired") l.t -= t, l.t <= 0 && (l.state = "idle", l.t = 0.3, l.runT = 0);
        else if (l.state === "flee" || h < f.fleeR && n) {
          l.state !== "flee" && (l.state = "flee", l.runT = 0), l.runT += t;
          let x = (l.x - e) / (h || 1), M = (l.z - i) / (h || 1);
          (l.x > p.x1 - 0.5 && x > 0 || l.x < p.x0 + 0.5 && x < 0) && (x = 0), (l.z > p.z1 - 0.5 && M > 0 || l.z < p.z0 + 0.5 && M < 0) && (M = 0);
          let b = Math.hypot(x, M);
          b < 0.2 ? (x = -(l.z - i) / (h || 1), M = (l.x - e) / (h || 1)) : (x /= b, M /= b), d = x, u = M, A = f.speed, l.runT >= f.runSec ? (l.state = "tired", l.t = f.tiredSec) : h > f.calmR && (l.state = "idle", l.t = 1, l.runT = 0);
        } else g();
      } else {
        let f = nt.animals.wolf;
        l.state === "runaway" ? (l.t -= t, d = (l.x - e) / (h || 1), u = (l.z - i) / (h || 1), A = f.fleeSpeed, l.t <= 0 && (l.alive = !1, l.state = "gone", l.t = 0, r.push({ type: "gone", b: l }))) : l.state === "warn" ? (l.t -= t, l.t <= 0 && (l.state = "charge", l.t = f.lungeLen / f.lungeSpeed)) : l.state === "charge" ? (l.t -= t, d = l.cx, u = l.cz, A = f.lungeSpeed, !l.struck && n && h < f.hitR && (l.struck = !0, r.push({ type: "strike", b: l })), l.t <= 0 && (l.state = "recover", l.t = f.coolSec)) : l.state === "recover" ? (l.t -= t, l.t <= 0 && (l.state = "chase", l.t = 0)) : !s && n && (h < f.attackR || l.state === "chase" && h < f.giveUpR) ? (l.aggro = !0, h <= f.lungeLen * 0.8 ? m() : (l.state = "chase", d = (e - l.x) / (h || 1), u = (i - l.z) / (h || 1), A = f.speed)) : (l.state === "chase" && (l.state = "idle", l.t = 1, l.aggro = !1), g());
      }
      l.hitT > 0 && l.state !== "charge" && (A *= 0.5), l.x += d * A * t, l.z += u * A * t, l.speed = A, A > 0 && (l.rot = Math.atan2(d, u));
      for (let f of o) {
        let x = l.x - f.x, M = l.z - f.z, b = f.r + c.radius, V = x * x + M * M;
        if (V < b * b) {
          let S = Math.sqrt(V) || 1e-4;
          l.x += x / S * (b - S), l.z += M / S * (b - S);
        }
      }
      l.aggro || l.state === "runaway" || l.state === "chase" || l.state === "charge" || (l.x = Math.max(p.x0, Math.min(p.x1, l.x)), l.z = Math.max(p.z0, Math.min(p.z1, l.z)));
    }
    return r;
  }
  damage(t, e, i, n, s, o) {
    if (!t.alive || t.state === "runaway") return !1;
    if (t.hp -= e, i && t.kind === "boar" && !t.aggro && (t.aggro = !0, t.state = "idle"), o > 0) {
      let r = Math.hypot(t.x - n, t.z - s) || 1;
      t.x += (t.x - n) / r * o, t.z += (t.z - s) / r * o, t.hitT = 0.2;
    }
    return t.hp > 0 ? !1 : t.kind === "wolf" ? (t.state = "runaway", t.t = nt.animals.wolf.fleeSec, t.aggro = !1, t.hp = 0, !0) : (t.alive = !1, t.state = "gone", t.t = 0, t.speed = 0, !0);
  }
}, DA = class {
  x = 0;
  z = 0;
  vx = 0;
  vz = 0;
  rot = 0;
  speed = 0;
  boots = 0;
  speedK = 1;
  distance = 0;
  maxSpeed() {
    return (nt.hero.bootsSpeeds[this.boots] ?? nt.hero.runSpeed) * this.speedK;
  }
  step(t, e) {
    let i = nt.hero, n = Math.min(1, Math.hypot(e.x, e.y)), s = 0;
    n > 1e-3 && (s = this.maxSpeed() * (n < i.walkFrac ? i.walkSpeedK * (n / i.walkFrac) + 0.15 : 1));
    let o = n > 1e-3 ? e.x / n : 0, r = n > 1e-3 ? -e.y / n : 0, l = o * s, c = r * s, h = 1 - Math.exp(-(s > this.speed ? i.accel : i.decel) * t);
    this.vx += (l - this.vx) * h, this.vz += (c - this.vz) * h, this.speed = Math.hypot(this.vx, this.vz), this.speed < 0.02 && s === 0 && (this.vx = this.vz = 0, this.speed = 0);
    let d = this.x, u = this.z;
    if (this.x += this.vx * t, this.z += this.vz * t, n > 0.05) {
      let p = Math.atan2(o, r) - this.rot;
      p = Math.atan2(Math.sin(p), Math.cos(p)), this.rot += p * Math.min(1, i.turnRate * t);
    }
    return Math.hypot(this.x - d, this.z - u);
  }
}, UA = class {
  hero = new DA();
  time = 0;
  obstacles = [];
  areas = Lo.filter((t) => !t.need);
  constructor() {
    this.hero.x = gt.heroStart.x, this.hero.z = gt.heroStart.z;
    let t = gt;
    this.obstacles.push({ x: t.campfire.x, z: t.campfire.z, r: 0.95 }, { x: t.warehouse.x - 0.9, z: t.warehouse.z - 0.2, r: 1.5 }, { x: t.warehouse.x + 0.9, z: t.warehouse.z - 0.2, r: 1.5 }, { x: t.cashier.x, z: t.cashier.z, r: 0.8 }, ...ws.map((e) => ({ x: e.x, z: e.z, r: e.r })), ...t.decor.map((e) => ({ x: e.x, z: e.z, r: e.r })));
  }
  addObstacle(t) {
    this.obstacles.push(t);
    this.contactCache=null;
  }
  openAreasFor(t) {
    for (let e of Lo) e.need === t && !this.areas.includes(e) && this.areas.push(e);
  }
  inAreas(t, e, i = 0) {
    return this.areas.some((n) => t >= n.x0 + i && t <= n.x1 - i && e >= n.z0 + i && e <= n.z1 - i);
  }
  clamp(t, e, i = 0) {
    if (this.inAreas(t, e, i)) return [t, e];
    let n = t, s = e, o = 1 / 0;
    for (let r of this.areas) {
      let l = Math.max(r.x0 + i, Math.min(r.x1 - i, t)), c = Math.max(r.z0 + i, Math.min(r.z1 - i, e)), h = (l - t) ** 2 + (c - e) ** 2;
      h < o && (o = h, n = l, s = c);
    }
    return [n, s];
  }
  step(dt, input, onBoard = !1) {
    if (this.time += dt, onBoard) return;
    let h = this.hero, x = h.x, z = h.z, attempt = h.step(dt, input);
    this.collide(x,z), h.distance += Math.min(attempt, Math.hypot(h.x - x, h.z - z));
  }
  contactsAt(x, z) {
    let old = this.contactCache;
    if (old && old.count === this.obstacles.length && Math.abs(old.x - x) < 1.5 && Math.abs(old.z - z) < 1.5) return old.near;
    let near = this.obstacles.filter((o) => Math.abs(o.x - x) < o.r + nt.hero.radius + 1.51 && Math.abs(o.z - z) < o.r + nt.hero.radius + 1.51);
    return this.contactCache = { x, z, count: this.obstacles.length, near }, near;
  }
  collide(fromX=this.hero.x,fromZ=this.hero.z) {
    let h = this.hero;
    if (!this.inAreas(h.x, h.z)) {
      let [x, z] = this.clamp(h.x, h.z);
      x !== h.x && (h.vx = 0), z !== h.z && (h.vz = 0), h.x = x, h.z = z;
    }
    for (let pass = 0; pass < 4; pass++) {
      let pushed = !1, nearby = this.contactsAt(h.x, h.z);
      for (let o of nearby) {
        let dx2 = h.x - o.x, dz = h.z - o.z, rad = o.r + nt.hero.radius, dist2 = dx2 * dx2 + dz * dz;
        if (dist2 >= rad * rad - 1e-8) continue;
        let distance = Math.sqrt(dist2), nx2 = distance > 1e-6 ? dx2 / distance : Math.sin(h.rot), nz = distance > 1e-6 ? dz / distance : Math.cos(h.rot), free = (ax2, az) => {
          let x = o.x + ax2 * rad, z = o.z + az * rad;
          return this.inAreas(x,z) && !(this.logChannel && this.mineMask184 && streamBlocked(x,z,this.boomDock)) && !nearby.some((other) => other !== o && (other.x - x) ** 2 + (other.z - z) ** 2 < (other.r + nt.hero.radius) ** 2 - 1e-8);
        };
        if (!free(nx2, nz)) {
          let start = Math.atan2(nz, nx2), found = !1;
          for (let i = 1; i <= 16 && !found; i++) for (let sign of [-1, 1]) {
            let angle = start + sign * i * Math.PI / 16, ax2 = Math.cos(angle), az = Math.sin(angle);
            if (free(ax2, az)) {
              nx2 = ax2, nz = az, found = !0;
              break;
            }
          }
          if (!found && !this.inAreas(o.x + nx2 * rad, o.z + nz * rad)) continue;
        }
        h.x = o.x + nx2 * rad, h.z = o.z + nz * rad;
        let inward = h.vx * nx2 + h.vz * nz;
        inward < 0 && (h.vx -= inward * nx2, h.vz -= inward * nz), pushed = !0;
      }
      if (!pushed) break;
    }
    if(this.logChannel && this.mineMask184) resolveStream(h,fromX,fromZ,this.boomDock);
    meadowFenceContact(this);h.speed=Math.hypot(h.vx, h.vz);
  }
}, za = class {
  constructor(t = 12345) {
    this.s = t;
  }
  next() {
    let t = this.s += 1831565813;
    return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  int(t, e) {
    return t + Math.floor(this.next() * (e - t + 1));
  }
}, Ki = () => nt.animals.hare, LA = class {
  constructor(t) {
    this.rng = t, ou.slice(0, Ki().max).forEach((e, i) => {
      this.list.push({ id: i + 1, bush: e, x: e.x, z: e.z, rot: 0, speed: 0, hp: Ki().hp, maxHp: Ki().hp, state: "gone", t: Ki().respawn - i * Ki().firstGap, zigT: 0, zig: 1, tx: e.x, tz: e.z, hitT: 0, alive: !1 });
    });
  }
  list = [];
  started = !1;
  start() {
    this.started || (this.started = !0, this.list.forEach((t, e) => t.t = Ki().respawn - e * Ki().firstGap));
  }
  alive() {
    return this.list.filter((t) => t.alive);
  }
  nearest(t, e, i = 1 / 0) {
    let n = null, s = i;
    for (let o of this.list) {
      if (!o.alive) continue;
      let r = Math.hypot(o.x - t, o.z - e);
      r < s && (s = r, n = o);
    }
    return n;
  }
  step(t, e, i, n) {
    let s = Ki(), o = [];
    for (let r of this.list) {
      if (r.hitT = Math.max(0, r.hitT - t), !r.alive) {
        if (!this.started) continue;
        r.t += t, r.t >= s.respawn && (r.alive = !0, r.hp = r.maxHp, r.x = r.bush.x, r.z = r.bush.z, r.state = "idle", r.t = 0.6, o.push(r));
        continue;
      }
      let l = Math.hypot(r.x - e, r.z - i);
      l < s.fleeR ? r.state = "flee" : r.state === "flee" && l > s.calmR && (r.state = "idle", r.t = 0.8);
      let c = 0, h = 0, d = 0;
      if (r.state === "flee") {
        let u = (r.x - e) / (l || 1), A = (r.z - i) / (l || 1);
        r.zigT -= t, r.zigT <= 0 && (r.zigT = s.zigSec * (0.8 + this.rng.next() * 0.4), r.zig = -r.zig);
        let p = Math.cos(s.zigAngle * r.zig), g = Math.sin(s.zigAngle * r.zig);
        [u, A] = [u * p - A * g, u * g + A * p];
        let m = s.field;
        (r.x > m.x1 - 0.5 && u > 0 || r.x < m.x0 + 0.5 && u < 0) && (u = 0), (r.z > m.z1 - 0.5 && A > 0 || r.z < m.z0 + 0.5 && A < 0) && (A = 0);
        let f = Math.hypot(u, A);
        f < 0.2 ? (u = -(r.z - i) / (l || 1), A = (r.x - e) / (l || 1)) : (u /= f, A /= f), c = u, h = A, d = s.speed;
      } else {
        if (r.t -= t, r.state === "idle" && r.t <= 0) {
          let u = this.rng.next() * Math.PI * 2, A = this.rng.next() * s.homeR;
          r.tx = r.bush.x + Math.cos(u) * A, r.tz = r.bush.z + Math.sin(u) * A, r.state = "wander";
        }
        if (r.state === "wander") {
          let u = Math.hypot(r.tx - r.x, r.tz - r.z);
          u < 0.15 ? (r.state = "idle", r.t = 1 + this.rng.next() * 2) : (c = (r.tx - r.x) / u, h = (r.tz - r.z) / u, d = s.wanderSpeed);
        }
      }
      r.hitT > 0 && (d *= 0.4), r.x += c * d * t, r.z += h * d * t, r.speed = d, d > 0 && (r.rot = Math.atan2(c, h));
      for (let u of n) {
        let A = r.x - u.x, p = r.z - u.z, g = u.r + s.radius, m = A * A + p * p;
        if (m < g * g) {
          let f = Math.sqrt(m) || 1e-4;
          r.x += A / f * (g - f), r.z += p / f * (g - f);
        }
      }
      r.x = Math.max(s.field.x0, Math.min(s.field.x1, r.x)), r.z = Math.max(s.field.z0, Math.min(s.field.z1, r.z));
    }
    return o;
  }
  knock(t, e, i, n = 1) {
    let s = Math.hypot(t.x - e, t.z - i) || 1;
    t.x += (t.x - e) / s * Ki().knock * n, t.z += (t.z - i) / s * Ki().knock * n, t.hitT = 0.2;
  }
  kill(t) {
    t.alive = !1, t.state = "gone", t.t = 0, t.speed = 0;
  }
}, Na = () => nt.animals.mouflon, FA = class {
  constructor(t) {
    this.rng = t, CA.slice(0, Na().max).forEach((e, i) => {
      this.list.push({ id: i + 1, home: e, x: e.x, z: e.z, rot: 0, speed: 0, wool: !0, shear: 0, grow: 0, alive: !1, state: "idle", t: 0.5 + i * 0.7, tx: e.x, tz: e.z });
    });
  }
  list = [];
  started = !1;
  start() {
    if (this.started) return [];
    this.started = !0;
    for (let t of this.list) t.alive = !0;
    return [...this.list];
  }
  nearestWoolly(t, e, i = 1 / 0) {
    let n = null, s = i;
    for (let o of this.list) {
      if (!o.alive || !o.wool) continue;
      let r = Math.hypot(o.x - t, o.z - e);
      r < s && (s = r, n = o);
    }
    return n;
  }
  step(t, e, i, n, s, o = /* @__PURE__ */ new Set()) {
    let r = Na(), l = [], c = kA;
    for (let h of this.list) {
      if (!h.alive) continue;
      h.wool || (h.grow = Math.min(1, h.grow + t / r.regrow), h.grow >= 1 && (h.wool = !0, h.grow = 0, l.push(h))), h !== s && !o.has(h) && h.shear > 0 && (h.shear = Math.max(0, h.shear - t / r.shearSec));
      let d = 0, u = 0, A = 0;
      if (h === s) h.rot = Math.atan2(e - h.x, i - h.z);
      else if (!o.has(h)) if (h.state === "sulk") {
        h.t -= t;
        let p = Math.hypot(h.x - e, h.z - i) || 1;
        d = (h.x - e) / p, u = (h.z - i) / p, A = r.sulkSpeed, h.t <= 0 && (h.state = "idle", h.t = 1.5);
      } else {
        if (h.t -= t, h.state === "idle" && h.t <= 0) {
          let p = this.rng.next() * Math.PI * 2, g = this.rng.next() * r.homeR;
          h.tx = h.home.x + Math.cos(p) * g, h.tz = h.home.z + Math.sin(p) * g, h.state = "wander";
        }
        if (h.state === "wander") {
          let p = Math.hypot(h.tx - h.x, h.tz - h.z);
          p < 0.15 ? (h.state = "idle", h.t = 2 + this.rng.next() * 3) : (d = (h.tx - h.x) / p, u = (h.tz - h.z) / p, A = r.wanderSpeed);
        }
      }
      h.x += d * A * t, h.z += u * A * t, h.speed = A, A > 0 && (h.rot = Math.atan2(d, u));
      for (let p of n) {
        let g = h.x - p.x, m = h.z - p.z, f = p.r + r.radius, x = g * g + m * m;
        if (x < f * f) {
          let M = Math.sqrt(x) || 1e-4;
          h.x += g / M * (f - M), h.z += m / M * (f - M);
        }
      }
      h.x = Math.max(c.x0, Math.min(c.x1, h.x)), h.z = Math.max(c.z0, Math.min(c.z1, h.z));
    }
    return l;
  }
  shearStep(t, e) {
    return !t.wool || (t.shear = Math.min(1, t.shear + e / Na().shearSec), t.shear < 1) ? !1 : (t.wool = !1, t.shear = 0, t.grow = 0, t.state = "sulk", t.t = Na().sulkSec, !0);
  }
}, lu = class {
  cell = 0.5;
  x0;
  z0;
  nx;
  nz;
  blocked;
  builtFor = "";
  constructor(t = 15) {
    let e = typeof t == "number" ? { x0: -t, x1: t, z0: -t, z1: t } : t;
    this.x0 = e.x0, this.z0 = e.z0, this.nx = Math.round((e.x1 - e.x0) / this.cell), this.nz = Math.round((e.z1 - e.z0) / this.cell), this.blocked = new Uint8Array(this.nx * this.nz);
  }
  sync(t, e, i) {
    let n = t.length + "|" + (i?.length ?? 0);
    if (n !== this.builtFor) {
      if (this.builtFor = n, this.blocked.fill(0), i) for (let s = 0; s < this.nz; s++) for (let o = 0; o < this.nx; o++) {
        let [r, l] = this.center(o, s), c = (d, u) => i.some((A) => d >= A.x0 && d <= A.x1 && u >= A.z0 && u <= A.z1), h = c(r, l);
        for (let d = 0; h && d < 8; d++) {
          let u = d * Math.PI / 4;
          h = c(r + Math.cos(u) * e, l + Math.sin(u) * e);
        }
        h || (this.blocked[s * this.nx + o] = 1);
      }
      for (let s of t) {
        let o = s.r + e, r = this.ci(s.x - o), l = this.ci(s.x + o), c = this.cj(s.z - o), h = this.cj(s.z + o);
        for (let d = c; d <= h; d++) for (let u = r; u <= l; u++) {
          let [A, p] = this.center(u, d);
          Math.hypot(A - s.x, p - s.z) < o && (this.blocked[d * this.nx + u] = 1);
        }
      }
    }
  }
  ci(t) {
    return Math.max(0, Math.min(this.nx - 1, Math.floor((t - this.x0) / this.cell)));
  }
  cj(t) {
    return Math.max(0, Math.min(this.nz - 1, Math.floor((t - this.z0) / this.cell)));
  }
  center(t, e) {
    return [this.x0 + (t + 0.5) * this.cell, this.z0 + (e + 0.5) * this.cell];
  }
  free(t, e) {
    return !this.blocked[this.cj(e) * this.nx + this.ci(t)];
  }
  nearestFree(t, e) {
    if (!this.blocked[e * this.nx + t]) return [t, e];
    for (let i = 1; i < 12; i++) for (let n = -i; n <= i; n++) for (let s = -i; s <= i; s++) {
      if (Math.max(Math.abs(s), Math.abs(n)) !== i) continue;
      let o = t + s, r = e + n;
      if (o >= 0 && r >= 0 && o < this.nx && r < this.nz && !this.blocked[r * this.nx + o]) return [o, r];
    }
    return [t, e];
  }
  sight(t, e, i, n) {
    let s = Math.hypot(i - t, n - e), o = Math.ceil(s / 0.2);
    for (let r = 1; r < o; r++) if (!this.free(t + (i - t) * r / o, e + (n - e) * r / o)) return !1;
    return !0;
  }
  gBuf = null;
  fromBuf = null;
  stamp = null;
  closedStamp = null;
  gen = 0;
  path(t, e, i, n) {
    if (this.estateWorld && (!this.estateWorld.inAreas(t, e) || !this.estateWorld.inAreas(i, n))) return [];
    if (this.sight(t, e, i, n)) return [[i, n]];
    let [A, p] = this.nearestFree(this.ci(t), this.cj(e)), [g, m] = this.nearestFree(this.ci(i), this.cj(n)), s = this.nx, o = this.nz, r = s * o, f = p * s + A, x = m * s + g;
    if (this.estateNetwork && this.regions) {
      let region = this.regions[f], dest = this.regions[x];
      if (region && dest && region !== dest) return [];
    }
    (!this.gBuf || this.gBuf.length !== r) && (this.gBuf = new Float32Array(r), this.fromBuf = new Int32Array(r), this.stamp = new Uint32Array(r), this.closedStamp = new Uint32Array(r), this.gen = 0);
    let l = ++this.gen, c = this.gBuf, h = this.fromBuf, d = this.stamp, u = this.closedStamp, M = (G) => {
      let W = Math.abs(G % s - g), J = Math.abs(Math.floor(G / s) - m);
      return Math.max(W, J) + 0.4142 * Math.min(W, J);
    }, b = [], V = [], S = (G, W) => {
      let J = b.length;
      for (b.push(G), V.push(W); J > 0; ) {
        let P = J - 1 >> 1;
        if (V[P] <= W) break;
        b[J] = b[P], V[J] = V[P], J = P;
      }
      b[J] = G, V[J] = W;
    }, w = () => {
      let G = b[0], W = b.pop(), J = V.pop();
      if (b.length) {
        let P = 0, ot = b.length;
        for (; ; ) {
          let ct = 2 * P + 1, qt = ct + 1, It = P, ie = J;
          if (ct < ot && V[ct] < ie && (It = ct, ie = V[ct]), qt < ot && V[qt] < ie && (It = qt), It === P) break;
          b[P] = b[It], V[P] = V[It], P = It;
        }
        b[P] = W, V[P] = J;
      }
      return G;
    };
    d[f] = l, c[f] = 0, h[f] = -1, S(f, M(f));
    let C = !1, E = 0;
    for (; b.length && E++ < r * 2; ) {
      let G = w();
      if (u[G] === l) continue;
      if (G === x) {
        C = !0;
        break;
      }
      u[G] = l;
      let W = G % s, J = Math.floor(G / s);
      for (let P = -1; P <= 1; P++) for (let ot = -1; ot <= 1; ot++) {
        if (!ot && !P) continue;
        let ct = W + ot, qt = J + P;
        if (ct < 0 || qt < 0 || ct >= s || qt >= o) continue;
        let It = qt * s + ct;
        if (this.blocked[It] || u[It] === l || ot && P && (this.blocked[J * s + ct] || this.blocked[qt * s + W])) continue;
        let ie = c[G] + (ot && P ? 1.4142 : 1);
        (d[It] !== l || ie < c[It]) && (d[It] = l, c[It] = ie, h[It] = G, S(It, ie + M(It)));
      }
    }
    if (!C) return this.estateNetwork ? [] : [[i, n]];
    let q = [];
    for (let G = x; G !== -1 && G !== f; G = h[G]) q.push(this.center(G % s, Math.floor(G / s)));
    q.reverse(), q.push([i, n]);
    let R = [], F = t, z = e, H = 0;
    for (; H < q.length; ) {
      let G = H;
      for (let W = q.length - 1; W > H; W--) if (this.sight(F, z, q[W][0], q[W][1])) {
        G = W;
        break;
      }
      R.push(q[G]), [F, z] = q[G], H = G + 1;
    }
    return R;
  }
}, sr = [["saw_in", "pad_wood"], ["lodge_meat", "pad_meat"], ["lodge_log", "pad_wood"], ["spin_in", "pad_wool"], ["tan_hide", "pad_hide"], ["tan_log", "pad_wood"], ["jam_berry", "pad_berry"], ["jam_log", "pad_wood"], ["coal_in", "pad_wood"], ["smelt_ore", "pad_ore"], ["smelt_coal", "coal_out"], ...["trap_o1", "trap_o2", "trap_o3", "trap_s1", "trap_s2", "trap_s3"].flatMap((a) => [["pad_meat", a], ["pad_hide", a]]), ...["pad_wood", "pad_meat", "pad_hide", "pad_berry"].map((a) => [a, "fwd_oak"]), ...["pad_wood", "pad_meat", "pad_hide", "pad_ore"].map((a) => [a, "fwd_spruce"])], zA = { lodge_log: ["lodge_meat", "pad_meat"], lodge_meat: ["lodge_log", "pad_wood"], tan_log: ["tan_hide", "pad_hide"], tan_hide: ["tan_log", "pad_wood"], jam_log: ["jam_berry", "pad_berry"], jam_berry: ["jam_log", "pad_wood"], smelt_coal: ["smelt_ore", "pad_ore"], smelt_ore: ["smelt_coal", "coal_out"] }, NA = { meat: ["lodge_meat", "pad_meat"], fur: ["pad_fur"], hide: ["tan_hide", "pad_hide"], antler: ["pad_hide"], ore: ["smelt_ore", "pad_ore"], berry: ["jam_berry", "pad_berry"], wool: ["spin_in", "pad_wool"] }, Ea = Math.PI * 2, Pa = (a) => (a % Ea + Ea) % Ea, PA = class {
  constructor(t) {
    this.g = t;
  }
  list = [];
  restore = [];
  nextId = 1;
  nav = new lu(ru);
  stat(t, e) {
    let i = this.g;
    if (t === "hunter" || t === "miner" || t === "picker") {
      let n = nt.workers[t];
      return e === "speed" ? i.workerVal(t, "speed") ?? n.speed : e === "cap" ? Math.round(i.workerVal(t, "cap") ?? n.cap) : i.workerVal(t, "power") ?? n.dps ?? 0;
    }
    if (t === "lumberjack") {
      let n = nt.workers.lumberjack;
      return e === "speed" ? i.workerVal("lumberjack", "speed") ?? n.speed : e === "cap" ? Math.round(i.workerVal("lumberjack", "cap") ?? n.cap) : i.workerVal("lumberjack", "power") ?? n.dps;
    }
    if (t === "porter") {
      let n = nt.workers.porter;
      return e === "speed" ? i.workerVal("porter", "speed") ?? n.speed : Math.round(i.workerVal("porter", "cap") ?? n.cap);
    }
    return i.workerVal("cashier", "speed") ?? nt.workers.cashier.sec;
  }
  count(t) {
    return this.list.filter((e) => e.kind === t).length;
  }
  wanted(t) {
    let e = this.g;
    return t === "lumberjack" ? (e.isBuilt("hut") ? nt.workers.lumberjack.perHut : campShiftWorks41(e) ? 1 : 0) + (e.isBuilt("lumberjack2_hire") ? 1 : 0) + (e.isBuilt("lumberjack3_hire") ? 1 : 0) : t === "porter" ? (e.isBuilt("sawmill") ? 1 : 0) + (e.isBuilt("porter_hire") ? 1 : 0) + estateExtraHands(e) : t === "hunter" ? e.isBuilt("hunter_hire") ? 1 : 0 : t === "miner" ? e.isBuilt("miner_hire") ? 1 : 0 : t === "picker" ? e.isBuilt("picker_hire") ? 1 : 0 : e.isBuilt("cashier_hire") ? 1 : 0;
  }
  sync() {
    for (let t of ["lumberjack", "cashier", "porter", "picker", "hunter", "miner"]) for (; this.count(t) < this.wanted(t); ) this.spawn(t);
  }
  P(t) {
    return nt.workers[t.kind === "cashier" ? "lumberjack" : t.kind];
  }
  fitBag(t, e) {
    if (t.length <= e) return t;
    let i = t.slice(0, e);
    for (let n of t.slice(e)) {
      let s = [...this.g.pads.values()].find((o) => o.built && o.spot.accepts.includes(n) && o.stock.length < o.cap);
      s ? s.stock.push(n) : i.push(n);
    }
    return i;
  }
  spawn(t) {
    let e = Oe.hut, i = this.restore.findIndex((r) => r.kind === t), n = i >= 0 ? this.restore.splice(i, 1)[0].bag : [], s = t === "cashier", o = { id: this.nextId++, kind: t, x: s ? Kn.x : e.x - 0.4, z: s ? Kn.z : e.z - 1.9, rot: s ? Kn.rot : Math.PI, speed: 0, moving: !1, state: s ? "serve" : "toTea", bag: s ? [] : this.fitBag(n, this.stat(t, "cap")), tree: null, pad: null, recheck: 0, stuckT: 0, checkT: 0, lastX: 0, lastZ: 0, axeAngle: 0, axeShow: 0, unloadT: 0, tea: this.list.length % Gc.length, pending: [], carried: 0, path: [], pathGX: 1e9, pathGZ: 1e9, src: null, want: 0, job: null, jobT: 0, repathT: 0 };
    o.lastX = o.x, o.lastZ = o.z, this.list.push(o), this.g.events.push({ type: "workerSpawn", worker: o });
  }
  reserved(t) {
    let e = /* @__PURE__ */ new Set();
    for (let i of this.list) i !== t && i.tree && e.add(i.tree);
    return this.g.axe.target && e.add(this.g.axe.target), e;
  }
  lumberSlot(t) {
    return this.list.filter((e) => e.kind === "lumberjack").indexOf(t);
  }
  pickTree(t) {
    if (campShiftWorker54(this.g, t)) return campShiftRest41(this.g) ? null : this.nearestTree(t, "pine");
    let e = this.g.lumberFav[this.lumberSlot(t)] ?? null;
    if (e) {
      let chosen = this.nearestTree(t, e);
      if (chosen) return chosen;
    }
    return estateNeededTree(this, t) || this.nearestTree(t, null);
  }
  nearestTree(t, e) {
    let i = this.reserved(t), n = this.g.world.hero, s = null, o = 1 / 0;
    for (let r of this.g.trees) {
      if (r.golden && campShiftWorker54(this.g, t) || r.zone === "concession40" || estateSkipTarget(t, r, this.g.time) || r.state !== "grown" || i.has(r) || !this.g.treeOpen(r) || e && r.kind !== e || Math.hypot(r.x - n.x, r.z - n.z) < nt.workers.lumberjack.heroGap) continue;
      let l = Math.hypot(r.x - t.x, r.z - t.z);
      l < o && (o = l, s = r);
    }
    return s;
  }
  pickPad(t) {
    if (t?.kind === "lumberjack" && campShiftWorker54(this.g, t)) {
      let p = this.g.pads.get("pad_wood");
      return p.stock.length < p.cap ? p : null;
    }
    if (t) {
      let n = this.fwdFor(t, t.bag[0]);
      if (n) return n;
    }
    let e = this.g.pads.get("saw_in"), i = this.g.pads.get("pad_wood");
    return e.built && e.stock.length < e.cap / 2 || t && t.bag[0] && e.built && this.g.sawWant().has(t.bag[0]) && e.stock.length < e.cap ? e : i.stock.length < i.cap - nt.sawmill.keepFreeWood ? i : e.built && e.stock.length < e.cap - this.g.sawKeepFree() ? e : null;
  }
  zoneOf(t, e) {
    for (let i of Lo) if (t >= i.x0 && t <= i.x1 && e >= i.z0 && e <= i.z1 && i.id !== "camp") return SA[i.id];
    return "camp";
  }
  fwdFor(t, e) {
    if (!e) return null;
    let i = this.zoneOf(t.x, t.z), n = i === "oak" ? this.g.pads.get("fwd_oak") : i === "spruce" ? this.g.pads.get("fwd_spruce") : void 0;
    return n && n.built && n.stock.length < n.cap && n.spot.accepts.includes(e) ? n : null;
  }
  pickPadFor(t) {
    let e = this.g;
    for (let i of t.bag) {
      let n = this.fwdFor(t, i);
      if (n) return n;
      if (Es(i)) {
        let c = this.pickPad();
        if (c) return c;
        continue;
      }
      let s = (NA[i] ?? []).map((c) => e.pads.get(c)).filter((c) => c.built && c.spot.accepts.includes(i)), o = s.find((c) => !c.spot.sale && c.stock.length < c.cap / 2);
      if (o) return o;
      let r = s.find((c) => c.spot.sale && c.stock.length < c.cap);
      if (r) return r;
      let l = s.find((c) => c.stock.length < c.cap);
      if (l) return l;
    }
    return null;
  }
  step(t) {
    campShiftRepeat41(this.g), this.sync();
    for (let e of this.list) e.kind === "cashier" ? this.stepCashierW(e) : this.stepOne(e, t);
  }
  stepCashierW(t) {
    t.x = Kn.x, t.z = Kn.z, t.moving = !1, t.speed = 0, t.state = "serve";
  }
  stepOne(t, e) {
    if (estateWorkerStep(this, t, e)) return;
    let i = this.g, n = this.P(t);
    for (let l = 0; l < t.pending.length; l++) {
      let c = t.pending[l];
      c.t > i.time || (t.pending.splice(l--, 1), t.bag.push(c.item), i.events.push({ type: "wToBag", worker: t, item: c.item, x: c.x, z: c.z, slot: t.bag.length - 1 }));
    }
    t.recheck -= e, t.recheck <= 0 && (t.recheck = n.recheck, this.decide(t));
    let s = t.x, o = t.z, r = 0.05;
    if (t.state === "toTree" || t.state === "chop") {
      let l = t.tree, c = nt.workers.lumberjack.radius;
      if (!l || l.state !== "grown") {
        if (t.state === "chop" && t.pending.length) return this.idleAnim(t, e);
        this.decide(t);
      } else {
        let h = Math.hypot(l.x - t.x, l.z - t.z) || 1, d = c - 0.25;
        s = l.x + (t.x - l.x) / h * d, o = l.z + (t.z - l.z) / h * d, r = 0.12, h - l.r <= c ? (t.state = "chop", this.chop(t, l, e)) : t.state = "toTree";
      }
    }
    if (t.state === "toJob" || t.state === "job") {
      let l = this.jobPos(t);
      if (l) {
        let [c, h, d] = l, u = nt.workers[t.kind].reach, A = Math.hypot(c - t.x, h - t.z) || 1;
        if (s = c + (t.x - c) / A * Math.max(0.3, u - 0.3), o = h + (t.z - h) / A * Math.max(0.3, u - 0.3), r = 0.12, A - d <= u) return t.state = "job", this.work(t, e), this.idleAnim(t, e, !0);
        t.state = "toJob";
      } else {
        if (t.state === "job" && t.pending.length) return this.idleAnim(t, e);
        this.decide(t, !0);
      }
    }
    if (t.state !== "chop" && t.state !== "job" && (t.axeShow = Math.max(0, t.axeShow - e / nt.axeHideSec)), t.state === "toSrc" || t.state === "take") {
      let l = t.src ? i.pads.get(t.src) : void 0, c = t.pad ? i.pads.get(t.pad) : void 0;
      if (!l || !c) this.decide(t);
      else if (s = l.spot.x, o = l.spot.z, r = 0.2, this.onPad(t, l)) for (t.state = "take", r = 99, t.unloadT -= e; t.unloadT <= 0; ) {
        t.unloadT += nt.workers.porter.takeGap;
        let h = -1;
        for (let u = l.stock.length - 1; u >= 0; u--) if (c.spot.accepts.some((A) => ji(A, l.stock[u]))) {
          h = u;
          break;
        }
        if (h < 0 || t.bag.length >= t.want || t.bag.length >= this.stat("porter", "cap")) {
          t.unloadT = 0, t.bag.length ? t.state = "toPad" : this.decide(t, !0);
          break;
        }
        let [d] = l.stock.splice(h, 1);
        t.bag.push(d), i.events.push({ type: "wTake", worker: t, item: d, pad: l.spot.id, fromSlot: h, slot: t.bag.length - 1 });
      }
    }
    if (t.state === "toPad" || t.state === "unload") {
      let l = t.pad ? i.pads.get(t.pad) : null;
      if (!l) this.decide(t);
      else if (s = l.spot.x, o = l.spot.z, r = 0.2, this.onPad(t, l)) {
        for (t.state = "unload", r = 99, t.unloadT -= e; t.unloadT <= 0 && t.bag.length; ) {
          if (t.unloadT += n.unloadGap, l.stock.length >= l.cap) {
            this.decide(t, !0);
            break;
          }
          let c = -1;
          for (let d = t.bag.length - 1; d >= 0; d--) if (l.spot.accepts.includes(t.bag[d])) {
            c = d;
            break;
          }
          if (c < 0) {
            this.decide(t, !0);
            break;
          }
          let [h] = t.bag.splice(c, 1);
          l.stock.push(h), t.carried++, t.kind === "lumberjack" && campShiftWorker54(i, t) && campShiftDelivered54(i), l.spot.sale && i.itemSeen[h] === void 0 && (i.itemSeen[h] = i.time), i.events.push({ type: "wToPad", worker: t, item: h, pad: l.spot.id, fromSlot: c, slot: l.stock.length - 1 });
        }
        !t.bag.length && t.state === "unload" && (t.unloadT = 0, this.decide(t, !0));
      }
    }
    if (t.state === "toTea" || t.state === "tea") {
      let [l, c] = Gc[t.tea];
      s = l, o = c, r = 0.15, Math.hypot(l - t.x, c - t.z) < 0.2 && (t.state = "tea", t.rot = Math.atan2(0 - t.x, 0 - t.z));
    }
    this.move(t, s, o, r, e);
  }
  onPad(t, e) {
    return Math.abs(t.x - e.spot.x) <= e.spot.hw + 0.1 && Math.abs(t.z - e.spot.z) <= e.spot.hd + 0.1;
  }
  idleAnim(t, e, i = !1) {
    t.moving = !1, t.speed = 0, t.stuckT = 0, t.checkT = 0, t.lastX = t.x, t.lastZ = t.z, t.axeShow = i ? Math.min(1, t.axeShow + e / 0.15) : Math.max(0, t.axeShow - e / nt.axeHideSec);
  }
  jobPos(t) {
    let e = t.job;
    if (!e) return null;
    switch (e.type) {
      case "beast":
        return e.beast.alive && e.beast.state !== "runaway" ? [e.beast.x, e.beast.z, 0.4] : null;
      case "hare":
        return e.hare.alive ? [e.hare.x, e.hare.z, 0.2] : null;
      case "rock":
        return e.rock.state === "full" ? [e.rock.x, e.rock.z, e.rock.r] : null;
      case "bush":
        return e.bush.berries > 0 ? [e.bush.x, e.bush.z, e.bush.r] : null;
      case "mouflon":
        return e.mouflon.alive && e.mouflon.wool && this.g.shearing !== e.mouflon ? [e.mouflon.x, e.mouflon.z, 0.45] : null;
    }
  }
  work(t, e) {
    let i = this.g, n = t.job, [s, o] = this.jobPos(t);
    t.rot = Math.atan2(s - t.x, o - t.z);
    let r = t.axeAngle, l = 2 * Ea * e;
    t.axeAngle = Pa(r + l);
    let c = Pa(Math.atan2(s - t.x, o - t.z) - r) <= l, h = this.stat(t.kind, "power");
    if (n.type === "beast") i.beasts.damage(n.beast, h * e, !1, t.x, t.z, 0) && (i.onBeastDown(n.beast, t.id), t.job = null), c && i.events.push({ type: "wHitBeast", worker: t, beast: n.beast });
    else if (n.type === "hare") {
      if (n.hare.hp -= h * e, n.hare.hp <= 0) {
        let d = nt.animals;
        i.hares.kill(n.hare), i.stats.hunted++;
        let u = [];
        for (let A = 0; A < d.hare.meat; A++) u.push("meat");
        if (i.isBuilt(d.furNeeds)) for (let A = 0; A < d.hareFur; A++) u.push("fur");
        u.forEach((A, p) => campLootPending52(i, t, { t: i.time + 0.25 + p * 0.1, item: A, x: n.hare.x, z: n.hare.z, quarry: "hare" })), i.events.push({ type: "hareCaught", hare: n.hare, n: 0, double: !1 }), t.job = null;
      }
    } else if (n.type === "rock") n.rock.hp -= h * e, c && (n.rock.hitT = 0.18, i.events.push({ type: "rockHit", rock: n.rock })), n.rock.hp <= 0 && (i.breakRock(n.rock, t.id), t.job = null);
    else if (n.type === "bush") {
      if (t.jobT += e, t.jobT >= nt.workers.picker.pickSec) {
        t.jobT = 0;
        let d = i.pickBush(n.bush, Math.min(campLootCarryRoom52(i, "berry", t), this.stat("picker", "cap") - t.bag.length - t.pending.length));
        for (let u = 0; u < d; u++) t.pending.push({ t: i.time + u * 0.1, item: "berry", x: n.bush.x, z: n.bush.z });
        t.job = null;
      }
    } else if (i.mouflons.shearStep(n.mouflon, e)) {
      i.stats.sheared++;
      for (let d = 0; d < nt.animals.mouflon.wool; d++) campLootPending52(i, t, { t: i.time + 0.15 + d * 0.1, item: "wool", x: n.mouflon.x, z: n.mouflon.z });
      i.events.push({ type: "sheared", mouflon: n.mouflon, n: 0 }), t.job = null;
    }
  }
  takenJobs(t) {
    let e = /* @__PURE__ */ new Set();
    for (let n of this.list) n !== t && n.job && e.add(Object.values(n.job)[1]);
    let i = this.g.axe;
    for (let n of [i.beast, i.hare, i.rock, this.g.shearing]) n && e.add(n);
    return e;
  }
  pickJob(t) {
    let e = this.g, i = this.takenJobs(t), n = [];
    if (t.kind === "hunter") {
      for (let l of e.hares.list) l.alive && !i.has(l) && n.push({ j: { type: "hare", hare: l }, x: l.x, z: l.z });
      let r = e.isBuilt(nt.workers.hunter.boarNeeds);
      for (let l of e.beasts.list) l.alive && l.kind !== "wolf" && (l.kind === "deer" || r) && !l.aggro && !i.has(l) && n.push({ j: { type: "beast", beast: l }, x: l.x, z: l.z });
    } else if (t.kind === "miner") for (let r of e.rocks) r.state === "full" && !i.has(r) && e.nearestRock(r.x, r.z, 0.01 + r.r) === r && n.push({ j: { type: "rock", rock: r }, x: r.x, z: r.z });
    else {
      if (e.berriesOpen()) for (let l of e.bushes) l.berries > 0 && !i.has(l) && n.push({ j: { type: "bush", bush: l }, x: l.x, z: l.z });
      let r = e.pads.get("spin_in").stock.length + e.pads.get("pad_wool").stock.length;
      if (e.isBuilt("pad_wool") && r < 20) for (let l of e.mouflons.list) l.alive && l.wool && !i.has(l) && n.push({ j: { type: "mouflon", mouflon: l }, x: l.x, z: l.z });
    }
    let s = null, o = 1 / 0;
    for (let r of n) {
      if (estateSkipTarget(t, r.j[r.j.type], e.time) || !e.world.inAreas(r.x, r.z)) continue;
      let l = Math.hypot(r.x - t.x, r.z - t.z);
      l < o && (o = l, s = r.j);
    }
    return s;
  }
  decideGatherer(t, e) {
    let i = this.stat(t.kind, "cap");
    if (!e && t.state === "unload" && t.bag.length) {
      let r = t.pad ? this.g.pads.get(t.pad) : null;
      if (r && r.stock.length < r.cap) return;
    }
    let n = t.kind === "hunter" ? 5 : t.kind === "miner" ? nt.rocks.ore : 3, s = t.bag.length + t.pending.length + n > i;
    if (!s && t.job && this.jobPos(t) && (t.state === "job" || t.state === "toJob")) return;
    let o = s ? null : this.pickJob(t);
    if (o) {
      t.job = o, t.jobT = 0, t.state = "toJob", t.pad = null;
      return;
    }
    if (t.job = null, t.bag.length) {
      let r = this.pickPadFor(t);
      if (r) {
        (t.pad !== r.spot.id || t.state !== "toPad" && t.state !== "unload") && (t.state = "toPad"), t.pad = r.spot.id;
        return;
      }
    }
    t.pad = null, t.state !== "tea" && (t.state = "toTea");
  }
  decide(t, e = !1) {
    if (t.kind === "porter") return this.decidePorter(t, e);
    if (t.kind === "hunter" || t.kind === "miner" || t.kind === "picker") return this.decideGatherer(t, e);
    let i = this.stat("lumberjack", "cap");
    if (!e && t.state === "unload" && t.bag.length) {
      let r = t.pad ? this.g.pads.get(t.pad) : null;
      if (r && r.stock.length < r.cap) return;
    }
    if (t.state === "chop" && t.tree?.state === "grown" && t.bag.length < i) return;
    let n = t.tree ? nt.trees[t.tree.kind].logs : nt.trees.pine.logs, s = t.bag.length + t.pending.length + n > i, o = s ? null : t.tree && t.tree.state === "grown" && !this.reserved(t).has(t.tree) ? t.tree : this.pickTree(t);
    if (!s && o) {
      (t.tree !== o || t.state !== "chop") && (t.state = "toTree"), t.tree = o, t.pad = null;
      return;
    }
    if (t.tree = null, t.bag.length) {
      let r = this.pickPad(t);
      if (r) {
        (t.pad !== r.spot.id || t.state !== "toPad" && t.state !== "unload") && (t.state = "toPad"), t.pad = r.spot.id;
        return;
      }
    }
    t.pad = null, t.state !== "tea" && (t.state = "toTea");
  }
  porterBusy(t) {
    let e = /* @__PURE__ */ new Set();
    for (let i of this.list) i !== t && i.kind === "porter" && i.pad && e.add(i.pad);
    return e;
  }
  decidePorter(t, e) {
    let i = this.g, n = nt.workers.porter;
    if (!e && (t.state === "take" || t.state === "unload")) return;
    if (t.bag.length) {
      let l = t.pad ? i.pads.get(t.pad) : void 0;
      if (l && l.built && l.stock.length < l.cap && t.bag.some((c) => l.spot.accepts.includes(c))) {
        t.state !== "toPad" && t.state !== "unload" && (t.state = "toPad");
        return;
      }
      for (let [c, h] of sr) {
        let d = i.pads.get(c);
        if (d.built && d.stock.length < d.cap && t.bag.some((u) => d.spot.accepts.includes(u))) return this.setJob(t, c, h, "toPad");
      }
      for (let [, c] of sr) {
        let h = i.pads.get(c);
        if (!(c.startsWith("fwd_") || c.startsWith("trap_")) && h.built && h.stock.length < h.cap && t.bag.some((d) => h.spot.accepts.includes(d))) return this.setJob(t, c, c, "toPad");
      }
      t.state !== "tea" && (t.state = "toTea");
      return;
    }
    let s = this.porterBusy(t), o = null, r = 1 / 0;
    for (let [l, c] of sr) {
      let h = i.pads.get(l), d = i.pads.get(c);
      if (!h.built || !d.built || s.has(l)) continue;
      let u = h.stock.length / h.cap;
      if (u >= n.lowFrac || !d.stock.some((g) => h.spot.accepts.some((m) => ji(m, g)))) continue;
      let A = zA[l];
      if (A && A.every((g) => !i.pads.get(g).stock.length)) continue;
      let p = h.stock.length === 0 ? -1 + u : u;
      p < r && (r = p, o = [l, c]);
    }
    if (o) {
      let l = i.pads.get(o[0]);
      t.want = Math.max(1, Math.min(this.stat("porter", "cap"), l.cap - l.stock.length - (o[0] === "saw_in" ? i.sawKeepFree() : 0))), (t.pad !== o[0] || t.state !== "toSrc" && t.state !== "take") && this.setJob(t, o[0], o[1], "toSrc");
      return;
    }
    t.pad = null, t.src = null, t.state !== "tea" && (t.state = "toTea");
  }
  setJob(t, e, i, n) {
    t.pad = e, t.src = i, t.state = n, t.unloadT = 0;
  }
  chop(t, e, i) {
    let n = this.g, s = nt.workers.lumberjack;
    t.axeShow = Math.min(1, t.axeShow + i / 0.15), t.moving = !1, t.speed = 0, t.rot = Math.atan2(e.x - t.x, e.z - t.z);
    let o = t.axeAngle, r = s.hitsPerSec * Ea * i;
    t.axeAngle = Pa(o + r), e.hp -= this.stat("lumberjack", "power") * i;
    let l = Math.atan2(e.x - t.x, e.z - t.z);
    Pa(l - o) <= r && (e.hitT = 0.18, n.events.push({ type: "wHit", worker: t, tree: e })), e.hp <= 0 && n.fellTree(e, t.x, t.z, t.id);
  }
  move(t, e, i, n, s) {
    let o = this.g, r = this.P(t);
    t.repathT = Math.max(0, t.repathT - s);
    let l = this.stat(t.kind, "speed"), c = e - t.x, h = i - t.z;
    if (Math.hypot(c, h) <= n) {
      t.moving = !1, t.speed = 0, t.stuckT = 0, t.checkT = 0, t.lastX = t.x, t.lastZ = t.z;
      return;
    }
    let u = o.world.obstacles;
    for (estateWorkerNav(this), (!t.path.length || Math.hypot(e - t.pathGX, i - t.pathGZ) > (t.path.length === 1 ? 0.1 : 0.4)) && t.repathT <= 0 && (t.path = estateApproach(this, t, e, i, n), t.pathGX = e, t.pathGZ = i, t.repathT = t.path.length ? 0.4 : 0.85); t.path.length > 1 && Math.hypot(t.path[0][0] - t.x, t.path[0][1] - t.z) < 0.3; ) t.path.shift();
    if (!t.path.length && this.nav.estateNetwork) {
      t.moving = !1, t.speed = 0, t.estateNoPath = (t.estateNoPath || 0) + s;
      return;
    }
    t.estateNoPath = 0;
    let [A, p] = t.path[0] ?? [e, i], g = Math.hypot(A - t.x, p - t.z) || 1, m = (A - t.x) / g, f = (p - t.z) / g, x = Math.min(g, l * s);
    t.x += m * x, t.z += f * x;
    for (let M of u) {
      let b = t.x - M.x, V = t.z - M.z, S = M.r + r.bodyR, w = b * b + V * V;
      if (w < S * S) {
        let C = Math.sqrt(w) || 1e-4;
        t.x += b / C * (S - C), t.z += V / C * (S - C);
      }
    }
    if ([t.x, t.z] = o.world.clamp(t.x, t.z), t.rot = Math.atan2(m, f), t.moving = !0, t.speed = l, t.checkT += s, t.checkT >= 0.5) {
      let M = Math.hypot(t.x - t.lastX, t.z - t.lastZ);
      if (t.stuckT = M < l * t.checkT * 0.25 ? t.stuckT + t.checkT : 0, t.lastX = t.x, t.lastZ = t.z, t.checkT = 0, t.stuckT >= r.stuckSec) {
        if (t.stuckT = 0, t.estateJob || t.tree || t.job || t.pad || t.bag.length) {
          t.path = [], t.repathT = 0.85, t.estateNoPath = 4.01, t.speed = 0, t.moving = !1;
          return;
        }
        let b = t.x, V = t.z, S = 1 / 0;
        for (let [w, C] of RA) {
          if (!o.world.inAreas(w, C)) continue;
          let E = Math.hypot(w - t.x, C - t.z);
          E > 0.6 && E < S && (S = E, b = w, V = C);
        }
        o.events.push({ type: "wHop", worker: t, fx: t.x, fz: t.z }), t.path = [], t.x = b, t.z = V, t.lastX = b, t.lastZ = V, o.stats.workerHops++;
      }
    }
  }
}, Kc = { chop: "log", sellPlanks: "plank", hunt: "meat", shear: "wool", sell: "coin", smoke: "meat", spin: "yarn" }, B = nt, De = (a, t, e, i) => Math.hypot(a - e, t - i), Rs = Math.PI * 2, ar = (a) => (a % Rs + Rs) % Rs, campTreeGrid179 = /* @__PURE__ */ new WeakMap(), campTreeCell179 = 6;
function campNearestTree179(g, x, z, reach) {
  let all = g.trees, cell = campTreeCell179, best = null, limit = reach, order = 1 / 0;
  function check(tree, index) {
    if (tree.state !== "grown") return;
    let dx2 = x - tree.x, dz = z - tree.z;
    if (Math.max(Math.abs(dx2), Math.abs(dz)) - tree.r > limit) return;
    let d = Math.hypot(dx2, dz) - tree.r;
    (d < limit || best && d === limit && index < order) && g.treeOpen(tree) && (best = tree, limit = d, order = index);
  }
  if (!(reach >= 0 && reach <= 12 && Math.abs(x) < 1e7 && Math.abs(z) < 1e7)) {
    for (let i = 0; i < all.length; i++) check(all[i], i);
    return best;
  }
  let grid = campTreeGrid179.get(g);
  if (!grid || grid.all !== all || grid.count !== all.length) {
    let map = /* @__PURE__ */ new Map(), radius = 0;
    for (let i = 0; i < all.length; i++) {
      let t = all[i], a = Math.floor(t.x / cell), b = Math.floor(t.z / cell), col = map.get(a);
      col || map.set(a, col = /* @__PURE__ */ new Map());
      let list = col.get(b);
      list || col.set(b, list = []), list.push(i), radius = Math.max(radius, t.r);
    }
    grid = { all, count: all.length, map, radius }, campTreeGrid179.set(g, grid);
  }
  let r = reach + grid.radius + 1e-8;
  for (let a = Math.floor((x - r) / cell), lastA = Math.floor((x + r) / cell); a <= lastA; a++) {
    let col = grid.map.get(a);
    if (col)
      for (let b = Math.floor((z - r) / cell), lastB = Math.floor((z + r) / cell); b <= lastB; b++) {
        let list = col.get(b);
        if (list) for (let i of list) check(all[i], i);
      }
  }
  return best;
}
var QA = class {
  world = new UA();
  rng;
  time = 0;
  heroKind = "forester";
  coins = 0;
  xp = 0;
  level = 1;
  bag = [];
  up = { axe: 0, bag: 0, boots: 0, hunt: 0, pick: 0, armor: 0 };
  gems = 0;
  lumberFav = [];
  lumberFavOptions() {
    let t = [];
    for (let e of ["pine", "birch", "oak", "spruce"]) this.trees.some((i) => i.kind === e && this.treeOpen(i)) && t.push(e);
    return t;
  }
  setLumberFav(t, e) {
    if (!Number.isInteger(t) || t < 0 || t >= B.workers.lumberjack.favSlots || e !== null && !this.lumberFavOptions().includes(e)) return !1;
    if ((this.lumberFav[t] ?? null) === e) return !0;
    for (; this.lumberFav.length <= t; ) this.lumberFav.push(null);
    return this.lumberFav[t] = e, this.events.push({ type: "lumberFav", slot: t, kind: e }), !0;
  }
  workerUp = { lumberjack: { speed: 0, cap: 0, power: 0 }, porter: { speed: 0, cap: 0 }, cashier: { speed: 0 }, hunter: { speed: 0, cap: 0, power: 0 }, miner: { speed: 0, cap: 0, power: 0 }, picker: { speed: 0, cap: 0 } };
  quests;
  day = "sim";
  trees = [];
  pads = /* @__PURE__ */ new Map();
  builds = /* @__PURE__ */ new Map();
  customers = [];
  queue = [];
  table = 0;
  axe = { angle: 0, active: !1, target: null, hare: null, beast: null, rock: null, show: 0 };
  hares;
  mouflons;
  shearing = null;
  workers;
  beasts;
  rocks = [];
  bushes = [];
  drops = [];
  hearts = nt.hearts.base;
  stunT = 0;
  uf = null;
  peaceful = !1;
  merchant = { state: "none", item: null, need: 0, got: 0, left: 0, reward: 0, gems: 0, nextAt: nt.merchant.startAt };
  golden = { id: null, left: 0, nextAt: nt.golden.firstAt };
  events = [];
  stats = { firstHit: -1, firstSale: -1, firstBuild: -1, sold: 0, earned: 0, treesCut: 0, unloads: 0, hunted: 0, firstHare: -1, workerHops: 0, lastProgress: 0, builds: [], buys: [], sheared: 0, firstShear: -1, smoked: 0, spun: 0, heroTrees: 0, soldBy: {}, gemsEarned: 0, questChests: 0, boars: 0, deer: 0, wolves: 0, tusks: 0, wolfTeeth: 0, berries: 0, ore: 0, crafted: {}, heroHits: 0, ufs: 0, ufLost: 0, dropsPicked: 0, dropsLost: 0, goldens: 0, merchantsDone: 0, merchantsMissed: 0, merchantsDeclined: 0, trapCatches: 0 };
  itemSeen = {};
  nextCustId = 1;
  spawnT = 0;
  padT = /* @__PURE__ */ new Map();
  pending = [];
  sawT = 0;
  lodgeT = 0;
  spinT = 0;
  hutRingT = 0;
  hutOpened = !1;
  shearWas = null;
  unloadCommit = !1;
  wbRingT = 0;
  wbOpened = !1;
  collectAcc = 0;
  fullWarned = !1;
  treesSinceBonus = 0;
  calmT = 99;
  regenT = 0;
  factoryT = {};
  trapT = {};
  berryT = 0;
  dropT = 0;
  merchT = 0;
  nextDropId = 1;
  firstCustomerDone = !1;
  constructor(t = 7) {
    this.rng = new za(t), this.hares = new LA(new za(t * 31 + 5)), this.mouflons = new FA(new za(t * 17 + 3)), this.beasts = new IA(new za(t * 13 + 11)), this.workers = new PA(this);
    let e = this;
    this.quests = { day: "", list: [], chest: "none", resetAt: null, claim: (i) => e.claimQuest(i) }, ws.forEach((i, n) => {
      let s = B.trees.pine.hp;
      this.trees.push({ id: i.id, idx: n, x: i.x, z: i.z, r: i.r, hp: s, maxHp: s, state: "grown", t: 0, fallX: 0, fallZ: 1, hitT: 0, by: 0, kind: "pine", zone: "camp" });
    }), VA.forEach((i) => {
      let n = B.trees.birch.hp;
      this.trees.push({ id: i.id, idx: this.trees.length, x: i.x, z: i.z, r: i.r, hp: n, maxHp: n, state: "grown", t: 0, fallX: 0, fallZ: 1, hitT: 0, by: 0, kind: "birch", zone: "birch" });
    });
    for (let [i, n] of [[yA, "oak"], [wA, "spruce"]]) i.forEach((s) => {
      let o = B.trees[n].hp;
      this.trees.push({ id: s.id, idx: this.trees.length, x: s.x, z: s.z, r: s.r, hp: o, maxHp: o, state: "grown", t: 0, fallX: 0, fallZ: 1, hitT: 0, by: 0, kind: n, zone: n });
    });
    campLinkEastClear163(this), campNorthSeed38(this);
    for (let i of TA) this.rocks.push({ id: i.id, x: i.x, z: i.z, r: i.r, hp: B.rocks.hp, maxHp: B.rocks.hp, state: "full", t: 0, hitT: 0 });
    for (let i of vA) this.bushes.push({ id: i.id, x: i.x, z: i.z, r: i.r, berries: B.berries.perBush, t: 0 });
    for (let i of Uo) this.pads.set(i.id, { spot: i, stock: [], cap: B.pads.cap, built: !i.build, full: !1 });
    for (let i of B.builds) this.builds.set(i.id, { id: i.id, state: "locked", paidCoins: 0, paidItems: {}, timer: 0, standT: 0, acc: 0, itemT: 0 });
    this.refreshCaps(), this.world.hero.x = gt.heroStart.x, this.world.hero.z = gt.heroStart.z;
  }
  get cap() {
    return B.bag.caps[this.up.bag] ?? B.bag.caps[B.bag.caps.length - 1];
  }
  get axeDef() {
    return B.axes[this.up.axe] ?? B.axes[0];
  }
  get bonus() {
    return B.heroes[this.heroKind];
  }
  get huntDef() {
    return B.hunt[this.up.hunt] ?? B.hunt[0];
  }
  get pickDef() {
    return B.pick[this.up.pick] ?? B.pick[0];
  }
  get armorDef() {
    return B.armor[this.up.armor] ?? B.armor[0];
  }
  get maxHearts() {
    return B.hearts.base + this.armorDef.hearts;
  }
  weapon() {
    return this.axe.rifleTarget ? "rifle" : this.axe.rock ? "pick" : this.up.hunt > 0 && (this.axe.hare || this.axe.beast) ? this.huntDef.id : "axe";
  }
  get custInterval() {
    return B.customers.signInterval[this.bLevel("sign")] ?? B.customers.interval;
  }
  get priceK() {
    return 1 + B.customers.signPriceK * this.bLevel("sign");
  }
  sawKeepFree() {
    return B.sawmill.keepFreeByLvl[this.bLevel("sawmill") - 1] ?? B.sawmill.keepFree;
  }
  bLevel(t) {
    if (t !== "warehouse" && !this.isBuilt(t)) return 0;
    let e = 1;
    for (let i of B.builds) i.upgradeOf === t && this.isBuilt(i.id) && e++;
    return e;
  }
  treeOpen(t) {
    return !t.zone || t.zone === "camp" ? !0 : this.world.areas.some((e) => e.id === t.zone);
  }
  refreshCaps() {
    let t = this.bLevel("warehouse");
    for (let n of EA) this.pads.get(n).cap = B.pads.warehouseCaps[Math.min(t, B.pads.warehouseCaps.length) - 1];
    let e = Math.max(1, this.bLevel("sawmill"));
    this.pads.get("saw_in").cap = B.sawmill.inCapByLvl[Math.min(e, B.sawmill.inCapByLvl.length) - 1], this.pads.get("saw_out").cap = B.sawmill.outCap, this.pads.get("lodge_meat").cap = B.lodge.inCap, this.pads.get("lodge_log").cap = B.lodge.inCap, this.pads.get("lodge_out").cap = B.lodge.outCap, this.pads.get("pad_fur").cap = B.lodge.furCap;
    let i = Math.max(1, this.bLevel("spinning"));
    this.pads.get("spin_in").cap = B.spinning.inCapByLvl[Math.min(i, B.spinning.inCapByLvl.length) - 1], this.pads.get("spin_out").cap = B.spinning.outCap;
    for (let n of Object.values(B.factories)) {
      for (let [s] of n.ins) this.pads.get(s).cap = n.inCap;
      this.pads.get(n.out).cap = n.outCap;
    }
    for (let n of this.pads.values()) n.spot.trap && (n.cap = B.traps.box), n.spot.id.startsWith("fwd_") && (n.cap = 60);
    this.pads.get("pad_wood").cap += (this.timberDepot38?.logs || 0) * 12, this.pads.get("saw_out").cap += (this.timberDepot38?.boards || 0) * 12;
  }
  bagCount(t) {
    let e = 0;
    for (let i of this.bag) ji(t, i) && e++;
    return e;
  }
  bagFull() {
    return this.bag.length >= this.cap;
  }
  buildDef(t) {
    return B.builds.find((e) => e.id === t);
  }
  remaining(t) {
    let e = this.buildDef(t), i = this.builds.get(t), n = {};
    for (let [s, o] of Object.entries(e.items)) n[s] = Math.max(0, o - (i.paidItems[s] ?? 0));
    return { coins: Math.max(0, e.coins - i.paidCoins), items: n };
  }
  isBuilt(t) {
    return this.builds.get(t)?.state === "done";
  }
  visibleHolos() {
    let sign = campSignHolo158(this), focus = this.journeySite && this.builds.get(this.journeySite), allow = (i) => !campIsSignSite158(i.id) || i.id === sign, t = focus?.state === "holo" && allow(focus) ? [focus] : [];
    for (let e of B.builds) {
      let i = this.builds.get(e.id);
      if (i !== focus && i.state === "holo" && allow(i) && t.push(i), t.length >= B.holo.visible) break;
    }
    return t;
  }
  step(t, e) {
    this.time += t;
    let i = this.world.hero;
    i.boots = this.up.boots, i.speedK = (this.bagFull() ? B.bag.fullSpeedK : 1) * (this.campJournal?.trade === "trail" ? 1.12 : 1), this.heroLocked() && (e = { x: 0, y: 0 }), this.passenger39?.aboard || this.world.step(t, e, HarborLogic.sailing(this)), this.stepHero(t), this.stepUnlocks(), this.stepTrees(t), this.stepGolden(t), this.stepHares(t), this.stepMouflons(t), this.stepBeasts(t), campHuntAnimalTick(this, t), this.stepAxe(t), this.stepPending(), campLootBench52(this), this.stepDrops(t), campTravoisPickup(this), this.stepBerries(t), this.stepRocks(t), campYardStep38(this, t), this.stepTraps(t), campMillFeedTick56(this), this.workers.step(this.yard38?.shift > 0 ? t * 1.12 : t), this.stepPads(t), campSortHero52(this, t), this.stepHolos(t), this.stepWorkbench(t), this.stepSawmill(t, true), this.stepLodge(t), this.stepSpinning(t), this.stepFactories(t), this.stepMerchant(t), this.stepHut(t), this.stepCustomers(t), this.stepCashier(t), estateHeroAtHerd(this, t), estateBuildPen(this, t), estateTransferTick(this, t), estateTimberTick(this, t), estateBufferTick(this, t), estateKilnTick(this, t), estateFieldFreight(this, t), campNorthTick38(this, t), campPortTick160(this, t), campMineTick184(this, t), CampDay190.tick(this, t), campForestTick40(this, t), campRideClearTrack39(this, t), campTownMillTick38(this, t), campJoineryTick41(this, t), campOutingTick39(this, t), campRaftTick43(this, t), campSlobodaTick42(this, t), campBenchTick41(this, t), campInnTick44(this, t), campWharfTick43(this, t), campFairTick42(this, t), campMarketTick40(this, t), this.stepQuests(), this.bagFull() ? (this.fullWarned || this.events.push({ type: "bagFull" }), this.fullWarned = !0) : this.fullWarned = !1;
  }
  stepUnlocks() {
    for (let t of B.builds) {
      let e = this.builds.get(t.id);
      e.state === "locked" && (t.id === "sawmill" && this.isBuilt("trail_birch") || (t.unlock === "firstSale" ? this.stats.firstSale >= 0 : t.unlock === "firstHare" ? this.stats.hunted > 0 : t.unlock === "firstShear" ? this.stats.sheared > 0 : t.unlock.startsWith("sold:") ? this.stats.sold >= +t.unlock.slice(5) : this.isBuilt(t.unlock))) && (!t.minLevel || this.level >= t.minLevel) && (e.state = "holo");
    }
  }
  stepTrees(t) {
    for (let e of this.trees) {
      if (t >= 0 && e.state === "grown" && e.hitT === 0) continue;
      let i = B.trees[e.kind];
      if (e.hitT = Math.max(0, e.hitT - t), e.state === "falling") {
        if (e.t += t, e.t >= i.fallSec) {
          let n = `log_${e.kind}`;
          e.state = "stump", e.t = 0, this.stats.treesCut++;
          let s = e.by ? this.workers.list.find((l) => l.id === e.by) : void 0, o = !!e.golden, r = o ? B.golden.logs : i.logs;
          if (!(e.by === -38 || e.zone === "concession40"))
            if (o && this.goldenFelled(e), s) for (let l = 0; l < r; l++) s.pending.push({ t: this.time + l * i.logGap, item: n, x: e.x + e.fallX * 1.2, z: e.z + e.fallZ * 1.2 });
            else {
              this.stats.heroTrees++;
              let l = r;
              this.bonus.bonusLogEvery > 0 && ++this.treesSinceBonus >= this.bonus.bonusLogEvery && (this.treesSinceBonus = 0, l++), l = Math.min(l, Math.max(0, this.cap - this.bag.length - this.pending.length));
              for (let c = 0; c < l; c++) this.pending.push({ t: this.time + c * i.logGap, item: n, x: e.x + e.fallX * 1.2, z: e.z + e.fallZ * 1.2 });
            }
          this.events.push({ type: "fell", tree: e });
        }
      } else e.state === "stump" ? (e.t += t, e.t >= i.sproutDelay && (e.state = "growing", e.t = 0, this.events.push({ type: "sprout", tree: e }))) : e.state === "growing" && (e.t += t, e.t >= i.regrow && (e.state = "grown", e.hp = e.maxHp, e.t = 0));
    }
  }
  nearestTree(t, e, i = 1 / 0) {
    return campNearestTree179(this, t, e, i);
  }
  fellTree(t, e, i, n) {
    if (t.zone === "nursery48") {
      campNurseryFell48(this, t, e, i, n);
      return;
    }
    if (t.state !== "grown") return;
    if (!n) this.lastFelled = t;
    campShiftFall41(this, t, n), t.state = "falling", t.t = 0, t.hp = 0, t.by = n;
    let s = Math.hypot(t.x - e, t.z - i) || 1;
    t.fallX = (t.x - e) / s, t.fallZ = (t.z - i) / s, t.zone === "concession40" && campForestFell40(this, t, n);
  }
  stepAxe(t) {
    if (campAutoRifle(this, t)) return;
    let e = this.world.hero, i = this.up.hunt > 0 ? this.huntDef.radius : this.axeDef.radius, n = this.forestLine38?.concession40?.open && campForestInside40(e.x, e.z) ? campForestCount40(this.forestLine38.concession40.hand) > 17 : this.bag.length + this.pending.length >= this.cap, s = this.heroLocked() || !!this.bookLook37, o = s || this.peaceful ? null : this.beasts.nearest(e.x, e.z, i + 0.4, (M) => M.aggro || M.kind === "wolf" || !n), r = n || o || s || this.peaceful ? null : this.hares.nearest(e.x, e.z, i + 0.1), l = B.animals.mouflon, c = n || r || o || s ? null : this.mouflons.nearestWoolly(e.x, e.z, l.shearR + l.radius);
    c && this.shearWas !== c && this.events.push({ type: "shearStart", mouflon: c }), this.shearWas = c, this.shearing = c, c && this.mouflons.shearStep(c, t) && this.onSheared(c);
    let h = n || r || c || o || s || this.up.pick === 0 ? null : this.nearestRock(e.x, e.z, this.pickDef.radius), d = n || r || c || o || h || s ? null : campNurseryAxeTree48(this, this.nearestTree(e.x, e.z, this.axeDef.radius), e.x, e.z, this.axeDef.radius);
    this.axe.target = d, this.axe.hare = r, this.axe.beast = o, this.axe.rock = h, this.axe.active = !!d || !!r || !!o || !!h, this.axe.show = this.axe.active ? Math.min(1, this.axe.show + t / 0.15) : Math.max(0, this.axe.show - t / B.axeHideSec);
    let u = h ? { hitsPerSec: this.pickDef.hitsPerSec, n: 1, dps: this.pickDef.dmg * this.pickDef.hitsPerSec } : (r || o) && this.up.hunt > 0 ? this.huntDef : this.axeDef, A = u.hitsPerSec / u.n * (d && this.campJournal?.trade === "axe" ? 1.25 : 1), p = this.axe.angle, g = A * Rs * t;
    this.axe.angle = ar(p + g);
    let m = o ?? r ?? h ?? d;
    if (!m) return;
    let f = Math.atan2(m.x - e.x, m.z - e.z), x = !1;
    for (let M = 0; M < u.n; M++) ar(f - ar(p + M / u.n * Rs)) <= g && (x = !0);
    if (this.up.hunt > 0 && this.huntDef.ranged && (r || o) && (x = this.axe.angle < p), o) {
      let M = this.up.hunt > 0 ? this.huntDef : null, b = M ? M.dps : this.axeDef.dps, V = this.beasts.damage(o, b * this.bonus.animalDmg * t, !0, e.x, e.z, x && o.state !== "charge" ? 0.15 * (M ? M.knockK : 1) : 0);
      x && this.events.push({ type: "beastHit", beast: o, weapon: this.weapon() }), V && this.onBeastDown(o, 0);
      return;
    }
    if (r) {
      let M = this.up.hunt > 0 ? this.huntDef : null, b = M ? M.dps : this.axeDef.dps;
      r.hp -= b * this.bonus.animalDmg * t, x && (this.hares.knock(r, e.x, e.z, M ? M.knockK : 1), this.events.push({ type: "hareHit", hare: r }), M && this.events.push({ type: "clubHit", hare: r })), r.hp <= 0 && this.catchHare(r);
      return;
    }
    if (h) {
      h.hp -= u.dps * t, x && (h.hitT = 0.18, this.events.push({ type: "rockHit", rock: h })), h.hp <= 0 && this.breakRock(h, 0);
      return;
    }
    !d || d.state !== "grown" || (d.hp -= u.dps * u.n * this.bonus.treeDmg * t * (this.campJournal?.trade === "axe" ? 1.25 : 1), this.stats.firstHit < 0 && (this.stats.firstHit = this.time), x && (d.hitT = 0.18, this.events.push({ type: "hit", tree: d, dmg: u.dps / u.hitsPerSec * this.bonus.treeDmg })), d.hp <= 0 && this.fellTree(d, e.x, e.z, 0));
  }
  stepHares(t) {
    let e = this.stats.builds.find((n) => n.id === B.animals.unlock);
    this.isBuilt(B.animals.unlock) && (!e || this.time - e.t >= B.animals.unlockDelay) && this.hares.start();
    let i = this.world.hero;
    for (let n of this.hares.step(t, i.x, i.z, this.world.obstacles)) this.events.push({ type: "hareSpawn", hare: n });
  }
  catchHare(t) {
    if (this.rifleHunt?.level) {
      this.hares.kill(t), campRifleCollect(this, "hare", t, !0);
      return;
    }
    let e = B.animals.hare, i = B.animals, n = this.bonus.doubleLootChance > 0 && this.rng.next() < this.bonus.doubleLootChance, s = [];
    for (let r = 0; r < e.meat * (n ? 2 : 1); r++) s.push("meat");
    if (this.isBuilt(i.furNeeds)) for (let r = 0; r < i.hareFur * (n ? 2 : 1); r++) s.push("fur");
    let o = Math.min(s.length, Math.max(0, this.cap - this.bag.length - this.pending.length));
    this.hares.kill(t), this.stats.hunted++, this.stats.firstHare < 0 && (this.stats.firstHare = this.time), this.stats.lastProgress = Math.max(this.stats.lastProgress, this.time);
    for (let r = o; r < s.length; r++) campLootGround52(this, s[r], t.x, t.z, "hare");
    for (let r = 0; r < o; r++) this.pending.push({ t: this.time + 0.25 + r * 0.1, item: s[r], x: t.x, z: t.z, quarry: "hare" });
    this.events.push({ type: "hareCaught", hare: t, n: o, double: n });
  }
  stepMouflons(t) {
    let e = B.animals.mouflon, i = this.stats.builds.find((o) => o.id === e.unlock);
    if (this.isBuilt("trail_birch") && this.isBuilt(e.unlock) && (!i || this.time - i.t >= e.unlockDelay)) for (let o of this.mouflons.start()) this.events.push({ type: "mouflonSpawn", mouflon: o });
    let n = this.world.hero, s = /* @__PURE__ */ new Set();
    for (let o of this.workers.list) o.job?.type === "mouflon" && o.state === "job" && s.add(o.job.mouflon);
    for (let o of this.mouflons.step(t, n.x, n.z, this.world.obstacles, this.shearing, s)) this.events.push({ type: "woolGrown", mouflon: o });
  }
  onSheared(t) {
    let e = B.animals.mouflon, i = Math.min(e.wool, Math.max(0, this.cap - this.bag.length - this.pending.length));
    this.stats.sheared++, this.stats.firstShear < 0 && (this.stats.firstShear = this.time), this.stats.lastProgress = Math.max(this.stats.lastProgress, this.time);
    for (let n = i; n < e.wool; n++) campLootGround52(this, "wool", t.x, t.z);
    for (let n = 0; n < i; n++) this.pending.push({ t: this.time + 0.15 + n * 0.1, item: "wool", x: t.x, z: t.z });
    this.events.push({ type: "sheared", mouflon: t, n: i });
  }
  stepPending() {
    for (let t = 0; t < this.pending.length; t++) {
      let e = this.pending[t];
      e.t > this.time || (this.pending.splice(t--, 1), campLootCanCarry52(this, e.item) && this.bag.length < this.cap ? (this.bag.push(e.item), this.events.push({ type: "toBag", item: e.item, x: e.x, y: 1.2, z: e.z, slot: this.bag.length - 1 })) : campLootGround52(this, e.item, e.x, e.z, e.quarry));
    }
  }
  onPad(t, e = B.pads.margin) {
    let i = this.world.hero, n = t.spot;
    return Math.abs(i.x - n.x) <= n.hw + e && Math.abs(i.z - n.z) <= n.hd + e;
  }
  planksNeeded() {
    let t = 0;
    for (let e of this.visibleHolos()) for (let [i, n] of Object.entries(this.remaining(e.id).items)) i.startsWith("plank") && (t += n);
    return t - this.bag.filter((e) => e.startsWith("plank")).length;
  }
  plankWanted(t) {
    for (let e of this.visibleHolos()) for (let [i, n] of Object.entries(this.remaining(e.id).items)) if (n > 0 && ji(i, t) && this.bagCount(i) < n) return !0;
    return !1;
  }
  itemWanted(t) {
    if (this.isBuilt("sawmill") && estatePlayerNeed(this, t) || this.plankWanted(t)) return !0;
    let e = this.merchant;
    if (e.state === "wait" && e.item === t && this.bagCount(t) < e.need - e.got) return !0;
    for (let i of this.upgradeNeeds()) if (i.item === t && this.bagCount(t) < i.n) return !0;
    return !1;
  }
  upgradeNeeds() {
    let t = [];
    if (!this.isBuilt("workbench")) return t;
    for (let e of ["axe", "bag", "hunt", "pick", "armor"]) {
      let i = this.offer(e);
      if (!(i.max || !this.upgradeOpen(e) || this.coins < i.price * B.guide.plankPrepK)) for (let [n, s] of Object.entries(i.items)) t.push({ kind: e, item: n, n: s });
    }
    return t;
  }
  stepPads(t) {
    for (let e of this.pads.values()) {
      if (!e.built) continue;
      let i = this.padT.get(e.spot.id) ?? { t: 0, gap: 0 };
      if (this.padT.set(e.spot.id, i), this.passenger39?.aboard || !this.onPad(e)) {
        campMarketClearShelf57(this, e), i.t = 0, e.full = !1;
        continue;
      }
      if (i.t += t, !(i.t < B.pads.standDelay)) for (i.gap -= t; i.gap <= 0 && (i.gap += B.pads.unloadGap, !campMarketStepShelf57(this, e)); ) {
        if (e.spot.out || e.spot.trap) {
          let o = this.bagFull() ? -1 : campOutputSlot57(this, e);
          if (o >= 0) {
            let [r] = e.stock.splice(o, 1);
            this.bag.push(r), this.events.push({ type: "padToBag", item: r, pad: e.spot.id, fromSlot: o, slot: this.bag.length - 1 });
            continue;
          }
          i.gap = Math.max(i.gap, 1e-4);
          break;
        }
        let n = -1;
        for (let o = this.bag.length - 1; o >= 0; o--) if (e.spot.accepts.includes(this.bag[o]) && this.padRoom(e, this.bag[o]) && !campOrderKeeps(this, e, this.bag[o])) {
          n = o;
          break;
        }
        if (n < 0 && e.spot.id === "pad_wood" && this.timberDepot38?.boards) {
          let slot = this.bag.findIndex((id2) => campWoodKinds38.includes(id2) && campRiverBagSpare(this, id2));
          if (slot >= 0 && campDepotReceive38(this, this.bag[slot], 1)) {
            let [item] = this.bag.splice(slot, 1);
            this.stats.unloads++, this.events.push({ type: "toPad", item, pad: "pad_wood", fromSlot: slot, slot: 0 });
            continue;
          }
        }
        if (n < 0 && e.stock.length >= e.cap) {
          e.full = !0, i.gap = Math.max(i.gap, 1e-4);
          break;
        }
        if (n < 0) {
          i.gap = Math.max(i.gap, 1e-4);
          break;
        }
        let [s] = this.bag.splice(n, 1);
        e.stock.push(s), e.spot.sale && this.itemSeen[s] === void 0 && (this.itemSeen[s] = this.time), this.stats.unloads++, this.events.push({ type: "toPad", item: s, pad: e.spot.id, fromSlot: n, slot: e.stock.length - 1 });
      }
    }
  }
  stepHolos(t) {
    let e = this.world.hero;
    campSignVisit158(this, e);
    for (let i of B.builds) {
      let n = this.builds.get(i.id), s = Oe[i.id], o = !this.passenger39?.aboard && De(e.x, e.z, s.x, s.z) <= s.r;
      if (n.state === "building") {
        n.timer += t * (o ? B.holo.helpK : 1), n.timer >= i.buildSec && this.finishBuild(n);
        continue;
      }
      if (n.state !== "holo" || !this.visibleHolos().includes(n)) continue;
      if (campIsSignSite158(i.id) && i.id !== this.signVisit158) {
        n.standT = 0, n.acc = 0;
        continue;
      }
      if (this.walkingToPoint || this.journeyWalk && this.journeyWalk.site !== n.id) {
        n.standT = 0, n.acc = 0;
        continue;
      }
      if (!o) {
        n.standT = 0, n.acc = 0;
        continue;
      }
      if (n.standT += t, n.standT < B.holo.standDelay) continue;
      let r = this.remaining(i.id);
      if (r.coins > 0 && this.coins > 0) {
        n.acc += Math.max(B.holo.coinRate, i.coins / B.holo.payMaxSec) * t;
        let c = Math.min(Math.floor(n.acc), r.coins, this.coins);
        c > 0 && (n.acc -= c, n.paidCoins += c, this.coins -= c, this.events.push({ type: "toHolo", build: i.id, coins: c }));
      }
      if (n.itemT -= t, n.itemT <= 0) {
        n.itemT = B.holo.itemGap;
        for (let [key, amount] of Object.entries(r.items)) {
          if (amount <= 0) continue;
          let paid = key === "plank" || campWoodKinds38.includes(key) ? campPlankSiteTake59(this, key) : CampStock.take(this, key);
          if (paid) {
            n.paidItems[key] = (n.paidItems[key] || 0) + 1, this.events.push({ type: "toHolo", build: i.id, coins: 0, item: paid.item, fromSlot: paid.slot, fromPad: paid.pad });
            break;
          }
        }
      }
      let l = this.remaining(i.id);
      l.coins === 0 && Object.values(l.items).every((c) => c === 0) && (n.state = "building", n.timer = 0, this.events.push({ type: "paid", build: i.id }));
    }
  }
  finishBuild(t) {
    t.id === "hut" && campShiftWorks41(this) && this.firstShift41.delivered < this.firstShift41.orders * campShiftUnit41 && (this.firstShift41.finishingHut54 = !0), t.state = "done";
    let e = this.buildDef(t.id);
    this.applyBuilt(t.id), Lo.some((i) => i.need === t.id) && this.events.push({ type: "areaOpen", area: t.id }), this.stats.builds.push({ id: t.id, t: this.time }), this.stats.lastProgress = this.time, this.stats.firstBuild < 0 && (this.stats.firstBuild = this.time), this.addXp(e.xp), this.events.push({ type: "built", build: t.id });
  }
  applyBuilt(t) {
    for (let e of Oe[t]?.obst ?? []) this.world.addObstacle(e);
    this.world.openAreasFor(t);
    for (let e of this.pads.values()) e.spot.build && (e.built = this.isBuilt(e.spot.build) && (!e.spot.area || this.world.areas.some((i) => i.id === e.spot.area)));
    t === "gate_oak" && this.beasts.start("boar"), t === "gate_spruce" && (this.beasts.start("deer"), this.beasts.start("wolf")), this.refreshCaps();
  }
  addXp(t) {
    this.xp += t;
    let e = this.level;
    B.campLevels.forEach((i, n) => {
      this.xp >= i && (e = Math.max(e, n + 1));
    }), e !== this.level && (this.level = e, this.events.push({ type: "level", lvl: e }));
  }
  heroLocked() {
    return this.stunT > 0 || !!this.uf || !!this.passenger39?.aboard;
  }
  stepHero(t) {
    let e = this.world.hero, i = B.hearts;
    if (this.stunT = Math.max(0, this.stunT - t), this.uf) {
      if (this.uf.t += t, this.uf.t >= i.ufSitSec) {
        let n = Math.min(1, (this.uf.t - i.ufSitSec) / i.ufCarrySec);
        e.x = this.uf.fx + (gt.heroStart.x - this.uf.fx) * n, e.z = this.uf.fz + (gt.heroStart.z - this.uf.fz) * n, e.vx = e.vz = 0;
      }
      this.uf.t >= i.ufSitSec + i.ufCarrySec && (this.uf = null, this.hearts = this.maxHearts, this.calmT = 99, this.events.push({ type: "ufEnd" }));
      return;
    }
    if (this.hearts >= this.maxHearts) {
      this.regenT = 0;
      return;
    }
    if (De(e.x, e.z, gt.campfire.x, gt.campfire.z) <= i.campfireR) {
      this.hearts = this.maxHearts, this.events.push({ type: "heart", hearts: this.hearts });
      return;
    }
    this.calmT += t, !(this.calmT < i.calmSec) && (this.regenT += t, this.regenT >= i.regenSec && (this.regenT = 0, this.hearts++, this.events.push({ type: "heart", hearts: this.hearts })));
  }
  dropTop(t, e, i, n, s) {
    let o = 0;
    for (; o < t && this.bag.length; o++) {
      let r = this.bag.pop(), l = this.rng.next() * Rs, c = 0.5 + this.rng.next() * 0.9, [h, d] = this.world.clamp(e + Math.cos(l) * c, i + Math.sin(l) * c, 0.2);
      this.drops.push({ id: this.nextDropId++, item: r, x: h, z: d, life: n, from: s });
    }
    return o;
  }
  heroHit(t) {
    if (this.uf || this.peaceful || this.passenger39?.aboard) return;
    let e = this.world.hero, i = t.kind === "wolf" ? B.animals.wolf : B.animals.boar;
    this.hearts = Math.max(0, this.hearts - 1), this.calmT = 0, this.regenT = 0, this.stats.heroHits++;
    let n = this.armorDef.stunK;
    this.stunT = i.stunSec * n;
    let s = Math.hypot(t.cx, t.cz) || 1;
    [e.x, e.z] = this.world.clamp(e.x + t.cx / s * i.knockback * n, e.z + t.cz / s * i.knockback * n), e.vx = e.vz = 0;
    let o = t.kind === "boar" ? this.dropTop(B.animals.boar.dropTop, e.x, e.z, B.animals.boar.dropLife, "boar") : 0;
    this.events.push({ type: "heroHit", by: t.kind, hearts: this.hearts, dropped: o }), this.hearts <= 0 ? this.startUf() : campKitchenEat(this);
  }
  startUf() {
    let t = this.world.hero, e = B.hearts;
    for (let s of this.pending) this.bag.push(s.item);
    this.pending = [];
    let i = Math.floor(this.bag.length * e.ufLossK), n = this.dropTop(i, t.x, t.z, e.ufDropLife, "uf");
    this.uf = { t: 0, fx: t.x, fz: t.z }, this.stunT = 0, this.stats.ufs++, this.stats.ufLost += n, this.events.push({ type: "uf", dropped: n });
  }
  stepBeasts(t) {
    let e = this.world.hero;
    for (let i of this.beasts.step(t, e.x, e.z, !this.uf && !this.passenger39?.aboard, this.peaceful, this.world.obstacles)) i.type === "spawn" ? this.events.push({ type: "beastSpawn", beast: i.b }) : i.type === "warn" ? this.events.push({ type: "beastWarn", beast: i.b }) : i.type === "strike" && this.heroHit(i.b);
    for (let i of this.beasts.list) i.alive && i.state !== "runaway" && ([i.x, i.z] = this.world.clamp(i.x, i.z, 0.3));
  }
  onBeastDown(t, e) {
    if (!e && this.rifleHunt?.level) {
      campRifleCollect(this, t.kind, t, !0);
      return;
    }
    let i = B.animals;
    if (this.stats.lastProgress = Math.max(this.stats.lastProgress, this.time), t.kind === "wolf") {
      let l = i.wolf, c = this.rng.next() < l.toothChance;
      this.coins += l.coins, this.stats.wolves++, c && this.stats.wolfTeeth++, this.events.push({ type: "wolfFlee", beast: t, coins: l.coins, tooth: c });
      return;
    }
    let n = [], s = e === 0 && this.bonus.doubleLootChance > 0 && this.rng.next() < this.bonus.doubleLootChance, o = !1;
    if (t.kind === "boar") {
      let l = i.boar;
      for (let c = 0; c < l.meat; c++) n.push("meat");
      if (this.isBuilt(i.furNeeds)) for (let c = 0; c < l.hide; c++) n.push("hide");
      o = this.rng.next() < l.tuskChance, this.stats.boars++, o && this.stats.tusks++;
    } else {
      let l = i.deer;
      for (let c = 0; c < l.meat; c++) n.push("meat");
      for (let c = 0; c < l.hide; c++) n.push("hide");
      for (let c = 0; c < l.antler; c++) n.push("antler");
      this.stats.deer++;
    }
    if (s && n.push(...n), e) {
      let l = this.workers.list.find((c) => c.id === e);
      if (l) for (let c = 0; c < n.length; c++) campLootPending52(this, l, { t: this.time + 0.25 + c * 0.1, item: n[c], x: t.x, z: t.z, quarry: t.kind });
      this.events.push({ type: "beastDown", beast: t, n: n.length, double: !1, tusk: o });
      return;
    }
    let r = Math.min(n.length, Math.max(0, this.cap - this.bag.length - this.pending.length));
    for (let l = r; l < n.length; l++) campLootGround52(this, n[l], t.x, t.z, t.kind);
    for (let l = 0; l < r; l++) this.pending.push({ t: this.time + 0.25 + l * 0.1, item: n[l], x: t.x, z: t.z, quarry: t.kind });
    this.events.push({ type: "beastDown", beast: t, n: r, double: s, tusk: o });
  }
  pickDrop(d,i,dog=false) {
    if(this.drops[i]!==d || d.life<=0 || this.uf || this.passenger39?.aboard || this.dropT>0 ||
       this.bag.length+this.pending.length>=this.cap || !campLootCanCarry52(this,d.item) || campHoldHuntSlot35(this,d)) return false;
    this.drops.splice(i,1);
    this.bag.push(d.item);
    this.dropT=B.drops.flyGap;this.stats.dropsPicked++;
    this.events.push({type:"dropPick",drop:d,slot:this.bag.length-1,dog});
    return true;
  }
  stepDrops(t) {
    let e = this.world.hero;
    this.dropT = Math.max(0, this.dropT - t);
    for (let i = 0; i < this.drops.length; i++) {
      let n = this.drops[i];
      if (n.life -= t, n.life <= 0) {
        this.drops.splice(i--, 1), this.stats.dropsLost++, this.events.push({ type: "dropGone", drop: n });
        continue;
      }
      if(this.uf || this.passenger39?.aboard || this.dropT>0 || this.bag.length+this.pending.length>=this.cap) continue;
      const radius=n.from==="hunt" && this.heroKind==="goblin" && this.trailCareer?.gear.raven===3 ? Math.max(B.drops.pickR,2.85) : B.drops.pickR;
      if(n!==this.iskra?.guide.carried && De(e.x,e.z,n.x,n.z)<=radius && this.pickDrop(n,i)) i--;
    }
  }
  berriesOpen() {
    return this.isBuilt(B.berries.need) && this.world.areas.some((t) => t.id === "oak");
  }
  stepBerries(t) {
    if (!this.berriesOpen()) return;
    let e = B.berries, i = this.world.hero;
    this.berryT = Math.max(0, this.berryT - t);
    for (let n of this.bushes) n.berries < e.perBush && (n.t += t, n.t >= e.regrow && (n.berries = e.perBush, n.t = 0)), !(this.uf || this.passenger39?.aboard || this.berryT > 0 || n.berries <= 0 || this.bag.length + this.pending.length >= this.cap) && De(i.x, i.z, n.x, n.z) <= e.pickR + n.r && campLootCanCarry52(this, "berry") && (n.berries--, this.bag.push("berry"), this.berryT = e.gap, this.stats.berries++, this.stats.lastProgress = Math.max(this.stats.lastProgress, this.time), this.itemSeen.berry === void 0 && (this.itemSeen.berry = this.time), this.events.push({ type: "berry", bush: n, slot: this.bag.length - 1 }));
  }
  pickBush(t, e) {
    let i = Math.min(e, t.berries);
    return t.berries -= i, this.stats.berries += i, i;
  }
  nearestRock(t, e, i = 1 / 0) {
    let n = null, s = i;
    for (let o of this.rocks) {
      if (o.state !== "full" || !this.world.areas.some((l) => l.id === "spruce")) continue;
      let r = De(t, e, o.x, o.z) - o.r;
      r < s && (s = r, n = o);
    }
    return n;
  }
  breakRock(t, e) {
    t.state = "empty", t.t = 0, t.hp = 0;
    let i = B.rocks.ore;
    this.stats.ore += i, this.stats.lastProgress = Math.max(this.stats.lastProgress, this.time);
    let n = e ? this.workers.list.find((o) => o.id === e) : void 0;
    if (n) {
      for (let o = 0; o < i; o++) campLootPending52(this, n, { t: this.time + 0.2 + o * 0.1, item: "ore", x: t.x, z: t.z });
      this.events.push({ type: "rockBroken", rock: t, n: i });
      return;
    }
    let s = Math.min(i, Math.max(0, this.cap - this.bag.length - this.pending.length));
    for (let o = s; o < i; o++) campLootGround52(this, "ore", t.x, t.z);
    for (let o = 0; o < s; o++) this.pending.push({ t: this.time + 0.2 + o * 0.1, item: "ore", x: t.x, z: t.z });
    this.events.push({ type: "rockBroken", rock: t, n: s });
  }
  stepRocks(t) {
    for (let e of this.rocks) e.hitT = Math.max(0, e.hitT - t), e.state === "empty" && (e.t += t, e.t >= B.rocks.regrow && (e.state = "full", e.hp = e.maxHp, e.t = 0, this.events.push({ type: "rockBack", rock: e })));
  }
  stepTraps(t) {
    let e = B.traps;
    for (let i of this.pads.values()) {
      if (!i.spot.trap || !i.built) continue;
      let n = (this.trapT[i.spot.id] ?? 0) + t;
      if (n < e.sec) {
        this.trapT[i.spot.id] = n;
        continue;
      }
      this.trapT[i.spot.id] = 0;
      let s = this.rng.next() < e.hideChance, o = s ? "hide" : "meat", r = s ? e.hide : e.meat;
      if (!(i.stock.length + r > i.cap)) {
        for (let l = 0; l < r; l++) i.stock.push(o);
        this.stats.trapCatches++, this.events.push({ type: "trapCatch", pad: i.spot.id, item: o, n: r });
      }
    }
  }
  factorySec(t) {
    let e = B.factories[t];
    return e.sec * e.lvlSpeedK ** Math.max(0, this.bLevel(t) - 1);
  }
  factoryMissing(t) {
    let e = B.factories[t];
    if (!e || !this.isBuilt(t)) return "";
    for (let [i, n] of e.ins) if (this.pads.get(i).stock.length < n) return i;
    return "";
  }
  factoryWorking(t) {
    let e = B.factories[t];
    if (!e || !this.isBuilt(t)) return !1;
    let i = this.pads.get(e.out);
    return this.factoryMissing(t) === "" && i.stock.length < i.cap;
  }
  factoryProgress(t) {
    return (this.factoryT[t] ?? 0) / this.factorySec(t);
  }
  stepFactories(t) {
    for (let [e, i] of Object.entries(B.factories)) {
      if (!this.factoryWorking(e)) {
        this.factoryT[e] = 0;
        continue;
      }
      let n = (this.factoryT[e] ?? 0) + t;
      if (n < this.factorySec(e)) {
        this.factoryT[e] = n;
        continue;
      }
      this.factoryT[e] = 0;
      for (let [o, r] of i.ins) for (let l = 0; l < r; l++) this.pads.get(o).stock.pop();
      let s = i.item;
      this.pads.get(i.out).stock.push(s), this.itemSeen[s] === void 0 && (this.itemSeen[s] = this.time), this.stats.crafted[s] = (this.stats.crafted[s] ?? 0) + 1, this.events.push({ type: "craft", id: e, item: s });
    }
  }
  onMerchant() {
    let t = this.world.hero, e = qs;
    return Math.abs(t.x - e.x) <= e.hw + B.pads.margin && Math.abs(t.z - e.z) <= e.hd + B.pads.margin;
  }
  stepMerchant(t) {
    let e = this.merchant, i = B.merchant;
    if (e.state === "none") {
      if (this.time < e.nextAt) return;
      let n = Object.keys(this.itemSeen).filter((l) => is(l) && (B.prices[l] ?? 0) > 0);
      if (!n.length) {
        e.nextAt = this.time + 30;
        return;
      }
      let s = n[this.rng.int(0, n.length - 1)], o = B.prices[s], r = (i.qty.find(([l]) => o <= l) ?? i.qty[i.qty.length - 1])[1];
      Object.assign(e, { state: "wait", item: s, need: r, got: 0, left: i.timeSec, reward: Math.round(r * o * i.rewardK), gems: i.gems }), this.events.push({ type: "merchantArrive", order: e });
      return;
    }
    if (e.left -= t, this.onMerchant() && e.item) {
      for (this.merchT -= t; this.merchT <= 0; ) {
        this.merchT += B.pads.unloadGap;
        let n = this.bag.lastIndexOf(e.item);
        if (n < 0 || e.got >= e.need) break;
        this.bag.splice(n, 1), e.got++, this.events.push({ type: "toMerchant", item: e.item, fromSlot: n, got: e.got });
      }
      this.merchT > 0 && this.bag.lastIndexOf(e.item) < 0 && (this.merchT = Math.max(this.merchT, 0));
    } else this.merchT = B.pads.standDelay;
    e.got >= e.need ? (this.coins += e.reward, this.gems += e.gems, this.stats.gemsEarned += e.gems, this.stats.earned += e.reward, this.stats.soldBy[e.item] = (this.stats.soldBy[e.item] ?? 0) + e.need, this.stats.merchantsDone++, this.stats.lastProgress = this.time, this.events.push({ type: "merchantDone", coins: e.reward, gems: e.gems }), this.merchantReset(!1)) : e.left <= 0 && (this.stats.merchantsMissed++, this.merchantReset(!1));
  }
  merchantReset(t) {
    let e = this.merchant, i = B.merchant, n = 0;
    e.got < e.need && e.got > 0 && e.item && (n = e.got * (B.prices[e.item] ?? 0), this.coins += n, this.stats.earned += n), e.got < e.need && this.events.push({ type: "merchantLeave", paid: n, declined: t }), Object.assign(e, { state: "none", item: null, need: 0, got: 0, left: 0, reward: 0, gems: 0, nextAt: this.time + (t ? 60 : i.gapMin + this.rng.next() * (i.gapMax - i.gapMin)) });
  }
  merchantDecline() {
    return this.merchant.state !== "wait" ? !1 : (this.stats.merchantsDeclined++, this.merchantReset(!0), !0);
  }
  stepGolden(t) {
    let e = this.golden, i = B.golden;
    if (e.id) {
      let r = this.trees.find((l) => l.id === e.id);
      if (r.state !== "grown" && r.state !== "falling" || r.state === "falling") return;
      e.left -= t, e.left <= 0 && (this.unGold(r), this.events.push({ type: "goldenGone", tree: r }), e.id = null, e.nextAt = this.time + i.every);
      return;
    }
    if (this.time < e.nextAt) return;
    let n = this.world.hero, s = this.trees.filter((r) => r.zone !== "concession40" && r.state === "grown" && this.treeOpen(r) && r.hp >= r.maxHp && De(r.x, r.z, n.x, n.z) > 6);
    if (!s.length) {
      e.nextAt = this.time + 30;
      return;
    }
    let o = s[this.rng.int(0, s.length - 1)];
    o.golden = !0, o.maxHp = B.trees[o.kind].hp * i.hpK, o.hp = o.maxHp, e.id = o.id, e.left = i.life, this.events.push({ type: "goldenSpawn", tree: o });
  }
  unGold(t) {
    t.golden = !1, t.maxHp = B.trees[t.kind].hp, t.hp = Math.min(t.hp, t.maxHp);
  }
  goldenFelled(t) {
    let e = B.golden, i = this.rng.int(e.coinsMin, e.coinsMax);
    this.coins += i, this.stats.goldens++, this.unGold(t), this.golden.id = null, this.golden.nextAt = this.time + e.every, this.events.push({ type: "goldenFell", tree: t, coins: i });
  }
  stepWorkbench(t) {
    if (this.walkingToPoint) {
      this.wbRingT = 0, this.wbOpened = !1;
      return;
    }
    if (this.passenger39?.aboard || this.journeyWalk?.quarry === "rangerBoard" || !this.isBuilt("workbench")) return;
    let e = this.world.hero;
    De(e.x, e.z, Cn.x, Cn.z) <= Cn.r ? (this.wbRingT += t, this.wbRingT >= 0.35 && !this.wbOpened && (this.wbOpened = !0, this.events.push({ type: "openWorkbench" }))) : (this.wbRingT = 0, this.wbOpened = !1);
  }
  upgradeOpen(t) {
    if (campStarterChoice(this, t)) return !0;
    let e = B.upgradeUnlockLevel[t]?.[this.up[t] + 1];
    return e && !this.isBuilt(e) ? !1 : this.isBuilt(B.upgradeUnlock[t] ?? "workbench");
  }
  offer(t) {
    let offer = this.toolPrice(t);
    return campStarterChoice(this, t) && (offer.price = 0), offer;
  }
  toolPrice(t) {
    if (t === "axe") {
      let n = this.up.axe, s = B.axes[n + 1];
      return { lvl: n, max: !s, price: s?.price ?? 0, from: B.axes[n].dps, to: s?.dps ?? B.axes[n].dps, items: { ...s?.items ?? {} } };
    }
    if (t === "hunt") {
      let n = this.up.hunt, s = B.hunt[n + 1];
      return { lvl: n, max: !s, price: s?.price ?? 0, from: B.hunt[n].dps, to: s?.dps ?? B.hunt[n].dps, items: { ...s?.items ?? {} } };
    }
    if (t === "pick") {
      let n = this.up.pick, s = B.pick[n + 1], o = (r) => r.dmg * r.hitsPerSec;
      return { lvl: n, max: !s, price: s?.price ?? 0, from: o(B.pick[n]), to: o(s || B.pick[n]), items: { ...s?.items ?? {} } };
    }
    if (t === "armor") {
      let n = this.up.armor, s = B.armor[n + 1];
      return { lvl: n, max: !s, price: s?.price ?? 0, from: B.hearts.base + B.armor[n].hearts, to: B.hearts.base + (s ?? B.armor[n]).hearts, items: { ...s?.items ?? {} } };
    }
    if (t === "bag") {
      let n = this.up.bag, s = n + 1 >= B.bag.caps.length;
      return { lvl: n, max: s, price: s ? 0 : B.bag.prices[n + 1], from: B.bag.caps[n], to: B.bag.caps[Math.min(n + 1, B.bag.caps.length - 1)], items: { ...s ? {} : B.bag.items[n + 1] ?? {} } };
    }
    let e = this.up.boots, i = e + 1 >= B.hero.bootsSpeeds.length;
    return { lvl: e, max: i, price: i ? 0 : B.boots.prices[e + 1], from: B.hero.bootsSpeeds[e], to: B.hero.bootsSpeeds[Math.min(e + 1, B.hero.bootsSpeeds.length - 1)], items: {} };
  }
  buy(t) {
    let e = this.offer(t);
    if (e.max || this.coins < e.price || !this.isBuilt("workbench") || !this.upgradeOpen(t)) return !1;
    for (let [i, n] of Object.entries(e.items)) if (this.bagCount(i) < n) return !1;
    for (let [i, n] of Object.entries(e.items)) {
      let s = n;
      for (let o = this.bag.length - 1; o >= 0 && s > 0; o--) ji(i, this.bag[o]) && (this.bag.splice(o, 1), s--);
    }
    return this.coins -= e.price, this.up[t]++, t === "armor" && (this.hearts = Math.min(this.maxHearts, this.hearts + (B.armor[this.up.armor].hearts - B.armor[this.up.armor - 1].hearts))), this.stats.buys.push({ id: `${t}${this.up[t]}`, t: this.time }), this.stats.lastProgress = this.time, this.events.push({ type: "upgrade", kind: t, lvl: this.up[t] }), !0;
  }
  get sawSec() {
    let t = this.pads.get("saw_in");
    return this.sawSecFor(t.stock[this.sawPick().i]);
  }
  sawWant() {
    if (this.isBuilt("sawmill")) return estateSawWant(this);
    let t = /* @__PURE__ */ new Set();
    for (let i of this.visibleHolos()) for (let [n, s] of Object.entries(this.remaining(i.id).items)) s > 0 && ns[n] && t.add(ns[n]);
    let e = this.merchant;
    return e.state === "wait" && e.item && ns[e.item] && t.add(ns[e.item]), t;
  }
  padRoom(t, e) {
    return t.spot.id === "saw_in" && t.stock.length >= t.cap - this.sawKeepFree() && !this.sawWant().has(e) ? !1 : t.stock.length < t.cap;
  }
  sawPick() {
    let t = this.pads.get("saw_in").stock, e = this.sawWant(), lock = this.estateMill?.log;
    if (lock) {
      let i = t.lastIndexOf(lock);
      if (i >= 0) return { i, need: this.estateMill.priority || e.has(lock) };
    }
    if (e.size) {
      for (let i = t.length - 1; i >= 0; i--) if (e.has(t[i])) return { i, need: !0 };
    }
    return { i: t.length - 1, need: !1 };
  }
  sawSecFor(t) {
    return (B.sawmill.secBy[t ?? ""] ?? B.sawmill.sec) * B.sawmill.lvlSpeedK ** Math.max(0, this.bLevel("sawmill") - 1) / exportRate(this,"mill");
  }
  stepSawmill(t, online = false) {
    if (this.isBuilt("sawmill")) {
      // Only a player at the log inlet can assist. Offline production
      // uses the ordinary mill clock even if the hero was saved here.
      if (online && atMillFeed(this)) t *= 3;
      if (estateMillManaged(this)) {
        estateRunMill(this, t);
        return;
      }
      campMillRunEarly55(this, t);
    }
  }
  get sawProgress() {
    return this.sawT / (this.estateMill?.log ? this.sawSecFor(this.estateMill.log) : this.sawSec);
  }
  get lodgeSec() {
    return B.lodge.sec * B.lodge.lvlSpeedK ** Math.max(0, this.bLevel("lodge") - 1);
  }
  lodgeMissing() {
    return this.isBuilt("lodge") ? this.pads.get("lodge_meat").stock.length ? this.pads.get("lodge_log").stock.length ? "" : "log" : "meat" : "";
  }
  lodgeWorking() {
    return this.isBuilt("lodge") && this.lodgeMissing() === "" && this.pads.get("lodge_out").stock.length < this.pads.get("lodge_out").cap;
  }
  get lodgeProgress() {
    return this.lodgeT / this.lodgeSec;
  }
  stepLodge(t) {
    if (!this.lodgeWorking()) {
      this.lodgeT = 0;
      return;
    }
    this.lodgeT += t, this.lodgeT >= this.lodgeSec && (this.lodgeT = 0, this.pads.get("lodge_meat").stock.pop(), this.pads.get("lodge_log").stock.pop(), this.pads.get("lodge_out").stock.push("meat_smoked"), this.itemSeen.meat_smoked === void 0 && (this.itemSeen.meat_smoked = this.time), this.stats.smoked++, this.events.push({ type: "smoke" }));
  }
  get spinSec() {
    return B.spinning.sec * B.spinning.lvlSpeedK ** Math.max(0, this.bLevel("spinning") - 1);
  }
  spinWorking() {
    return this.isBuilt("spinning") && this.pads.get("spin_in").stock.length >= B.spinning.woolPer && this.pads.get("spin_out").stock.length < this.pads.get("spin_out").cap;
  }
  get spinProgress() {
    return this.spinT / this.spinSec;
  }
  stepSpinning(t) {
    if (!this.spinWorking()) {
      this.spinT = 0;
      return;
    }
    if (this.spinT += t, this.spinT >= this.spinSec) {
      this.spinT = 0;
      let e = this.pads.get("spin_in");
      for (let i = 0; i < B.spinning.woolPer; i++) e.stock.pop();
      this.pads.get("spin_out").stock.push("yarn"), this.itemSeen.yarn === void 0 && (this.itemSeen.yarn = this.time), this.stats.spun++, this.events.push({ type: "spin" });
    }
  }
  stepHut(t) {
    if (this.walkingToPoint) {
      this.hutRingT = 0, this.hutOpened = !1;
      return;
    }
    if (this.passenger39?.aboard || !this.isBuilt("hut")) return;
    let e = this.world.hero;
    De(e.x, e.z, ks.x, ks.z) <= ks.r ? (this.hutRingT += t, this.hutRingT >= 0.35 && !this.hutOpened && (this.hutOpened = !0, this.events.push({ type: "openHut" }))) : (this.hutRingT = 0, this.hutOpened = !1);
  }
  workerVal(t, e) {
    let i = B.workerUp[t]?.[e];
    if (!i) return;
    let n = this.workerUp[t]?.[e] ?? 0;
    return i.vals[Math.min(n, i.vals.length - 1)];
  }
  workerUpOpen(t) {
    return this.isBuilt("hut") && this.isBuilt(B.workerUp.unlock) && this.workers.wanted(t) > 0;
  }
  workerOffer(t, e) {
    let i = B.workerUp[t][e], n = this.workerUp[t][e] ?? 0, s = n + 1 >= i.vals.length;
    return { lvl: n, max: s, price: s ? 0 : Math.round(i.base * B.workerUp.priceK ** n), from: i.vals[n], to: i.vals[Math.min(n + 1, i.vals.length - 1)] };
  }
  workerBuy(t, e) {
    let i = this.workerOffer(t, e);
    return i.max || this.coins < i.price || !this.workerUpOpen(t) ? !1 : (this.coins -= i.price, this.workerUp[t][e] = i.lvl + 1, this.stats.buys.push({ id: `w_${t}_${e}${i.lvl + 1}`, t: this.time }), this.stats.lastProgress = this.time, this.events.push({ type: "workerUp", kind: t, stat: e, lvl: i.lvl + 1 }), !0);
  }
  workerOffers() {
    let t = [];
    for (let e of ["lumberjack", "porter", "cashier"]) if (this.workerUpOpen(e)) for (let i of Object.keys(B.workerUp[e])) t.push({ kind: e, stat: i, ...this.workerOffer(e, i) });
    return t;
  }
  sawWorking() {
    if (estateMillManaged(this)) {
      let cut = estateMillCut(this);
      return !!cut.log && estateMillHasRoom(this, cut.priority);
    }
    let t = this.pads.get("saw_in"), e = this.pads.get("saw_out");
    return this.isBuilt("sawmill") && t.stock.length > 0 && (e.stock.length < e.cap || e.stock.length < e.cap + B.sawmill.needOver && this.sawPick().need);
  }
  salePads() {
    return [...this.pads.values()].filter((t) => t.built && t.spot.sale);
  }
  stepCustomers(t, away = !1) {
    let e = B.customers, fair = !away && fairOpen(this);
    if (!away) {
      let i = this.salePads().filter((o) => o.stock.length > 0), n = /* @__PURE__ */ new Map();
      for (let o of this.customers) o.state === "walk" && o.after === "take" && n.set(o.pad, (n.get(o.pad) ?? 0) + o.n);
      let s = i.filter((o) => o.stock.length > (n.get(o.spot.id) ?? 0));
      s.length && this.customers.length < (e.maxByLevel[Math.min(this.level, e.maxByLevel.length - 1)] ?? e.max) ? (this.spawnT += fair ? 2 * t : t, (!this.firstCustomerDone ? this.spawnT >= 0.45 || s.some(p => p.stock.length >= e.firstWant) : this.spawnT >= this.custInterval) && this.time >= (this.cashRestockCheck45 || 0) && (this.spawnCustomer(s, n) ? (this.spawnT = 0, this.firstCustomerDone = !0) : this.cashRestockCheck45 = this.time + 0.5)) : this.spawnT = Math.min(this.spawnT, this.custInterval);
    }
    for (let o = 0; o < this.customers.length; o++) {
      let r = this.customers[o];
      if (r.moodT = Math.max(0, r.moodT - t), r.state === "walk" || r.state === "leave") {
        if (this.walk(r, fair ? 1.5 * t : t)) {
          if (r.state === "leave") {
            this.customers.splice(o--, 1);
            continue;
          }
          r.state = r.after, r.state === "queue" && (this.queue.push(r), r.queueT = 0);
        }
      } else if (r.state === "take") {
        r.moving = !1;
        let l = this.pads.get(r.pad);
        if (r.waitT += t, r.serveT -= t, r.serveT <= 0 && r.got.length < r.n) {
          r.serveT = e.takeGap;
          let h = campMarketSlot57(this, r, l);
          if (h < 0 && r.waitT >= 2 && campMarketReroute57(this, r)) continue;
          h >= 0 && (l.stock.splice(h, 1), r.got.push(r.want), !away && this.events.push({ type: "toCustomer", item: r.want, pad: r.pad, fromSlot: h, cust: r }));
        }
        let c = l.spot;
        if (r.rot = Math.atan2(c.x - r.x, c.z - r.z), r.got.length >= r.n || r.waitT > e.waitMax || r.got.length > 0 && r.waitT >= 2 && campMarketSlot57(this, r, l) < 0) if (r.got.length === 0) this.leave(r, "sad");
        else {
          r.mood = "", r.state = "walk", r.after = "queue";
          let h = this.queueSlot(this.queue.length + this.customers.filter((d) => d !== r && d.state === "walk" && d.after === "queue").length);
          r.path = [...this.viaFor(r.pad), ei.enter[2], h];
        }
        else r.waitT > 2 && r.got.length < r.n && (r.mood = "wait");
      } else if (r.state === "queue") {
        let l = this.queue.indexOf(r), [c, h] = this.queueSlot(l);
        r.queueT += t;
        let d = De(r.x, r.z, c, h);
        if (d > 0.05) {
          let u = Math.min(1, e.speed * t / d);
          r.x += (c - r.x) * u, r.z += (h - r.z) * u, r.rot = Math.atan2(c - r.x, h - r.z), r.moving = d > 0.1;
        } else r.moving = !1, r.rot = Math.atan2(gt.cashier.x - r.x, gt.cashier.z - r.z);
      }
    }
  }
  viaFor(t) {
    return Oc[t] ? Oc[t] : t === "saw_out" || t === "lodge_out" || t === "pad_fur" ? [ei.west] : t === "spin_out" ? [ei.east] : [ei.hub];
  }
  queueSlot(t) {
    let [e, i] = ei.queueFront, [n, s] = ei.queueDir, o = B.customers.queueGap, r = Math.min(t, 6) + Math.max(0, t - 6) * 0.35;
    return [e + n * o * r, i + s * o * r];
  }
  spawnCustomer(t, e) {
    let i = B.customers, n = [], fetchClaims = estateFetchClaims(this.workers);
    for (let A of t) {
      let p = /* @__PURE__ */ new Map();
      for (let g of A.stock) p.set(g, (p.get(g) ?? 0) + 1);
      for (let [g, m] of p) {
        let f = this.itemSeen[g], x = f !== void 0 && this.time - f < i.newItemSec ? 2 : 1, avail = campRetailAvailable51(this, A, g, fetchClaims);
        avail && n.push({ pad: A, item: g, avail, w: avail * x });
      }
    }
    let s = n.reduce((A, p) => A + p.w, 0);
    if (s <= 0) return;
    let o = this.rng.next() * s, r = n[0];
    for (let A of n) if ((o -= A.w) <= 0) {
      r = A;
      break;
    }
    const size = this.stats.sold===0 && this.nextCustId===1 ? i.firstWant : this.rng.int(i.wantMin, this.level>=5 ? i.wantMaxLvl5 : i.wantMax);
    const l = fairOpen(this) ? i.wantMaxLvl5 : size;
    let [c, h] = ei.spawn, d = r.pad.spot, u = { id: this.nextCustId++, model: this.rng.int(0, 1), variant: this.rng.int(0, 5), x: c, z: h, rot: 0, moving: !0, state: "walk", after: "take", path: [...ei.enter, ...this.viaFor(d.id), [d.sx, d.sz]], want: r.item, n: Math.min(l, r.avail), got: [], pad: d.id, waitT: 0, queueT: 0, serveT: 0, mood: "", moodT: 0 };
    // The opening basket takes the full lesson delivery when it is on
    // the shelf. After 450 ms also accept partial, single-log deliveries.
    if (!this.stats.sold && u.id === 1 && d.id === "pad_wood") {
      [u.x, u.z] = ei.hub;
      u.path = [[d.sx, d.sz]];
    }
    return this.customers.push(u), this.events.push({ type: "custSpawn", cust: u }), !0;
  }
  walk(t, e) {
    let i = B.customers.speed * e * (t.id === 1 && !this.stats.sold ? 1.32 : 1);
    for (; t.path.length && i > 0; ) {
      let [n, s] = t.path[0], o = De(t.x, t.z, n, s);
      o <= i ? (t.x = n, t.z = s, i -= o, t.path.shift()) : (t.x += (n - t.x) / o * i, t.z += (s - t.z) / o * i, t.rot = Math.atan2(n - t.x, s - t.z), i = 0);
    }
    return t.moving = t.path.length > 0, t.path.length === 0;
  }
  leave(t, e) {
    if (t.mood = e, t.moodT = 2.5, t.state = "leave", t.outing51) {
      t.path = [], t.moving = !1;
      return;
    }
    let i = [...ei.enter].reverse();
    t.path = [...this.viaFor(t.pad), ...i, ei.spawn], e === "happy" && (t.path = [[t.x + 1.2, t.z + 0.8], ei.enter[0], ei.spawn]);
  }
  playerAtCashier() {
    let t = this.world.hero, [e, i] = ei.playerRing;
    return De(t.x, t.z, e, i) <= B.cashier.ringR;
  }
  serveT = 0;
  serveSec() {
    let t = this.playerAtCashier();
    if (this.isBuilt("cashier_hire")) {
      let e = this.workers.stat("cashier", "sec");
      return t ? Math.min(e, B.workers.cashier.withPlayerSec) : e;
    }
    return t ? B.cashier.playerSec : B.cashier.selfSec;
  }
  get serveProgress() {
    return Math.min(1, this.serveT / this.serveSec());
  }
  stepCashier(t) {
    let e = B.cashier;
    campTillServe51(this, t);
    if (this.cashDispatch45?.fair > 0) this.cashDispatch45.fair = Math.max(0, this.cashDispatch45.fair - t);
    let n = this.world.hero;
    if (this.table > 0 && De(n.x, n.z, gt.cashier.x, gt.cashier.z) <= e.collectR + 0.9) {
      const rate = e.collectRate * (this.isBuilt("gate_oak") ? e.collectRateM3K : 1);
      this.collectAcc += collectionRate(rate, this.table) * t;
      let s = Math.min(this.table, Math.floor(this.collectAcc));
      s > 0 && (this.collectAcc -= s, this.table -= s, this.coins += s, campCashLearn45(this), this.events.push({ type: "collect", n: s }));
    } else this.collectAcc = Math.min(this.collectAcc, 1);
    campCashTransfer45(this, t);
  }
  setDay(t, e) {
    this.day = t, this.quests.resetAt = e ?? null;
  }
  questsOpen() {
    return this.time >= B.quests.unlockAt;
  }
  questStat(t) {
    let e = this.stats;
    switch (t) {
      case "chop":
        return e.heroTrees;
      case "sellPlanks":
        return campWoodKinds38.reduce((sum, id2) => sum + (e.soldBy[id2] || 0), 0);
      case "hunt":
        return e.hunted;
      case "shear":
        return e.sheared;
      case "sell":
        return e.sold;
      case "smoke":
        return e.smoked;
      case "spin":
        return e.spun;
    }
  }
  makeQuest(t, e, i) {
    return { id: `${this.day}:${t}`, kind: e, icon: Kc[e], textKey: `quest.${e}`, need: i, base: this.questStat(e), have: 0, reward: 0, done: !1, claimed: !1 };
  }
  stepQuests() {
    if (!this.questsOpen()) return;
    let t = this.quests, e = B.quests;
    if (t.day !== this.day) {
      let i = t.day === "" && t.list.length === 0;
      if (t.day = this.day, t.chest = "none", i) t.list = e.first.map((n, s) => this.makeQuest(s, n.kind, n.n));
      else {
        let n = e.pool.filter((o) => !o.need || (o.need === "firstShear" ? this.stats.sheared > 0 : this.isBuilt(o.need))), s = [];
        for (; s.length < 3 && n.length; ) s.push(n.splice(this.rng.int(0, n.length - 1), 1)[0]);
        t.list = s.map((o, r) => this.makeQuest(r, o.kind, o.n));
      }
      this.events.push({ type: "newDay", day: this.day });
    }
    for (let i of t.list) i.have = Math.max(0, Math.min(i.need, this.questStat(i.kind) - i.base)), !i.done && i.have >= i.need && (i.done = !0, this.events.push({ type: "questDone", id: i.id }));
    t.chest === "none" && t.list.length && t.list.every((i) => i.done) && (t.chest = "ready", this.events.push({ type: "chestReady" }));
  }
  chestCoins() {
    let t = B.quests.chest;
    return t.base + t.perLevel * this.level;
  }
  claimQuest(t) {
    let e = this.quests, i = B.quests.chest;
    if (e.chest !== "ready") return !1;
    let n = this.chestCoins(), s = this.rng.int(i.gemsMin, i.gemsMax);
    this.coins += n, this.gems += s, this.stats.gemsEarned += s, this.stats.questChests++, e.chest = "claimed";
    for (let o of e.list) o.claimed = !0;
    return this.events.push({ type: "questClaim", id: "chest", coins: n, gems: s }), !0;
  }
  bestTree(t, e, i) {
    let n = null, s = -1 / 0, o = this.axeDef.dps * this.axeDef.n * this.bonus.treeDmg, r = this.world.hero.maxSpeed();
    for (let l of this.trees) {
      if (l.state !== "grown" || !this.treeOpen(l) || i && l.kind !== i) continue;
      let c = B.trees[l.kind], d = ((l.golden ? B.golden.logs : c.logs) * (B.prices[`log_${l.kind}`] ?? 1) + (l.golden ? 40 : 0)) / (l.hp / o + De(t, e, l.x, l.z) / r + 1.5);
      d > s && (s = d, n = l);
    }
    return n;
  }
  outWith(t) {
    let e = this.world.hero, i = null, n = 1 / 0;
    for (let s of this.pads.values()) {
      if (!s.built || !(s.spot.out || s.spot.trap) || !s.stock.some((r) => ji(t, r))) continue;
      let o = De(e.x, e.z, s.spot.x, s.spot.z);
      o < n && (n = o, i = s);
    }
    return i;
  }
  padGuide(t) {
    let e = t.spot.id, i = e === "saw_out" ? "sawOut" : t.spot.trap ? "trap" : t.spot.out ? "out" : e === "saw_in" ? "sawIn" : e === "pad_meat" ? "padMeat" : e === "pad_wool" ? "padWool" : e.startsWith("lodge_") ? "lodgeIn" : e === "spin_in" ? "spinIn" : t.spot.sale ? "pad" : "padIn";
    return { x: t.spot.x, z: t.spot.z, kind: i, id: e };
  }
  guide() {
    let t = this.world.hero;
    if (this.heroLocked()) return null;
    if (!this.estateWaypoint && this.estateLessonTarget && !this.estateFollow) return this.estateLessonTarget;
    if (this.estateWaypoint) return { x: this.estateWaypoint[0], z: this.estateWaypoint[1], kind: "path" };
    if (this.time >= (this.estateGuideAt ?? 0) && (this.estateGuideAt = this.time + 0.36, this.estateGuide = estateStorageGuide(this)), this.estateGuide && this.builds.get(this.estateGuide.id)?.state === "holo") return this.estateGuide;
    let e = this.bag.filter(Es).length, i = this.bag.filter((x) => x === "meat").length, n = this.cap - this.bag.length - this.pending.length, s = this.merchant, o = this.bag.filter((x) => !Es(x) && !x.startsWith("plank") && !(s.state === "wait" && x === s.item)).length, r = 0;
    for (let x of this.visibleHolos()) {
      let M = this.remaining(x.id);
      (M.items.log_pine ?? 0) > 0 && this.coins >= M.coins && (r = Math.max(r, M.items.log_pine));
    }
    let l = (x) => this.bag.includes(x) && !(s.state === "wait" && x === s.item), c = () => {
      let x = null, M = 1 / 0;
      for (let b of this.pads.values()) {
        if (!b.built || b.spot.id.startsWith("fwd_") || !b.spot.accepts.some((S) => l(S) && this.padRoom(b, S)) || r > 0 && b.spot.accepts.includes("log_pine") && e <= r) continue;
        if (!b.spot.sale) {
          let S = [...this.pads.values()].some((w) => w.built && w.spot.sale && w.stock.length < w.cap && w.spot.accepts.some((C) => b.spot.accepts.includes(C) && l(C)));
          if (b.stock.length >= b.cap / 2 && S) continue;
        }
        let V = De(t.x, t.z, b.spot.x, b.spot.z);
        b.spot.sale || (V -= 4), V < M && (M = V, x = this.padGuide(b));
      }
      return x;
    };
    if (n > 0) {
      let x = t.maxSpeed(), M = null, b = 1 / 0;
      for (let V of this.drops) {
        let S = De(t.x, t.z, V.x, V.z);
        S < b && S / x + 1 < V.life && S < 40 && (b = S, M = V);
      }
      if (M) return { x: M.x, z: M.z, kind: "drop" };
    }
    for (let x of this.visibleHolos()) {
      let M = this.remaining(x.id), b = Oe[x.id], V = Object.entries(M.items).every(([w, C]) => C <= this.bagCount(w) || this.bagCount(w) > 0 && this.bagFull());
      if ((this.coins >= M.coins || x.paidCoins > 0 && this.coins > 0 && this.table === 0) && V) return { x: b.x, z: b.z, kind: "holo", id: x.id };
      if (this.coins >= M.coins && !this.bagFull()) for (let [w, C] of Object.entries(M.items)) {
        if (C <= this.bagCount(w)) continue;
        let E = this.outWith(w);
        if (E) return this.padGuide(E);
      }
    }
    let h = this.visibleHolos().map((x) => this.remaining(x.id).coins);
    for (let x of ["axe", "bag", "boots", "hunt", "pick", "armor"]) {
      let M = this.offer(x);
      !M.max && this.upgradeOpen(x) && h.push(M.price);
    }
    let d = this.isBuilt("gate_oak"), u = Math.min(1 / 0, ...h.filter((x) => !d || x > this.coins)), A = ei.playerRing;
    if (this.table > 0 && (!this.isBuilt("sawmill2") || De(t.x, t.z, A[0], A[1]) < B.guide.tableNearM && (this.coins < u || !this.isBuilt("gate_oak")) || this.coins < u && this.coins + this.table >= u || !isFinite(u) && this.table >= Math.max(B.guide.tableMin, this.coins * B.guide.tableK)) || this.queue.length > 0 && this.stats.firstSale < 0) {
      let [x, M] = ei.playerRing;
      return { x, z: M, kind: this.table > 0 ? "table" : "cashier" };
    }
    if (!this.bagFull()) for (let x of this.upgradeNeeds()) {
      if (this.bagCount(x.item) >= x.n) continue;
      let M = this.outWith(x.item);
      if (M && M.stock.filter((b) => ji(x.item, b)).length + this.bagCount(x.item) >= x.n) return this.padGuide(M);
    }
    if (s.state === "wait" && s.item) {
      let x = this.bagCount(s.item), M = s.need - s.got, b = De(t.x, t.z, qs.x, qs.z) / t.maxSpeed();
      if (x > 0 && (x >= M || this.bagFull() || s.left < b + 20)) return { x: qs.x, z: qs.z, kind: "merchant" };
      if (!this.bagFull() && s.left > b + 25) {
        let V = this.outWith(s.item);
        if (V) return this.padGuide(V);
        if (Es(s.item)) {
          let S = this.bestTree(t.x, t.z, s.item.slice(4));
          if (S) return { x: S.x, z: S.z, kind: "tree", id: S.id };
        }
      }
    }
    if (this.golden.id && n >= 3) {
      let x = this.trees.find((M) => M.id === this.golden.id);
      if (x.state === "grown" && De(t.x, t.z, x.x, x.z) / t.maxSpeed() + 3 < this.golden.left) return { x: x.x, z: x.z, kind: "golden", id: x.id };
    }
    if (this.isBuilt("sawmill") && this.stats.sheared > 0 && this.stats.hunted > 0) {
      let x = this.pads.get("saw_in"), M = this.pads.get("saw_out"), b = 0, V = "plank";
      for (let S of this.visibleHolos()) {
        let w = this.remaining(S.id), C = Object.keys(w.items).some((E) => E === "plank_oak" || E === "plank_spruce");
        if (!(this.coins < w.coins * (C ? B.guide.plankPrepKZone : B.guide.plankPrepK))) for (let [E, q] of Object.entries(w.items)) {
          if (!E.startsWith("plank")) continue;
          let R = E === "plank" ? "log" : ns[E], F = q - this.bagCount(E) - M.stock.filter((z) => ji(E, z)).length - x.stock.filter((z) => ji(R, z)).length;
          F > b && (b = F, V = E);
        }
      }
      if (b > 0) {
        let S = V === "plank" ? "log" : ns[V], w = V === "plank" ? void 0 : S.slice(4), C = this.bagCount(S), E = this.bag.filter((F) => Es(F) && F !== S).length;
        if (w && (n < Math.min(b, 6) || E >= B.guide.dumpOtherLogs)) {
          let F = c();
          if (F) return F;
        }
        let q = w ? this.bestTree(t.x, t.z, w) : this.nearestTree(t.x, t.z, 6), R = !!q && De(t.x, t.z, q.x, q.z) < 6;
        if (C > 0 && (this.bagFull() || C >= b || !R) && x.stock.length < x.cap) return { x: x.spot.x, z: x.spot.z, kind: "sawIn", id: "saw_in" };
        if (!this.bagFull()) {
          let F = w ? q : this.nearestTree(t.x, t.z);
          if (F) return { x: F.x, z: F.z, kind: "tree", id: F.id };
        }
      }
    }
    let g = c();
    if (this.stats.sheared === 0 && n >= B.animals.mouflon.wool) {
      let x = this.mouflons.nearestWoolly(t.x, t.z);
      if (x) return { x: x.x, z: x.z, kind: "mouflon" };
    }
    if (g || (this.unloadCommit = !1), g && this.unloadCommit) return g;
    let m = this.bag.some((x) => Es(x) && !(s.state === "wait" && x === s.item));
    if (g && (this.bagFull() || this.stats.unloads === 0 && e >= B.bag.tutorialPadAt || e > 0 && !r && !this.nearestTree(t.x, t.z, 6) || o > 0 && g.kind !== "pad" && g.kind !== "sawIn" && e < 3 || o >= 3 && !m)) return this.unloadCommit = !0, g;
    if (!this.bagFull()) {
      let x = B.animals, M = this.pads.get("pad_meat"), b = M.built && M.stock.length + i < x.huntBelow, V = this.hares.nearest(t.x, t.z, this.stats.hunted === 0 ? 1 / 0 : b ? x.huntNear : 0);
      if (V) return { x: V.x, z: V.z, kind: "hare" };
      let S = this.bagCount("wool") + this.pads.get("pad_wool").stock.length + this.pads.get("spin_in").stock.length, C = this.stats.sheared === 0 || this.isBuilt("pad_wool") && S < x.shearBelow && n >= B.animals.mouflon.wool ? this.mouflons.nearestWoolly(t.x, t.z) : null;
      if (C) return { x: C.x, z: C.z, kind: "mouflon" };
      if (this.isBuilt("tannery") && n >= 5 && this.bagCount("hide") + this.pads.get("tan_hide").stock.length + this.pads.get("pad_hide").stock.length < x.hideBelow) {
        let q = this.beasts.nearest(t.x, t.z, 1 / 0, (R) => R.kind !== "wolf");
        if (q) return { x: q.x, z: q.z, kind: "beast" };
      }
      if (this.berriesOpen() && n >= B.berries.perBush && this.bagCount("berry") + this.pads.get("jam_berry").stock.length + this.pads.get("pad_berry").stock.length < 9) {
        let q = null, R = 1 / 0;
        for (let F of this.bushes) F.berries > 0 && De(t.x, t.z, F.x, F.z) < R && (R = De(t.x, t.z, F.x, F.z), q = F);
        if (q) return { x: q.x, z: q.z, kind: "bush" };
      }
      if (this.up.pick > 0 && this.isBuilt("smelter") && n >= B.rocks.ore && this.bagCount("ore") + this.pads.get("smelt_ore").stock.length + this.pads.get("pad_ore").stock.length < 6) {
        let q = this.nearestRock(t.x, t.z);
        if (q) return { x: q.x, z: q.z, kind: "rock" };
      }
      for (let E of this.pads.values()) if (E.spot.trap && E.built && E.stock.length >= 4 && n >= E.stock.length && De(t.x, t.z, E.spot.x, E.spot.z) < 14) return this.padGuide(E);
    }
    let f = r > 0 ? this.bestTree(t.x, t.z, "pine") : this.isBuilt("gate_oak") ? this.bestTree(t.x, t.z) : this.nearestTree(t.x, t.z);
    return f ? { x: f.x, z: f.z, kind: "tree", id: f.id } : g;
  }
  drainEvents() {
    let t = this.events;
    return this.events = [], t;
  }
  offline(t, prepaid54 = 0, mill55 = 0) {
    let e = B.offline;
    if (!(t >= e.minSec)) return 0;
    let i = Math.min(t, e.maxSec);
    if (this.isBuilt("sawmill")) {
      let work = campMillBenchAway55(this, Math.max(0, i - mill55), e.eff);
      this.awayGoods46 && (this.awayGoods46.baseBoards += work.count, this.awayGoods46.freightSaw49 = { busy: mill55 + work.busy, jobs: {} });
    }
    let n = B.workers.lumberjack, s = (this.workers.stat("lumberjack", "speed") / n.speed + this.workers.stat("lumberjack", "power") / n.dps) / 2, o = Math.floor(campShiftWorkerSeconds54(this, i, prepaid54) / 60 * n.offlineLogsPerMin * e.eff * s), r = this.pads.get("saw_in"), l = this.pads.get("pad_wood");
    for (; o > 0 && r.built && r.stock.length < r.cap / 2; ) r.stock.push("log_pine"), o--;
    for (; o > 0 && l.stock.length < l.cap; ) l.stock.push("log_pine"), o--;
    if (this.isBuilt("porter_hire")) {
      let d = (u, A) => {
        let p = this.pads.get(u), g = this.pads.get(A);
        for (; p.built && p.stock.length < p.cap / 2; ) {
          let m = g.stock.findIndex((f) => p.spot.accepts.includes(f) && CampStock.free(this, g, f) > 0);
          if (m < 0) break;
          p.stock.push(g.stock.splice(m, 1)[0]);
        }
      };
      !campMillFeedOn56(this) && d("saw_in", "pad_wood"), d("lodge_meat", "pad_meat"), d("lodge_log", "pad_wood"), d("spin_in", "pad_wool");
      for (let [u, A] of [["tan_hide", "pad_hide"], ["tan_log", "pad_wood"], ["jam_berry", "pad_berry"], ["jam_log", "pad_wood"], ["coal_in", "pad_wood"], ["smelt_ore", "pad_ore"], ["smelt_coal", "coal_out"]]) d(u, A);
    }
    if (this.isBuilt("lodge")) {
      let d = this.pads.get("lodge_meat"), u = this.pads.get("lodge_log"), A = this.pads.get("lodge_out"), p = Math.min(d.stock.length, u.stock.length, Math.floor(i * e.eff / this.lodgeSec), A.cap - A.stock.length);
      for (let g = 0; g < p; g++) d.stock.pop(), u.stock.pop(), A.stock.push("meat_smoked");
    }
    if (this.isBuilt("spinning")) {
      let d = this.pads.get("spin_in"), u = this.pads.get("spin_out"), A = Math.min(Math.floor(d.stock.length / B.spinning.woolPer), Math.floor(i * e.eff / this.spinSec), u.cap - u.stock.length);
      for (let p = 0; p < A; p++) {
        for (let g = 0; g < B.spinning.woolPer; g++) d.stock.pop();
        u.stock.push("yarn");
      }
    }
    for (let [d, u] of Object.entries(B.factories)) {
      if (!this.isBuilt(d)) continue;
      let A = this.pads.get(u.out), p = Math.min(Math.floor(i * e.eff / this.factorySec(d)), A.cap - A.stock.length);
      for (let [g, m] of u.ins) p = Math.min(p, Math.floor(this.pads.get(g).stock.length / m));
      for (let g = 0; g < p; g++) {
        for (let [m, f] of u.ins) for (let x = 0; x < f; x++) this.pads.get(m).stock.pop();
        A.stock.push(u.item);
      }
    }
    return campTillOffline(this, i);
  }
  toSave() {
    let t = {};
    for (let s of this.trees) (s.state !== "grown" || s.hp < s.maxHp) && (t[s.id] = [s.state === "falling" ? "stump" : s.state, +Math.max(0, Math.min(s.hp, s.maxHp)).toFixed(2), +s.t.toFixed(2), ...s.state === "grown" && Number.isFinite(s.kerfYaw) ? [+s.kerfYaw.toFixed(3)] : []]);
    let e = {};
    for (let [s, o] of this.pads) e[s] = [...o.stock];
    let i = {};
    for (let [s, o] of this.builds) i[s] = { state: o.state, paidCoins: o.paidCoins, paidItems: { ...o.paidItems }, timer: +o.timer.toFixed(2) };
    return { hero: this.heroKind, coins: this.coins, xp: this.xp, level: this.level, bag: [...this.bag], up: { ...this.up }, table: this.table, checkout: campTillSave(this), trees: t, pads: e, builds: i, playT: +this.time.toFixed(1), stats: { firstHit: this.stats.firstHit, firstSale: this.stats.firstSale, firstBuild: this.stats.firstBuild, sold: this.stats.sold, earned: this.stats.earned, treesCut: campShiftSavedCuts41(this), unloads: this.stats.unloads, hunted: this.stats.hunted, firstHare: this.stats.firstHare, sheared: this.stats.sheared, firstShear: this.stats.firstShear, smoked: this.stats.smoked, spun: this.stats.spun, heroTrees: this.stats.heroTrees, soldBy: { ...this.stats.soldBy }, gemsEarned: this.stats.gemsEarned, questChests: this.stats.questChests, boars: this.stats.boars, deer: this.stats.deer, wolves: this.stats.wolves, tusks: this.stats.tusks, wolfTeeth: this.stats.wolfTeeth, berries: this.stats.berries, ore: this.stats.ore, crafted: { ...this.stats.crafted }, heroHits: this.stats.heroHits, ufs: this.stats.ufs, goldens: this.stats.goldens, merchantsDone: this.stats.merchantsDone, trapCatches: this.stats.trapCatches }, itemSeen: { ...this.itemSeen }, workers: this.workers.list.filter((s) => s.kind !== "cashier").map((s) => ({ kind: s.kind, bag: [...s.bag, ...s.pending.map((o) => o.item), ...campShiftFallCargo41(this, s)] })), gems: this.gems, mouflons: this.mouflons.list.map((s) => [s.wool ? 1 : 0, +s.grow.toFixed(3)]), quests: { day: this.quests.day, chest: this.quests.chest, list: this.quests.list.map((s) => ({ kind: s.kind, need: s.need, base: s.base, allWoods58: s.kind === "sellPlanks" || void 0, done: s.done, claimed: s.claimed })) }, workerUp: JSON.parse(JSON.stringify(this.workerUp)), lumberFav: this.lumberFav.map((s) => s ?? null), hearts: this.uf ? this.maxHearts : this.hearts, rocks: Object.fromEntries(this.rocks.filter((s) => s.state !== "full" || s.hp < s.maxHp).map((s) => [s.id, [s.state, +Math.max(0, s.hp).toFixed(2), +s.t.toFixed(2)]])), bushes: Object.fromEntries(this.bushes.filter((s) => s.berries < B.berries.perBush).map((s) => [s.id, [s.berries, +s.t.toFixed(2)]])), drops: this.drops.concat(this.pending.map((p) => ({ item: p.item, x: p.x, z: p.z, life: 210, from: p.quarry ? "hunt" : "uf", quarry: p.quarry }))).map((s) => ({ item: s.item, x: +s.x.toFixed(2), z: +s.z.toFixed(2), life: +s.life.toFixed(1), from: s.from, quarry: s.from === "hunt" ? s.quarry : void 0 })), merchant: { ...this.merchant }, golden: { ...this.golden, left: +this.golden.left.toFixed(1) } };
  }
  fromSave(t) {
    this.timberDepot38 = campDepotRestore38(t.timberDepot38), this.refreshCaps(), (t.hero === "forester" || t.hero === "goblin") && (this.heroKind = t.hero), this.coins = Math.max(0, Math.floor(t.coins ?? 0)), this.xp = t.xp ?? 0, this.level = t.level ?? 1, this.bag = (t.bag ?? []).filter(is), t.up && (this.up = { axe: Math.min(t.up.axe ?? 0, B.axes.length - 1), bag: Math.min(t.up.bag ?? 0, B.bag.caps.length - 1), boots: Math.min(t.up.boots ?? 0, B.hero.bootsSpeeds.length - 1), hunt: Math.min(t.up.hunt ?? 0, B.hunt.length - 1), pick: Math.min(t.up.pick ?? 0, B.pick.length - 1), armor: Math.min(t.up.armor ?? 0, B.armor.length - 1) }), this.table = Math.max(0, Math.floor(t.table ?? 0));
    for (let o of this.trees) {
      let r = t.trees?.[o.id];
      if (!r) continue;
      let [l, c, h] = r;
      o.state = l === "stump" || l === "growing" ? l : "grown", o.hp = Math.max(o.state === "grown" ? 0.01 : 0, Math.min(o.maxHp, c)), o.t = h, l === "grown" && Number.isFinite(r[3]) && (o.kerfYaw = r[3]);
    }
    for (let [o, r] of this.builds) {
      let l = t.builds?.[o];
      l && (r.state = l.state ?? r.state, r.paidCoins = l.paidCoins ?? 0, r.paidItems = { ...l.paidItems ?? {} }, r.timer = l.timer ?? 0, r.state === "done" && this.applyBuilt(o));
    }
    for (let [o, r] of this.pads) {
      let l = t.pads?.[o];
      l && (r.stock = l.filter(is).slice(0, r.cap + (o === "saw_out" ? B.sawmill.needOver : 0)));
    }
    if (t.stats) {
      let { soldBy: o, crafted: r, ...l } = t.stats;
      Object.assign(this.stats, l), this.stats.soldBy = { ...o ?? {} }, this.stats.crafted = { ...r ?? {} };
    }
    t.itemSeen && (this.itemSeen = { ...t.itemSeen });
    let e = ["porter", "hunter", "miner", "picker"];
    if (t.workers && (this.workers.restore = t.workers.map((o) => ({ kind: e.includes(o.kind) ? o.kind : "lumberjack", bag: (o.bag ?? []).filter(is) }))), this.time = t.playT ?? 0, this.stats.sold > 0 && (this.firstCustomerDone = !0), this.gems = Math.max(0, Math.floor(t.gems ?? 0)), Array.isArray(t.mouflons) && t.mouflons.forEach((o, r) => {
      let l = this.mouflons.list[r];
      !l || !Array.isArray(o) || (l.wool = o[0] !== 0, l.grow = l.wool ? 0 : Math.max(0, Math.min(0.999, +o[1] || 0)));
    }), t.workerUp) for (let o of Object.keys(this.workerUp)) for (let r of Object.keys(this.workerUp[o])) {
      let l = t.workerUp[o]?.[r];
      typeof l == "number" && (this.workerUp[o][r] = Math.max(0, Math.min(B.workerUp[o][r].vals.length - 1, Math.floor(l))));
    }
    campTillRestore(this, t.checkout);
    let i = t.quests;
    if (i && typeof i.day == "string" && Array.isArray(i.list)) {
      this.quests.day = i.day, this.quests.chest = i.chest === "ready" || i.chest === "claimed" ? i.chest : "none";
      let o = this.day;
      this.day = i.day, this.quests.list = i.list.filter((r) => r && r.kind in Kc).map((r, l) => ({ ...this.makeQuest(l, r.kind, r.need), base: estateQuestBase58(this, r), done: !!r.done, claimed: !!r.claimed })), this.day = o;
    }
    this.lumberFav = Array.isArray(t.lumberFav) ? t.lumberFav.slice(0, B.workers.lumberjack.favSlots).map((o) => o === "pine" || o === "birch" || o === "oak" || o === "spruce" ? o : null) : [], typeof t.hearts == "number" ? this.hearts = Math.max(1, Math.min(this.maxHearts, Math.floor(t.hearts))) : this.hearts = this.maxHearts;
    for (let o of this.rocks) {
      let r = t.rocks?.[o.id];
      Array.isArray(r) && (o.state = r[0] === "empty" ? "empty" : "full", o.hp = Math.max(o.state === "full" ? 0.01 : 0, Math.min(o.maxHp, +r[1] || 0)), o.t = +r[2] || 0);
    }
    for (let o of this.bushes) {
      let r = t.bushes?.[o.id];
      Array.isArray(r) && (o.berries = Math.max(0, Math.min(B.berries.perBush, Math.floor(+r[0] || 0))), o.t = +r[1] || 0);
    }
    Array.isArray(t.drops) && (this.drops = t.drops.filter((o) => o && is(o.item)).map((o) => ({ id: this.nextDropId++, item: o.item, x: +o.x || 0, z: +o.z || 0, life: Math.max(1, +o.life || 1), quarry: o.from === "hunt" && Object.hasOwn(campGameQuarry, o.quarry) ? o.quarry : void 0, from: o.from === "hunt" ? "hunt" : o.from === "boar" ? "boar" : "uf" })));
    let n = t.merchant;
    if (n && (n.state === "wait" || n.state === "none")) {
      let o = is(n.item) ? n.item : null;
      this.merchant = { state: o && n.state === "wait" ? "wait" : "none", item: o, need: +n.need || 0, got: +n.got || 0, left: +n.left || 0, reward: +n.reward || 0, gems: +n.gems || 0, nextAt: +n.nextAt || this.time + B.merchant.gapMin };
    } else this.merchant.nextAt = Math.max(B.merchant.startAt, this.time + 60);
    let s = t.golden;
    if (s && typeof s.nextAt == "number") {
      this.golden.nextAt = s.nextAt;
      let o = s.id ? this.trees.find((r) => r.id === s.id && r.state === "grown") : void 0;
      o && (o.golden = !0, o.maxHp = B.trees[o.kind].hp * B.golden.hpK, o.hp = Number.isFinite(t.trees?.[o.id]?.[1]) ? Math.max(0.01, Math.min(o.maxHp, t.trees[o.id][1])) : o.maxHp, this.golden.id = o.id, this.golden.left = Math.max(5, +s.left || 0));
    } else this.golden.nextAt = Math.max(B.golden.firstAt, this.time + 60);
    this.refreshCaps();
  }
}, GA = class {
  constructor(t, e = 0.4) {
    this.g = t, this.reaction = e;
  }
  stuckT = 0;
  sideT = 0;
  side = 1;
  lastX = 0;
  lastZ = 0;
  checkT = 0;
  doing = "";
  nav = new lu(ru);
  path = [];
  pathGX = 1e9;
  pathGZ = 1e9;
  pathT = 0;
  dodges = 0;
  dodgeWas = !1;
  wantUpgrade() {
    let t = this.g;
    if (!t.isBuilt("workbench")) return null;
    let e = null, i = 1 / 0;
    for (let o of ["bag", "axe", "boots", "hunt", "pick", "armor"]) {
      let r = t.offer(o);
      !r.max && t.upgradeOpen(o) && r.price < i && Object.entries(r.items).every(([l, c]) => t.bagCount(l) >= c) && (i = r.price, e = { at: "wb", kind: o });
    }
    let n = Math.min(1 / 0, ...t.visibleHolos().map((o) => t.remaining(o.id).coins)), s = t.coins - (isFinite(n) ? n : 0);
    for (let o of t.workerOffers()) !o.max && o.price < i && (o.price <= s || !t.isBuilt("sawmill2")) && (i = o.price, e = { at: "hut", kind: o.kind, stat: o.stat });
    if (!e || t.coins < i) return null;
    for (let o of t.visibleHolos()) {
      let r = t.remaining(o.id);
      if (r.coins <= t.coins && r.coins < i && Object.values(r.items).every((l) => l === 0) || i >= 100 && r.coins > 0 && r.coins <= i * (t.isBuilt("sawmill2") ? nt.guide.saveForHoloK : 1.7) && (!t.isBuilt("gate_oak") || t.coins < r.coins + i)) return null;
    }
    return e;
  }
  favT = 0;
  favWant = [];
  favChanges = 0;
  wantFav(t) {
    let e = this.g;
    if (!e.isBuilt("hut")) return null;
    let i = e.workers.list.filter((n) => n.kind === "lumberjack").length;
    if (this.favT -= t, this.favT <= 0) {
      this.favT = nt.workers.lumberjack.favCheckSec;
      let n = e.pads.get("saw_in"), s = e.pads.get("saw_out"), o = e.lumberFavOptions(), r = {}, l = {};
      for (let u of e.visibleHolos()) for (let [A, p] of Object.entries(e.remaining(u.id).items)) {
        let g = A === "plank_oak" || A === "log_oak" ? "oak" : A === "plank_spruce" || A === "log_spruce" ? "spruce" : null;
        if (!g || p <= 0 || !o.includes(g)) continue;
        let m = p - e.bagCount(A) - s.stock.filter((x) => x === A).length;
        m > 0 && (l[g] = (l[g] ?? 0) + m);
        let f = m - n.stock.filter((x) => x === "log_" + g).length;
        f > 0 && (r[g] = (r[g] ?? 0) + f);
      }
      let c = (u) => e.lumberFav.includes(u), h = ["oak", "spruce"].filter((u) => (r[u] ?? 0) > 0 || c(u) && (l[u] ?? 0) > 0), d = Array(i).fill(null);
      h.slice(0, i >= 3 ? 2 : 1).forEach((u, A) => d[i - 1 - A] = u), this.favWant = d;
    }
    for (let n = 0; n < Math.min(i, nt.workers.lumberjack.favSlots); n++) {
      let s = this.favWant[n] ?? null;
      if ((e.lumberFav[n] ?? null) !== s) return { slot: n, kind: s };
    }
    return null;
  }
  merchCheckT = 0;
  declines = 0;
  checkMerchant(t) {
    let e = this.g, i = e.merchant;
    if (i.state !== "wait" || !i.item) return this.merchCheckT = 0, void 0;
    if (this.merchCheckT -= t, this.merchCheckT > 0) return;
    this.merchCheckT = nt.guide.merchCheckSec;
    let n = i.item, s = i.need - i.got, o = i.left - nt.guide.merchSpareSec, r = e.bagCount(n);
    for (let h of e.pads.values()) h.built && (h.spot.out || h.spot.trap) && (r += h.stock.filter((d) => d === n).length);
    let l = 0, c = (h) => e.trees.some((d) => d.kind === h && e.treeOpen(d));
    if (n.startsWith("log_") && c(n.slice(4))) l = o * nt.guide.merchLogRate;
    else if (n.startsWith("plank_") && e.isBuilt("sawmill") && c(n.slice(6))) l = o / Math.max(e.sawSecFor("log_" + n.slice(6)), 1 / nt.guide.merchLogRate);
    else for (let [h, d] of Object.entries(nt.factories)) d.item === n && e.isBuilt(h) && d.ins.every(([u, A]) => e.pads.get(u).stock.length >= A) && (l = o / e.factorySec(h));
    r + l < s && (e.merchantDecline(), this.declines++);
  }
  route(t, e, i) {
    let n = this.g, s = n.world.hero;
    if (this.nav.sync(n.world.obstacles, nt.hero.radius + 0.1, n.world.areas), this.pathT -= t, this.nav.sight(s.x, s.z, e, i)) return this.path = [], [e, i];
    for ((!this.path.length || this.pathT <= 0 || Math.hypot(e - this.pathGX, i - this.pathGZ) > 0.6) && (this.path = this.nav.path(s.x, s.z, e, i), this.pathGX = e, this.pathGZ = i, this.pathT = 1); this.path.length > 1 && Math.hypot(this.path[0][0] - s.x, this.path[0][1] - s.z) < 0.35; ) this.path.shift();
    return this.path[0] ?? [e, i];
  }
  dodge() {
    let t = this.g, e = t.world.hero;
    for (let i of t.beasts.list) {
      if (!i.alive || i.state !== "warn" && i.state !== "charge") continue;
      let n = i.kind === "wolf" ? nt.animals.wolf.lungeLen : nt.animals.boar.chargeLen, s = e.x - i.sx, o = e.z - i.sz, r = s * i.cx + o * i.cz, l = s * i.cz - o * i.cx;
      if (r < -0.5 || r > n + 1.2 || Math.abs(l) > 1.4) continue;
      let c = l >= 0 ? 1 : -1, h = i.cz * c, d = -i.cx * c;
      return this.dodgeWas || this.dodges++, this.dodgeWas = !0, this.doing = "dodge", { x: h, y: -d };
    }
    return this.dodgeWas = !1, null;
  }
  input(t) {
    let e = this.g, i = e.world.hero, n, s, o = 0.3;
    if (e.quests.chest === "ready" && e.claimQuest("chest"), this.checkMerchant(t), e.heroLocked()) return { x: 0, y: 0 };
    let r = this.dodge();
    if (r) return r;
    let l = this.wantUpgrade(), c = l ? null : this.wantFav(t), h = e.guide();
    if (c) n = ks.x, s = ks.z, o = 0.4, this.doing = `fav:${c.slot}=${c.kind ?? "auto"}`, Math.hypot(i.x - n, i.z - s) < 0.6 && e.setLumberFav(c.slot, c.kind) && this.favChanges++;
    else if (l) {
      let V = l.at === "wb" ? Cn : ks;
      n = V.x, s = V.z, o = 0.4, this.doing = "upgrade:" + (l.at === "wb" ? l.kind : `${l.kind}.${l.stat}`), Math.hypot(i.x - n, i.z - s) < 0.6 && (l.at === "wb" ? e.buy(l.kind) : e.workerBuy(l.kind, l.stat));
    } else if (!h) n = 0, s = 1.6, this.doing = "idle";
    else if (n = h.x, s = h.z, this.doing = h.kind, h.kind === "tree") {
      if (o = nt.axes[e.up.axe].radius - 0.35, e.axe.target) return { x: 0, y: 0 };
    } else if (h.kind === "hare") {
      let V = h.x - i.x, S = h.z - i.z, w = Math.hypot(V, S) || 1;
      n = h.x + V / w * 0.6, s = h.z + S / w * 0.6, o = 0.2;
    } else if (h.kind === "mouflon") {
      if (o = nt.animals.mouflon.shearR - 0.2, e.shearing) return { x: 0, y: 0 };
    } else if (h.kind === "golden") {
      if (o = nt.axes[e.up.axe].radius - 0.35, e.axe.target) return { x: 0, y: 0 };
    } else if (h.kind === "beast") {
      let V = e.up.hunt > 0 ? e.huntDef.radius : e.axeDef.radius;
      if (o = Math.max(0.3, V - 0.5), e.axe.beast) {
        let S = e.axe.beast;
        if (Math.hypot(S.x - i.x, S.z - i.z) < V - 0.3) return { x: 0, y: 0 };
      }
    } else if (h.kind === "rock") {
      if (o = e.pickDef.radius - 0.35, e.axe.rock) return { x: 0, y: 0 };
    } else h.kind === "bush" ? o = nt.berries.pickR - 0.2 : h.kind === "holo" ? o = Math.min(0.6, Oe[h.id].r - 0.4) : h.kind === "table" || h.kind === "cashier" ? (o = 0.35, [n, s] = ei.playerRing) : o = 0.25;
    if (Math.hypot(n - i.x, s - i.z) < o) return { x: 0, y: 0 };
    let [u, A] = this.route(t, n, s), p = u !== n || A !== s, g = u - i.x, m = A - i.z, f = Math.hypot(g, m) || 1e-4;
    if (this.checkT += t, this.checkT > 0.5) {
      let V = Math.hypot(i.x - this.lastX, i.z - this.lastZ);
      this.stuckT = V < 0.4 ? this.stuckT + this.checkT : 0, this.lastX = i.x, this.lastZ = i.z, this.checkT = 0, this.stuckT > 0.5 && (this.sideT = 0.8, this.side = -this.side, this.stuckT = 0);
    }
    let x = g / f, M = -m / f;
    if (this.sideT > 0) {
      this.sideT -= t;
      let V = -M * this.side, S = x * this.side;
      x = x * 0.3 + V, M = M * 0.3 + S;
      let w = Math.hypot(x, M);
      x /= w, M /= w;
    }
    this.reaction;
    let b = f < 1 && !p ? Math.max(0.35, f) : 1;
    return { x: x * b, y: M * b };
  }
};
/**
* @license
* Copyright 2010-2024 Three.js Authors
* SPDX-License-Identifier: MIT
*/
var ec = "170", OA = 0, Hc = 1, YA = 2, ic = 1, el = 2, hn = 3, mn = 0, Ye = 1, oi = 2, Bn = 0, Bs = 1, Fo = 2, jc = 3, Jc = 4, WA = 5, Hn = 100, KA = 101, HA = 102, jA = 103, JA = 104, ZA = 200, XA = 201, _A = 202, $A = 203, il = 204, nl = 205, tf = 206, ef = 207, nf = 208, sf = 209, af = 210, of = 211, rf = 212, lf = 213, cf = 214, sl = 0, al = 1, ol = 2, Fs = 3, rl = 4, ll = 5, zo = 6, cl = 7, nc = 0, hf = 1, df = 2, In = 0, uf = 1, Af = 2, ff = 3, cu = 4, pf = 5, mf = 6, gf = 7, Zc = "attached", xf = "detached", hu = 300, zs = 301, Ns = 302, hl = 303, dl = 304, Ho = 306, Ps = 1e3, kn = 1001, No = 1002, ri = 1003, du = 1004, ma = 1005, bi = 1006, To = 1007, un = 1008, gn = 1009, uu = 1010, Au = 1011, va = 1012, sc = 1013, Jn = 1014, Qi = 1015, Ba = 1016, ac = 1017, oc = 1018, Qs = 1020, fu = 35902, pu = 1021, mu = 1022, vi = 1023, gu = 1024, xu = 1025, Is = 1026, Gs = 1027, rc = 1028, lc = 1029, bu = 1030, cc = 1031, hc = 1033, Co = 33776, ko = 33777, Ro = 33778, Bo = 33779, ul = 35840, Al = 35841, fl = 35842, pl = 35843, ml = 36196, gl = 37492, xl = 37496, bl = 37808, Ml = 37809, ql = 37810, El = 37811, Sl = 37812, Vl = 37813, yl = 37814, wl = 37815, vl = 37816, Tl = 37817, Cl = 37818, kl = 37819, Rl = 37820, Bl = 37821, Io = 36492, Il = 36494, Dl = 36495, Mu = 36283, Ul = 36284, Ll = 36285, Fl = 36286, qu = 2200, bf = 2201, Mf = 2202, Ta = 2300, Ca = 2301, or = 2302, vs = 2400, Ts = 2401, Po = 2402, dc = 2500, qf = 2501, Ef = 0, Eu = 1, zl = 2, Sf = 3200, Vf = 3201, uc = 0, yf = 1, Tn = "", Qe = "srgb", li = "srgb-linear", jo = "linear", Se = "srgb", ss = 7680, Xc = 519, wf = 512, vf = 513, Tf = 514, Su = 515, Cf = 516, kf = 517, Rf = 518, Bf = 519, Nl = 35044, _c = "300 es", An = 2e3, Qo = 2001, $n = class {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    let i = this._listeners;
    i[t] === void 0 && (i[t] = []), i[t].indexOf(e) === -1 && i[t].push(e);
  }
  hasEventListener(t, e) {
    if (this._listeners === void 0) return !1;
    let i = this._listeners;
    return i[t] !== void 0 && i[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    if (this._listeners === void 0) return;
    let n = this._listeners[t];
    if (n !== void 0) {
      let s = n.indexOf(e);
      s !== -1 && n.splice(s, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    let i = this._listeners[t.type];
    if (i !== void 0) {
      t.target = this;
      let n = i.slice(0);
      for (let s = 0, o = n.length; s < o; s++) n[s].call(this, t);
      t.target = null;
    }
  }
}, $e = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], $c = 1234567, Sa = Math.PI / 180, Os = 180 / Math.PI;
function Gi() {
  let a = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, i = Math.random() * 4294967295 | 0;
  return ($e[a & 255] + $e[a >> 8 & 255] + $e[a >> 16 & 255] + $e[a >> 24 & 255] + "-" + $e[t & 255] + $e[t >> 8 & 255] + "-" + $e[t >> 16 & 15 | 64] + $e[t >> 24 & 255] + "-" + $e[e & 63 | 128] + $e[e >> 8 & 255] + "-" + $e[e >> 16 & 255] + $e[e >> 24 & 255] + $e[i & 255] + $e[i >> 8 & 255] + $e[i >> 16 & 255] + $e[i >> 24 & 255]).toLowerCase();
}
function ii(a, t, e) {
  return Math.max(t, Math.min(e, a));
}
function Ac(a, t) {
  return (a % t + t) % t;
}
function If(a, t, e, i, n) {
  return i + (a - t) * (n - i) / (e - t);
}
function Df(a, t, e) {
  return a !== t ? (e - a) / (t - a) : 0;
}
function Va(a, t, e) {
  return (1 - e) * a + e * t;
}
function Uf(a, t, e, i) {
  return Va(a, t, 1 - Math.exp(-e * i));
}
function Lf(a, t = 1) {
  return t - Math.abs(Ac(a, t * 2) - t);
}
function Ff(a, t, e) {
  return a <= t ? 0 : a >= e ? 1 : (a = (a - t) / (e - t), a * a * (3 - 2 * a));
}
function zf(a, t, e) {
  return a <= t ? 0 : a >= e ? 1 : (a = (a - t) / (e - t), a * a * a * (a * (a * 6 - 15) + 10));
}
function Nf(a, t) {
  return a + Math.floor(Math.random() * (t - a + 1));
}
function Pf(a, t) {
  return a + Math.random() * (t - a);
}
function Qf(a) {
  return a * (0.5 - Math.random());
}
function Gf(a) {
  a !== void 0 && ($c = a);
  let t = $c += 1831565813;
  return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function Of(a) {
  return a * Sa;
}
function Yf(a) {
  return a * Os;
}
function Wf(a) {
  return (a & a - 1) === 0 && a !== 0;
}
function Kf(a) {
  return Math.pow(2, Math.ceil(Math.log(a) / Math.LN2));
}
function Hf(a) {
  return Math.pow(2, Math.floor(Math.log(a) / Math.LN2));
}
function jf(a, t, e, i, n) {
  let s = Math.cos, o = Math.sin, r = s(e / 2), l = o(e / 2), c = s((t + i) / 2), h = o((t + i) / 2), d = s((t - i) / 2), u = o((t - i) / 2), A = s((i - t) / 2), p = o((i - t) / 2);
  switch (n) {
    case "XYX":
      a.set(r * h, l * d, l * u, r * c);
      break;
    case "YZY":
      a.set(l * u, r * h, l * d, r * c);
      break;
    case "ZXZ":
      a.set(l * d, l * u, r * h, r * c);
      break;
    case "XZX":
      a.set(r * h, l * p, l * A, r * c);
      break;
    case "YXY":
      a.set(l * A, r * h, l * p, r * c);
      break;
    case "ZYZ":
      a.set(l * p, l * A, r * h, r * c);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + n);
  }
}
function Ni(a, t) {
  switch (t.constructor) {
    case Float32Array:
      return a;
    case Uint32Array:
      return a / 4294967295;
    case Uint16Array:
      return a / 65535;
    case Uint8Array:
      return a / 255;
    case Int32Array:
      return Math.max(a / 2147483647, -1);
    case Int16Array:
      return Math.max(a / 32767, -1);
    case Int8Array:
      return Math.max(a / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function qe(a, t) {
  switch (t.constructor) {
    case Float32Array:
      return a;
    case Uint32Array:
      return Math.round(a * 4294967295);
    case Uint16Array:
      return Math.round(a * 65535);
    case Uint8Array:
      return Math.round(a * 255);
    case Int32Array:
      return Math.round(a * 2147483647);
    case Int16Array:
      return Math.round(a * 32767);
    case Int8Array:
      return Math.round(a * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var Ti = { DEG2RAD: Sa, RAD2DEG: Os, generateUUID: Gi, clamp: ii, euclideanModulo: Ac, mapLinear: If, inverseLerp: Df, lerp: Va, damp: Uf, pingpong: Lf, smoothstep: Ff, smootherstep: zf, randInt: Nf, randFloat: Pf, randFloatSpread: Qf, seededRandom: Gf, degToRad: Of, radToDeg: Yf, isPowerOfTwo: Wf, ceilPowerOfTwo: Kf, floorPowerOfTwo: Hf, setQuaternionFromProperEuler: jf, normalize: qe, denormalize: Ni }, te = class _te {
  constructor(t = 0, e = 0) {
    _te.prototype.isVector2 = !0, this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    let e = this.x, i = this.y, n = t.elements;
    return this.x = n[0] * e + n[3] * i + n[6], this.y = n[1] * e + n[4] * i + n[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this;
  }
  clampLength(t, e) {
    let i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Math.max(t, Math.min(e, i)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    let e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    let i = this.dot(t) / e;
    return Math.acos(ii(i, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    let e = this.x - t.x, i = this.y - t.y;
    return e * e + i * i;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, i) {
    return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    let i = Math.cos(e), n = Math.sin(e), s = this.x - t.x, o = this.y - t.y;
    return this.x = s * i - o * n + t.x, this.y = s * n + o * i + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, Jt = class _Jt {
  constructor(t, e, i, n, s, o, r, l, c) {
    _Jt.prototype.isMatrix3 = !0, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, i, n, s, o, r, l, c);
  }
  set(t, e, i, n, s, o, r, l, c) {
    let h = this.elements;
    return h[0] = t, h[1] = n, h[2] = r, h[3] = e, h[4] = s, h[5] = l, h[6] = i, h[7] = o, h[8] = c, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(t) {
    let e = this.elements, i = t.elements;
    return e[0] = i[0], e[1] = i[1], e[2] = i[2], e[3] = i[3], e[4] = i[4], e[5] = i[5], e[6] = i[6], e[7] = i[7], e[8] = i[8], this;
  }
  extractBasis(t, e, i) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    let e = t.elements;
    return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    let i = t.elements, n = e.elements, s = this.elements, o = i[0], r = i[3], l = i[6], c = i[1], h = i[4], d = i[7], u = i[2], A = i[5], p = i[8], g = n[0], m = n[3], f = n[6], x = n[1], M = n[4], b = n[7], V = n[2], S = n[5], w = n[8];
    return s[0] = o * g + r * x + l * V, s[3] = o * m + r * M + l * S, s[6] = o * f + r * b + l * w, s[1] = c * g + h * x + d * V, s[4] = c * m + h * M + d * S, s[7] = c * f + h * b + d * w, s[2] = u * g + A * x + p * V, s[5] = u * m + A * M + p * S, s[8] = u * f + A * b + p * w, this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], i = t[1], n = t[2], s = t[3], o = t[4], r = t[5], l = t[6], c = t[7], h = t[8];
    return e * o * h - e * r * c - i * s * h + i * r * l + n * s * c - n * o * l;
  }
  invert() {
    let t = this.elements, e = t[0], i = t[1], n = t[2], s = t[3], o = t[4], r = t[5], l = t[6], c = t[7], h = t[8], d = h * o - r * c, u = r * l - h * s, A = c * s - o * l, p = e * d + i * u + n * A;
    if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let g = 1 / p;
    return t[0] = d * g, t[1] = (n * c - h * i) * g, t[2] = (r * i - n * o) * g, t[3] = u * g, t[4] = (h * e - n * l) * g, t[5] = (n * s - r * e) * g, t[6] = A * g, t[7] = (i * l - c * e) * g, t[8] = (o * e - i * s) * g, this;
  }
  transpose() {
    let t, e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    let e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, i, n, s, o, r) {
    let l = Math.cos(s), c = Math.sin(s);
    return this.set(i * l, i * c, -i * (l * o + c * r) + o + t, -n * c, n * l, -n * (-c * o + l * r) + r + e, 0, 0, 1), this;
  }
  scale(t, e) {
    return this.premultiply(rr.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(rr.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(rr.makeTranslation(t, e)), this;
  }
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this;
  }
  makeRotation(t) {
    let e = Math.cos(t), i = Math.sin(t);
    return this.set(e, -i, 0, i, e, 0, 0, 0, 1), this;
  }
  makeScale(t, e) {
    return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this;
  }
  equals(t) {
    let e = this.elements, i = t.elements;
    for (let n = 0; n < 9; n++) if (e[n] !== i[n]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let i = 0; i < 9; i++) this.elements[i] = t[i + e];
    return this;
  }
  toArray(t = [], e = 0) {
    let i = this.elements;
    return t[e] = i[0], t[e + 1] = i[1], t[e + 2] = i[2], t[e + 3] = i[3], t[e + 4] = i[4], t[e + 5] = i[5], t[e + 6] = i[6], t[e + 7] = i[7], t[e + 8] = i[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}, rr = new Jt();
function Vu(a) {
  for (let t = a.length - 1; t >= 0; --t) if (a[t] >= 65535) return !0;
  return !1;
}
function ka(a) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", a);
}
function Jf() {
  let a = ka("canvas");
  return a.style.display = "block", a;
}
var th = {};
function ga(a) {
  a in th || (th[a] = !0, console.warn(a));
}
function Zf(a, t, e) {
  return new Promise(function(i, n) {
    function s() {
      switch (a.clientWaitSync(t, a.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case a.WAIT_FAILED:
          n();
          break;
        case a.TIMEOUT_EXPIRED:
          setTimeout(s, e);
          break;
        default:
          i();
      }
    }
    setTimeout(s, e);
  });
}
function Xf(a) {
  let t = a.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function _f(a) {
  let t = a.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
var le = { enabled: !0, workingColorSpace: li, spaces: {}, convert: function(a, t, e) {
  return this.enabled === !1 || t === e || !t || !e || (this.spaces[t].transfer === Se && (a.r = fn(a.r), a.g = fn(a.g), a.b = fn(a.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (a.applyMatrix3(this.spaces[t].toXYZ), a.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === Se && (a.r = Ds(a.r), a.g = Ds(a.g), a.b = Ds(a.b))), a;
}, fromWorkingColorSpace: function(a, t) {
  return this.convert(a, this.workingColorSpace, t);
}, toWorkingColorSpace: function(a, t) {
  return this.convert(a, t, this.workingColorSpace);
}, getPrimaries: function(a) {
  return this.spaces[a].primaries;
}, getTransfer: function(a) {
  return a === Tn ? jo : this.spaces[a].transfer;
}, getLuminanceCoefficients: function(a, t = this.workingColorSpace) {
  return a.fromArray(this.spaces[t].luminanceCoefficients);
}, define: function(a) {
  Object.assign(this.spaces, a);
}, _getMatrix: function(a, t, e) {
  return a.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ);
}, _getDrawingBufferColorSpace: function(a) {
  return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace;
}, _getUnpackColorSpace: function(a = this.workingColorSpace) {
  return this.spaces[a].workingColorSpaceConfig.unpackColorSpace;
} };
function fn(a) {
  return a < 0.04045 ? a * 0.0773993808 : Math.pow(a * 0.9478672986 + 0.0521327014, 2.4);
}
function Ds(a) {
  return a < 31308e-7 ? a * 12.92 : 1.055 * Math.pow(a, 0.41666) - 0.055;
}
var eh = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], ih = [0.2126, 0.7152, 0.0722], nh = [0.3127, 0.329], sh = new Jt().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), ah = new Jt().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
le.define({ [li]: { primaries: eh, whitePoint: nh, transfer: jo, toXYZ: sh, fromXYZ: ah, luminanceCoefficients: ih, workingColorSpaceConfig: { unpackColorSpace: Qe }, outputColorSpaceConfig: { drawingBufferColorSpace: Qe } }, [Qe]: { primaries: eh, whitePoint: nh, transfer: Se, toXYZ: sh, fromXYZ: ah, luminanceCoefficients: ih, outputColorSpaceConfig: { drawingBufferColorSpace: Qe } } });
var as, $f = class {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
    let e;
    if (t instanceof HTMLCanvasElement) e = t;
    else {
      as === void 0 && (as = ka("canvas")), as.width = t.width, as.height = t.height;
      let i = as.getContext("2d");
      t instanceof ImageData ? i.putImageData(t, 0, 0) : i.drawImage(t, 0, 0, t.width, t.height), e = as;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      let e = ka("canvas");
      e.width = t.width, e.height = t.height;
      let i = e.getContext("2d");
      i.drawImage(t, 0, 0, t.width, t.height);
      let n = i.getImageData(0, 0, t.width, t.height), s = n.data;
      for (let o = 0; o < s.length; o++) s[o] = fn(s[o] / 255) * 255;
      return i.putImageData(n, 0, 0), e;
    } else if (t.data) {
      let e = t.data.slice(0);
      for (let i = 0; i < e.length; i++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[i] = Math.floor(fn(e[i] / 255) * 255) : e[i] = fn(e[i]);
      return { data: e, width: t.width, height: t.height };
    } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}, tp = 0, yu = class {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: tp++ }), this.uuid = Gi(), this.data = t, this.dataReady = !0, this.version = 0;
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
    let i = { uuid: this.uuid, url: "" }, n = this.data;
    if (n !== null) {
      let s;
      if (Array.isArray(n)) {
        s = [];
        for (let o = 0, r = n.length; o < r; o++) n[o].isDataTexture ? s.push(lr(n[o].image)) : s.push(lr(n[o]));
      } else s = lr(n);
      i.url = s;
    }
    return e || (t.images[this.uuid] = i), i;
  }
};
function lr(a) {
  return typeof HTMLImageElement < "u" && a instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && a instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && a instanceof ImageBitmap ? $f.getDataURL(a) : a.data ? { data: Array.from(a.data), width: a.width, height: a.height, type: a.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
var ep = 0, We = class _We extends $n {
  constructor(t = _We.DEFAULT_IMAGE, e = _We.DEFAULT_MAPPING, i = kn, n = kn, s = bi, o = un, r = vi, l = gn, c = _We.DEFAULT_ANISOTROPY, h = Tn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: ep++ }), this.uuid = Gi(), this.name = "", this.source = new yu(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = i, this.wrapT = n, this.magFilter = s, this.minFilter = o, this.anisotropy = c, this.format = r, this.internalFormat = null, this.type = l, this.offset = new te(0, 0), this.repeat = new te(1, 1), this.center = new te(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Jt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
    let i = { metadata: { version: 4.6, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(t).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (i.userData = this.userData), e || (t.textures[this.uuid] = i), i;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== hu) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
      case Ps:
        t.x = t.x - Math.floor(t.x);
        break;
      case kn:
        t.x = t.x < 0 ? 0 : 1;
        break;
      case No:
        Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
        break;
    }
    if (t.y < 0 || t.y > 1) switch (this.wrapT) {
      case Ps:
        t.y = t.y - Math.floor(t.y);
        break;
      case kn:
        t.y = t.y < 0 ? 0 : 1;
        break;
      case No:
        Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
        break;
    }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(t) {
    t === !0 && this.pmremVersion++;
  }
};
We.DEFAULT_IMAGE = null;
We.DEFAULT_MAPPING = hu;
We.DEFAULT_ANISOTROPY = 1;
var Zt = class _Zt {
  constructor(t = 0, e = 0, i = 0, n = 1) {
    _Zt.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = i, this.w = n;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, i, n) {
    return this.x = t, this.y = e, this.z = i, this.w = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    let e = this.x, i = this.y, n = this.z, s = this.w, o = t.elements;
    return this.x = o[0] * e + o[4] * i + o[8] * n + o[12] * s, this.y = o[1] * e + o[5] * i + o[9] * n + o[13] * s, this.z = o[2] * e + o[6] * i + o[10] * n + o[14] * s, this.w = o[3] * e + o[7] * i + o[11] * n + o[15] * s, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    let e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, i, n, s, l = t.elements, c = l[0], h = l[4], d = l[8], u = l[1], A = l[5], p = l[9], g = l[2], m = l[6], f = l[10];
    if (Math.abs(h - u) < 0.01 && Math.abs(d - g) < 0.01 && Math.abs(p - m) < 0.01) {
      if (Math.abs(h + u) < 0.1 && Math.abs(d + g) < 0.1 && Math.abs(p + m) < 0.1 && Math.abs(c + A + f - 3) < 0.1) return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      let M = (c + 1) / 2, b = (A + 1) / 2, V = (f + 1) / 2, S = (h + u) / 4, w = (d + g) / 4, C = (p + m) / 4;
      return M > b && M > V ? M < 0.01 ? (i = 0, n = 0.707106781, s = 0.707106781) : (i = Math.sqrt(M), n = S / i, s = w / i) : b > V ? b < 0.01 ? (i = 0.707106781, n = 0, s = 0.707106781) : (n = Math.sqrt(b), i = S / n, s = C / n) : V < 0.01 ? (i = 0.707106781, n = 0.707106781, s = 0) : (s = Math.sqrt(V), i = w / s, n = C / s), this.set(i, n, s, e), this;
    }
    let x = Math.sqrt((m - p) * (m - p) + (d - g) * (d - g) + (u - h) * (u - h));
    return Math.abs(x) < 1e-3 && (x = 1), this.x = (m - p) / x, this.y = (d - g) / x, this.z = (u - h) / x, this.w = Math.acos((c + A + f - 1) / 2), this;
  }
  setFromMatrixPosition(t) {
    let e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this.w = Math.max(t.w, Math.min(e.w, this.w)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this.w = Math.max(t, Math.min(e, this.w)), this;
  }
  clampLength(t, e) {
    let i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Math.max(t, Math.min(e, i)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, i) {
    return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this.z = t.z + (e.z - t.z) * i, this.w = t.w + (e.w - t.w) * i, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}, ip = class extends $n {
  constructor(t = 1, e = 1, i = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new Zt(0, 0, t, e), this.scissorTest = !1, this.viewport = new Zt(0, 0, t, e);
    let n = { width: t, height: e, depth: 1 };
    i = Object.assign({ generateMipmaps: !1, internalFormat: null, minFilter: bi, depthBuffer: !0, stencilBuffer: !1, resolveDepthBuffer: !0, resolveStencilBuffer: !0, depthTexture: null, samples: 0, count: 1 }, i);
    let s = new We(n, i.mapping, i.wrapS, i.wrapT, i.magFilter, i.minFilter, i.format, i.type, i.anisotropy, i.colorSpace);
    s.flipY = !1, s.generateMipmaps = i.generateMipmaps, s.internalFormat = i.internalFormat, this.textures = [];
    let o = i.count;
    for (let r = 0; r < o; r++) this.textures[r] = s.clone(), this.textures[r].isRenderTargetTexture = !0;
    this.depthBuffer = i.depthBuffer, this.stencilBuffer = i.stencilBuffer, this.resolveDepthBuffer = i.resolveDepthBuffer, this.resolveStencilBuffer = i.resolveStencilBuffer, this.depthTexture = i.depthTexture, this.samples = i.samples;
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  setSize(t, e, i = 1) {
    if (this.width !== t || this.height !== e || this.depth !== i) {
      this.width = t, this.height = e, this.depth = i;
      for (let n = 0, s = this.textures.length; n < s; n++) this.textures[n].image.width = t, this.textures[n].image.height = e, this.textures[n].image.depth = i;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let i = 0, n = t.textures.length; i < n; i++) this.textures[i] = t.textures[i].clone(), this.textures[i].isRenderTargetTexture = !0;
    let e = Object.assign({}, t.texture.image);
    return this.texture.source = new yu(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, Zn = class extends ip {
  constructor(t = 1, e = 1, i = {}) {
    super(t, e, i), this.isWebGLRenderTarget = !0;
  }
}, wu = class extends We {
  constructor(t = null, e = 1, i = 1, n = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: t, width: e, height: i, depth: n }, this.magFilter = ri, this.minFilter = ri, this.wrapR = kn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}, np = class extends We {
  constructor(t = null, e = 1, i = 1, n = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: i, depth: n }, this.magFilter = ri, this.minFilter = ri, this.wrapR = kn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}, pe = class {
  constructor(t = 0, e = 0, i = 0, n = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = i, this._w = n;
  }
  static slerpFlat(t, e, i, n, s, o, r) {
    let l = i[n + 0], c = i[n + 1], h = i[n + 2], d = i[n + 3], u = s[o + 0], A = s[o + 1], p = s[o + 2], g = s[o + 3];
    if (r === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = d;
      return;
    }
    if (r === 1) {
      t[e + 0] = u, t[e + 1] = A, t[e + 2] = p, t[e + 3] = g;
      return;
    }
    if (d !== g || l !== u || c !== A || h !== p) {
      let m = 1 - r, f = l * u + c * A + h * p + d * g, x = f >= 0 ? 1 : -1, M = 1 - f * f;
      if (M > Number.EPSILON) {
        let V = Math.sqrt(M), S = Math.atan2(V, f * x);
        m = Math.sin(m * S) / V, r = Math.sin(r * S) / V;
      }
      let b = r * x;
      if (l = l * m + u * b, c = c * m + A * b, h = h * m + p * b, d = d * m + g * b, m === 1 - r) {
        let V = 1 / Math.sqrt(l * l + c * c + h * h + d * d);
        l *= V, c *= V, h *= V, d *= V;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = d;
  }
  static multiplyQuaternionsFlat(t, e, i, n, s, o) {
    let r = i[n], l = i[n + 1], c = i[n + 2], h = i[n + 3], d = s[o], u = s[o + 1], A = s[o + 2], p = s[o + 3];
    return t[e] = r * p + h * d + l * A - c * u, t[e + 1] = l * p + h * u + c * d - r * A, t[e + 2] = c * p + h * A + r * u - l * d, t[e + 3] = h * p - r * d - l * u - c * A, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, i, n) {
    return this._x = t, this._y = e, this._z = i, this._w = n, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = !0) {
    let i = t._x, n = t._y, s = t._z, o = t._order, r = Math.cos, l = Math.sin, c = r(i / 2), h = r(n / 2), d = r(s / 2), u = l(i / 2), A = l(n / 2), p = l(s / 2);
    switch (o) {
      case "XYZ":
        this._x = u * h * d + c * A * p, this._y = c * A * d - u * h * p, this._z = c * h * p + u * A * d, this._w = c * h * d - u * A * p;
        break;
      case "YXZ":
        this._x = u * h * d + c * A * p, this._y = c * A * d - u * h * p, this._z = c * h * p - u * A * d, this._w = c * h * d + u * A * p;
        break;
      case "ZXY":
        this._x = u * h * d - c * A * p, this._y = c * A * d + u * h * p, this._z = c * h * p + u * A * d, this._w = c * h * d - u * A * p;
        break;
      case "ZYX":
        this._x = u * h * d - c * A * p, this._y = c * A * d + u * h * p, this._z = c * h * p - u * A * d, this._w = c * h * d + u * A * p;
        break;
      case "YZX":
        this._x = u * h * d + c * A * p, this._y = c * A * d + u * h * p, this._z = c * h * p - u * A * d, this._w = c * h * d - u * A * p;
        break;
      case "XZY":
        this._x = u * h * d - c * A * p, this._y = c * A * d - u * h * p, this._z = c * h * p + u * A * d, this._w = c * h * d + u * A * p;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    let i = e / 2, n = Math.sin(i);
    return this._x = t.x * n, this._y = t.y * n, this._z = t.z * n, this._w = Math.cos(i), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    let e = t.elements, i = e[0], n = e[4], s = e[8], o = e[1], r = e[5], l = e[9], c = e[2], h = e[6], d = e[10], u = i + r + d;
    if (u > 0) {
      let A = 0.5 / Math.sqrt(u + 1);
      this._w = 0.25 / A, this._x = (h - l) * A, this._y = (s - c) * A, this._z = (o - n) * A;
    } else if (i > r && i > d) {
      let A = 2 * Math.sqrt(1 + i - r - d);
      this._w = (h - l) / A, this._x = 0.25 * A, this._y = (n + o) / A, this._z = (s + c) / A;
    } else if (r > d) {
      let A = 2 * Math.sqrt(1 + r - i - d);
      this._w = (s - c) / A, this._x = (n + o) / A, this._y = 0.25 * A, this._z = (l + h) / A;
    } else {
      let A = 2 * Math.sqrt(1 + d - i - r);
      this._w = (o - n) / A, this._x = (s + c) / A, this._y = (l + h) / A, this._z = 0.25 * A;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let i = t.dot(e) + 1;
    return i < Number.EPSILON ? (i = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = i)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = i), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(ii(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    let i = this.angleTo(t);
    if (i === 0) return this;
    let n = Math.min(1, e / i);
    return this.slerp(t, n), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    let i = t._x, n = t._y, s = t._z, o = t._w, r = e._x, l = e._y, c = e._z, h = e._w;
    return this._x = i * h + o * r + n * c - s * l, this._y = n * h + o * l + s * r - i * c, this._z = s * h + o * c + i * l - n * r, this._w = o * h - i * r - n * l - s * c, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    let i = this._x, n = this._y, s = this._z, o = this._w, r = o * t._w + i * t._x + n * t._y + s * t._z;
    if (r < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, r = -r) : this.copy(t), r >= 1) return this._w = o, this._x = i, this._y = n, this._z = s, this;
    let l = 1 - r * r;
    if (l <= Number.EPSILON) {
      let A = 1 - e;
      return this._w = A * o + e * this._w, this._x = A * i + e * this._x, this._y = A * n + e * this._y, this._z = A * s + e * this._z, this.normalize(), this;
    }
    let c = Math.sqrt(l), h = Math.atan2(c, r), d = Math.sin((1 - e) * h) / c, u = Math.sin(e * h) / c;
    return this._w = o * d + this._w * u, this._x = i * d + this._x * u, this._y = n * d + this._y * u, this._z = s * d + this._z * u, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, i) {
    return this.copy(t).slerp(e, i);
  }
  random() {
    let t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), i = Math.random(), n = Math.sqrt(1 - i), s = Math.sqrt(i);
    return this.set(n * Math.sin(t), n * Math.cos(t), s * Math.sin(e), s * Math.cos(e));
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}, T = class _T {
  constructor(t = 0, e = 0, i = 0) {
    _T.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = i;
  }
  set(t, e, i) {
    return i === void 0 && (i = this.z), this.x = t, this.y = e, this.z = i, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(oh.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(oh.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    let e = this.x, i = this.y, n = this.z, s = t.elements;
    return this.x = s[0] * e + s[3] * i + s[6] * n, this.y = s[1] * e + s[4] * i + s[7] * n, this.z = s[2] * e + s[5] * i + s[8] * n, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    let e = this.x, i = this.y, n = this.z, s = t.elements, o = 1 / (s[3] * e + s[7] * i + s[11] * n + s[15]);
    return this.x = (s[0] * e + s[4] * i + s[8] * n + s[12]) * o, this.y = (s[1] * e + s[5] * i + s[9] * n + s[13]) * o, this.z = (s[2] * e + s[6] * i + s[10] * n + s[14]) * o, this;
  }
  applyQuaternion(t) {
    let e = this.x, i = this.y, n = this.z, s = t.x, o = t.y, r = t.z, l = t.w, c = 2 * (o * n - r * i), h = 2 * (r * e - s * n), d = 2 * (s * i - o * e);
    return this.x = e + l * c + o * d - r * h, this.y = i + l * h + r * c - s * d, this.z = n + l * d + s * h - o * c, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    let e = this.x, i = this.y, n = this.z, s = t.elements;
    return this.x = s[0] * e + s[4] * i + s[8] * n, this.y = s[1] * e + s[5] * i + s[9] * n, this.z = s[2] * e + s[6] * i + s[10] * n, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this;
  }
  clampLength(t, e) {
    let i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Math.max(t, Math.min(e, i)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, i) {
    return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this.z = t.z + (e.z - t.z) * i, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    let i = t.x, n = t.y, s = t.z, o = e.x, r = e.y, l = e.z;
    return this.x = n * l - s * r, this.y = s * o - i * l, this.z = i * r - n * o, this;
  }
  projectOnVector(t) {
    let e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    let i = t.dot(this) / e;
    return this.copy(t).multiplyScalar(i);
  }
  projectOnPlane(t) {
    return cr.copy(this).projectOnVector(t), this.sub(cr);
  }
  reflect(t) {
    return this.sub(cr.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    let e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    let i = this.dot(t) / e;
    return Math.acos(ii(i, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    let e = this.x - t.x, i = this.y - t.y, n = this.z - t.z;
    return e * e + i * i + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, i) {
    let n = Math.sin(e) * t;
    return this.x = n * Math.sin(i), this.y = Math.cos(e) * t, this.z = n * Math.cos(i), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, i) {
    return this.x = t * Math.sin(e), this.y = i, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    let e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    let e = this.setFromMatrixColumn(t, 0).length(), i = this.setFromMatrixColumn(t, 1).length(), n = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = i, this.z = n, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    let t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, i = Math.sqrt(1 - e * e);
    return this.x = i * Math.cos(t), this.y = e, this.z = i * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}, cr = new T(), oh = new pe(), Ee = class {
  constructor(t = new T(1 / 0, 1 / 0, 1 / 0), e = new T(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, i = t.length; e < i; e += 3) this.expandByPoint(Di.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, i = t.count; e < i; e++) this.expandByPoint(Di.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, i = t.length; e < i; e++) this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    let i = Di.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(i), this.max.copy(t).add(i), this;
  }
  setFromObject(t, e = !1) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = !1) {
    t.updateWorldMatrix(!1, !1);
    let i = t.geometry;
    if (i !== void 0) {
      let s = i.getAttribute("position");
      if (e === !0 && s !== void 0 && t.isInstancedMesh !== !0) for (let o = 0, r = s.count; o < r; o++) t.isMesh === !0 ? t.getVertexPosition(o, Di) : Di.fromBufferAttribute(s, o), Di.applyMatrix4(t.matrixWorld), this.expandByPoint(Di);
      else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Qa.copy(t.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), Qa.copy(i.boundingBox)), Qa.applyMatrix4(t.matrixWorld), this.union(Qa);
    }
    let n = t.children;
    for (let s = 0, o = n.length; s < o; s++) this.expandByObject(n[s], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, Di), Di.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, i;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, i = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, i = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, i += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, i += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, i += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, i += t.normal.z * this.min.z), e <= -t.constant && i >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty()) return !1;
    this.getCenter(aa), Ga.subVectors(this.max, aa), os.subVectors(t.a, aa), rs.subVectors(t.b, aa), ls.subVectors(t.c, aa), qn.subVectors(rs, os), En.subVectors(ls, rs), Un.subVectors(os, ls);
    let e = [0, -qn.z, qn.y, 0, -En.z, En.y, 0, -Un.z, Un.y, qn.z, 0, -qn.x, En.z, 0, -En.x, Un.z, 0, -Un.x, -qn.y, qn.x, 0, -En.y, En.x, 0, -Un.y, Un.x, 0];
    return !hr(e, os, rs, ls, Ga) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !hr(e, os, rs, ls, Ga)) ? !1 : (Oa.crossVectors(qn, En), e = [Oa.x, Oa.y, Oa.z], hr(e, os, rs, ls, Ga));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, Di).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(Di).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (en[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), en[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), en[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), en[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), en[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), en[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), en[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), en[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(en), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}, en = [new T(), new T(), new T(), new T(), new T(), new T(), new T(), new T()], Di = new T(), Qa = new Ee(), os = new T(), rs = new T(), ls = new T(), qn = new T(), En = new T(), Un = new T(), aa = new T(), Ga = new T(), Oa = new T(), Ln = new T();
function hr(a, t, e, i, n) {
  for (let s = 0, o = a.length - 3; s <= o; s += 3) {
    Ln.fromArray(a, s);
    let r = n.x * Math.abs(Ln.x) + n.y * Math.abs(Ln.y) + n.z * Math.abs(Ln.z), l = t.dot(Ln), c = e.dot(Ln), h = i.dot(Ln);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > r) return !1;
  }
  return !0;
}
var sp = new Ee(), oa = new T(), dr = new T(), Ri = class {
  constructor(t = new T(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    let i = this.center;
    e !== void 0 ? i.copy(e) : sp.setFromPoints(t).getCenter(i);
    let n = 0;
    for (let s = 0, o = t.length; s < o; s++) n = Math.max(n, i.distanceToSquared(t[s]));
    return this.radius = Math.sqrt(n), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    let e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    let i = this.center.distanceToSquared(t);
    return e.copy(t), i > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this;
    oa.subVectors(t, this.center);
    let e = oa.lengthSq();
    if (e > this.radius * this.radius) {
      let i = Math.sqrt(e), n = (i - this.radius) * 0.5;
      this.center.addScaledVector(oa, n / i), this.radius += n;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (dr.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(oa.copy(t.center).add(dr)), this.expandByPoint(oa.copy(t.center).sub(dr))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, nn = new T(), ur = new T(), Ya = new T(), Sn = new T(), Ar = new T(), Wa = new T(), fr = new T(), Jo = class {
  constructor(t = new T(), e = new T(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, nn)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    let i = e.dot(this.direction);
    return i < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, i);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    let e = nn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (nn.copy(this.origin).addScaledVector(this.direction, e), nn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, i, n) {
    ur.copy(t).add(e).multiplyScalar(0.5), Ya.copy(e).sub(t).normalize(), Sn.copy(this.origin).sub(ur);
    let s = t.distanceTo(e) * 0.5, o = -this.direction.dot(Ya), r = Sn.dot(this.direction), l = -Sn.dot(Ya), c = Sn.lengthSq(), h = Math.abs(1 - o * o), d, u, A, p;
    if (h > 0) if (d = o * l - r, u = o * r - l, p = s * h, d >= 0) if (u >= -p) if (u <= p) {
      let g = 1 / h;
      d *= g, u *= g, A = d * (d + o * u + 2 * r) + u * (o * d + u + 2 * l) + c;
    } else u = s, d = Math.max(0, -(o * u + r)), A = -d * d + u * (u + 2 * l) + c;
    else u = -s, d = Math.max(0, -(o * u + r)), A = -d * d + u * (u + 2 * l) + c;
    else u <= -p ? (d = Math.max(0, -(-o * s + r)), u = d > 0 ? -s : Math.min(Math.max(-s, -l), s), A = -d * d + u * (u + 2 * l) + c) : u <= p ? (d = 0, u = Math.min(Math.max(-s, -l), s), A = u * (u + 2 * l) + c) : (d = Math.max(0, -(o * s + r)), u = d > 0 ? s : Math.min(Math.max(-s, -l), s), A = -d * d + u * (u + 2 * l) + c);
    else u = o > 0 ? -s : s, d = Math.max(0, -(o * u + r)), A = -d * d + u * (u + 2 * l) + c;
    return i && i.copy(this.origin).addScaledVector(this.direction, d), n && n.copy(ur).addScaledVector(Ya, u), A;
  }
  intersectSphere(t, e) {
    nn.subVectors(t.center, this.origin);
    let i = nn.dot(this.direction), n = nn.dot(nn) - i * i, s = t.radius * t.radius;
    if (n > s) return null;
    let o = Math.sqrt(s - n), r = i - o, l = i + o;
    return l < 0 ? null : r < 0 ? this.at(l, e) : this.at(r, e);
  }
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    let e = t.normal.dot(this.direction);
    if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    let i = -(this.origin.dot(t.normal) + t.constant) / e;
    return i >= 0 ? i : null;
  }
  intersectPlane(t, e) {
    let i = this.distanceToPlane(t);
    return i === null ? null : this.at(i, e);
  }
  intersectsPlane(t) {
    let e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let i, n, s, o, r, l, c = 1 / this.direction.x, h = 1 / this.direction.y, d = 1 / this.direction.z, u = this.origin;
    return c >= 0 ? (i = (t.min.x - u.x) * c, n = (t.max.x - u.x) * c) : (i = (t.max.x - u.x) * c, n = (t.min.x - u.x) * c), h >= 0 ? (s = (t.min.y - u.y) * h, o = (t.max.y - u.y) * h) : (s = (t.max.y - u.y) * h, o = (t.min.y - u.y) * h), i > o || s > n || ((s > i || isNaN(i)) && (i = s), (o < n || isNaN(n)) && (n = o), d >= 0 ? (r = (t.min.z - u.z) * d, l = (t.max.z - u.z) * d) : (r = (t.max.z - u.z) * d, l = (t.min.z - u.z) * d), i > l || r > n) || ((r > i || i !== i) && (i = r), (l < n || n !== n) && (n = l), n < 0) ? null : this.at(i >= 0 ? i : n, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, nn) !== null;
  }
  intersectTriangle(t, e, i, n, s) {
    Ar.subVectors(e, t), Wa.subVectors(i, t), fr.crossVectors(Ar, Wa);
    let o = this.direction.dot(fr), r;
    if (o > 0) {
      if (n) return null;
      r = 1;
    } else if (o < 0) r = -1, o = -o;
    else return null;
    Sn.subVectors(this.origin, t);
    let l = r * this.direction.dot(Wa.crossVectors(Sn, Wa));
    if (l < 0) return null;
    let c = r * this.direction.dot(Ar.cross(Sn));
    if (c < 0 || l + c > o) return null;
    let h = -r * Sn.dot(fr);
    return h < 0 ? null : this.at(h / o, s);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, vt = class _vt {
  constructor(t, e, i, n, s, o, r, l, c, h, d, u, A, p, g, m) {
    _vt.prototype.isMatrix4 = !0, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, i, n, s, o, r, l, c, h, d, u, A, p, g, m);
  }
  set(t, e, i, n, s, o, r, l, c, h, d, u, A, p, g, m) {
    let f = this.elements;
    return f[0] = t, f[4] = e, f[8] = i, f[12] = n, f[1] = s, f[5] = o, f[9] = r, f[13] = l, f[2] = c, f[6] = h, f[10] = d, f[14] = u, f[3] = A, f[7] = p, f[11] = g, f[15] = m, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new _vt().fromArray(this.elements);
  }
  copy(t) {
    let e = this.elements, i = t.elements;
    return e[0] = i[0], e[1] = i[1], e[2] = i[2], e[3] = i[3], e[4] = i[4], e[5] = i[5], e[6] = i[6], e[7] = i[7], e[8] = i[8], e[9] = i[9], e[10] = i[10], e[11] = i[11], e[12] = i[12], e[13] = i[13], e[14] = i[14], e[15] = i[15], this;
  }
  copyPosition(t) {
    let e = this.elements, i = t.elements;
    return e[12] = i[12], e[13] = i[13], e[14] = i[14], this;
  }
  setFromMatrix3(t) {
    let e = t.elements;
    return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(t, e, i) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, i) {
    return this.set(t.x, e.x, i.x, 0, t.y, e.y, i.y, 0, t.z, e.z, i.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(t) {
    let e = this.elements, i = t.elements, n = 1 / cs.setFromMatrixColumn(t, 0).length(), s = 1 / cs.setFromMatrixColumn(t, 1).length(), o = 1 / cs.setFromMatrixColumn(t, 2).length();
    return e[0] = i[0] * n, e[1] = i[1] * n, e[2] = i[2] * n, e[3] = 0, e[4] = i[4] * s, e[5] = i[5] * s, e[6] = i[6] * s, e[7] = 0, e[8] = i[8] * o, e[9] = i[9] * o, e[10] = i[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    let e = this.elements, i = t.x, n = t.y, s = t.z, o = Math.cos(i), r = Math.sin(i), l = Math.cos(n), c = Math.sin(n), h = Math.cos(s), d = Math.sin(s);
    if (t.order === "XYZ") {
      let u = o * h, A = o * d, p = r * h, g = r * d;
      e[0] = l * h, e[4] = -l * d, e[8] = c, e[1] = A + p * c, e[5] = u - g * c, e[9] = -r * l, e[2] = g - u * c, e[6] = p + A * c, e[10] = o * l;
    } else if (t.order === "YXZ") {
      let u = l * h, A = l * d, p = c * h, g = c * d;
      e[0] = u + g * r, e[4] = p * r - A, e[8] = o * c, e[1] = o * d, e[5] = o * h, e[9] = -r, e[2] = A * r - p, e[6] = g + u * r, e[10] = o * l;
    } else if (t.order === "ZXY") {
      let u = l * h, A = l * d, p = c * h, g = c * d;
      e[0] = u - g * r, e[4] = -o * d, e[8] = p + A * r, e[1] = A + p * r, e[5] = o * h, e[9] = g - u * r, e[2] = -o * c, e[6] = r, e[10] = o * l;
    } else if (t.order === "ZYX") {
      let u = o * h, A = o * d, p = r * h, g = r * d;
      e[0] = l * h, e[4] = p * c - A, e[8] = u * c + g, e[1] = l * d, e[5] = g * c + u, e[9] = A * c - p, e[2] = -c, e[6] = r * l, e[10] = o * l;
    } else if (t.order === "YZX") {
      let u = o * l, A = o * c, p = r * l, g = r * c;
      e[0] = l * h, e[4] = g - u * d, e[8] = p * d + A, e[1] = d, e[5] = o * h, e[9] = -r * h, e[2] = -c * h, e[6] = A * d + p, e[10] = u - g * d;
    } else if (t.order === "XZY") {
      let u = o * l, A = o * c, p = r * l, g = r * c;
      e[0] = l * h, e[4] = -d, e[8] = c * h, e[1] = u * d + g, e[5] = o * h, e[9] = A * d - p, e[2] = p * d - A, e[6] = r * h, e[10] = g * d + u;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(ap, t, op);
  }
  lookAt(t, e, i) {
    let n = this.elements;
    return mi.subVectors(t, e), mi.lengthSq() === 0 && (mi.z = 1), mi.normalize(), Vn.crossVectors(i, mi), Vn.lengthSq() === 0 && (Math.abs(i.z) === 1 ? mi.x += 1e-4 : mi.z += 1e-4, mi.normalize(), Vn.crossVectors(i, mi)), Vn.normalize(), Ka.crossVectors(mi, Vn), n[0] = Vn.x, n[4] = Ka.x, n[8] = mi.x, n[1] = Vn.y, n[5] = Ka.y, n[9] = mi.y, n[2] = Vn.z, n[6] = Ka.z, n[10] = mi.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    let i = t.elements, n = e.elements, s = this.elements, o = i[0], r = i[4], l = i[8], c = i[12], h = i[1], d = i[5], u = i[9], A = i[13], p = i[2], g = i[6], m = i[10], f = i[14], x = i[3], M = i[7], b = i[11], V = i[15], S = n[0], w = n[4], C = n[8], E = n[12], q = n[1], R = n[5], F = n[9], z = n[13], H = n[2], G = n[6], W = n[10], J = n[14], P = n[3], ot = n[7], ct = n[11], qt = n[15];
    return s[0] = o * S + r * q + l * H + c * P, s[4] = o * w + r * R + l * G + c * ot, s[8] = o * C + r * F + l * W + c * ct, s[12] = o * E + r * z + l * J + c * qt, s[1] = h * S + d * q + u * H + A * P, s[5] = h * w + d * R + u * G + A * ot, s[9] = h * C + d * F + u * W + A * ct, s[13] = h * E + d * z + u * J + A * qt, s[2] = p * S + g * q + m * H + f * P, s[6] = p * w + g * R + m * G + f * ot, s[10] = p * C + g * F + m * W + f * ct, s[14] = p * E + g * z + m * J + f * qt, s[3] = x * S + M * q + b * H + V * P, s[7] = x * w + M * R + b * G + V * ot, s[11] = x * C + M * F + b * W + V * ct, s[15] = x * E + M * z + b * J + V * qt, this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], i = t[4], n = t[8], s = t[12], o = t[1], r = t[5], l = t[9], c = t[13], h = t[2], d = t[6], u = t[10], A = t[14], p = t[3], g = t[7], m = t[11], f = t[15];
    return p * (+s * l * d - n * c * d - s * r * u + i * c * u + n * r * A - i * l * A) + g * (+e * l * A - e * c * u + s * o * u - n * o * A + n * c * h - s * l * h) + m * (+e * c * d - e * r * A - s * o * d + i * o * A + s * r * h - i * c * h) + f * (-n * r * h - e * l * d + e * r * u + n * o * d - i * o * u + i * l * h);
  }
  transpose() {
    let t = this.elements, e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, i) {
    let n = this.elements;
    return t.isVector3 ? (n[12] = t.x, n[13] = t.y, n[14] = t.z) : (n[12] = t, n[13] = e, n[14] = i), this;
  }
  invert() {
    let t = this.elements, e = t[0], i = t[1], n = t[2], s = t[3], o = t[4], r = t[5], l = t[6], c = t[7], h = t[8], d = t[9], u = t[10], A = t[11], p = t[12], g = t[13], m = t[14], f = t[15], x = d * m * c - g * u * c + g * l * A - r * m * A - d * l * f + r * u * f, M = p * u * c - h * m * c - p * l * A + o * m * A + h * l * f - o * u * f, b = h * g * c - p * d * c + p * r * A - o * g * A - h * r * f + o * d * f, V = p * d * l - h * g * l - p * r * u + o * g * u + h * r * m - o * d * m, S = e * x + i * M + n * b + s * V;
    if (S === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let w = 1 / S;
    return t[0] = x * w, t[1] = (g * u * s - d * m * s - g * n * A + i * m * A + d * n * f - i * u * f) * w, t[2] = (r * m * s - g * l * s + g * n * c - i * m * c - r * n * f + i * l * f) * w, t[3] = (d * l * s - r * u * s - d * n * c + i * u * c + r * n * A - i * l * A) * w, t[4] = M * w, t[5] = (h * m * s - p * u * s + p * n * A - e * m * A - h * n * f + e * u * f) * w, t[6] = (p * l * s - o * m * s - p * n * c + e * m * c + o * n * f - e * l * f) * w, t[7] = (o * u * s - h * l * s + h * n * c - e * u * c - o * n * A + e * l * A) * w, t[8] = b * w, t[9] = (p * d * s - h * g * s - p * i * A + e * g * A + h * i * f - e * d * f) * w, t[10] = (o * g * s - p * r * s + p * i * c - e * g * c - o * i * f + e * r * f) * w, t[11] = (h * r * s - o * d * s - h * i * c + e * d * c + o * i * A - e * r * A) * w, t[12] = V * w, t[13] = (h * g * n - p * d * n + p * i * u - e * g * u - h * i * m + e * d * m) * w, t[14] = (p * r * n - o * g * n - p * i * l + e * g * l + o * i * m - e * r * m) * w, t[15] = (o * d * n - h * r * n + h * i * l - e * d * l - o * i * u + e * r * u) * w, this;
  }
  scale(t) {
    let e = this.elements, i = t.x, n = t.y, s = t.z;
    return e[0] *= i, e[4] *= n, e[8] *= s, e[1] *= i, e[5] *= n, e[9] *= s, e[2] *= i, e[6] *= n, e[10] *= s, e[3] *= i, e[7] *= n, e[11] *= s, this;
  }
  getMaxScaleOnAxis() {
    let t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], i = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], n = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, i, n));
  }
  makeTranslation(t, e, i) {
    return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, i, 0, 0, 0, 1), this;
  }
  makeRotationX(t) {
    let e = Math.cos(t), i = Math.sin(t);
    return this.set(1, 0, 0, 0, 0, e, -i, 0, 0, i, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(t) {
    let e = Math.cos(t), i = Math.sin(t);
    return this.set(e, 0, i, 0, 0, 1, 0, 0, -i, 0, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(t) {
    let e = Math.cos(t), i = Math.sin(t);
    return this.set(e, -i, 0, 0, i, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(t, e) {
    let i = Math.cos(e), n = Math.sin(e), s = 1 - i, o = t.x, r = t.y, l = t.z, c = s * o, h = s * r;
    return this.set(c * o + i, c * r - n * l, c * l + n * r, 0, c * r + n * l, h * r + i, h * l - n * o, 0, c * l - n * r, h * l + n * o, s * l * l + i, 0, 0, 0, 0, 1), this;
  }
  makeScale(t, e, i) {
    return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this;
  }
  makeShear(t, e, i, n, s, o) {
    return this.set(1, i, s, 0, t, 1, o, 0, e, n, 1, 0, 0, 0, 0, 1), this;
  }
  compose(t, e, i) {
    let n = this.elements, s = e._x, o = e._y, r = e._z, l = e._w, c = s + s, h = o + o, d = r + r, u = s * c, A = s * h, p = s * d, g = o * h, m = o * d, f = r * d, x = l * c, M = l * h, b = l * d, V = i.x, S = i.y, w = i.z;
    return n[0] = (1 - (g + f)) * V, n[1] = (A + b) * V, n[2] = (p - M) * V, n[3] = 0, n[4] = (A - b) * S, n[5] = (1 - (u + f)) * S, n[6] = (m + x) * S, n[7] = 0, n[8] = (p + M) * w, n[9] = (m - x) * w, n[10] = (1 - (u + g)) * w, n[11] = 0, n[12] = t.x, n[13] = t.y, n[14] = t.z, n[15] = 1, this;
  }
  decompose(t, e, i) {
    let n = this.elements, s = cs.set(n[0], n[1], n[2]).length(), o = cs.set(n[4], n[5], n[6]).length(), r = cs.set(n[8], n[9], n[10]).length();
    this.determinant() < 0 && (s = -s), t.x = n[12], t.y = n[13], t.z = n[14], Ui.copy(this);
    let c = 1 / s, h = 1 / o, d = 1 / r;
    return Ui.elements[0] *= c, Ui.elements[1] *= c, Ui.elements[2] *= c, Ui.elements[4] *= h, Ui.elements[5] *= h, Ui.elements[6] *= h, Ui.elements[8] *= d, Ui.elements[9] *= d, Ui.elements[10] *= d, e.setFromRotationMatrix(Ui), i.x = s, i.y = o, i.z = r, this;
  }
  makePerspective(t, e, i, n, s, o, r = An) {
    let l = this.elements, c = 2 * s / (e - t), h = 2 * s / (i - n), d = (e + t) / (e - t), u = (i + n) / (i - n), A, p;
    if (r === An) A = -(o + s) / (o - s), p = -2 * o * s / (o - s);
    else if (r === Qo) A = -o / (o - s), p = -o * s / (o - s);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + r);
    return l[0] = c, l[4] = 0, l[8] = d, l[12] = 0, l[1] = 0, l[5] = h, l[9] = u, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = A, l[14] = p, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, i, n, s, o, r = An) {
    let l = this.elements, c = 1 / (e - t), h = 1 / (i - n), d = 1 / (o - s), u = (e + t) * c, A = (i + n) * h, p, g;
    if (r === An) p = (o + s) * d, g = -2 * d;
    else if (r === Qo) p = s * d, g = -1 * d;
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + r);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -u, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -A, l[2] = 0, l[6] = 0, l[10] = g, l[14] = -p, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(t) {
    let e = this.elements, i = t.elements;
    for (let n = 0; n < 16; n++) if (e[n] !== i[n]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let i = 0; i < 16; i++) this.elements[i] = t[i + e];
    return this;
  }
  toArray(t = [], e = 0) {
    let i = this.elements;
    return t[e] = i[0], t[e + 1] = i[1], t[e + 2] = i[2], t[e + 3] = i[3], t[e + 4] = i[4], t[e + 5] = i[5], t[e + 6] = i[6], t[e + 7] = i[7], t[e + 8] = i[8], t[e + 9] = i[9], t[e + 10] = i[10], t[e + 11] = i[11], t[e + 12] = i[12], t[e + 13] = i[13], t[e + 14] = i[14], t[e + 15] = i[15], t;
  }
}, cs = new T(), Ui = new vt(), ap = new T(0, 0, 0), op = new T(1, 1, 1), Vn = new T(), Ka = new T(), mi = new T(), rh = new vt(), lh = new pe(), Ai = class _Ai {
  constructor(t = 0, e = 0, i = 0, n = _Ai.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = e, this._z = i, this._order = n;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, i, n = this._order) {
    return this._x = t, this._y = e, this._z = i, this._order = n, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, i = !0) {
    let n = t.elements, s = n[0], o = n[4], r = n[8], l = n[1], c = n[5], h = n[9], d = n[2], u = n[6], A = n[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(ii(r, -1, 1)), Math.abs(r) < 0.9999999 ? (this._x = Math.atan2(-h, A), this._z = Math.atan2(-o, s)) : (this._x = Math.atan2(u, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-ii(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(r, A), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-d, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(ii(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(-d, A), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, s));
        break;
      case "ZYX":
        this._y = Math.asin(-ii(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._x = Math.atan2(u, A), this._z = Math.atan2(l, s)) : (this._x = 0, this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin(ii(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-d, s)) : (this._x = 0, this._y = Math.atan2(r, A));
        break;
      case "XZY":
        this._z = Math.asin(-ii(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(u, c), this._y = Math.atan2(r, s)) : (this._x = Math.atan2(-h, A), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, i === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, i) {
    return rh.makeRotationFromQuaternion(t), this.setFromRotationMatrix(rh, e, i);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return lh.setFromEuler(this), this.setFromQuaternion(lh, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
};
Ai.DEFAULT_ORDER = "XYZ";
var vu = class {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}, rp = 0, ch = new T(), hs = new pe(), sn = new vt(), Ha = new T(), ra = new T(), lp = new T(), cp = new pe(), hh = new T(1, 0, 0), dh = new T(0, 1, 0), uh = new T(0, 0, 1), Ah = { type: "added" }, hp = { type: "removed" }, ds = { type: "childadded", child: null }, pr = { type: "childremoved", child: null }, Xt = class _Xt extends $n {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: rp++ }), this.uuid = Gi(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = _Xt.DEFAULT_UP.clone();
    let t = new T(), e = new Ai(), i = new pe(), n = new T(1, 1, 1);
    function s() {
      i.setFromEuler(e, !1);
    }
    function o() {
      e.setFromQuaternion(i, void 0, !1);
    }
    e._onChange(s), i._onChange(o), Object.defineProperties(this, { position: { configurable: !0, enumerable: !0, value: t }, rotation: { configurable: !0, enumerable: !0, value: e }, quaternion: { configurable: !0, enumerable: !0, value: i }, scale: { configurable: !0, enumerable: !0, value: n }, modelViewMatrix: { value: new vt() }, normalMatrix: { value: new Jt() } }), this.matrix = new vt(), this.matrixWorld = new vt(), this.matrixAutoUpdate = _Xt.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = _Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new vu(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return hs.setFromAxisAngle(t, e), this.quaternion.multiply(hs), this;
  }
  rotateOnWorldAxis(t, e) {
    return hs.setFromAxisAngle(t, e), this.quaternion.premultiply(hs), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(hh, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(dh, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(uh, t);
  }
  translateOnAxis(t, e) {
    return ch.copy(t).applyQuaternion(this.quaternion), this.position.add(ch.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(hh, t);
  }
  translateY(t) {
    return this.translateOnAxis(dh, t);
  }
  translateZ(t) {
    return this.translateOnAxis(uh, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(sn.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, i) {
    t.isVector3 ? Ha.copy(t) : Ha.set(t, e, i);
    let n = this.parent;
    this.updateWorldMatrix(!0, !1), ra.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? sn.lookAt(ra, Ha, this.up) : sn.lookAt(Ha, ra, this.up), this.quaternion.setFromRotationMatrix(sn), n && (sn.extractRotation(n.matrixWorld), hs.setFromRotationMatrix(sn), this.quaternion.premultiply(hs.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Ah), ds.child = t, this.dispatchEvent(ds), ds.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
      return this;
    }
    let e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(hp), pr.child = t, this.dispatchEvent(pr), pr.child = null), this;
  }
  removeFromParent() {
    let t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), sn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), sn.multiply(t.parent.matrixWorld)), t.applyMatrix4(sn), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(Ah), ds.child = t, this.dispatchEvent(ds), ds.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let i = 0, n = this.children.length; i < n; i++) {
      let o = this.children[i].getObjectByProperty(t, e);
      if (o !== void 0) return o;
    }
  }
  getObjectsByProperty(t, e, i = []) {
    this[t] === e && i.push(this);
    let n = this.children;
    for (let s = 0, o = n.length; s < o; s++) n[s].getObjectsByProperty(t, e, i);
    return i;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ra, t, lp), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ra, cp, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(!0, !1);
    let e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    let e = this.children;
    for (let i = 0, n = e.length; i < n; i++) e[i].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    let e = this.children;
    for (let i = 0, n = e.length; i < n; i++) e[i].traverseVisible(t);
  }
  traverseAncestors(t) {
    let e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
    let e = this.children;
    for (let i = 0, n = e.length; i < n; i++) e[i].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    let i = this.parent;
    if (t === !0 && i !== null && i.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) {
      let n = this.children;
      for (let s = 0, o = n.length; s < o; s++) n[s].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string", i = {};
    e && (t = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, i.metadata = { version: 4.6, type: "Object", generator: "Object3D.toJSON" });
    let n = {};
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.castShadow === !0 && (n.castShadow = !0), this.receiveShadow === !0 && (n.receiveShadow = !0), this.visible === !1 && (n.visible = !1), this.frustumCulled === !1 && (n.frustumCulled = !1), this.renderOrder !== 0 && (n.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (n.userData = this.userData), n.layers = this.layers.mask, n.matrix = this.matrix.toArray(), n.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (n.matrixAutoUpdate = !1), this.isInstancedMesh && (n.type = "InstancedMesh", n.count = this.count, n.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (n.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (n.type = "BatchedMesh", n.perObjectFrustumCulled = this.perObjectFrustumCulled, n.sortObjects = this.sortObjects, n.drawRanges = this._drawRanges, n.reservedRanges = this._reservedRanges, n.visibility = this._visibility, n.active = this._active, n.bounds = this._bounds.map((r) => ({ boxInitialized: r.boxInitialized, boxMin: r.box.min.toArray(), boxMax: r.box.max.toArray(), sphereInitialized: r.sphereInitialized, sphereRadius: r.sphere.radius, sphereCenter: r.sphere.center.toArray() })), n.maxInstanceCount = this._maxInstanceCount, n.maxVertexCount = this._maxVertexCount, n.maxIndexCount = this._maxIndexCount, n.geometryInitialized = this._geometryInitialized, n.geometryCount = this._geometryCount, n.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (n.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (n.boundingSphere = { center: n.boundingSphere.center.toArray(), radius: n.boundingSphere.radius }), this.boundingBox !== null && (n.boundingBox = { min: n.boundingBox.min.toArray(), max: n.boundingBox.max.toArray() }));
    function s(r, l) {
      return r[l.uuid] === void 0 && (r[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? n.background = this.background.toJSON() : this.background.isTexture && (n.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (n.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      n.geometry = s(t.geometries, this.geometry);
      let r = this.geometry.parameters;
      if (r !== void 0 && r.shapes !== void 0) {
        let l = r.shapes;
        if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
          let d = l[c];
          s(t.shapes, d);
        }
        else s(t.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (n.bindMode = this.bindMode, n.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(t.skeletons, this.skeleton), n.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let r = [];
      for (let l = 0, c = this.material.length; l < c; l++) r.push(s(t.materials, this.material[l]));
      n.material = r;
    } else n.material = s(t.materials, this.material);
    if (this.children.length > 0) {
      n.children = [];
      for (let r = 0; r < this.children.length; r++) n.children.push(this.children[r].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      n.animations = [];
      for (let r = 0; r < this.animations.length; r++) {
        let l = this.animations[r];
        n.animations.push(s(t.animations, l));
      }
    }
    if (e) {
      let r = o(t.geometries), l = o(t.materials), c = o(t.textures), h = o(t.images), d = o(t.shapes), u = o(t.skeletons), A = o(t.animations), p = o(t.nodes);
      r.length > 0 && (i.geometries = r), l.length > 0 && (i.materials = l), c.length > 0 && (i.textures = c), h.length > 0 && (i.images = h), d.length > 0 && (i.shapes = d), u.length > 0 && (i.skeletons = u), A.length > 0 && (i.animations = A), p.length > 0 && (i.nodes = p);
    }
    return i.object = n, i;
    function o(r) {
      let l = [];
      for (let c in r) {
        let h = r[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = !0) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0) for (let i = 0; i < t.children.length; i++) {
      let n = t.children[i];
      this.add(n.clone());
    }
    return this;
  }
};
Xt.DEFAULT_UP = new T(0, 1, 0);
Xt.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
var Li = new T(), an = new T(), mr = new T(), on = new T(), us = new T(), As = new T(), fh = new T(), gr = new T(), xr = new T(), br = new T(), Mr = new Zt(), qr = new Zt(), Er = new Zt(), Pi = class _Pi {
  constructor(t = new T(), e = new T(), i = new T()) {
    this.a = t, this.b = e, this.c = i;
  }
  static getNormal(t, e, i, n) {
    n.subVectors(i, e), Li.subVectors(t, e), n.cross(Li);
    let s = n.lengthSq();
    return s > 0 ? n.multiplyScalar(1 / Math.sqrt(s)) : n.set(0, 0, 0);
  }
  static getBarycoord(t, e, i, n, s) {
    Li.subVectors(n, e), an.subVectors(i, e), mr.subVectors(t, e);
    let o = Li.dot(Li), r = Li.dot(an), l = Li.dot(mr), c = an.dot(an), h = an.dot(mr), d = o * c - r * r;
    if (d === 0) return s.set(0, 0, 0), null;
    let u = 1 / d, A = (c * l - r * h) * u, p = (o * h - r * l) * u;
    return s.set(1 - A - p, p, A);
  }
  static containsPoint(t, e, i, n) {
    return this.getBarycoord(t, e, i, n, on) === null ? !1 : on.x >= 0 && on.y >= 0 && on.x + on.y <= 1;
  }
  static getInterpolation(t, e, i, n, s, o, r, l) {
    return this.getBarycoord(t, e, i, n, on) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(s, on.x), l.addScaledVector(o, on.y), l.addScaledVector(r, on.z), l);
  }
  static getInterpolatedAttribute(t, e, i, n, s, o) {
    return Mr.setScalar(0), qr.setScalar(0), Er.setScalar(0), Mr.fromBufferAttribute(t, e), qr.fromBufferAttribute(t, i), Er.fromBufferAttribute(t, n), o.setScalar(0), o.addScaledVector(Mr, s.x), o.addScaledVector(qr, s.y), o.addScaledVector(Er, s.z), o;
  }
  static isFrontFacing(t, e, i, n) {
    return Li.subVectors(i, e), an.subVectors(t, e), Li.cross(an).dot(n) < 0;
  }
  set(t, e, i) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(i), this;
  }
  setFromPointsAndIndices(t, e, i, n) {
    return this.a.copy(t[e]), this.b.copy(t[i]), this.c.copy(t[n]), this;
  }
  setFromAttributeAndIndices(t, e, i, n) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, i), this.c.fromBufferAttribute(t, n), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return Li.subVectors(this.c, this.b), an.subVectors(this.a, this.b), Li.cross(an).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return _Pi.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return _Pi.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, i, n, s) {
    return _Pi.getInterpolation(t, this.a, this.b, this.c, e, i, n, s);
  }
  containsPoint(t) {
    return _Pi.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return _Pi.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    let i = this.a, n = this.b, s = this.c, o, r;
    us.subVectors(n, i), As.subVectors(s, i), gr.subVectors(t, i);
    let l = us.dot(gr), c = As.dot(gr);
    if (l <= 0 && c <= 0) return e.copy(i);
    xr.subVectors(t, n);
    let h = us.dot(xr), d = As.dot(xr);
    if (h >= 0 && d <= h) return e.copy(n);
    let u = l * d - h * c;
    if (u <= 0 && l >= 0 && h <= 0) return o = l / (l - h), e.copy(i).addScaledVector(us, o);
    br.subVectors(t, s);
    let A = us.dot(br), p = As.dot(br);
    if (p >= 0 && A <= p) return e.copy(s);
    let g = A * c - l * p;
    if (g <= 0 && c >= 0 && p <= 0) return r = c / (c - p), e.copy(i).addScaledVector(As, r);
    let m = h * p - A * d;
    if (m <= 0 && d - h >= 0 && A - p >= 0) return fh.subVectors(s, n), r = (d - h) / (d - h + (A - p)), e.copy(n).addScaledVector(fh, r);
    let f = 1 / (m + g + u);
    return o = g * f, r = u * f, e.copy(i).addScaledVector(us, o).addScaledVector(As, r);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}, Tu = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, yn = { h: 0, s: 0, l: 0 }, ja = { h: 0, s: 0, l: 0 };
function Sr(a, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? a + (t - a) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? a + (t - a) * 6 * (2 / 3 - e) : a;
}
var lt = class {
  constructor(t, e, i) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, i);
  }
  set(t, e, i) {
    if (e === void 0 && i === void 0) {
      let n = t;
      n && n.isColor ? this.copy(n) : typeof n == "number" ? this.setHex(n) : typeof n == "string" && this.setStyle(n);
    } else this.setRGB(t, e, i);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = Qe) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, le.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, i, n = le.workingColorSpace) {
    return this.r = t, this.g = e, this.b = i, le.toWorkingColorSpace(this, n), this;
  }
  setHSL(t, e, i, n = le.workingColorSpace) {
    if (t = Ac(t, 1), e = ii(e, 0, 1), i = ii(i, 0, 1), e === 0) this.r = this.g = this.b = i;
    else {
      let s = i <= 0.5 ? i * (1 + e) : i + e - i * e, o = 2 * i - s;
      this.r = Sr(o, s, t + 1 / 3), this.g = Sr(o, s, t), this.b = Sr(o, s, t - 1 / 3);
    }
    return le.toWorkingColorSpace(this, n), this;
  }
  setStyle(t, e = Qe) {
    function i(s) {
      s !== void 0 && parseFloat(s) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let n;
    if (n = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let s, o = n[1], r = n[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r)) return i(s[4]), this.setRGB(Math.min(255, parseInt(s[1], 10)) / 255, Math.min(255, parseInt(s[2], 10)) / 255, Math.min(255, parseInt(s[3], 10)) / 255, e);
          if (s = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r)) return i(s[4]), this.setRGB(Math.min(100, parseInt(s[1], 10)) / 100, Math.min(100, parseInt(s[2], 10)) / 100, Math.min(100, parseInt(s[3], 10)) / 100, e);
          break;
        case "hsl":
        case "hsla":
          if (s = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r)) return i(s[4]), this.setHSL(parseFloat(s[1]) / 360, parseFloat(s[2]) / 100, parseFloat(s[3]) / 100, e);
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (n = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      let s = n[1], o = s.length;
      if (o === 3) return this.setRGB(parseInt(s.charAt(0), 16) / 15, parseInt(s.charAt(1), 16) / 15, parseInt(s.charAt(2), 16) / 15, e);
      if (o === 6) return this.setHex(parseInt(s, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0) return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Qe) {
    let i = Tu[t.toLowerCase()];
    return i !== void 0 ? this.setHex(i, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = fn(t.r), this.g = fn(t.g), this.b = fn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = Ds(t.r), this.g = Ds(t.g), this.b = Ds(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Qe) {
    return le.fromWorkingColorSpace(ti.copy(this), t), Math.round(ii(ti.r * 255, 0, 255)) * 65536 + Math.round(ii(ti.g * 255, 0, 255)) * 256 + Math.round(ii(ti.b * 255, 0, 255));
  }
  getHexString(t = Qe) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = le.workingColorSpace) {
    le.fromWorkingColorSpace(ti.copy(this), e);
    let i = ti.r, n = ti.g, s = ti.b, o = Math.max(i, n, s), r = Math.min(i, n, s), l, c, h = (r + o) / 2;
    if (r === o) l = 0, c = 0;
    else {
      let d = o - r;
      switch (c = h <= 0.5 ? d / (o + r) : d / (2 - o - r), o) {
        case i:
          l = (n - s) / d + (n < s ? 6 : 0);
          break;
        case n:
          l = (s - i) / d + 2;
          break;
        case s:
          l = (i - n) / d + 4;
          break;
      }
      l /= 6;
    }
    return t.h = l, t.s = c, t.l = h, t;
  }
  getRGB(t, e = le.workingColorSpace) {
    return le.fromWorkingColorSpace(ti.copy(this), e), t.r = ti.r, t.g = ti.g, t.b = ti.b, t;
  }
  getStyle(t = Qe) {
    le.fromWorkingColorSpace(ti.copy(this), t);
    let e = ti.r, i = ti.g, n = ti.b;
    return t !== Qe ? `color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(i * 255)},${Math.round(n * 255)})`;
  }
  offsetHSL(t, e, i) {
    return this.getHSL(yn), this.setHSL(yn.h + t, yn.s + e, yn.l + i);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, i) {
    return this.r = t.r + (e.r - t.r) * i, this.g = t.g + (e.g - t.g) * i, this.b = t.b + (e.b - t.b) * i, this;
  }
  lerpHSL(t, e) {
    this.getHSL(yn), t.getHSL(ja);
    let i = Va(yn.h, ja.h, e), n = Va(yn.s, ja.s, e), s = Va(yn.l, ja.l, e);
    return this.setHSL(i, n, s), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    let e = this.r, i = this.g, n = this.b, s = t.elements;
    return this.r = s[0] * e + s[3] * i + s[6] * n, this.g = s[1] * e + s[4] * i + s[7] * n, this.b = s[2] * e + s[5] * i + s[8] * n, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}, ti = new lt();
lt.NAMES = Tu;
var dp = 0, Ci = class extends $n {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: dp++ }), this.uuid = Gi(), this.name = "", this.blending = Bs, this.side = mn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = il, this.blendDst = nl, this.blendEquation = Hn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new lt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Fs, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = Xc, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = ss, this.stencilZFail = ss, this.stencilZPass = ss, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0) for (let e in t) {
      let i = t[e];
      if (i === void 0) {
        console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
        continue;
      }
      let n = this[e];
      if (n === void 0) {
        console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
        continue;
      }
      n && n.isColor ? n.set(i) : n && n.isVector3 && i && i.isVector3 ? n.copy(i) : this[e] = i;
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    e && (t = { textures: {}, images: {} });
    let i = { metadata: { version: 4.6, type: "Material", generator: "Material.toJSON" } };
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.color && this.color.isColor && (i.color = this.color.getHex()), this.roughness !== void 0 && (i.roughness = this.roughness), this.metalness !== void 0 && (i.metalness = this.metalness), this.sheen !== void 0 && (i.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (i.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (i.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (i.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (i.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (i.shininess = this.shininess), this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, i.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (i.dispersion = this.dispersion), this.iridescence !== void 0 && (i.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (i.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (i.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (i.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (i.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (i.lightMap = this.lightMap.toJSON(t).uuid, i.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (i.aoMap = this.aoMap.toJSON(t).uuid, i.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (i.bumpMap = this.bumpMap.toJSON(t).uuid, i.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (i.normalMap = this.normalMap.toJSON(t).uuid, i.normalMapType = this.normalMapType, i.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (i.displacementMap = this.displacementMap.toJSON(t).uuid, i.displacementScale = this.displacementScale, i.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (i.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (i.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (i.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (i.combine = this.combine)), this.envMapRotation !== void 0 && (i.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (i.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (i.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (i.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (i.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (i.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (i.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (i.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (i.size = this.size), this.shadowSide !== null && (i.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (i.sizeAttenuation = this.sizeAttenuation), this.blending !== Bs && (i.blending = this.blending), this.side !== mn && (i.side = this.side), this.vertexColors === !0 && (i.vertexColors = !0), this.opacity < 1 && (i.opacity = this.opacity), this.transparent === !0 && (i.transparent = !0), this.blendSrc !== il && (i.blendSrc = this.blendSrc), this.blendDst !== nl && (i.blendDst = this.blendDst), this.blendEquation !== Hn && (i.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (i.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (i.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (i.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (i.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (i.blendAlpha = this.blendAlpha), this.depthFunc !== Fs && (i.depthFunc = this.depthFunc), this.depthTest === !1 && (i.depthTest = this.depthTest), this.depthWrite === !1 && (i.depthWrite = this.depthWrite), this.colorWrite === !1 && (i.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (i.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== Xc && (i.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (i.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (i.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== ss && (i.stencilFail = this.stencilFail), this.stencilZFail !== ss && (i.stencilZFail = this.stencilZFail), this.stencilZPass !== ss && (i.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (i.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (i.rotation = this.rotation), this.polygonOffset === !0 && (i.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (i.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (i.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (i.linewidth = this.linewidth), this.dashSize !== void 0 && (i.dashSize = this.dashSize), this.gapSize !== void 0 && (i.gapSize = this.gapSize), this.scale !== void 0 && (i.scale = this.scale), this.dithering === !0 && (i.dithering = !0), this.alphaTest > 0 && (i.alphaTest = this.alphaTest), this.alphaHash === !0 && (i.alphaHash = !0), this.alphaToCoverage === !0 && (i.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (i.premultipliedAlpha = !0), this.forceSinglePass === !0 && (i.forceSinglePass = !0), this.wireframe === !0 && (i.wireframe = !0), this.wireframeLinewidth > 1 && (i.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (i.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (i.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (i.flatShading = !0), this.visible === !1 && (i.visible = !1), this.toneMapped === !1 && (i.toneMapped = !1), this.fog === !1 && (i.fog = !1), Object.keys(this.userData).length > 0 && (i.userData = this.userData);
    function n(s) {
      let o = [];
      for (let r in s) {
        let l = s[r];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (e) {
      let s = n(t.textures), o = n(t.images);
      s.length > 0 && (i.textures = s), o.length > 0 && (i.images = o);
    }
    return i;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    let e = t.clippingPlanes, i = null;
    if (e !== null) {
      let n = e.length;
      i = new Array(n);
      for (let s = 0; s !== n; ++s) i[s] = e[s].clone();
    }
    return this.clippingPlanes = i, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}, we = class extends Ci {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.color = new lt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ai(), this.combine = nc, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}, Ge = new T(), Ja = new te(), re = class {
  constructor(t, e, i = !1) {
    if (Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = i, this.usage = Nl, this.updateRanges = [], this.gpuType = Qi, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, i) {
    t *= this.itemSize, i *= e.itemSize;
    for (let n = 0, s = this.itemSize; n < s; n++) this.array[t + n] = e.array[i + n];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2) for (let e = 0, i = this.count; e < i; e++) Ja.fromBufferAttribute(this, e), Ja.applyMatrix3(t), this.setXY(e, Ja.x, Ja.y);
    else if (this.itemSize === 3) for (let e = 0, i = this.count; e < i; e++) Ge.fromBufferAttribute(this, e), Ge.applyMatrix3(t), this.setXYZ(e, Ge.x, Ge.y, Ge.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, i = this.count; e < i; e++) Ge.fromBufferAttribute(this, e), Ge.applyMatrix4(t), this.setXYZ(e, Ge.x, Ge.y, Ge.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, i = this.count; e < i; e++) Ge.fromBufferAttribute(this, e), Ge.applyNormalMatrix(t), this.setXYZ(e, Ge.x, Ge.y, Ge.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, i = this.count; e < i; e++) Ge.fromBufferAttribute(this, e), Ge.transformDirection(t), this.setXYZ(e, Ge.x, Ge.y, Ge.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let i = this.array[t * this.itemSize + e];
    return this.normalized && (i = Ni(i, this.array)), i;
  }
  setComponent(t, e, i) {
    return this.normalized && (i = qe(i, this.array)), this.array[t * this.itemSize + e] = i, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Ni(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = qe(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Ni(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = qe(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Ni(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = qe(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Ni(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = qe(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, i) {
    return t *= this.itemSize, this.normalized && (e = qe(e, this.array), i = qe(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = i, this;
  }
  setXYZ(t, e, i, n) {
    return t *= this.itemSize, this.normalized && (e = qe(e, this.array), i = qe(i, this.array), n = qe(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = i, this.array[t + 2] = n, this;
  }
  setXYZW(t, e, i, n, s) {
    return t *= this.itemSize, this.normalized && (e = qe(e, this.array), i = qe(i, this.array), n = qe(n, this.array), s = qe(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = i, this.array[t + 2] = n, this.array[t + 3] = s, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let t = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (t.name = this.name), this.usage !== Nl && (t.usage = this.usage), t;
  }
}, fc = class extends re {
  constructor(t, e, i) {
    super(new Uint16Array(t), e, i);
  }
}, pc = class extends re {
  constructor(t, e, i) {
    super(new Uint32Array(t), e, i);
  }
}, ce = class extends re {
  constructor(t, e, i) {
    super(new Float32Array(t), e, i);
  }
}, up = 0, Si = new vt(), Vr = new Xt(), fs = new T(), gi = new Ee(), la = new Ee(), Je = new T(), ke = class _ke extends $n {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: up++ }), this.uuid = Gi(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Vu(t) ? pc : fc)(t, 1) : this.index = t, this;
  }
  setIndirect(t) {
    return this.indirect = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, i = 0) {
    this.groups.push({ start: t, count: e, materialIndex: i });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    let e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
    let i = this.attributes.normal;
    if (i !== void 0) {
      let s = new Jt().getNormalMatrix(t);
      i.applyNormalMatrix(s), i.needsUpdate = !0;
    }
    let n = this.attributes.tangent;
    return n !== void 0 && (n.transformDirection(t), n.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return Si.makeRotationFromQuaternion(t), this.applyMatrix4(Si), this;
  }
  rotateX(t) {
    return Si.makeRotationX(t), this.applyMatrix4(Si), this;
  }
  rotateY(t) {
    return Si.makeRotationY(t), this.applyMatrix4(Si), this;
  }
  rotateZ(t) {
    return Si.makeRotationZ(t), this.applyMatrix4(Si), this;
  }
  translate(t, e, i) {
    return Si.makeTranslation(t, e, i), this.applyMatrix4(Si), this;
  }
  scale(t, e, i) {
    return Si.makeScale(t, e, i), this.applyMatrix4(Si), this;
  }
  lookAt(t) {
    return Vr.lookAt(t), Vr.updateMatrix(), this.applyMatrix4(Vr.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(fs).negate(), this.translate(fs.x, fs.y, fs.z), this;
  }
  setFromPoints(t) {
    let e = this.getAttribute("position");
    if (e === void 0) {
      let i = [];
      for (let n = 0, s = t.length; n < s; n++) {
        let o = t[n];
        i.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new ce(i, 3));
    } else {
      for (let i = 0, n = e.count; i < n; i++) {
        let s = t[i];
        e.setXYZ(i, s.x, s.y, s.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Ee());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new T(-1 / 0, -1 / 0, -1 / 0), new T(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e) for (let i = 0, n = e.length; i < n; i++) {
        let s = e[i];
        gi.setFromBufferAttribute(s), this.morphTargetsRelative ? (Je.addVectors(this.boundingBox.min, gi.min), this.boundingBox.expandByPoint(Je), Je.addVectors(this.boundingBox.max, gi.max), this.boundingBox.expandByPoint(Je)) : (this.boundingBox.expandByPoint(gi.min), this.boundingBox.expandByPoint(gi.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Ri());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new T(), 1 / 0);
      return;
    }
    if (t) {
      let i = this.boundingSphere.center;
      if (gi.setFromBufferAttribute(t), e) for (let s = 0, o = e.length; s < o; s++) {
        let r = e[s];
        la.setFromBufferAttribute(r), this.morphTargetsRelative ? (Je.addVectors(gi.min, la.min), gi.expandByPoint(Je), Je.addVectors(gi.max, la.max), gi.expandByPoint(Je)) : (gi.expandByPoint(la.min), gi.expandByPoint(la.max));
      }
      gi.getCenter(i);
      let n = 0;
      for (let s = 0, o = t.count; s < o; s++) Je.fromBufferAttribute(t, s), n = Math.max(n, i.distanceToSquared(Je));
      if (e) for (let s = 0, o = e.length; s < o; s++) {
        let r = e[s], l = this.morphTargetsRelative;
        for (let c = 0, h = r.count; c < h; c++) Je.fromBufferAttribute(r, c), l && (fs.fromBufferAttribute(t, c), Je.add(fs)), n = Math.max(n, i.distanceToSquared(Je));
      }
      this.boundingSphere.radius = Math.sqrt(n), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    let t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    let i = e.position, n = e.normal, s = e.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new re(new Float32Array(4 * i.count), 4));
    let o = this.getAttribute("tangent"), r = [], l = [];
    for (let C = 0; C < i.count; C++) r[C] = new T(), l[C] = new T();
    let c = new T(), h = new T(), d = new T(), u = new te(), A = new te(), p = new te(), g = new T(), m = new T();
    function f(C, E, q) {
      c.fromBufferAttribute(i, C), h.fromBufferAttribute(i, E), d.fromBufferAttribute(i, q), u.fromBufferAttribute(s, C), A.fromBufferAttribute(s, E), p.fromBufferAttribute(s, q), h.sub(c), d.sub(c), A.sub(u), p.sub(u);
      let R = 1 / (A.x * p.y - p.x * A.y);
      isFinite(R) && (g.copy(h).multiplyScalar(p.y).addScaledVector(d, -A.y).multiplyScalar(R), m.copy(d).multiplyScalar(A.x).addScaledVector(h, -p.x).multiplyScalar(R), r[C].add(g), r[E].add(g), r[q].add(g), l[C].add(m), l[E].add(m), l[q].add(m));
    }
    let x = this.groups;
    x.length === 0 && (x = [{ start: 0, count: t.count }]);
    for (let C = 0, E = x.length; C < E; ++C) {
      let q = x[C], R = q.start, F = q.count;
      for (let z = R, H = R + F; z < H; z += 3) f(t.getX(z + 0), t.getX(z + 1), t.getX(z + 2));
    }
    let M = new T(), b = new T(), V = new T(), S = new T();
    function w(C) {
      V.fromBufferAttribute(n, C), S.copy(V);
      let E = r[C];
      M.copy(E), M.sub(V.multiplyScalar(V.dot(E))).normalize(), b.crossVectors(S, E);
      let R = b.dot(l[C]) < 0 ? -1 : 1;
      o.setXYZW(C, M.x, M.y, M.z, R);
    }
    for (let C = 0, E = x.length; C < E; ++C) {
      let q = x[C], R = q.start, F = q.count;
      for (let z = R, H = R + F; z < H; z += 3) w(t.getX(z + 0)), w(t.getX(z + 1)), w(t.getX(z + 2));
    }
  }
  computeVertexNormals() {
    let t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let i = this.getAttribute("normal");
      if (i === void 0) i = new re(new Float32Array(e.count * 3), 3), this.setAttribute("normal", i);
      else for (let u = 0, A = i.count; u < A; u++) i.setXYZ(u, 0, 0, 0);
      let n = new T(), s = new T(), o = new T(), r = new T(), l = new T(), c = new T(), h = new T(), d = new T();
      if (t) for (let u = 0, A = t.count; u < A; u += 3) {
        let p = t.getX(u + 0), g = t.getX(u + 1), m = t.getX(u + 2);
        n.fromBufferAttribute(e, p), s.fromBufferAttribute(e, g), o.fromBufferAttribute(e, m), h.subVectors(o, s), d.subVectors(n, s), h.cross(d), r.fromBufferAttribute(i, p), l.fromBufferAttribute(i, g), c.fromBufferAttribute(i, m), r.add(h), l.add(h), c.add(h), i.setXYZ(p, r.x, r.y, r.z), i.setXYZ(g, l.x, l.y, l.z), i.setXYZ(m, c.x, c.y, c.z);
      }
      else for (let u = 0, A = e.count; u < A; u += 3) n.fromBufferAttribute(e, u + 0), s.fromBufferAttribute(e, u + 1), o.fromBufferAttribute(e, u + 2), h.subVectors(o, s), d.subVectors(n, s), h.cross(d), i.setXYZ(u + 0, h.x, h.y, h.z), i.setXYZ(u + 1, h.x, h.y, h.z), i.setXYZ(u + 2, h.x, h.y, h.z);
      this.normalizeNormals(), i.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    let t = this.attributes.normal;
    for (let e = 0, i = t.count; e < i; e++) Je.fromBufferAttribute(t, e), Je.normalize(), t.setXYZ(e, Je.x, Je.y, Je.z);
  }
  toNonIndexed() {
    function t(r, l) {
      let c = r.array, h = r.itemSize, d = r.normalized, u = new c.constructor(l.length * h), A = 0, p = 0;
      for (let g = 0, m = l.length; g < m; g++) {
        r.isInterleavedBufferAttribute ? A = l[g] * r.data.stride + r.offset : A = l[g] * h;
        for (let f = 0; f < h; f++) u[p++] = c[A++];
      }
      return new re(u, h, d);
    }
    if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let e = new _ke(), i = this.index.array, n = this.attributes;
    for (let r in n) {
      let l = n[r], c = t(l, i);
      e.setAttribute(r, c);
    }
    let s = this.morphAttributes;
    for (let r in s) {
      let l = [], c = s[r];
      for (let h = 0, d = c.length; h < d; h++) {
        let u = c[h], A = t(u, i);
        l.push(A);
      }
      e.morphAttributes[r] = l;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    let o = this.groups;
    for (let r = 0, l = o.length; r < l; r++) {
      let c = o[r];
      e.addGroup(c.start, c.count, c.materialIndex);
    }
    return e;
  }
  toJSON() {
    let t = { metadata: { version: 4.6, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      let l = this.parameters;
      for (let c in l) l[c] !== void 0 && (t[c] = l[c]);
      return t;
    }
    t.data = { attributes: {} };
    let e = this.index;
    e !== null && (t.data.index = { type: e.array.constructor.name, array: Array.prototype.slice.call(e.array) });
    let i = this.attributes;
    for (let l in i) {
      let c = i[l];
      t.data.attributes[l] = c.toJSON(t.data);
    }
    let n = {}, s = !1;
    for (let l in this.morphAttributes) {
      let c = this.morphAttributes[l], h = [];
      for (let d = 0, u = c.length; d < u; d++) {
        let A = c[d];
        h.push(A.toJSON(t.data));
      }
      h.length > 0 && (n[l] = h, s = !0);
    }
    s && (t.data.morphAttributes = n, t.data.morphTargetsRelative = this.morphTargetsRelative);
    let o = this.groups;
    o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
    let r = this.boundingSphere;
    return r !== null && (t.data.boundingSphere = { center: r.center.toArray(), radius: r.radius }), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    let e = {};
    this.name = t.name;
    let i = t.index;
    i !== null && this.setIndex(i.clone(e));
    let n = t.attributes;
    for (let c in n) {
      let h = n[c];
      this.setAttribute(c, h.clone(e));
    }
    let s = t.morphAttributes;
    for (let c in s) {
      let h = [], d = s[c];
      for (let u = 0, A = d.length; u < A; u++) h.push(d[u].clone(e));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    let o = t.groups;
    for (let c = 0, h = o.length; c < h; c++) {
      let d = o[c];
      this.addGroup(d.start, d.count, d.materialIndex);
    }
    let r = t.boundingBox;
    r !== null && (this.boundingBox = r.clone());
    let l = t.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, ph = new vt(), Fn = new Jo(), Za = new Ri(), mh = new T(), Xa = new T(), _a = new T(), $a = new T(), yr = new T(), to = new T(), gh = new T(), eo = new T(), Ft = class extends Xt {
  constructor(t = new ke(), e = new we()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, i = Object.keys(e);
    if (i.length > 0) {
      let n = e[i[0]];
      if (n !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = n.length; s < o; s++) {
          let r = n[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[r] = s;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    let i = this.geometry, n = i.attributes.position, s = i.morphAttributes.position, o = i.morphTargetsRelative;
    e.fromBufferAttribute(n, t);
    let r = this.morphTargetInfluences;
    if (s && r) {
      to.set(0, 0, 0);
      for (let l = 0, c = s.length; l < c; l++) {
        let h = r[l], d = s[l];
        h !== 0 && (yr.fromBufferAttribute(d, t), o ? to.addScaledVector(yr, h) : to.addScaledVector(yr.sub(e), h));
      }
      e.add(to);
    }
    return e;
  }
  raycast(t, e) {
    let i = this.geometry, n = this.material, s = this.matrixWorld;
    n !== void 0 && (i.boundingSphere === null && i.computeBoundingSphere(), Za.copy(i.boundingSphere), Za.applyMatrix4(s), Fn.copy(t.ray).recast(t.near), !(Za.containsPoint(Fn.origin) === !1 && (Fn.intersectSphere(Za, mh) === null || Fn.origin.distanceToSquared(mh) > (t.far - t.near) ** 2)) && (ph.copy(s).invert(), Fn.copy(t.ray).applyMatrix4(ph), !(i.boundingBox !== null && Fn.intersectsBox(i.boundingBox) === !1) && this._computeIntersections(t, e, Fn)));
  }
  _computeIntersections(t, e, i) {
    let n, s = this.geometry, o = this.material, r = s.index, l = s.attributes.position, c = s.attributes.uv, h = s.attributes.uv1, d = s.attributes.normal, u = s.groups, A = s.drawRange;
    if (r !== null) if (Array.isArray(o)) for (let p = 0, g = u.length; p < g; p++) {
      let m = u[p], f = o[m.materialIndex], x = Math.max(m.start, A.start), M = Math.min(r.count, Math.min(m.start + m.count, A.start + A.count));
      for (let b = x, V = M; b < V; b += 3) {
        let S = r.getX(b), w = r.getX(b + 1), C = r.getX(b + 2);
        n = io(this, f, t, i, c, h, d, S, w, C), n && (n.faceIndex = Math.floor(b / 3), n.face.materialIndex = m.materialIndex, e.push(n));
      }
    }
    else {
      let p = Math.max(0, A.start), g = Math.min(r.count, A.start + A.count);
      for (let m = p, f = g; m < f; m += 3) {
        let x = r.getX(m), M = r.getX(m + 1), b = r.getX(m + 2);
        n = io(this, o, t, i, c, h, d, x, M, b), n && (n.faceIndex = Math.floor(m / 3), e.push(n));
      }
    }
    else if (l !== void 0) if (Array.isArray(o)) for (let p = 0, g = u.length; p < g; p++) {
      let m = u[p], f = o[m.materialIndex], x = Math.max(m.start, A.start), M = Math.min(l.count, Math.min(m.start + m.count, A.start + A.count));
      for (let b = x, V = M; b < V; b += 3) {
        let S = b, w = b + 1, C = b + 2;
        n = io(this, f, t, i, c, h, d, S, w, C), n && (n.faceIndex = Math.floor(b / 3), n.face.materialIndex = m.materialIndex, e.push(n));
      }
    }
    else {
      let p = Math.max(0, A.start), g = Math.min(l.count, A.start + A.count);
      for (let m = p, f = g; m < f; m += 3) {
        let x = m, M = m + 1, b = m + 2;
        n = io(this, o, t, i, c, h, d, x, M, b), n && (n.faceIndex = Math.floor(m / 3), e.push(n));
      }
    }
  }
};
function Ap(a, t, e, i, n, s, o, r) {
  let l;
  if (t.side === Ye ? l = i.intersectTriangle(o, s, n, !0, r) : l = i.intersectTriangle(n, s, o, t.side === mn, r), l === null) return null;
  eo.copy(r), eo.applyMatrix4(a.matrixWorld);
  let c = e.ray.origin.distanceTo(eo);
  return c < e.near || c > e.far ? null : { distance: c, point: eo.clone(), object: a };
}
function io(a, t, e, i, n, s, o, r, l, c) {
  a.getVertexPosition(r, Xa), a.getVertexPosition(l, _a), a.getVertexPosition(c, $a);
  let h = Ap(a, t, e, i, Xa, _a, $a, gh);
  if (h) {
    let d = new T();
    Pi.getBarycoord(gh, Xa, _a, $a, d), n && (h.uv = Pi.getInterpolatedAttribute(n, r, l, c, d, new te())), s && (h.uv1 = Pi.getInterpolatedAttribute(s, r, l, c, d, new te())), o && (h.normal = Pi.getInterpolatedAttribute(o, r, l, c, d, new T()), h.normal.dot(i.direction) > 0 && h.normal.multiplyScalar(-1));
    let u = { a: r, b: l, c, normal: new T(), materialIndex: 0 };
    Pi.getNormal(Xa, _a, $a, u.normal), h.face = u, h.barycoord = d;
  }
  return h;
}
var Mi = class _Mi extends ke {
  constructor(t = 1, e = 1, i = 1, n = 1, s = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: t, height: e, depth: i, widthSegments: n, heightSegments: s, depthSegments: o };
    let r = this;
    n = Math.floor(n), s = Math.floor(s), o = Math.floor(o);
    let l = [], c = [], h = [], d = [], u = 0, A = 0;
    p("z", "y", "x", -1, -1, i, e, t, o, s, 0), p("z", "y", "x", 1, -1, i, e, -t, o, s, 1), p("x", "z", "y", 1, 1, t, i, e, n, o, 2), p("x", "z", "y", 1, -1, t, i, -e, n, o, 3), p("x", "y", "z", 1, -1, t, e, i, n, s, 4), p("x", "y", "z", -1, -1, t, e, -i, n, s, 5), this.setIndex(l), this.setAttribute("position", new ce(c, 3)), this.setAttribute("normal", new ce(h, 3)), this.setAttribute("uv", new ce(d, 2));
    function p(g, m, f, x, M, b, V, S, w, C, E) {
      let q = b / w, R = V / C, F = b / 2, z = V / 2, H = S / 2, G = w + 1, W = C + 1, J = 0, P = 0, ot = new T();
      for (let ct = 0; ct < W; ct++) {
        let qt = ct * R - z;
        for (let It = 0; It < G; It++) {
          let ie = It * q - F;
          ot[g] = ie * x, ot[m] = qt * M, ot[f] = H, c.push(ot.x, ot.y, ot.z), ot[g] = 0, ot[m] = 0, ot[f] = S > 0 ? 1 : -1, h.push(ot.x, ot.y, ot.z), d.push(It / w), d.push(1 - ct / C), J += 1;
        }
      }
      for (let ct = 0; ct < C; ct++) for (let qt = 0; qt < w; qt++) {
        let It = u + qt + G * ct, ie = u + qt + G * (ct + 1), Z = u + (qt + 1) + G * (ct + 1), N = u + (qt + 1) + G * ct;
        l.push(It, ie, N), l.push(ie, Z, N), P += 6;
      }
      r.addGroup(A, P, E), A += P, u += J;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new _Mi(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
};
function Ys(a) {
  let t = {};
  for (let e in a) {
    t[e] = {};
    for (let i in a[e]) {
      let n = a[e][i];
      n && (n.isColor || n.isMatrix3 || n.isMatrix4 || n.isVector2 || n.isVector3 || n.isVector4 || n.isTexture || n.isQuaternion) ? n.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][i] = null) : t[e][i] = n.clone() : Array.isArray(n) ? t[e][i] = n.slice() : t[e][i] = n;
    }
  }
  return t;
}
function si(a) {
  let t = {};
  for (let e = 0; e < a.length; e++) {
    let i = Ys(a[e]);
    for (let n in i) t[n] = i[n];
  }
  return t;
}
function fp(a) {
  let t = [];
  for (let e = 0; e < a.length; e++) t.push(a[e].clone());
  return t;
}
function Cu(a) {
  let t = a.getRenderTarget();
  return t === null ? a.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : le.workingColorSpace;
}
var pp = { clone: Ys, merge: si }, mp = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, gp = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, xn = class extends Ci {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = mp, this.fragmentShader = gp, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = { clipCullDistance: !1, multiDraw: !1 }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Ys(t.uniforms), this.uniformsGroups = fp(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (let n in this.uniforms) {
      let o = this.uniforms[n].value;
      o && o.isTexture ? e.uniforms[n] = { type: "t", value: o.toJSON(t).uuid } : o && o.isColor ? e.uniforms[n] = { type: "c", value: o.getHex() } : o && o.isVector2 ? e.uniforms[n] = { type: "v2", value: o.toArray() } : o && o.isVector3 ? e.uniforms[n] = { type: "v3", value: o.toArray() } : o && o.isVector4 ? e.uniforms[n] = { type: "v4", value: o.toArray() } : o && o.isMatrix3 ? e.uniforms[n] = { type: "m3", value: o.toArray() } : o && o.isMatrix4 ? e.uniforms[n] = { type: "m4", value: o.toArray() } : e.uniforms[n] = { value: o };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    let i = {};
    for (let n in this.extensions) this.extensions[n] === !0 && (i[n] = !0);
    return Object.keys(i).length > 0 && (e.extensions = i), e;
  }
}, ku = class extends Xt {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new vt(), this.projectionMatrix = new vt(), this.projectionMatrixInverse = new vt(), this.coordinateSystem = An;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, wn = new T(), xh = new te(), bh = new te(), ai = class extends ku {
  constructor(t = 50, e = 1, i = 0.1, n = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = i, this.far = n, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  setFocalLength(t) {
    let e = 0.5 * this.getFilmHeight() / t;
    this.fov = Os * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let t = Math.tan(Sa * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return Os * 2 * Math.atan(Math.tan(Sa * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(t, e, i) {
    wn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(wn.x, wn.y).multiplyScalar(-t / wn.z), wn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), i.set(wn.x, wn.y).multiplyScalar(-t / wn.z);
  }
  getViewSize(t, e) {
    return this.getViewBounds(t, xh, bh), e.subVectors(bh, xh);
  }
  setViewOffset(t, e, i, n, s, o) {
    this.aspect = t / e, this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = i, this.view.offsetY = n, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = this.near, e = t * Math.tan(Sa * 0.5 * this.fov) / this.zoom, i = 2 * e, n = this.aspect * i, s = -0.5 * n, o = this.view;
    if (this.view !== null && this.view.enabled) {
      let l = o.fullWidth, c = o.fullHeight;
      s += o.offsetX * n / l, e -= o.offsetY * i / c, n *= o.width / l, i *= o.height / c;
    }
    let r = this.filmOffset;
    r !== 0 && (s += t * r / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + n, e, e - i, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}, ps = -90, ms = 1, xp = class extends Xt {
  constructor(t, e, i) {
    super(), this.type = "CubeCamera", this.renderTarget = i, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let n = new ai(ps, ms, t, e);
    n.layers = this.layers, this.add(n);
    let s = new ai(ps, ms, t, e);
    s.layers = this.layers, this.add(s);
    let o = new ai(ps, ms, t, e);
    o.layers = this.layers, this.add(o);
    let r = new ai(ps, ms, t, e);
    r.layers = this.layers, this.add(r);
    let l = new ai(ps, ms, t, e);
    l.layers = this.layers, this.add(l);
    let c = new ai(ps, ms, t, e);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    let t = this.coordinateSystem, e = this.children.concat(), [i, n, s, o, r, l] = e;
    for (let c of e) this.remove(c);
    if (t === An) i.up.set(0, 1, 0), i.lookAt(1, 0, 0), n.up.set(0, 1, 0), n.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), r.up.set(0, 1, 0), r.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === Qo) i.up.set(0, -1, 0), i.lookAt(-1, 0, 0), n.up.set(0, -1, 0), n.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), r.up.set(0, -1, 0), r.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (let c of e) this.add(c), c.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: i, activeMipmapLevel: n } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    let [s, o, r, l, c, h] = this.children, d = t.getRenderTarget(), u = t.getActiveCubeFace(), A = t.getActiveMipmapLevel(), p = t.xr.enabled;
    t.xr.enabled = !1;
    let g = i.texture.generateMipmaps;
    i.texture.generateMipmaps = !1, t.setRenderTarget(i, 0, n), t.render(e, s), t.setRenderTarget(i, 1, n), t.render(e, o), t.setRenderTarget(i, 2, n), t.render(e, r), t.setRenderTarget(i, 3, n), t.render(e, l), t.setRenderTarget(i, 4, n), t.render(e, c), i.texture.generateMipmaps = g, t.setRenderTarget(i, 5, n), t.render(e, h), t.setRenderTarget(d, u, A), t.xr.enabled = p, i.texture.needsPMREMUpdate = !0;
  }
}, Ru = class extends We {
  constructor(t, e, i, n, s, o, r, l, c, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : zs, super(t, e, i, n, s, o, r, l, c, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}, bp = class extends Zn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    let i = { width: t, height: t, depth: 1 }, n = [i, i, i, i, i, i];
    this.texture = new Ru(n, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : bi;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    let i = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, n = new Mi(5, 5, 5), s = new xn({ name: "CubemapFromEquirect", uniforms: Ys(i.uniforms), vertexShader: i.vertexShader, fragmentShader: i.fragmentShader, side: Ye, blending: Bn });
    s.uniforms.tEquirect.value = e;
    let o = new Ft(n, s), r = e.minFilter;
    return e.minFilter === un && (e.minFilter = bi), new xp(1, 10, this).update(t, o), e.minFilter = r, o.geometry.dispose(), o.material.dispose(), this;
  }
  clear(t, e, i, n) {
    let s = t.getRenderTarget();
    for (let o = 0; o < 6; o++) t.setRenderTarget(this, o), t.clear(e, i, n);
    t.setRenderTarget(s);
  }
}, wr = new T(), Mp = new T(), qp = new Jt(), Yn = class {
  constructor(t = new T(1, 0, 0), e = 0) {
    this.isPlane = !0, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, i, n) {
    return this.normal.set(t, e, i), this.constant = n, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, i) {
    let n = wr.subVectors(i, e).cross(Mp.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(n, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    let t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    let i = t.delta(wr), n = this.normal.dot(i);
    if (n === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    let s = -(t.start.dot(this.normal) + this.constant) / n;
    return s < 0 || s > 1 ? null : e.copy(t.start).addScaledVector(i, s);
  }
  intersectsLine(t) {
    let e = this.distanceToPoint(t.start), i = this.distanceToPoint(t.end);
    return e < 0 && i > 0 || i < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    let i = e || qp.getNormalMatrix(t), n = this.coplanarPoint(wr).applyMatrix4(t), s = this.normal.applyMatrix3(i).normalize();
    return this.constant = -n.dot(s), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, zn = new Ri(), no = new T(), Zo = class {
  constructor(t = new Yn(), e = new Yn(), i = new Yn(), n = new Yn(), s = new Yn(), o = new Yn()) {
    this.planes = [t, e, i, n, s, o];
  }
  set(t, e, i, n, s, o) {
    let r = this.planes;
    return r[0].copy(t), r[1].copy(e), r[2].copy(i), r[3].copy(n), r[4].copy(s), r[5].copy(o), this;
  }
  copy(t) {
    let e = this.planes;
    for (let i = 0; i < 6; i++) e[i].copy(t.planes[i]);
    return this;
  }
  setFromProjectionMatrix(t, e = An) {
    let i = this.planes, n = t.elements, s = n[0], o = n[1], r = n[2], l = n[3], c = n[4], h = n[5], d = n[6], u = n[7], A = n[8], p = n[9], g = n[10], m = n[11], f = n[12], x = n[13], M = n[14], b = n[15];
    if (i[0].setComponents(l - s, u - c, m - A, b - f).normalize(), i[1].setComponents(l + s, u + c, m + A, b + f).normalize(), i[2].setComponents(l + o, u + h, m + p, b + x).normalize(), i[3].setComponents(l - o, u - h, m - p, b - x).normalize(), i[4].setComponents(l - r, u - d, m - g, b - M).normalize(), e === An) i[5].setComponents(l + r, u + d, m + g, b + M).normalize();
    else if (e === Qo) i[5].setComponents(r, d, g, M).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      let e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(zn);
  }
  intersectsSprite(t) {
    return zn.center.set(0, 0, 0), zn.radius = 0.7071067811865476, zn.applyMatrix4(t.matrixWorld), this.intersectsSphere(zn);
  }
  intersectsSphere(t) {
    let e = this.planes, i = t.center, n = -t.radius;
    for (let s = 0; s < 6; s++) if (e[s].distanceToPoint(i) < n) return !1;
    return !0;
  }
  intersectsBox(t) {
    let e = this.planes;
    for (let i = 0; i < 6; i++) {
      let n = e[i];
      if (no.x = n.normal.x > 0 ? t.max.x : t.min.x, no.y = n.normal.y > 0 ? t.max.y : t.min.y, no.z = n.normal.z > 0 ? t.max.z : t.min.z, n.distanceToPoint(no) < 0) return !1;
    }
    return !0;
  }
  containsPoint(t) {
    let e = this.planes;
    for (let i = 0; i < 6; i++) if (e[i].distanceToPoint(t) < 0) return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
function Bu() {
  let a = null, t = !1, e = null, i = null;
  function n(s, o) {
    e(s, o), i = a.requestAnimationFrame(n);
  }
  return { start: function() {
    t !== !0 && e !== null && (i = a.requestAnimationFrame(n), t = !0);
  }, stop: function() {
    a.cancelAnimationFrame(i), t = !1;
  }, setAnimationLoop: function(s) {
    e = s;
  }, setContext: function(s) {
    a = s;
  } };
}
function Ep(a) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(r, l) {
    let c = r.array, h = r.usage, d = c.byteLength, u = a.createBuffer();
    a.bindBuffer(l, u), a.bufferData(l, c, h), r.onUploadCallback();
    let A;
    if (c instanceof Float32Array) A = a.FLOAT;
    else if (c instanceof Uint16Array) r.isFloat16BufferAttribute ? A = a.HALF_FLOAT : A = a.UNSIGNED_SHORT;
    else if (c instanceof Int16Array) A = a.SHORT;
    else if (c instanceof Uint32Array) A = a.UNSIGNED_INT;
    else if (c instanceof Int32Array) A = a.INT;
    else if (c instanceof Int8Array) A = a.BYTE;
    else if (c instanceof Uint8Array) A = a.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) A = a.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: u, type: A, bytesPerElement: c.BYTES_PER_ELEMENT, version: r.version, size: d };
  }
  function i(r, l, c) {
    let h = l.array, d = l.updateRanges;
    if (a.bindBuffer(c, r), d.length === 0) a.bufferSubData(c, 0, h);
    else {
      d.sort((A, p) => A.start - p.start);
      let u = 0;
      for (let A = 1; A < d.length; A++) {
        let p = d[u], g = d[A];
        g.start <= p.start + p.count + 1 ? p.count = Math.max(p.count, g.start + g.count - p.start) : (++u, d[u] = g);
      }
      d.length = u + 1;
      for (let A = 0, p = d.length; A < p; A++) {
        let g = d[A];
        a.bufferSubData(c, g.start * h.BYTES_PER_ELEMENT, h, g.start, g.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function n(r) {
    return r.isInterleavedBufferAttribute && (r = r.data), t.get(r);
  }
  function s(r) {
    r.isInterleavedBufferAttribute && (r = r.data);
    let l = t.get(r);
    l && (a.deleteBuffer(l.buffer), t.delete(r));
  }
  function o(r, l) {
    if (r.isInterleavedBufferAttribute && (r = r.data), r.isGLBufferAttribute) {
      let h = t.get(r);
      (!h || h.version < r.version) && t.set(r, { buffer: r.buffer, type: r.type, bytesPerElement: r.elementSize, version: r.version });
      return;
    }
    let c = t.get(r);
    if (c === void 0) t.set(r, e(r, l));
    else if (c.version < r.version) {
      if (c.size !== r.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      i(c.buffer, r, l), c.version = r.version;
    }
  }
  return { get: n, remove: s, update: o };
}
var Zi = class _Zi extends ke {
  constructor(t = 1, e = 1, i = 1, n = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: t, height: e, widthSegments: i, heightSegments: n };
    let s = t / 2, o = e / 2, r = Math.floor(i), l = Math.floor(n), c = r + 1, h = l + 1, d = t / r, u = e / l, A = [], p = [], g = [], m = [];
    for (let f = 0; f < h; f++) {
      let x = f * u - o;
      for (let M = 0; M < c; M++) {
        let b = M * d - s;
        p.push(b, -x, 0), g.push(0, 0, 1), m.push(M / r), m.push(1 - f / l);
      }
    }
    for (let f = 0; f < l; f++) for (let x = 0; x < r; x++) {
      let M = x + c * f, b = x + c * (f + 1), V = x + 1 + c * (f + 1), S = x + 1 + c * f;
      A.push(M, b, S), A.push(b, V, S);
    }
    this.setIndex(A), this.setAttribute("position", new ce(p, 3)), this.setAttribute("normal", new ce(g, 3)), this.setAttribute("uv", new ce(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new _Zi(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}, Sp = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Vp = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, yp = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, wp = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, vp = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Tp = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Cp = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, kp = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Rp = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, Bp = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Ip = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Dp = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Up = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Lp = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Fp = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, zp = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Np = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Pp = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Qp = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Gp = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Op = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Yp = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Wp = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, Kp = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Hp = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, jp = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Jp = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Zp = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Xp = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, _p = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, $p = "gl_FragColor = linearToOutputTexel( gl_FragColor );", tm = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, em = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, im = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, nm = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, sm = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, am = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, om = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, rm = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, lm = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, cm = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, hm = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, dm = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, um = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Am = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, fm = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, pm = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, mm = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, gm = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, xm = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, bm = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Mm = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, qm = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, Em = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Sm = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Vm = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, ym = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, wm = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, vm = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Tm = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Cm = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, km = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Rm = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, Bm = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Im = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Dm = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Um = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Lm = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Fm = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, zm = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Nm = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Pm = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Qm = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Gm = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Om = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Ym = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Wm = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Km = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Hm = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, jm = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Jm = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Zm = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Xm = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, _m = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, $m = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, tg = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, eg = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, ig = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, ng = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, sg = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, ag = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, og = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, rg = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, lg = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, cg = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, hg = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, dg = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, ug = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Ag = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, fg = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, pg = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, mg = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, gg = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, xg = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, bg = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Mg = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, qg = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, Eg = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Sg = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Vg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, yg = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, wg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, vg = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Tg = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Cg = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, kg = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, Rg = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, Bg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Ig = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Dg = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Ug = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Lg = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Fg = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, zg = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Ng = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Pg = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Qg = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Gg = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Og = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, Yg = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Wg = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Kg = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Hg = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, jg = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Jg = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Zg = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Xg = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, _g = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, $g = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, t0 = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, e0 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, jt = { alphahash_fragment: Sp, alphahash_pars_fragment: Vp, alphamap_fragment: yp, alphamap_pars_fragment: wp, alphatest_fragment: vp, alphatest_pars_fragment: Tp, aomap_fragment: Cp, aomap_pars_fragment: kp, batching_pars_vertex: Rp, batching_vertex: Bp, begin_vertex: Ip, beginnormal_vertex: Dp, bsdfs: Up, iridescence_fragment: Lp, bumpmap_pars_fragment: Fp, clipping_planes_fragment: zp, clipping_planes_pars_fragment: Np, clipping_planes_pars_vertex: Pp, clipping_planes_vertex: Qp, color_fragment: Gp, color_pars_fragment: Op, color_pars_vertex: Yp, color_vertex: Wp, common: Kp, cube_uv_reflection_fragment: Hp, defaultnormal_vertex: jp, displacementmap_pars_vertex: Jp, displacementmap_vertex: Zp, emissivemap_fragment: Xp, emissivemap_pars_fragment: _p, colorspace_fragment: $p, colorspace_pars_fragment: tm, envmap_fragment: em, envmap_common_pars_fragment: im, envmap_pars_fragment: nm, envmap_pars_vertex: sm, envmap_physical_pars_fragment: pm, envmap_vertex: am, fog_vertex: om, fog_pars_vertex: rm, fog_fragment: lm, fog_pars_fragment: cm, gradientmap_pars_fragment: hm, lightmap_pars_fragment: dm, lights_lambert_fragment: um, lights_lambert_pars_fragment: Am, lights_pars_begin: fm, lights_toon_fragment: mm, lights_toon_pars_fragment: gm, lights_phong_fragment: xm, lights_phong_pars_fragment: bm, lights_physical_fragment: Mm, lights_physical_pars_fragment: qm, lights_fragment_begin: Em, lights_fragment_maps: Sm, lights_fragment_end: Vm, logdepthbuf_fragment: ym, logdepthbuf_pars_fragment: wm, logdepthbuf_pars_vertex: vm, logdepthbuf_vertex: Tm, map_fragment: Cm, map_pars_fragment: km, map_particle_fragment: Rm, map_particle_pars_fragment: Bm, metalnessmap_fragment: Im, metalnessmap_pars_fragment: Dm, morphinstance_vertex: Um, morphcolor_vertex: Lm, morphnormal_vertex: Fm, morphtarget_pars_vertex: zm, morphtarget_vertex: Nm, normal_fragment_begin: Pm, normal_fragment_maps: Qm, normal_pars_fragment: Gm, normal_pars_vertex: Om, normal_vertex: Ym, normalmap_pars_fragment: Wm, clearcoat_normal_fragment_begin: Km, clearcoat_normal_fragment_maps: Hm, clearcoat_pars_fragment: jm, iridescence_pars_fragment: Jm, opaque_fragment: Zm, packing: Xm, premultiplied_alpha_fragment: _m, project_vertex: $m, dithering_fragment: tg, dithering_pars_fragment: eg, roughnessmap_fragment: ig, roughnessmap_pars_fragment: ng, shadowmap_pars_fragment: sg, shadowmap_pars_vertex: ag, shadowmap_vertex: og, shadowmask_pars_fragment: rg, skinbase_vertex: lg, skinning_pars_vertex: cg, skinning_vertex: hg, skinnormal_vertex: dg, specularmap_fragment: ug, specularmap_pars_fragment: Ag, tonemapping_fragment: fg, tonemapping_pars_fragment: pg, transmission_fragment: mg, transmission_pars_fragment: gg, uv_pars_fragment: xg, uv_pars_vertex: bg, uv_vertex: Mg, worldpos_vertex: qg, background_vert: Eg, background_frag: Sg, backgroundCube_vert: Vg, backgroundCube_frag: yg, cube_vert: wg, cube_frag: vg, depth_vert: Tg, depth_frag: Cg, distanceRGBA_vert: kg, distanceRGBA_frag: Rg, equirect_vert: Bg, equirect_frag: Ig, linedashed_vert: Dg, linedashed_frag: Ug, meshbasic_vert: Lg, meshbasic_frag: Fg, meshlambert_vert: zg, meshlambert_frag: Ng, meshmatcap_vert: Pg, meshmatcap_frag: Qg, meshnormal_vert: Gg, meshnormal_frag: Og, meshphong_vert: Yg, meshphong_frag: Wg, meshphysical_vert: Kg, meshphysical_frag: Hg, meshtoon_vert: jg, meshtoon_frag: Jg, points_vert: Zg, points_frag: Xg, shadow_vert: _g, shadow_frag: $g, sprite_vert: t0, sprite_frag: e0 }, ht = { common: { diffuse: { value: new lt(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Jt() }, alphaMap: { value: null }, alphaMapTransform: { value: new Jt() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Jt() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Jt() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Jt() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Jt() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Jt() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Jt() }, normalScale: { value: new te(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Jt() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Jt() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Jt() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Jt() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new lt(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new lt(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Jt() }, alphaTest: { value: 0 }, uvTransform: { value: new Jt() } }, sprite: { diffuse: { value: new lt(16777215) }, opacity: { value: 1 }, center: { value: new te(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Jt() }, alphaMap: { value: null }, alphaMapTransform: { value: new Jt() }, alphaTest: { value: 0 } } }, zi = { basic: { uniforms: si([ht.common, ht.specularmap, ht.envmap, ht.aomap, ht.lightmap, ht.fog]), vertexShader: jt.meshbasic_vert, fragmentShader: jt.meshbasic_frag }, lambert: { uniforms: si([ht.common, ht.specularmap, ht.envmap, ht.aomap, ht.lightmap, ht.emissivemap, ht.bumpmap, ht.normalmap, ht.displacementmap, ht.fog, ht.lights, { emissive: { value: new lt(0) } }]), vertexShader: jt.meshlambert_vert, fragmentShader: jt.meshlambert_frag }, phong: { uniforms: si([ht.common, ht.specularmap, ht.envmap, ht.aomap, ht.lightmap, ht.emissivemap, ht.bumpmap, ht.normalmap, ht.displacementmap, ht.fog, ht.lights, { emissive: { value: new lt(0) }, specular: { value: new lt(1118481) }, shininess: { value: 30 } }]), vertexShader: jt.meshphong_vert, fragmentShader: jt.meshphong_frag }, standard: { uniforms: si([ht.common, ht.envmap, ht.aomap, ht.lightmap, ht.emissivemap, ht.bumpmap, ht.normalmap, ht.displacementmap, ht.roughnessmap, ht.metalnessmap, ht.fog, ht.lights, { emissive: { value: new lt(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: jt.meshphysical_vert, fragmentShader: jt.meshphysical_frag }, toon: { uniforms: si([ht.common, ht.aomap, ht.lightmap, ht.emissivemap, ht.bumpmap, ht.normalmap, ht.displacementmap, ht.gradientmap, ht.fog, ht.lights, { emissive: { value: new lt(0) } }]), vertexShader: jt.meshtoon_vert, fragmentShader: jt.meshtoon_frag }, matcap: { uniforms: si([ht.common, ht.bumpmap, ht.normalmap, ht.displacementmap, ht.fog, { matcap: { value: null } }]), vertexShader: jt.meshmatcap_vert, fragmentShader: jt.meshmatcap_frag }, points: { uniforms: si([ht.points, ht.fog]), vertexShader: jt.points_vert, fragmentShader: jt.points_frag }, dashed: { uniforms: si([ht.common, ht.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: jt.linedashed_vert, fragmentShader: jt.linedashed_frag }, depth: { uniforms: si([ht.common, ht.displacementmap]), vertexShader: jt.depth_vert, fragmentShader: jt.depth_frag }, normal: { uniforms: si([ht.common, ht.bumpmap, ht.normalmap, ht.displacementmap, { opacity: { value: 1 } }]), vertexShader: jt.meshnormal_vert, fragmentShader: jt.meshnormal_frag }, sprite: { uniforms: si([ht.sprite, ht.fog]), vertexShader: jt.sprite_vert, fragmentShader: jt.sprite_frag }, background: { uniforms: { uvTransform: { value: new Jt() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: jt.background_vert, fragmentShader: jt.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Jt() } }, vertexShader: jt.backgroundCube_vert, fragmentShader: jt.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: jt.cube_vert, fragmentShader: jt.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: jt.equirect_vert, fragmentShader: jt.equirect_frag }, distanceRGBA: { uniforms: si([ht.common, ht.displacementmap, { referencePosition: { value: new T() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: jt.distanceRGBA_vert, fragmentShader: jt.distanceRGBA_frag }, shadow: { uniforms: si([ht.lights, ht.fog, { color: { value: new lt(0) }, opacity: { value: 1 } }]), vertexShader: jt.shadow_vert, fragmentShader: jt.shadow_frag } };
zi.physical = { uniforms: si([zi.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Jt() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Jt() }, clearcoatNormalScale: { value: new te(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Jt() }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Jt() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Jt() }, sheen: { value: 0 }, sheenColor: { value: new lt(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Jt() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Jt() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Jt() }, transmissionSamplerSize: { value: new te() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Jt() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new lt(0) }, specularColor: { value: new lt(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Jt() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Jt() }, anisotropyVector: { value: new te() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Jt() } }]), vertexShader: jt.meshphysical_vert, fragmentShader: jt.meshphysical_frag };
var so = { r: 0, b: 0, g: 0 }, Nn = new Ai(), i0 = new vt();
function n0(a, t, e, i, n, s, o) {
  let r = new lt(0), l = s === !0 ? 0 : 1, c, h, d = null, u = 0, A = null;
  function p(x) {
    let M = x.isScene === !0 ? x.background : null;
    return M && M.isTexture && (M = (x.backgroundBlurriness > 0 ? e : t).get(M)), M;
  }
  function g(x) {
    let M = !1, b = p(x);
    b === null ? f(r, l) : b && b.isColor && (f(b, 1), M = !0);
    let V = a.xr.getEnvironmentBlendMode();
    V === "additive" ? i.buffers.color.setClear(0, 0, 0, 1, o) : V === "alpha-blend" && i.buffers.color.setClear(0, 0, 0, 0, o), (a.autoClear || M) && (i.buffers.depth.setTest(!0), i.buffers.depth.setMask(!0), i.buffers.color.setMask(!0), a.clear(a.autoClearColor, a.autoClearDepth, a.autoClearStencil));
  }
  function m(x, M) {
    let b = p(M);
    b && (b.isCubeTexture || b.mapping === Ho) ? (h === void 0 && (h = new Ft(new Mi(1, 1, 1), new xn({ name: "BackgroundCubeMaterial", uniforms: Ys(zi.backgroundCube.uniforms), vertexShader: zi.backgroundCube.vertexShader, fragmentShader: zi.backgroundCube.fragmentShader, side: Ye, depthTest: !1, depthWrite: !1, fog: !1 })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(V, S, w) {
      this.matrixWorld.copyPosition(w.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), n.update(h)), Nn.copy(M.backgroundRotation), Nn.x *= -1, Nn.y *= -1, Nn.z *= -1, b.isCubeTexture && b.isRenderTargetTexture === !1 && (Nn.y *= -1, Nn.z *= -1), h.material.uniforms.envMap.value = b, h.material.uniforms.flipEnvMap.value = b.isCubeTexture && b.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = M.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = M.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(Nn)), h.material.toneMapped = le.getTransfer(b.colorSpace) !== Se, (d !== b || u !== b.version || A !== a.toneMapping) && (h.material.needsUpdate = !0, d = b, u = b.version, A = a.toneMapping), h.layers.enableAll(), x.unshift(h, h.geometry, h.material, 0, 0, null)) : b && b.isTexture && (c === void 0 && (c = new Ft(new Zi(2, 2), new xn({ name: "BackgroundMaterial", uniforms: Ys(zi.background.uniforms), vertexShader: zi.background.vertexShader, fragmentShader: zi.background.fragmentShader, side: mn, depthTest: !1, depthWrite: !1, fog: !1 })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), n.update(c)), c.material.uniforms.t2D.value = b, c.material.uniforms.backgroundIntensity.value = M.backgroundIntensity, c.material.toneMapped = le.getTransfer(b.colorSpace) !== Se, b.matrixAutoUpdate === !0 && b.updateMatrix(), c.material.uniforms.uvTransform.value.copy(b.matrix), (d !== b || u !== b.version || A !== a.toneMapping) && (c.material.needsUpdate = !0, d = b, u = b.version, A = a.toneMapping), c.layers.enableAll(), x.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function f(x, M) {
    x.getRGB(so, Cu(a)), i.buffers.color.setClear(so.r, so.g, so.b, M, o);
  }
  return { getClearColor: function() {
    return r;
  }, setClearColor: function(x, M = 1) {
    r.set(x), l = M, f(r, l);
  }, getClearAlpha: function() {
    return l;
  }, setClearAlpha: function(x) {
    l = x, f(r, l);
  }, render: g, addToRenderList: m };
}
function s0(a, t) {
  let e = a.getParameter(a.MAX_VERTEX_ATTRIBS), i = {}, n = u(null), s = n, o = !1;
  function r(q, R, F, z, H) {
    let G = !1, W = d(z, F, R);
    s !== W && (s = W, c(s.object)), G = A(q, z, F, H), G && p(q, z, F, H), H !== null && t.update(H, a.ELEMENT_ARRAY_BUFFER), (G || o) && (o = !1, b(q, R, F, z), H !== null && a.bindBuffer(a.ELEMENT_ARRAY_BUFFER, t.get(H).buffer));
  }
  function l() {
    return a.createVertexArray();
  }
  function c(q) {
    return a.bindVertexArray(q);
  }
  function h(q) {
    return a.deleteVertexArray(q);
  }
  function d(q, R, F) {
    let z = F.wireframe === !0, H = i[q.id];
    H === void 0 && (H = {}, i[q.id] = H);
    let G = H[R.id];
    G === void 0 && (G = {}, H[R.id] = G);
    let W = G[z];
    return W === void 0 && (W = u(l()), G[z] = W), W;
  }
  function u(q) {
    let R = [], F = [], z = [];
    for (let H = 0; H < e; H++) R[H] = 0, F[H] = 0, z[H] = 0;
    return { geometry: null, program: null, wireframe: !1, newAttributes: R, enabledAttributes: F, attributeDivisors: z, object: q, attributes: {}, index: null };
  }
  function A(q, R, F, z) {
    let H = s.attributes, G = R.attributes, W = 0, J = F.getAttributes();
    for (let P in J) if (J[P].location >= 0) {
      let ct = H[P], qt = G[P];
      if (qt === void 0 && (P === "instanceMatrix" && q.instanceMatrix && (qt = q.instanceMatrix), P === "instanceColor" && q.instanceColor && (qt = q.instanceColor)), ct === void 0 || ct.attribute !== qt || qt && ct.data !== qt.data) return !0;
      W++;
    }
    return s.attributesNum !== W || s.index !== z;
  }
  function p(q, R, F, z) {
    let H = {}, G = R.attributes, W = 0, J = F.getAttributes();
    for (let P in J) if (J[P].location >= 0) {
      let ct = G[P];
      ct === void 0 && (P === "instanceMatrix" && q.instanceMatrix && (ct = q.instanceMatrix), P === "instanceColor" && q.instanceColor && (ct = q.instanceColor));
      let qt = {};
      qt.attribute = ct, ct && ct.data && (qt.data = ct.data), H[P] = qt, W++;
    }
    s.attributes = H, s.attributesNum = W, s.index = z;
  }
  function g() {
    let q = s.newAttributes;
    for (let R = 0, F = q.length; R < F; R++) q[R] = 0;
  }
  function m(q) {
    f(q, 0);
  }
  function f(q, R) {
    let F = s.newAttributes, z = s.enabledAttributes, H = s.attributeDivisors;
    F[q] = 1, z[q] === 0 && (a.enableVertexAttribArray(q), z[q] = 1), H[q] !== R && (a.vertexAttribDivisor(q, R), H[q] = R);
  }
  function x() {
    let q = s.newAttributes, R = s.enabledAttributes;
    for (let F = 0, z = R.length; F < z; F++) R[F] !== q[F] && (a.disableVertexAttribArray(F), R[F] = 0);
  }
  function M(q, R, F, z, H, G, W) {
    W === !0 ? a.vertexAttribIPointer(q, R, F, H, G) : a.vertexAttribPointer(q, R, F, z, H, G);
  }
  function b(q, R, F, z) {
    g();
    let H = z.attributes, G = F.getAttributes(), W = R.defaultAttributeValues;
    for (let J in G) {
      let P = G[J];
      if (P.location >= 0) {
        let ot = H[J];
        if (ot === void 0 && (J === "instanceMatrix" && q.instanceMatrix && (ot = q.instanceMatrix), J === "instanceColor" && q.instanceColor && (ot = q.instanceColor)), ot !== void 0) {
          let ct = ot.normalized, qt = ot.itemSize, It = t.get(ot);
          if (It === void 0) continue;
          let ie = It.buffer, Z = It.type, N = It.bytesPerElement, tt = Z === a.INT || Z === a.UNSIGNED_INT || ot.gpuType === sc;
          if (ot.isInterleavedBufferAttribute) {
            let j = ot.data, bt = j.stride, xt = ot.offset;
            if (j.isInstancedInterleavedBuffer) {
              for (let wt = 0; wt < P.locationSize; wt++) f(P.location + wt, j.meshPerAttribute);
              q.isInstancedMesh !== !0 && z._maxInstanceCount === void 0 && (z._maxInstanceCount = j.meshPerAttribute * j.count);
            } else for (let wt = 0; wt < P.locationSize; wt++) m(P.location + wt);
            a.bindBuffer(a.ARRAY_BUFFER, ie);
            for (let wt = 0; wt < P.locationSize; wt++) M(P.location + wt, qt / P.locationSize, Z, ct, bt * N, (xt + qt / P.locationSize * wt) * N, tt);
          } else {
            if (ot.isInstancedBufferAttribute) {
              for (let j = 0; j < P.locationSize; j++) f(P.location + j, ot.meshPerAttribute);
              q.isInstancedMesh !== !0 && z._maxInstanceCount === void 0 && (z._maxInstanceCount = ot.meshPerAttribute * ot.count);
            } else for (let j = 0; j < P.locationSize; j++) m(P.location + j);
            a.bindBuffer(a.ARRAY_BUFFER, ie);
            for (let j = 0; j < P.locationSize; j++) M(P.location + j, qt / P.locationSize, Z, ct, qt * N, qt / P.locationSize * j * N, tt);
          }
        } else if (W !== void 0) {
          let ct = W[J];
          if (ct !== void 0) switch (ct.length) {
            case 2:
              a.vertexAttrib2fv(P.location, ct);
              break;
            case 3:
              a.vertexAttrib3fv(P.location, ct);
              break;
            case 4:
              a.vertexAttrib4fv(P.location, ct);
              break;
            default:
              a.vertexAttrib1fv(P.location, ct);
          }
        }
      }
    }
    x();
  }
  function V() {
    C();
    for (let q in i) {
      let R = i[q];
      for (let F in R) {
        let z = R[F];
        for (let H in z) h(z[H].object), delete z[H];
        delete R[F];
      }
      delete i[q];
    }
  }
  function S(q) {
    if (i[q.id] === void 0) return;
    let R = i[q.id];
    for (let F in R) {
      let z = R[F];
      for (let H in z) h(z[H].object), delete z[H];
      delete R[F];
    }
    delete i[q.id];
  }
  function w(q) {
    for (let R in i) {
      let F = i[R];
      if (F[q.id] === void 0) continue;
      let z = F[q.id];
      for (let H in z) h(z[H].object), delete z[H];
      delete F[q.id];
    }
  }
  function C() {
    E(), o = !0, s !== n && (s = n, c(s.object));
  }
  function E() {
    n.geometry = null, n.program = null, n.wireframe = !1;
  }
  return { setup: r, reset: C, resetDefaultState: E, dispose: V, releaseStatesOfGeometry: S, releaseStatesOfProgram: w, initAttributes: g, enableAttribute: m, disableUnusedAttributes: x };
}
function a0(a, t, e) {
  let i;
  function n(c) {
    i = c;
  }
  function s(c, h) {
    a.drawArrays(i, c, h), e.update(h, i, 1);
  }
  function o(c, h, d) {
    d !== 0 && (a.drawArraysInstanced(i, c, h, d), e.update(h, i, d));
  }
  function r(c, h, d) {
    if (d === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, c, 0, h, 0, d);
    let A = 0;
    for (let p = 0; p < d; p++) A += h[p];
    e.update(A, i, 1);
  }
  function l(c, h, d, u) {
    if (d === 0) return;
    let A = t.get("WEBGL_multi_draw");
    if (A === null) for (let p = 0; p < c.length; p++) o(c[p], h[p], u[p]);
    else {
      A.multiDrawArraysInstancedWEBGL(i, c, 0, h, 0, u, 0, d);
      let p = 0;
      for (let g = 0; g < d; g++) p += h[g] * u[g];
      e.update(p, i, 1);
    }
  }
  this.setMode = n, this.render = s, this.renderInstances = o, this.renderMultiDraw = r, this.renderMultiDrawInstances = l;
}
function o0(a, t, e, i) {
  let n;
  function s() {
    if (n !== void 0) return n;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      let w = t.get("EXT_texture_filter_anisotropic");
      n = a.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else n = 0;
    return n;
  }
  function o(w) {
    return !(w !== vi && i.convert(w) !== a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function r(w) {
    let C = w === Ba && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(w !== gn && i.convert(w) !== a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE) && w !== Qi && !C);
  }
  function l(w) {
    if (w === "highp") {
      if (a.getShaderPrecisionFormat(a.VERTEX_SHADER, a.HIGH_FLOAT).precision > 0 && a.getShaderPrecisionFormat(a.FRAGMENT_SHADER, a.HIGH_FLOAT).precision > 0) return "highp";
      w = "mediump";
    }
    return w === "mediump" && a.getShaderPrecisionFormat(a.VERTEX_SHADER, a.MEDIUM_FLOAT).precision > 0 && a.getShaderPrecisionFormat(a.FRAGMENT_SHADER, a.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp", h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  let d = e.logarithmicDepthBuffer === !0, u = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), A = a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS), p = a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS), g = a.getParameter(a.MAX_TEXTURE_SIZE), m = a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE), f = a.getParameter(a.MAX_VERTEX_ATTRIBS), x = a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS), M = a.getParameter(a.MAX_VARYING_VECTORS), b = a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS), V = p > 0, S = a.getParameter(a.MAX_SAMPLES);
  return { isWebGL2: !0, getMaxAnisotropy: s, getMaxPrecision: l, textureFormatReadable: o, textureTypeReadable: r, precision: c, logarithmicDepthBuffer: d, reverseDepthBuffer: u, maxTextures: A, maxVertexTextures: p, maxTextureSize: g, maxCubemapSize: m, maxAttributes: f, maxVertexUniforms: x, maxVaryings: M, maxFragmentUniforms: b, vertexTextures: V, maxSamples: S };
}
function r0(a) {
  let t = this, e = null, i = 0, n = !1, s = !1, o = new Yn(), r = new Jt(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(d, u) {
    let A = d.length !== 0 || u || i !== 0 || n;
    return n = u, i = d.length, A;
  }, this.beginShadows = function() {
    s = !0, h(null);
  }, this.endShadows = function() {
    s = !1;
  }, this.setGlobalState = function(d, u) {
    e = h(d, u, 0);
  }, this.setState = function(d, u, A) {
    let p = d.clippingPlanes, g = d.clipIntersection, m = d.clipShadows, f = a.get(d);
    if (!n || p === null || p.length === 0 || s && !m) s ? h(null) : c();
    else {
      let x = s ? 0 : i, M = x * 4, b = f.clippingState || null;
      l.value = b, b = h(p, u, M, A);
      for (let V = 0; V !== M; ++V) b[V] = e[V];
      f.clippingState = b, this.numIntersection = g ? this.numPlanes : 0, this.numPlanes += x;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = i > 0), t.numPlanes = i, t.numIntersection = 0;
  }
  function h(d, u, A, p) {
    let g = d !== null ? d.length : 0, m = null;
    if (g !== 0) {
      if (m = l.value, p !== !0 || m === null) {
        let f = A + g * 4, x = u.matrixWorldInverse;
        r.getNormalMatrix(x), (m === null || m.length < f) && (m = new Float32Array(f));
        for (let M = 0, b = A; M !== g; ++M, b += 4) o.copy(d[M]).applyMatrix4(x, r), o.normal.toArray(m, b), m[b + 3] = o.constant;
      }
      l.value = m, l.needsUpdate = !0;
    }
    return t.numPlanes = g, t.numIntersection = 0, m;
  }
}
function l0(a) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(o, r) {
    return r === hl ? o.mapping = zs : r === dl && (o.mapping = Ns), o;
  }
  function i(o) {
    if (o && o.isTexture) {
      let r = o.mapping;
      if (r === hl || r === dl) if (t.has(o)) {
        let l = t.get(o).texture;
        return e(l, o.mapping);
      } else {
        let l = o.image;
        if (l && l.height > 0) {
          let c = new bp(l.height);
          return c.fromEquirectangularTexture(a, o), t.set(o, c), o.addEventListener("dispose", n), e(c.texture, o.mapping);
        } else return null;
      }
    }
    return o;
  }
  function n(o) {
    let r = o.target;
    r.removeEventListener("dispose", n);
    let l = t.get(r);
    l !== void 0 && (t.delete(r), l.dispose());
  }
  function s() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: i, dispose: s };
}
var mc = class extends ku {
  constructor(t = -1, e = 1, i = 1, n = -1, s = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = i, this.bottom = n, this.near = s, this.far = o, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, i, n, s, o) {
    this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = i, this.view.offsetY = n, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), i = (this.right + this.left) / 2, n = (this.top + this.bottom) / 2, s = i - t, o = i + t, r = n + e, l = n - e;
    if (this.view !== null && this.view.enabled) {
      let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += c * this.view.offsetX, o = s + c * this.view.width, r -= h * this.view.offsetY, l = r - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, o, r, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}, Cs = 4, Mh = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], jn = 20, vr = new mc(), qh = new lt(), Tr = null, Cr = 0, kr = 0, Rr = !1, Wn = (1 + Math.sqrt(5)) / 2, gs = 1 / Wn, Eh = [new T(-Wn, gs, 0), new T(Wn, gs, 0), new T(-gs, 0, Wn), new T(gs, 0, Wn), new T(0, Wn, -gs), new T(0, Wn, gs), new T(-1, 1, -1), new T(1, 1, -1), new T(-1, 1, 1), new T(1, 1, 1)], Sh = class {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  fromScene(t, e = 0, i = 0.1, n = 100) {
    Tr = this._renderer.getRenderTarget(), Cr = this._renderer.getActiveCubeFace(), kr = this._renderer.getActiveMipmapLevel(), Rr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
    let s = this._allocateTargets();
    return s.depthBuffer = !0, this._sceneToCubeUV(t, i, n, s), e > 0 && this._blur(s, 0, 0, e), this._applyPMREM(s), this._cleanup(s), s;
  }
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = wh(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = yh(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++) this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(Tr, Cr, kr), this._renderer.xr.enabled = Rr, t.scissorTest = !1, ao(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === zs || t.mapping === Ns ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), Tr = this._renderer.getRenderTarget(), Cr = this._renderer.getActiveCubeFace(), kr = this._renderer.getActiveMipmapLevel(), Rr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    let i = e || this._allocateTargets();
    return this._textureToCubeUV(t, i), this._applyPMREM(i), this._cleanup(i), i;
  }
  _allocateTargets() {
    let t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, i = { magFilter: bi, minFilter: bi, generateMipmaps: !1, type: Ba, format: vi, colorSpace: li, depthBuffer: !1 }, n = Vh(t, e, i);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Vh(t, e, i);
      let { _lodMax: s } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = c0(s)), this._blurMaterial = h0(s, t, e);
    }
    return n;
  }
  _compileMaterial(t) {
    let e = new Ft(this._lodPlanes[0], t);
    this._renderer.compile(e, vr);
  }
  _sceneToCubeUV(t, e, i, n) {
    let r = new ai(90, 1, e, i), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, d = h.autoClear, u = h.toneMapping;
    h.getClearColor(qh), h.toneMapping = In, h.autoClear = !1;
    let A = new we({ name: "PMREM.Background", side: Ye, depthWrite: !1, depthTest: !1 }), p = new Ft(new Mi(), A), g = !1, m = t.background;
    m ? m.isColor && (A.color.copy(m), t.background = null, g = !0) : (A.color.copy(qh), g = !0);
    for (let f = 0; f < 6; f++) {
      let x = f % 3;
      x === 0 ? (r.up.set(0, l[f], 0), r.lookAt(c[f], 0, 0)) : x === 1 ? (r.up.set(0, 0, l[f]), r.lookAt(0, c[f], 0)) : (r.up.set(0, l[f], 0), r.lookAt(0, 0, c[f]));
      let M = this._cubeSize;
      ao(n, x * M, f > 2 ? M : 0, M, M), h.setRenderTarget(n), g && h.render(p, r), h.render(t, r);
    }
    p.geometry.dispose(), p.material.dispose(), h.toneMapping = u, h.autoClear = d, t.background = m;
  }
  _textureToCubeUV(t, e) {
    let i = this._renderer, n = t.mapping === zs || t.mapping === Ns;
    n ? (this._cubemapMaterial === null && (this._cubemapMaterial = wh()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = yh());
    let s = n ? this._cubemapMaterial : this._equirectMaterial, o = new Ft(this._lodPlanes[0], s), r = s.uniforms;
    r.envMap.value = t;
    let l = this._cubeSize;
    ao(e, 0, 0, 3 * l, 2 * l), i.setRenderTarget(e), i.render(o, vr);
  }
  _applyPMREM(t) {
    let e = this._renderer, i = e.autoClear;
    e.autoClear = !1;
    let n = this._lodPlanes.length;
    for (let s = 1; s < n; s++) {
      let o = Math.sqrt(this._sigmas[s] * this._sigmas[s] - this._sigmas[s - 1] * this._sigmas[s - 1]), r = Eh[(n - s - 1) % Eh.length];
      this._blur(t, s - 1, s, o, r);
    }
    e.autoClear = i;
  }
  _blur(t, e, i, n, s) {
    let o = this._pingPongRenderTarget;
    this._halfBlur(t, o, e, i, n, "latitudinal", s), this._halfBlur(o, t, i, i, n, "longitudinal", s);
  }
  _halfBlur(t, e, i, n, s, o, r) {
    let l = this._renderer, c = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
    let h = 3, d = new Ft(this._lodPlanes[n], c), u = c.uniforms, A = this._sizeLods[i] - 1, p = isFinite(s) ? Math.PI / (2 * A) : 2 * Math.PI / (2 * jn - 1), g = s / p, m = isFinite(s) ? 1 + Math.floor(h * g) : jn;
    m > jn && console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${jn}`);
    let f = [], x = 0;
    for (let w = 0; w < jn; ++w) {
      let C = w / g, E = Math.exp(-C * C / 2);
      f.push(E), w === 0 ? x += E : w < m && (x += 2 * E);
    }
    for (let w = 0; w < f.length; w++) f[w] = f[w] / x;
    u.envMap.value = t.texture, u.samples.value = m, u.weights.value = f, u.latitudinal.value = o === "latitudinal", r && (u.poleAxis.value = r);
    let { _lodMax: M } = this;
    u.dTheta.value = p, u.mipInt.value = M - i;
    let b = this._sizeLods[n], V = 3 * b * (n > M - Cs ? n - M + Cs : 0), S = 4 * (this._cubeSize - b);
    ao(e, V, S, 3 * b, 2 * b), l.setRenderTarget(e), l.render(d, vr);
  }
};
function c0(a) {
  let t = [], e = [], i = [], n = a, s = a - Cs + 1 + Mh.length;
  for (let o = 0; o < s; o++) {
    let r = Math.pow(2, n);
    e.push(r);
    let l = 1 / r;
    o > a - Cs ? l = Mh[o - a + Cs - 1] : o === 0 && (l = 0), i.push(l);
    let c = 1 / (r - 2), h = -c, d = 1 + c, u = [h, h, d, h, d, d, h, h, d, d, h, d], A = 6, p = 6, g = 3, m = 2, f = 1, x = new Float32Array(g * p * A), M = new Float32Array(m * p * A), b = new Float32Array(f * p * A);
    for (let S = 0; S < A; S++) {
      let w = S % 3 * 2 / 3 - 1, C = S > 2 ? 0 : -1, E = [w, C, 0, w + 2 / 3, C, 0, w + 2 / 3, C + 1, 0, w, C, 0, w + 2 / 3, C + 1, 0, w, C + 1, 0];
      x.set(E, g * p * S), M.set(u, m * p * S);
      let q = [S, S, S, S, S, S];
      b.set(q, f * p * S);
    }
    let V = new ke();
    V.setAttribute("position", new re(x, g)), V.setAttribute("uv", new re(M, m)), V.setAttribute("faceIndex", new re(b, f)), t.push(V), n > Cs && n--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: i };
}
function Vh(a, t, e) {
  let i = new Zn(a, t, e);
  return i.texture.mapping = Ho, i.texture.name = "PMREM.cubeUv", i.scissorTest = !0, i;
}
function ao(a, t, e, i, n) {
  a.viewport.set(t, e, i, n), a.scissor.set(t, e, i, n);
}
function h0(a, t, e) {
  let i = new Float32Array(jn), n = new T(0, 1, 0);
  return new xn({ name: "SphericalGaussianBlur", defines: { n: jn, CUBEUV_TEXEL_WIDTH: 1 / t, CUBEUV_TEXEL_HEIGHT: 1 / e, CUBEUV_MAX_MIP: `${a}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: i }, latitudinal: { value: !1 }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: n } }, vertexShader: gc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`, blending: Bn, depthTest: !1, depthWrite: !1 });
}
function yh() {
  return new xn({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: gc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`, blending: Bn, depthTest: !1, depthWrite: !1 });
}
function wh() {
  return new xn({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: gc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: Bn, depthTest: !1, depthWrite: !1 });
}
function gc() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function d0(a) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function i(r) {
    if (r && r.isTexture) {
      let l = r.mapping, c = l === hl || l === dl, h = l === zs || l === Ns;
      if (c || h) {
        let d = t.get(r), u = d !== void 0 ? d.texture.pmremVersion : 0;
        if (r.isRenderTargetTexture && r.pmremVersion !== u) return e === null && (e = new Sh(a)), d = c ? e.fromEquirectangular(r, d) : e.fromCubemap(r, d), d.texture.pmremVersion = r.pmremVersion, t.set(r, d), d.texture;
        if (d !== void 0) return d.texture;
        {
          let A = r.image;
          return c && A && A.height > 0 || h && A && n(A) ? (e === null && (e = new Sh(a)), d = c ? e.fromEquirectangular(r) : e.fromCubemap(r), d.texture.pmremVersion = r.pmremVersion, t.set(r, d), r.addEventListener("dispose", s), d.texture) : null;
        }
      }
    }
    return r;
  }
  function n(r) {
    let l = 0, c = 6;
    for (let h = 0; h < c; h++) r[h] !== void 0 && l++;
    return l === c;
  }
  function s(r) {
    let l = r.target;
    l.removeEventListener("dispose", s);
    let c = t.get(l);
    c !== void 0 && (t.delete(l), c.dispose());
  }
  function o() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return { get: i, dispose: o };
}
function u0(a) {
  let t = {};
  function e(i) {
    if (t[i] !== void 0) return t[i];
    let n;
    switch (i) {
      case "WEBGL_depth_texture":
        n = a.getExtension("WEBGL_depth_texture") || a.getExtension("MOZ_WEBGL_depth_texture") || a.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        n = a.getExtension("EXT_texture_filter_anisotropic") || a.getExtension("MOZ_EXT_texture_filter_anisotropic") || a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        n = a.getExtension("WEBGL_compressed_texture_s3tc") || a.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        n = a.getExtension("WEBGL_compressed_texture_pvrtc") || a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        n = a.getExtension(i);
    }
    return t[i] = n, n;
  }
  return { has: function(i) {
    return e(i) !== null;
  }, init: function() {
    e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
  }, get: function(i) {
    let n = e(i);
    return n === null && ga("THREE.WebGLRenderer: " + i + " extension not supported."), n;
  } };
}
function A0(a, t, e, i) {
  let n = {}, s = /* @__PURE__ */ new WeakMap();
  function o(d) {
    let u = d.target;
    u.index !== null && t.remove(u.index);
    for (let p in u.attributes) t.remove(u.attributes[p]);
    for (let p in u.morphAttributes) {
      let g = u.morphAttributes[p];
      for (let m = 0, f = g.length; m < f; m++) t.remove(g[m]);
    }
    u.removeEventListener("dispose", o), delete n[u.id];
    let A = s.get(u);
    A && (t.remove(A), s.delete(u)), i.releaseStatesOfGeometry(u), u.isInstancedBufferGeometry === !0 && delete u._maxInstanceCount, e.memory.geometries--;
  }
  function r(d, u) {
    return n[u.id] === !0 || (u.addEventListener("dispose", o), n[u.id] = !0, e.memory.geometries++), u;
  }
  function l(d) {
    let u = d.attributes;
    for (let p in u) t.update(u[p], a.ARRAY_BUFFER);
    let A = d.morphAttributes;
    for (let p in A) {
      let g = A[p];
      for (let m = 0, f = g.length; m < f; m++) t.update(g[m], a.ARRAY_BUFFER);
    }
  }
  function c(d) {
    let u = [], A = d.index, p = d.attributes.position, g = 0;
    if (A !== null) {
      let x = A.array;
      g = A.version;
      for (let M = 0, b = x.length; M < b; M += 3) {
        let V = x[M + 0], S = x[M + 1], w = x[M + 2];
        u.push(V, S, S, w, w, V);
      }
    } else if (p !== void 0) {
      let x = p.array;
      g = p.version;
      for (let M = 0, b = x.length / 3 - 1; M < b; M += 3) {
        let V = M + 0, S = M + 1, w = M + 2;
        u.push(V, S, S, w, w, V);
      }
    } else return;
    let m = new (Vu(u) ? pc : fc)(u, 1);
    m.version = g;
    let f = s.get(d);
    f && t.remove(f), s.set(d, m);
  }
  function h(d) {
    let u = s.get(d);
    if (u) {
      let A = d.index;
      A !== null && u.version < A.version && c(d);
    } else c(d);
    return s.get(d);
  }
  return { get: r, update: l, getWireframeAttribute: h };
}
function f0(a, t, e) {
  let i;
  function n(u) {
    i = u;
  }
  let s, o;
  function r(u) {
    s = u.type, o = u.bytesPerElement;
  }
  function l(u, A) {
    a.drawElements(i, A, s, u * o), e.update(A, i, 1);
  }
  function c(u, A, p) {
    p !== 0 && (a.drawElementsInstanced(i, A, s, u * o, p), e.update(A, i, p));
  }
  function h(u, A, p) {
    if (p === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, A, 0, s, u, 0, p);
    let m = 0;
    for (let f = 0; f < p; f++) m += A[f];
    e.update(m, i, 1);
  }
  function d(u, A, p, g) {
    if (p === 0) return;
    let m = t.get("WEBGL_multi_draw");
    if (m === null) for (let f = 0; f < u.length; f++) c(u[f] / o, A[f], g[f]);
    else {
      m.multiDrawElementsInstancedWEBGL(i, A, 0, s, u, 0, g, 0, p);
      let f = 0;
      for (let x = 0; x < p; x++) f += A[x] * g[x];
      e.update(f, i, 1);
    }
  }
  this.setMode = n, this.setIndex = r, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = d;
}
function p0(a) {
  let t = { geometries: 0, textures: 0 }, e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function i(s, o, r) {
    switch (e.calls++, o) {
      case a.TRIANGLES:
        e.triangles += r * (s / 3);
        break;
      case a.LINES:
        e.lines += r * (s / 2);
        break;
      case a.LINE_STRIP:
        e.lines += r * (s - 1);
        break;
      case a.LINE_LOOP:
        e.lines += r * s;
        break;
      case a.POINTS:
        e.points += r * s;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function n() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return { memory: t, render: e, programs: null, autoReset: !0, reset: n, update: i };
}
function m0(a, t, e) {
  let i = /* @__PURE__ */ new WeakMap(), n = new Zt();
  function s(o, r, l) {
    let c = o.morphTargetInfluences, h = r.morphAttributes.position || r.morphAttributes.normal || r.morphAttributes.color, d = h !== void 0 ? h.length : 0, u = i.get(r);
    if (u === void 0 || u.count !== d) {
      let q = function() {
        C.dispose(), i.delete(r), r.removeEventListener("dispose", q);
      };
      var A = q;
      u !== void 0 && u.texture.dispose();
      let p = r.morphAttributes.position !== void 0, g = r.morphAttributes.normal !== void 0, m = r.morphAttributes.color !== void 0, f = r.morphAttributes.position || [], x = r.morphAttributes.normal || [], M = r.morphAttributes.color || [], b = 0;
      p === !0 && (b = 1), g === !0 && (b = 2), m === !0 && (b = 3);
      let V = r.attributes.position.count * b, S = 1;
      V > t.maxTextureSize && (S = Math.ceil(V / t.maxTextureSize), V = t.maxTextureSize);
      let w = new Float32Array(V * S * 4 * d), C = new wu(w, V, S, d);
      C.type = Qi, C.needsUpdate = !0;
      let E = b * 4;
      for (let R = 0; R < d; R++) {
        let F = f[R], z = x[R], H = M[R], G = V * S * 4 * R;
        for (let W = 0; W < F.count; W++) {
          let J = W * E;
          p === !0 && (n.fromBufferAttribute(F, W), w[G + J + 0] = n.x, w[G + J + 1] = n.y, w[G + J + 2] = n.z, w[G + J + 3] = 0), g === !0 && (n.fromBufferAttribute(z, W), w[G + J + 4] = n.x, w[G + J + 5] = n.y, w[G + J + 6] = n.z, w[G + J + 7] = 0), m === !0 && (n.fromBufferAttribute(H, W), w[G + J + 8] = n.x, w[G + J + 9] = n.y, w[G + J + 10] = n.z, w[G + J + 11] = H.itemSize === 4 ? n.w : 1);
        }
      }
      u = { count: d, texture: C, size: new te(V, S) }, i.set(r, u), r.addEventListener("dispose", q);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null) l.getUniforms().setValue(a, "morphTexture", o.morphTexture, e);
    else {
      let p = 0;
      for (let m = 0; m < c.length; m++) p += c[m];
      let g = r.morphTargetsRelative ? 1 : 1 - p;
      l.getUniforms().setValue(a, "morphTargetBaseInfluence", g), l.getUniforms().setValue(a, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(a, "morphTargetsTexture", u.texture, e), l.getUniforms().setValue(a, "morphTargetsTextureSize", u.size);
  }
  return { update: s };
}
function g0(a, t, e, i) {
  let n = /* @__PURE__ */ new WeakMap();
  function s(l) {
    let c = i.render.frame, h = l.geometry, d = t.get(l, h);
    if (n.get(d) !== c && (t.update(d), n.set(d, c)), l.isInstancedMesh && (l.hasEventListener("dispose", r) === !1 && l.addEventListener("dispose", r), n.get(l) !== c && (e.update(l.instanceMatrix, a.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, a.ARRAY_BUFFER), n.set(l, c))), l.isSkinnedMesh) {
      let u = l.skeleton;
      n.get(u) !== c && (u.update(), n.set(u, c));
    }
    return d;
  }
  function o() {
    n = /* @__PURE__ */ new WeakMap();
  }
  function r(l) {
    let c = l.target;
    c.removeEventListener("dispose", r), e.remove(c.instanceMatrix), c.instanceColor !== null && e.remove(c.instanceColor);
  }
  return { update: s, dispose: o };
}
var Iu = class extends We {
  constructor(t, e, i, n, s, o, r, l, c, h = Is) {
    if (h !== Is && h !== Gs) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    i === void 0 && h === Is && (i = Jn), i === void 0 && h === Gs && (i = Qs), super(null, n, s, o, r, l, h, i, c), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = r !== void 0 ? r : ri, this.minFilter = l !== void 0 ? l : ri, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}, Du = new We(), vh = new Iu(1, 1), Uu = new wu(), Lu = new np(), Fu = new Ru(), Th = [], Ch = [], kh = new Float32Array(16), Rh = new Float32Array(9), Bh = new Float32Array(4);
function Zs(a, t, e) {
  let i = a[0];
  if (i <= 0 || i > 0) return a;
  let n = t * e, s = Th[n];
  if (s === void 0 && (s = new Float32Array(n), Th[n] = s), t !== 0) {
    i.toArray(s, 0);
    for (let o = 1, r = 0; o !== t; ++o) r += e, a[o].toArray(s, r);
  }
  return s;
}
function He(a, t) {
  if (a.length !== t.length) return !1;
  for (let e = 0, i = a.length; e < i; e++) if (a[e] !== t[e]) return !1;
  return !0;
}
function je(a, t) {
  for (let e = 0, i = t.length; e < i; e++) a[e] = t[e];
}
function Xo(a, t) {
  let e = Ch[t];
  e === void 0 && (e = new Int32Array(t), Ch[t] = e);
  for (let i = 0; i !== t; ++i) e[i] = a.allocateTextureUnit();
  return e;
}
function x0(a, t) {
  let e = this.cache;
  e[0] !== t && (a.uniform1f(this.addr, t), e[0] = t);
}
function b0(a, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (a.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (He(e, t)) return;
    a.uniform2fv(this.addr, t), je(e, t);
  }
}
function M0(a, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (a.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0) (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (a.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (He(e, t)) return;
    a.uniform3fv(this.addr, t), je(e, t);
  }
}
function q0(a, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (a.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (He(e, t)) return;
    a.uniform4fv(this.addr, t), je(e, t);
  }
}
function E0(a, t) {
  let e = this.cache, i = t.elements;
  if (i === void 0) {
    if (He(e, t)) return;
    a.uniformMatrix2fv(this.addr, !1, t), je(e, t);
  } else {
    if (He(e, i)) return;
    Bh.set(i), a.uniformMatrix2fv(this.addr, !1, Bh), je(e, i);
  }
}
function S0(a, t) {
  let e = this.cache, i = t.elements;
  if (i === void 0) {
    if (He(e, t)) return;
    a.uniformMatrix3fv(this.addr, !1, t), je(e, t);
  } else {
    if (He(e, i)) return;
    Rh.set(i), a.uniformMatrix3fv(this.addr, !1, Rh), je(e, i);
  }
}
function V0(a, t) {
  let e = this.cache, i = t.elements;
  if (i === void 0) {
    if (He(e, t)) return;
    a.uniformMatrix4fv(this.addr, !1, t), je(e, t);
  } else {
    if (He(e, i)) return;
    kh.set(i), a.uniformMatrix4fv(this.addr, !1, kh), je(e, i);
  }
}
function y0(a, t) {
  let e = this.cache;
  e[0] !== t && (a.uniform1i(this.addr, t), e[0] = t);
}
function w0(a, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (a.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (He(e, t)) return;
    a.uniform2iv(this.addr, t), je(e, t);
  }
}
function v0(a, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (a.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (He(e, t)) return;
    a.uniform3iv(this.addr, t), je(e, t);
  }
}
function T0(a, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (a.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (He(e, t)) return;
    a.uniform4iv(this.addr, t), je(e, t);
  }
}
function C0(a, t) {
  let e = this.cache;
  e[0] !== t && (a.uniform1ui(this.addr, t), e[0] = t);
}
function k0(a, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (a.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (He(e, t)) return;
    a.uniform2uiv(this.addr, t), je(e, t);
  }
}
function R0(a, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (a.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (He(e, t)) return;
    a.uniform3uiv(this.addr, t), je(e, t);
  }
}
function B0(a, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (a.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (He(e, t)) return;
    a.uniform4uiv(this.addr, t), je(e, t);
  }
}
function I0(a, t, e) {
  let i = this.cache, n = e.allocateTextureUnit();
  i[0] !== n && (a.uniform1i(this.addr, n), i[0] = n);
  let s;
  this.type === a.SAMPLER_2D_SHADOW ? (vh.compareFunction = Su, s = vh) : s = Du, e.setTexture2D(t || s, n);
}
function D0(a, t, e) {
  let i = this.cache, n = e.allocateTextureUnit();
  i[0] !== n && (a.uniform1i(this.addr, n), i[0] = n), e.setTexture3D(t || Lu, n);
}
function U0(a, t, e) {
  let i = this.cache, n = e.allocateTextureUnit();
  i[0] !== n && (a.uniform1i(this.addr, n), i[0] = n), e.setTextureCube(t || Fu, n);
}
function L0(a, t, e) {
  let i = this.cache, n = e.allocateTextureUnit();
  i[0] !== n && (a.uniform1i(this.addr, n), i[0] = n), e.setTexture2DArray(t || Uu, n);
}
function F0(a) {
  switch (a) {
    case 5126:
      return x0;
    case 35664:
      return b0;
    case 35665:
      return M0;
    case 35666:
      return q0;
    case 35674:
      return E0;
    case 35675:
      return S0;
    case 35676:
      return V0;
    case 5124:
    case 35670:
      return y0;
    case 35667:
    case 35671:
      return w0;
    case 35668:
    case 35672:
      return v0;
    case 35669:
    case 35673:
      return T0;
    case 5125:
      return C0;
    case 36294:
      return k0;
    case 36295:
      return R0;
    case 36296:
      return B0;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return I0;
    case 35679:
    case 36299:
    case 36307:
      return D0;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return U0;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return L0;
  }
}
function z0(a, t) {
  a.uniform1fv(this.addr, t);
}
function N0(a, t) {
  let e = Zs(t, this.size, 2);
  a.uniform2fv(this.addr, e);
}
function P0(a, t) {
  let e = Zs(t, this.size, 3);
  a.uniform3fv(this.addr, e);
}
function Q0(a, t) {
  let e = Zs(t, this.size, 4);
  a.uniform4fv(this.addr, e);
}
function G0(a, t) {
  let e = Zs(t, this.size, 4);
  a.uniformMatrix2fv(this.addr, !1, e);
}
function O0(a, t) {
  let e = Zs(t, this.size, 9);
  a.uniformMatrix3fv(this.addr, !1, e);
}
function Y0(a, t) {
  let e = Zs(t, this.size, 16);
  a.uniformMatrix4fv(this.addr, !1, e);
}
function W0(a, t) {
  a.uniform1iv(this.addr, t);
}
function K0(a, t) {
  a.uniform2iv(this.addr, t);
}
function H0(a, t) {
  a.uniform3iv(this.addr, t);
}
function j0(a, t) {
  a.uniform4iv(this.addr, t);
}
function J0(a, t) {
  a.uniform1uiv(this.addr, t);
}
function Z0(a, t) {
  a.uniform2uiv(this.addr, t);
}
function X0(a, t) {
  a.uniform3uiv(this.addr, t);
}
function _0(a, t) {
  a.uniform4uiv(this.addr, t);
}
function $0(a, t, e) {
  let i = this.cache, n = t.length, s = Xo(e, n);
  He(i, s) || (a.uniform1iv(this.addr, s), je(i, s));
  for (let o = 0; o !== n; ++o) e.setTexture2D(t[o] || Du, s[o]);
}
function tx(a, t, e) {
  let i = this.cache, n = t.length, s = Xo(e, n);
  He(i, s) || (a.uniform1iv(this.addr, s), je(i, s));
  for (let o = 0; o !== n; ++o) e.setTexture3D(t[o] || Lu, s[o]);
}
function ex(a, t, e) {
  let i = this.cache, n = t.length, s = Xo(e, n);
  He(i, s) || (a.uniform1iv(this.addr, s), je(i, s));
  for (let o = 0; o !== n; ++o) e.setTextureCube(t[o] || Fu, s[o]);
}
function ix(a, t, e) {
  let i = this.cache, n = t.length, s = Xo(e, n);
  He(i, s) || (a.uniform1iv(this.addr, s), je(i, s));
  for (let o = 0; o !== n; ++o) e.setTexture2DArray(t[o] || Uu, s[o]);
}
function nx(a) {
  switch (a) {
    case 5126:
      return z0;
    case 35664:
      return N0;
    case 35665:
      return P0;
    case 35666:
      return Q0;
    case 35674:
      return G0;
    case 35675:
      return O0;
    case 35676:
      return Y0;
    case 5124:
    case 35670:
      return W0;
    case 35667:
    case 35671:
      return K0;
    case 35668:
    case 35672:
      return H0;
    case 35669:
    case 35673:
      return j0;
    case 5125:
      return J0;
    case 36294:
      return Z0;
    case 36295:
      return X0;
    case 36296:
      return _0;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return $0;
    case 35679:
    case 36299:
    case 36307:
      return tx;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return ex;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return ix;
  }
}
var sx = class {
  constructor(t, e, i) {
    this.id = t, this.addr = i, this.cache = [], this.type = e.type, this.setValue = F0(e.type);
  }
}, ax = class {
  constructor(t, e, i) {
    this.id = t, this.addr = i, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = nx(e.type);
  }
}, ox = class {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, i) {
    let n = this.seq;
    for (let s = 0, o = n.length; s !== o; ++s) {
      let r = n[s];
      r.setValue(t, e[r.id], i);
    }
  }
}, Br = /(\w+)(\])?(\[|\.)?/g;
function Ih(a, t) {
  a.seq.push(t), a.map[t.id] = t;
}
function rx(a, t, e) {
  let i = a.name, n = i.length;
  for (Br.lastIndex = 0; ; ) {
    let s = Br.exec(i), o = Br.lastIndex, r = s[1], l = s[2] === "]", c = s[3];
    if (l && (r = r | 0), c === void 0 || c === "[" && o + 2 === n) {
      Ih(e, c === void 0 ? new sx(r, a, t) : new ax(r, a, t));
      break;
    } else {
      let d = e.map[r];
      d === void 0 && (d = new ox(r), Ih(e, d)), e = d;
    }
  }
}
var Do = class {
  constructor(t, e) {
    this.seq = [], this.map = {};
    let i = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let n = 0; n < i; ++n) {
      let s = t.getActiveUniform(e, n), o = t.getUniformLocation(e, s.name);
      rx(s, o, this);
    }
  }
  setValue(t, e, i, n) {
    let s = this.map[e];
    s !== void 0 && s.setValue(t, i, n);
  }
  setOptional(t, e, i) {
    let n = e[i];
    n !== void 0 && this.setValue(t, i, n);
  }
  static upload(t, e, i, n) {
    for (let s = 0, o = e.length; s !== o; ++s) {
      let r = e[s], l = i[r.id];
      l.needsUpdate !== !1 && r.setValue(t, l.value, n);
    }
  }
  static seqWithValue(t, e) {
    let i = [];
    for (let n = 0, s = t.length; n !== s; ++n) {
      let o = t[n];
      o.id in e && i.push(o);
    }
    return i;
  }
};
function Dh(a, t, e) {
  let i = a.createShader(t);
  return a.shaderSource(i, e), a.compileShader(i), i;
}
var lx = 37297, cx = 0;
function hx(a, t) {
  let e = a.split(`
`), i = [], n = Math.max(t - 6, 0), s = Math.min(t + 6, e.length);
  for (let o = n; o < s; o++) {
    let r = o + 1;
    i.push(`${r === t ? ">" : " "} ${r}: ${e[o]}`);
  }
  return i.join(`
`);
}
var Uh = new Jt();
function dx(a) {
  le._getMatrix(Uh, le.workingColorSpace, a);
  let t = `mat3( ${Uh.elements.map((e) => e.toFixed(4))} )`;
  switch (le.getTransfer(a)) {
    case jo:
      return [t, "LinearTransferOETF"];
    case Se:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", a), [t, "LinearTransferOETF"];
  }
}
function Lh(a, t, e) {
  let i = a.getShaderParameter(t, a.COMPILE_STATUS), n = a.getShaderInfoLog(t).trim();
  if (i && n === "") return "";
  let s = /ERROR: 0:(\d+)/.exec(n);
  if (s) {
    let o = parseInt(s[1]);
    return e.toUpperCase() + `

` + n + `

` + hx(a.getShaderSource(t), o);
  } else return n;
}
function ux(a, t) {
  let e = dx(t);
  return [`vec4 ${a}( vec4 value ) {`, `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`, "}"].join(`
`);
}
function Ax(a, t) {
  let e;
  switch (t) {
    case uf:
      e = "Linear";
      break;
    case Af:
      e = "Reinhard";
      break;
    case ff:
      e = "Cineon";
      break;
    case cu:
      e = "ACESFilmic";
      break;
    case mf:
      e = "AgX";
      break;
    case gf:
      e = "Neutral";
      break;
    case pf:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + a + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
var oo = new T();
function fx() {
  le.getLuminanceCoefficients(oo);
  let a = oo.x.toFixed(4), t = oo.y.toFixed(4), e = oo.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${a}, ${t}, ${e} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function px(a) {
  return [a.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", a.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(xa).join(`
`);
}
function mx(a) {
  let t = [];
  for (let e in a) {
    let i = a[e];
    i !== !1 && t.push("#define " + e + " " + i);
  }
  return t.join(`
`);
}
function gx(a, t) {
  let e = {}, i = a.getProgramParameter(t, a.ACTIVE_ATTRIBUTES);
  for (let n = 0; n < i; n++) {
    let s = a.getActiveAttrib(t, n), o = s.name, r = 1;
    s.type === a.FLOAT_MAT2 && (r = 2), s.type === a.FLOAT_MAT3 && (r = 3), s.type === a.FLOAT_MAT4 && (r = 4), e[o] = { type: s.type, location: a.getAttribLocation(t, o), locationSize: r };
  }
  return e;
}
function xa(a) {
  return a !== "";
}
function Fh(a, t) {
  let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return a.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function zh(a, t) {
  return a.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var xx = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Pl(a) {
  return a.replace(xx, Mx);
}
var bx = /* @__PURE__ */ new Map();
function Mx(a, t) {
  let e = jt[t];
  if (e === void 0) {
    let i = bx.get(t);
    if (i !== void 0) e = jt[i], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, i);
    else throw new Error("Can not resolve #include <" + t + ">");
  }
  return Pl(e);
}
var qx = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Nh(a) {
  return a.replace(qx, Ex);
}
function Ex(a, t, e, i) {
  let n = "";
  for (let s = parseInt(t); s < parseInt(e); s++) n += i.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return n;
}
function Ph(a) {
  let t = `precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;
  return a.precision === "highp" ? t += `
#define HIGH_PRECISION` : a.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : a.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function Sx(a) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return a.shadowMapType === ic ? t = "SHADOWMAP_TYPE_PCF" : a.shadowMapType === el ? t = "SHADOWMAP_TYPE_PCF_SOFT" : a.shadowMapType === hn && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function Vx(a) {
  let t = "ENVMAP_TYPE_CUBE";
  if (a.envMap) switch (a.envMapMode) {
    case zs:
    case Ns:
      t = "ENVMAP_TYPE_CUBE";
      break;
    case Ho:
      t = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return t;
}
function yx(a) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (a.envMap) switch (a.envMapMode) {
    case Ns:
      t = "ENVMAP_MODE_REFRACTION";
      break;
  }
  return t;
}
function wx(a) {
  let t = "ENVMAP_BLENDING_NONE";
  if (a.envMap) switch (a.combine) {
    case nc:
      t = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case hf:
      t = "ENVMAP_BLENDING_MIX";
      break;
    case df:
      t = "ENVMAP_BLENDING_ADD";
      break;
  }
  return t;
}
function vx(a) {
  let t = a.envMapCubeUVHeight;
  if (t === null) return null;
  let e = Math.log2(t) - 2, i = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: i, maxMip: e };
}
function Tx(a, t, e, i) {
  let n = a.getContext(), s = e.defines, o = e.vertexShader, r = e.fragmentShader, l = Sx(e), c = Vx(e), h = yx(e), d = wx(e), u = vx(e), A = px(e), p = mx(s), g = n.createProgram(), m, f, x = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, p].filter(xa).join(`
`), m.length > 0 && (m += `
`), f = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, p].filter(xa).join(`
`), f.length > 0 && (f += `
`)) : (m = [Ph(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, p, e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", e.batching ? "#define USE_BATCHING" : "", e.batchingColor ? "#define USE_BATCHING_COLOR" : "", e.instancing ? "#define USE_INSTANCING" : "", e.instancingColor ? "#define USE_INSTANCING_COLOR" : "", e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.map ? "#define USE_MAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + h : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.mapUv ? "#define MAP_UV " + e.mapUv : "", e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "", e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "", e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "", e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "", e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "", e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "", e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "", e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "", e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "", e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "", e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "", e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "", e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "", e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "", e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "", e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "", e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "", e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "", e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "", e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "", e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "", e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "", e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "", e.vertexColors ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.skinning ? "#define USE_SKINNING" : "", e.morphTargets ? "#define USE_MORPHTARGETS" : "", e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "", e.morphColors ? "#define USE_MORPHCOLORS" : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(xa).join(`
`), f = [Ph(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, p, e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", e.map ? "#define USE_MAP" : "", e.matcap ? "#define USE_MATCAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + c : "", e.envMap ? "#define " + h : "", e.envMap ? "#define " + d : "", u ? "#define CUBEUV_TEXEL_WIDTH " + u.texelWidth : "", u ? "#define CUBEUV_TEXEL_HEIGHT " + u.texelHeight : "", u ? "#define CUBEUV_MAX_MIP " + u.maxMip + ".0" : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoat ? "#define USE_CLEARCOAT" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.dispersion ? "#define USE_DISPERSION" : "", e.iridescence ? "#define USE_IRIDESCENCE" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaTest ? "#define USE_ALPHATEST" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.sheen ? "#define USE_SHEEN" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "", e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.gradientMap ? "#define USE_GRADIENTMAP" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", e.toneMapping !== In ? "#define TONE_MAPPING" : "", e.toneMapping !== In ? jt.tonemapping_pars_fragment : "", e.toneMapping !== In ? Ax("toneMapping", e.toneMapping) : "", e.dithering ? "#define DITHERING" : "", e.opaque ? "#define OPAQUE" : "", jt.colorspace_pars_fragment, ux("linearToOutputTexel", e.outputColorSpace), fx(), e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "", `
`].filter(xa).join(`
`)), o = Pl(o), o = Fh(o, e), o = zh(o, e), r = Pl(r), r = Fh(r, e), r = zh(r, e), o = Nh(o), r = Nh(r), e.isRawShaderMaterial !== !0 && (x = `#version 300 es
`, m = [A, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + m, f = ["#define varying in", e.glslVersion === _c ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", e.glslVersion === _c ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + f);
  let M = x + m + o, b = x + f + r, V = Dh(n, n.VERTEX_SHADER, M), S = Dh(n, n.FRAGMENT_SHADER, b);
  n.attachShader(g, V), n.attachShader(g, S), e.index0AttributeName !== void 0 ? n.bindAttribLocation(g, 0, e.index0AttributeName) : e.morphTargets === !0 && n.bindAttribLocation(g, 0, "position"), n.linkProgram(g);
  function w(R) {
    if (a.debug.checkShaderErrors) {
      let F = n.getProgramInfoLog(g).trim(), z = n.getShaderInfoLog(V).trim(), H = n.getShaderInfoLog(S).trim(), G = !0, W = !0;
      if (n.getProgramParameter(g, n.LINK_STATUS) === !1) if (G = !1, typeof a.debug.onShaderError == "function") a.debug.onShaderError(n, g, V, S);
      else {
        let J = Lh(n, V, "vertex"), P = Lh(n, S, "fragment");
        console.error("THREE.WebGLProgram: Shader Error " + n.getError() + " - VALIDATE_STATUS " + n.getProgramParameter(g, n.VALIDATE_STATUS) + `

Material Name: ` + R.name + `
Material Type: ` + R.type + `

Program Info Log: ` + F + `
` + J + `
` + P);
      }
      else F !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", F) : (z === "" || H === "") && (W = !1);
      W && (R.diagnostics = { runnable: G, programLog: F, vertexShader: { log: z, prefix: m }, fragmentShader: { log: H, prefix: f } });
    }
    n.deleteShader(V), n.deleteShader(S), C = new Do(n, g), E = gx(n, g);
  }
  let C;
  this.getUniforms = function() {
    return C === void 0 && w(this), C;
  };
  let E;
  this.getAttributes = function() {
    return E === void 0 && w(this), E;
  };
  let q = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return q === !1 && (q = n.getProgramParameter(g, lx)), q;
  }, this.destroy = function() {
    i.releaseStatesOfProgram(this), n.deleteProgram(g), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = cx++, this.cacheKey = t, this.usedTimes = 1, this.program = g, this.vertexShader = V, this.fragmentShader = S, this;
}
var Cx = 0, kx = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    let e = t.vertexShader, i = t.fragmentShader, n = this._getShaderStage(e), s = this._getShaderStage(i), o = this._getShaderCacheForMaterial(t);
    return o.has(n) === !1 && (o.add(n), n.usedTimes++), o.has(s) === !1 && (o.add(s), s.usedTimes++), this;
  }
  remove(t) {
    let e = this.materialCache.get(t);
    for (let i of e) i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    let e = this.materialCache, i = e.get(t);
    return i === void 0 && (i = /* @__PURE__ */ new Set(), e.set(t, i)), i;
  }
  _getShaderStage(t) {
    let e = this.shaderCache, i = e.get(t);
    return i === void 0 && (i = new Rx(t), e.set(t, i)), i;
  }
}, Rx = class {
  constructor(t) {
    this.id = Cx++, this.code = t, this.usedTimes = 0;
  }
};
function Bx(a, t, e, i, n, s, o) {
  let r = new vu(), l = new kx(), c = /* @__PURE__ */ new Set(), h = [], d = n.logarithmicDepthBuffer, u = n.vertexTextures, A = n.precision, p = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function g(E) {
    return c.add(E), E === 0 ? "uv" : `uv${E}`;
  }
  function m(E, q, R, F, z) {
    let H = F.fog, G = z.geometry, W = E.isMeshStandardMaterial ? F.environment : null, J = (E.isMeshStandardMaterial ? e : t).get(E.envMap || W), P = J && J.mapping === Ho ? J.image.height : null, ot = p[E.type];
    E.precision !== null && (A = n.getMaxPrecision(E.precision), A !== E.precision && console.warn("THREE.WebGLProgram.getParameters:", E.precision, "not supported, using", A, "instead."));
    let ct = G.morphAttributes.position || G.morphAttributes.normal || G.morphAttributes.color, qt = ct !== void 0 ? ct.length : 0, It = 0;
    G.morphAttributes.position !== void 0 && (It = 1), G.morphAttributes.normal !== void 0 && (It = 2), G.morphAttributes.color !== void 0 && (It = 3);
    let ie, Z, N, tt;
    if (ot) {
      let Me = zi[ot];
      ie = Me.vertexShader, Z = Me.fragmentShader;
    } else ie = E.vertexShader, Z = E.fragmentShader, l.update(E), N = l.getVertexShaderID(E), tt = l.getFragmentShaderID(E);
    let j = a.getRenderTarget(), bt = a.state.buffers.depth.getReversed(), xt = z.isInstancedMesh === !0, wt = z.isBatchedMesh === !0, Ot = !!E.map, Wt = !!E.matcap, ye = !!J, I = !!E.aoMap, Le = !!E.lightMap, Ht = !!E.bumpMap, he = !!E.normalMap, Nt = !!E.displacementMap, Re = !!E.emissiveMap, zt = !!E.metalnessMap, k = !!E.roughnessMap, y = E.anisotropy > 0, Q = E.clearcoat > 0, _ = E.dispersion > 0, et = E.iridescence > 0, X = E.sheen > 0, Ut = E.transmission > 0, ut = y && !!E.anisotropyMap, Et = Q && !!E.clearcoatMap, Ae = Q && !!E.clearcoatNormalMap, st = Q && !!E.clearcoatRoughnessMap, Vt = et && !!E.iridescenceMap, Pt = et && !!E.iridescenceThicknessMap, Yt = X && !!E.sheenColorMap, yt = X && !!E.sheenRoughnessMap, de = !!E.specularMap, ee = !!E.specularColorMap, ve = !!E.specularIntensityMap, D = Ut && !!E.transmissionMap, dt = Ut && !!E.thicknessMap, K = !!E.gradientMap, $ = !!E.alphaMap, mt = E.alphaTest > 0, At = !!E.alphaHash, _t = !!E.extensions, Fe = In;
    E.toneMapped && (j === null || j.isXRRenderTarget === !0) && (Fe = a.toneMapping);
    let _e = { shaderID: ot, shaderType: E.type, shaderName: E.name, vertexShader: ie, fragmentShader: Z, defines: E.defines, customVertexShaderID: N, customFragmentShaderID: tt, isRawShaderMaterial: E.isRawShaderMaterial === !0, glslVersion: E.glslVersion, precision: A, batching: wt, batchingColor: wt && z._colorsTexture !== null, instancing: xt, instancingColor: xt && z.instanceColor !== null, instancingMorph: xt && z.morphTexture !== null, supportsVertexTextures: u, outputColorSpace: j === null ? a.outputColorSpace : j.isXRRenderTarget === !0 ? j.texture.colorSpace : li, alphaToCoverage: !!E.alphaToCoverage, map: Ot, matcap: Wt, envMap: ye, envMapMode: ye && J.mapping, envMapCubeUVHeight: P, aoMap: I, lightMap: Le, bumpMap: Ht, normalMap: he, displacementMap: u && Nt, emissiveMap: Re, normalMapObjectSpace: he && E.normalMapType === yf, normalMapTangentSpace: he && E.normalMapType === uc, metalnessMap: zt, roughnessMap: k, anisotropy: y, anisotropyMap: ut, clearcoat: Q, clearcoatMap: Et, clearcoatNormalMap: Ae, clearcoatRoughnessMap: st, dispersion: _, iridescence: et, iridescenceMap: Vt, iridescenceThicknessMap: Pt, sheen: X, sheenColorMap: Yt, sheenRoughnessMap: yt, specularMap: de, specularColorMap: ee, specularIntensityMap: ve, transmission: Ut, transmissionMap: D, thicknessMap: dt, gradientMap: K, opaque: E.transparent === !1 && E.blending === Bs && E.alphaToCoverage === !1, alphaMap: $, alphaTest: mt, alphaHash: At, combine: E.combine, mapUv: Ot && g(E.map.channel), aoMapUv: I && g(E.aoMap.channel), lightMapUv: Le && g(E.lightMap.channel), bumpMapUv: Ht && g(E.bumpMap.channel), normalMapUv: he && g(E.normalMap.channel), displacementMapUv: Nt && g(E.displacementMap.channel), emissiveMapUv: Re && g(E.emissiveMap.channel), metalnessMapUv: zt && g(E.metalnessMap.channel), roughnessMapUv: k && g(E.roughnessMap.channel), anisotropyMapUv: ut && g(E.anisotropyMap.channel), clearcoatMapUv: Et && g(E.clearcoatMap.channel), clearcoatNormalMapUv: Ae && g(E.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: st && g(E.clearcoatRoughnessMap.channel), iridescenceMapUv: Vt && g(E.iridescenceMap.channel), iridescenceThicknessMapUv: Pt && g(E.iridescenceThicknessMap.channel), sheenColorMapUv: Yt && g(E.sheenColorMap.channel), sheenRoughnessMapUv: yt && g(E.sheenRoughnessMap.channel), specularMapUv: de && g(E.specularMap.channel), specularColorMapUv: ee && g(E.specularColorMap.channel), specularIntensityMapUv: ve && g(E.specularIntensityMap.channel), transmissionMapUv: D && g(E.transmissionMap.channel), thicknessMapUv: dt && g(E.thicknessMap.channel), alphaMapUv: $ && g(E.alphaMap.channel), vertexTangents: !!G.attributes.tangent && (he || y), vertexColors: E.vertexColors, vertexAlphas: E.vertexColors === !0 && !!G.attributes.color && G.attributes.color.itemSize === 4, pointsUvs: z.isPoints === !0 && !!G.attributes.uv && (Ot || $), fog: !!H, useFog: E.fog === !0, fogExp2: !!H && H.isFogExp2, flatShading: E.flatShading === !0, sizeAttenuation: E.sizeAttenuation === !0, logarithmicDepthBuffer: d, reverseDepthBuffer: bt, skinning: z.isSkinnedMesh === !0, morphTargets: G.morphAttributes.position !== void 0, morphNormals: G.morphAttributes.normal !== void 0, morphColors: G.morphAttributes.color !== void 0, morphTargetsCount: qt, morphTextureStride: It, numDirLights: q.directional.length, numPointLights: q.point.length, numSpotLights: q.spot.length, numSpotLightMaps: q.spotLightMap.length, numRectAreaLights: q.rectArea.length, numHemiLights: q.hemi.length, numDirLightShadows: q.directionalShadowMap.length, numPointLightShadows: q.pointShadowMap.length, numSpotLightShadows: q.spotShadowMap.length, numSpotLightShadowsWithMaps: q.numSpotLightShadowsWithMaps, numLightProbes: q.numLightProbes, numClippingPlanes: o.numPlanes, numClipIntersection: o.numIntersection, dithering: E.dithering, shadowMapEnabled: a.shadowMap.enabled && R.length > 0, shadowMapType: a.shadowMap.type, toneMapping: Fe, decodeVideoTexture: Ot && E.map.isVideoTexture === !0 && le.getTransfer(E.map.colorSpace) === Se, decodeVideoTextureEmissive: Re && E.emissiveMap.isVideoTexture === !0 && le.getTransfer(E.emissiveMap.colorSpace) === Se, premultipliedAlpha: E.premultipliedAlpha, doubleSided: E.side === oi, flipSided: E.side === Ye, useDepthPacking: E.depthPacking >= 0, depthPacking: E.depthPacking || 0, index0AttributeName: E.index0AttributeName, extensionClipCullDistance: _t && E.extensions.clipCullDistance === !0 && i.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (_t && E.extensions.multiDraw === !0 || wt) && i.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: i.has("KHR_parallel_shader_compile"), customProgramCacheKey: E.customProgramCacheKey() };
    return _e.vertexUv1s = c.has(1), _e.vertexUv2s = c.has(2), _e.vertexUv3s = c.has(3), c.clear(), _e;
  }
  function f(E) {
    let q = [];
    if (E.shaderID ? q.push(E.shaderID) : (q.push(E.customVertexShaderID), q.push(E.customFragmentShaderID)), E.defines !== void 0) for (let R in E.defines) q.push(R), q.push(E.defines[R]);
    return E.isRawShaderMaterial === !1 && (x(q, E), M(q, E), q.push(a.outputColorSpace)), q.push(E.customProgramCacheKey), q.join();
  }
  function x(E, q) {
    E.push(q.precision), E.push(q.outputColorSpace), E.push(q.envMapMode), E.push(q.envMapCubeUVHeight), E.push(q.mapUv), E.push(q.alphaMapUv), E.push(q.lightMapUv), E.push(q.aoMapUv), E.push(q.bumpMapUv), E.push(q.normalMapUv), E.push(q.displacementMapUv), E.push(q.emissiveMapUv), E.push(q.metalnessMapUv), E.push(q.roughnessMapUv), E.push(q.anisotropyMapUv), E.push(q.clearcoatMapUv), E.push(q.clearcoatNormalMapUv), E.push(q.clearcoatRoughnessMapUv), E.push(q.iridescenceMapUv), E.push(q.iridescenceThicknessMapUv), E.push(q.sheenColorMapUv), E.push(q.sheenRoughnessMapUv), E.push(q.specularMapUv), E.push(q.specularColorMapUv), E.push(q.specularIntensityMapUv), E.push(q.transmissionMapUv), E.push(q.thicknessMapUv), E.push(q.combine), E.push(q.fogExp2), E.push(q.sizeAttenuation), E.push(q.morphTargetsCount), E.push(q.morphAttributeCount), E.push(q.numDirLights), E.push(q.numPointLights), E.push(q.numSpotLights), E.push(q.numSpotLightMaps), E.push(q.numHemiLights), E.push(q.numRectAreaLights), E.push(q.numDirLightShadows), E.push(q.numPointLightShadows), E.push(q.numSpotLightShadows), E.push(q.numSpotLightShadowsWithMaps), E.push(q.numLightProbes), E.push(q.shadowMapType), E.push(q.toneMapping), E.push(q.numClippingPlanes), E.push(q.numClipIntersection), E.push(q.depthPacking);
  }
  function M(E, q) {
    r.disableAll(), q.supportsVertexTextures && r.enable(0), q.instancing && r.enable(1), q.instancingColor && r.enable(2), q.instancingMorph && r.enable(3), q.matcap && r.enable(4), q.envMap && r.enable(5), q.normalMapObjectSpace && r.enable(6), q.normalMapTangentSpace && r.enable(7), q.clearcoat && r.enable(8), q.iridescence && r.enable(9), q.alphaTest && r.enable(10), q.vertexColors && r.enable(11), q.vertexAlphas && r.enable(12), q.vertexUv1s && r.enable(13), q.vertexUv2s && r.enable(14), q.vertexUv3s && r.enable(15), q.vertexTangents && r.enable(16), q.anisotropy && r.enable(17), q.alphaHash && r.enable(18), q.batching && r.enable(19), q.dispersion && r.enable(20), q.batchingColor && r.enable(21), E.push(r.mask), r.disableAll(), q.fog && r.enable(0), q.useFog && r.enable(1), q.flatShading && r.enable(2), q.logarithmicDepthBuffer && r.enable(3), q.reverseDepthBuffer && r.enable(4), q.skinning && r.enable(5), q.morphTargets && r.enable(6), q.morphNormals && r.enable(7), q.morphColors && r.enable(8), q.premultipliedAlpha && r.enable(9), q.shadowMapEnabled && r.enable(10), q.doubleSided && r.enable(11), q.flipSided && r.enable(12), q.useDepthPacking && r.enable(13), q.dithering && r.enable(14), q.transmission && r.enable(15), q.sheen && r.enable(16), q.opaque && r.enable(17), q.pointsUvs && r.enable(18), q.decodeVideoTexture && r.enable(19), q.decodeVideoTextureEmissive && r.enable(20), q.alphaToCoverage && r.enable(21), E.push(r.mask);
  }
  function b(E) {
    let q = p[E.type], R;
    if (q) {
      let F = zi[q];
      R = pp.clone(F.uniforms);
    } else R = E.uniforms;
    return R;
  }
  function V(E, q) {
    let R;
    for (let F = 0, z = h.length; F < z; F++) {
      let H = h[F];
      if (H.cacheKey === q) {
        R = H, ++R.usedTimes;
        break;
      }
    }
    return R === void 0 && (R = new Tx(a, q, E, s), h.push(R)), R;
  }
  function S(E) {
    if (--E.usedTimes === 0) {
      let q = h.indexOf(E);
      h[q] = h[h.length - 1], h.pop(), E.destroy();
    }
  }
  function w(E) {
    l.remove(E);
  }
  function C() {
    l.dispose();
  }
  return { getParameters: m, getProgramCacheKey: f, getUniforms: b, acquireProgram: V, releaseProgram: S, releaseShaderCache: w, programs: h, dispose: C };
}
function Ix() {
  let a = /* @__PURE__ */ new WeakMap();
  function t(o) {
    return a.has(o);
  }
  function e(o) {
    let r = a.get(o);
    return r === void 0 && (r = {}, a.set(o, r)), r;
  }
  function i(o) {
    a.delete(o);
  }
  function n(o, r, l) {
    a.get(o)[r] = l;
  }
  function s() {
    a = /* @__PURE__ */ new WeakMap();
  }
  return { has: t, get: e, remove: i, update: n, dispose: s };
}
function Dx(a, t) {
  return a.groupOrder !== t.groupOrder ? a.groupOrder - t.groupOrder : a.renderOrder !== t.renderOrder ? a.renderOrder - t.renderOrder : a.material.id !== t.material.id ? a.material.id - t.material.id : a.z !== t.z ? a.z - t.z : a.id - t.id;
}
function Qh(a, t) {
  return a.groupOrder !== t.groupOrder ? a.groupOrder - t.groupOrder : a.renderOrder !== t.renderOrder ? a.renderOrder - t.renderOrder : a.z !== t.z ? t.z - a.z : a.id - t.id;
}
function Gh() {
  let a = [], t = 0, e = [], i = [], n = [];
  function s() {
    t = 0, e.length = 0, i.length = 0, n.length = 0;
  }
  function o(d, u, A, p, g, m) {
    let f = a[t];
    return f === void 0 ? (f = { id: d.id, object: d, geometry: u, material: A, groupOrder: p, renderOrder: d.renderOrder, z: g, group: m }, a[t] = f) : (f.id = d.id, f.object = d, f.geometry = u, f.material = A, f.groupOrder = p, f.renderOrder = d.renderOrder, f.z = g, f.group = m), t++, f;
  }
  function r(d, u, A, p, g, m) {
    let f = o(d, u, A, p, g, m);
    A.transmission > 0 ? i.push(f) : A.transparent === !0 ? n.push(f) : e.push(f);
  }
  function l(d, u, A, p, g, m) {
    let f = o(d, u, A, p, g, m);
    A.transmission > 0 ? i.unshift(f) : A.transparent === !0 ? n.unshift(f) : e.unshift(f);
  }
  function c(d, u) {
    e.length > 1 && e.sort(d || Dx), i.length > 1 && i.sort(u || Qh), n.length > 1 && n.sort(u || Qh);
  }
  function h() {
    for (let d = t, u = a.length; d < u; d++) {
      let A = a[d];
      if (A.id === null) break;
      A.id = null, A.object = null, A.geometry = null, A.material = null, A.group = null;
    }
  }
  return { opaque: e, transmissive: i, transparent: n, init: s, push: r, unshift: l, finish: h, sort: c };
}
function Ux() {
  let a = /* @__PURE__ */ new WeakMap();
  function t(i, n) {
    let s = a.get(i), o;
    return s === void 0 ? (o = new Gh(), a.set(i, [o])) : n >= s.length ? (o = new Gh(), s.push(o)) : o = s[n], o;
  }
  function e() {
    a = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: e };
}
function Lx() {
  let a = {};
  return { get: function(t) {
    if (a[t.id] !== void 0) return a[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { direction: new T(), color: new lt() };
        break;
      case "SpotLight":
        e = { position: new T(), direction: new T(), color: new lt(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        e = { position: new T(), color: new lt(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        e = { direction: new T(), skyColor: new lt(), groundColor: new lt() };
        break;
      case "RectAreaLight":
        e = { color: new lt(), position: new T(), halfWidth: new T(), halfHeight: new T() };
        break;
    }
    return a[t.id] = e, e;
  } };
}
function Fx() {
  let a = {};
  return { get: function(t) {
    if (a[t.id] !== void 0) return a[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new te() };
        break;
      case "SpotLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new te() };
        break;
      case "PointLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new te(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return a[t.id] = e, e;
  } };
}
var zx = 0;
function Nx(a, t) {
  return (t.castShadow ? 2 : 0) - (a.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (a.map ? 1 : 0);
}
function Px(a) {
  let t = new Lx(), e = Fx(), i = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let c = 0; c < 9; c++) i.probe.push(new T());
  let n = new T(), s = new vt(), o = new vt();
  function r(c) {
    let h = 0, d = 0, u = 0;
    for (let E = 0; E < 9; E++) i.probe[E].set(0, 0, 0);
    let A = 0, p = 0, g = 0, m = 0, f = 0, x = 0, M = 0, b = 0, V = 0, S = 0, w = 0;
    c.sort(Nx);
    for (let E = 0, q = c.length; E < q; E++) {
      let R = c[E], F = R.color, z = R.intensity, H = R.distance, G = R.shadow && R.shadow.map ? R.shadow.map.texture : null;
      if (R.isAmbientLight) h += F.r * z, d += F.g * z, u += F.b * z;
      else if (R.isLightProbe) {
        for (let W = 0; W < 9; W++) i.probe[W].addScaledVector(R.sh.coefficients[W], z);
        w++;
      } else if (R.isDirectionalLight) {
        let W = t.get(R);
        if (W.color.copy(R.color).multiplyScalar(R.intensity), R.castShadow) {
          let J = R.shadow, P = e.get(R);
          P.shadowIntensity = J.intensity, P.shadowBias = J.bias, P.shadowNormalBias = J.normalBias, P.shadowRadius = J.radius, P.shadowMapSize = J.mapSize, i.directionalShadow[A] = P, i.directionalShadowMap[A] = G, i.directionalShadowMatrix[A] = R.shadow.matrix, x++;
        }
        i.directional[A] = W, A++;
      } else if (R.isSpotLight) {
        let W = t.get(R);
        W.position.setFromMatrixPosition(R.matrixWorld), W.color.copy(F).multiplyScalar(z), W.distance = H, W.coneCos = Math.cos(R.angle), W.penumbraCos = Math.cos(R.angle * (1 - R.penumbra)), W.decay = R.decay, i.spot[g] = W;
        let J = R.shadow;
        if (R.map && (i.spotLightMap[V] = R.map, V++, J.updateMatrices(R), R.castShadow && S++), i.spotLightMatrix[g] = J.matrix, R.castShadow) {
          let P = e.get(R);
          P.shadowIntensity = J.intensity, P.shadowBias = J.bias, P.shadowNormalBias = J.normalBias, P.shadowRadius = J.radius, P.shadowMapSize = J.mapSize, i.spotShadow[g] = P, i.spotShadowMap[g] = G, b++;
        }
        g++;
      } else if (R.isRectAreaLight) {
        let W = t.get(R);
        W.color.copy(F).multiplyScalar(z), W.halfWidth.set(R.width * 0.5, 0, 0), W.halfHeight.set(0, R.height * 0.5, 0), i.rectArea[m] = W, m++;
      } else if (R.isPointLight) {
        let W = t.get(R);
        if (W.color.copy(R.color).multiplyScalar(R.intensity), W.distance = R.distance, W.decay = R.decay, R.castShadow) {
          let J = R.shadow, P = e.get(R);
          P.shadowIntensity = J.intensity, P.shadowBias = J.bias, P.shadowNormalBias = J.normalBias, P.shadowRadius = J.radius, P.shadowMapSize = J.mapSize, P.shadowCameraNear = J.camera.near, P.shadowCameraFar = J.camera.far, i.pointShadow[p] = P, i.pointShadowMap[p] = G, i.pointShadowMatrix[p] = R.shadow.matrix, M++;
        }
        i.point[p] = W, p++;
      } else if (R.isHemisphereLight) {
        let W = t.get(R);
        W.skyColor.copy(R.color).multiplyScalar(z), W.groundColor.copy(R.groundColor).multiplyScalar(z), i.hemi[f] = W, f++;
      }
    }
    m > 0 && (a.has("OES_texture_float_linear") === !0 ? (i.rectAreaLTC1 = ht.LTC_FLOAT_1, i.rectAreaLTC2 = ht.LTC_FLOAT_2) : (i.rectAreaLTC1 = ht.LTC_HALF_1, i.rectAreaLTC2 = ht.LTC_HALF_2)), i.ambient[0] = h, i.ambient[1] = d, i.ambient[2] = u;
    let C = i.hash;
    (C.directionalLength !== A || C.pointLength !== p || C.spotLength !== g || C.rectAreaLength !== m || C.hemiLength !== f || C.numDirectionalShadows !== x || C.numPointShadows !== M || C.numSpotShadows !== b || C.numSpotMaps !== V || C.numLightProbes !== w) && (i.directional.length = A, i.spot.length = g, i.rectArea.length = m, i.point.length = p, i.hemi.length = f, i.directionalShadow.length = x, i.directionalShadowMap.length = x, i.pointShadow.length = M, i.pointShadowMap.length = M, i.spotShadow.length = b, i.spotShadowMap.length = b, i.directionalShadowMatrix.length = x, i.pointShadowMatrix.length = M, i.spotLightMatrix.length = b + V - S, i.spotLightMap.length = V, i.numSpotLightShadowsWithMaps = S, i.numLightProbes = w, C.directionalLength = A, C.pointLength = p, C.spotLength = g, C.rectAreaLength = m, C.hemiLength = f, C.numDirectionalShadows = x, C.numPointShadows = M, C.numSpotShadows = b, C.numSpotMaps = V, C.numLightProbes = w, i.version = zx++);
  }
  function l(c, h) {
    let d = 0, u = 0, A = 0, p = 0, g = 0, m = h.matrixWorldInverse;
    for (let f = 0, x = c.length; f < x; f++) {
      let M = c[f];
      if (M.isDirectionalLight) {
        let b = i.directional[d];
        b.direction.setFromMatrixPosition(M.matrixWorld), n.setFromMatrixPosition(M.target.matrixWorld), b.direction.sub(n), b.direction.transformDirection(m), d++;
      } else if (M.isSpotLight) {
        let b = i.spot[A];
        b.position.setFromMatrixPosition(M.matrixWorld), b.position.applyMatrix4(m), b.direction.setFromMatrixPosition(M.matrixWorld), n.setFromMatrixPosition(M.target.matrixWorld), b.direction.sub(n), b.direction.transformDirection(m), A++;
      } else if (M.isRectAreaLight) {
        let b = i.rectArea[p];
        b.position.setFromMatrixPosition(M.matrixWorld), b.position.applyMatrix4(m), o.identity(), s.copy(M.matrixWorld), s.premultiply(m), o.extractRotation(s), b.halfWidth.set(M.width * 0.5, 0, 0), b.halfHeight.set(0, M.height * 0.5, 0), b.halfWidth.applyMatrix4(o), b.halfHeight.applyMatrix4(o), p++;
      } else if (M.isPointLight) {
        let b = i.point[u];
        b.position.setFromMatrixPosition(M.matrixWorld), b.position.applyMatrix4(m), u++;
      } else if (M.isHemisphereLight) {
        let b = i.hemi[g];
        b.direction.setFromMatrixPosition(M.matrixWorld), b.direction.transformDirection(m), g++;
      }
    }
  }
  return { setup: r, setupView: l, state: i };
}
function Oh(a) {
  let t = new Px(a), e = [], i = [];
  function n(h) {
    c.camera = h, e.length = 0, i.length = 0;
  }
  function s(h) {
    e.push(h);
  }
  function o(h) {
    i.push(h);
  }
  function r() {
    t.setup(e);
  }
  function l(h) {
    t.setupView(e, h);
  }
  let c = { lightsArray: e, shadowsArray: i, camera: null, lights: t, transmissionRenderTarget: {} };
  return { init: n, state: c, setupLights: r, setupLightsView: l, pushLight: s, pushShadow: o };
}
function Qx(a) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(n, s = 0) {
    let o = t.get(n), r;
    return o === void 0 ? (r = new Oh(a), t.set(n, [r])) : s >= o.length ? (r = new Oh(a), o.push(r)) : r = o[s], r;
  }
  function i() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: i };
}
var Gx = class extends Ci {
  static get type() {
    return "MeshDepthMaterial";
  }
  constructor(t) {
    super(), this.isMeshDepthMaterial = !0, this.depthPacking = Sf, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}, Ox = class extends Ci {
  static get type() {
    return "MeshDistanceMaterial";
  }
  constructor(t) {
    super(), this.isMeshDistanceMaterial = !0, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}, Yx = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Wx = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function Kx(a, t, e) {
  let i = new Zo(), n = new te(), s = new te(), o = new Zt(), r = new Gx({ depthPacking: Vf }), l = new Ox(), c = {}, h = e.maxTextureSize, d = { [mn]: Ye, [Ye]: mn, [oi]: oi }, u = new xn({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new te() }, radius: { value: 4 } }, vertexShader: Yx, fragmentShader: Wx }), A = u.clone();
  A.defines.HORIZONTAL_PASS = 1;
  let p = new ke();
  p.setAttribute("position", new re(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let g = new Ft(p, u), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = ic;
  let f = this.type;
  this.render = function(S, w, C) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || S.length === 0) return;
    let E = a.getRenderTarget(), q = a.getActiveCubeFace(), R = a.getActiveMipmapLevel(), F = a.state;
    F.setBlending(Bn), F.buffers.color.setClear(1, 1, 1, 1), F.buffers.depth.setTest(!0), F.setScissorTest(!1);
    let z = f !== hn && this.type === hn, H = f === hn && this.type !== hn;
    for (let G = 0, W = S.length; G < W; G++) {
      let J = S[G], P = J.shadow;
      if (P === void 0) {
        console.warn("THREE.WebGLShadowMap:", J, "has no shadow.");
        continue;
      }
      if (P.autoUpdate === !1 && P.needsUpdate === !1) continue;
      n.copy(P.mapSize);
      let ot = P.getFrameExtents();
      if (n.multiply(ot), s.copy(P.mapSize), (n.x > h || n.y > h) && (n.x > h && (s.x = Math.floor(h / ot.x), n.x = s.x * ot.x, P.mapSize.x = s.x), n.y > h && (s.y = Math.floor(h / ot.y), n.y = s.y * ot.y, P.mapSize.y = s.y)), P.map === null || z === !0 || H === !0) {
        let qt = this.type !== hn ? { minFilter: ri, magFilter: ri } : {};
        P.map !== null && P.map.dispose(), P.map = new Zn(n.x, n.y, qt), P.map.texture.name = J.name + ".shadowMap", P.camera.updateProjectionMatrix();
      }
      a.setRenderTarget(P.map), a.clear();
      let ct = P.getViewportCount();
      for (let qt = 0; qt < ct; qt++) {
        let It = P.getViewport(qt);
        o.set(s.x * It.x, s.y * It.y, s.x * It.z, s.y * It.w), F.viewport(o), P.updateMatrices(J, qt), i = P.getFrustum(), b(w, C, P.camera, J, this.type);
      }
      P.isPointLightShadow !== !0 && this.type === hn && x(P, C), P.needsUpdate = !1;
    }
    f = this.type, m.needsUpdate = !1, a.setRenderTarget(E, q, R);
  };
  function x(S, w) {
    let C = t.update(g);
    u.defines.VSM_SAMPLES !== S.blurSamples && (u.defines.VSM_SAMPLES = S.blurSamples, A.defines.VSM_SAMPLES = S.blurSamples, u.needsUpdate = !0, A.needsUpdate = !0), S.mapPass === null && (S.mapPass = new Zn(n.x, n.y)), u.uniforms.shadow_pass.value = S.map.texture, u.uniforms.resolution.value = S.mapSize, u.uniforms.radius.value = S.radius, a.setRenderTarget(S.mapPass), a.clear(), a.renderBufferDirect(w, null, C, u, g, null), A.uniforms.shadow_pass.value = S.mapPass.texture, A.uniforms.resolution.value = S.mapSize, A.uniforms.radius.value = S.radius, a.setRenderTarget(S.map), a.clear(), a.renderBufferDirect(w, null, C, A, g, null);
  }
  function M(S, w, C, E) {
    let q = null, R = C.isPointLight === !0 ? S.customDistanceMaterial : S.customDepthMaterial;
    if (R !== void 0) q = R;
    else if (q = C.isPointLight === !0 ? l : r, a.localClippingEnabled && w.clipShadows === !0 && Array.isArray(w.clippingPlanes) && w.clippingPlanes.length !== 0 || w.displacementMap && w.displacementScale !== 0 || w.alphaMap && w.alphaTest > 0 || w.map && w.alphaTest > 0) {
      let F = q.uuid, z = w.uuid, H = c[F];
      H === void 0 && (H = {}, c[F] = H);
      let G = H[z];
      G === void 0 && (G = q.clone(), H[z] = G, w.addEventListener("dispose", V)), q = G;
    }
    if (q.visible = w.visible, q.wireframe = w.wireframe, E === hn ? q.side = w.shadowSide !== null ? w.shadowSide : w.side : q.side = w.shadowSide !== null ? w.shadowSide : d[w.side], q.alphaMap = w.alphaMap, q.alphaTest = w.alphaTest, q.map = w.map, q.clipShadows = w.clipShadows, q.clippingPlanes = w.clippingPlanes, q.clipIntersection = w.clipIntersection, q.displacementMap = w.displacementMap, q.displacementScale = w.displacementScale, q.displacementBias = w.displacementBias, q.wireframeLinewidth = w.wireframeLinewidth, q.linewidth = w.linewidth, C.isPointLight === !0 && q.isMeshDistanceMaterial === !0) {
      let F = a.properties.get(q);
      F.light = C;
    }
    return q;
  }
  function b(S, w, C, E, q) {
    if (S.visible === !1) return;
    if (S.layers.test(w.layers) && (S.isMesh || S.isLine || S.isPoints) && (S.castShadow || S.receiveShadow && q === hn) && (!S.frustumCulled || i.intersectsObject(S))) {
      S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse, S.matrixWorld);
      let z = t.update(S), H = S.material;
      if (Array.isArray(H)) {
        let G = z.groups;
        for (let W = 0, J = G.length; W < J; W++) {
          let P = G[W], ot = H[P.materialIndex];
          if (ot && ot.visible) {
            let ct = M(S, ot, E, q);
            S.onBeforeShadow(a, S, w, C, z, ct, P), a.renderBufferDirect(C, null, z, ct, S, P), S.onAfterShadow(a, S, w, C, z, ct, P);
          }
        }
      } else if (H.visible) {
        let G = M(S, H, E, q);
        S.onBeforeShadow(a, S, w, C, z, G, null), a.renderBufferDirect(C, null, z, G, S, null), S.onAfterShadow(a, S, w, C, z, G, null);
      }
    }
    let F = S.children;
    for (let z = 0, H = F.length; z < H; z++) b(F[z], w, C, E, q);
  }
  function V(S) {
    S.target.removeEventListener("dispose", V);
    for (let C in c) {
      let E = c[C], q = S.target.uuid;
      q in E && (E[q].dispose(), delete E[q]);
    }
  }
}
var Hx = { [sl]: al, [ol]: zo, [rl]: cl, [Fs]: ll, [al]: sl, [zo]: ol, [cl]: rl, [ll]: Fs };
function jx(a, t) {
  function e() {
    let D = !1, dt = new Zt(), K = null, $ = new Zt(0, 0, 0, 0);
    return { setMask: function(mt) {
      K !== mt && !D && (a.colorMask(mt, mt, mt, mt), K = mt);
    }, setLocked: function(mt) {
      D = mt;
    }, setClear: function(mt, At, _t, Fe, _e) {
      _e === !0 && (mt *= Fe, At *= Fe, _t *= Fe), dt.set(mt, At, _t, Fe), $.equals(dt) === !1 && (a.clearColor(mt, At, _t, Fe), $.copy(dt));
    }, reset: function() {
      D = !1, K = null, $.set(-1, 0, 0, 0);
    } };
  }
  function i() {
    let D = !1, dt = !1, K = null, $ = null, mt = null;
    return { setReversed: function(At) {
      if (dt !== At) {
        let _t = t.get("EXT_clip_control");
        dt ? _t.clipControlEXT(_t.LOWER_LEFT_EXT, _t.ZERO_TO_ONE_EXT) : _t.clipControlEXT(_t.LOWER_LEFT_EXT, _t.NEGATIVE_ONE_TO_ONE_EXT);
        let Fe = mt;
        mt = null, this.setClear(Fe);
      }
      dt = At;
    }, getReversed: function() {
      return dt;
    }, setTest: function(At) {
      At ? j(a.DEPTH_TEST) : bt(a.DEPTH_TEST);
    }, setMask: function(At) {
      K !== At && !D && (a.depthMask(At), K = At);
    }, setFunc: function(At) {
      if (dt && (At = Hx[At]), $ !== At) {
        switch (At) {
          case sl:
            a.depthFunc(a.NEVER);
            break;
          case al:
            a.depthFunc(a.ALWAYS);
            break;
          case ol:
            a.depthFunc(a.LESS);
            break;
          case Fs:
            a.depthFunc(a.LEQUAL);
            break;
          case rl:
            a.depthFunc(a.EQUAL);
            break;
          case ll:
            a.depthFunc(a.GEQUAL);
            break;
          case zo:
            a.depthFunc(a.GREATER);
            break;
          case cl:
            a.depthFunc(a.NOTEQUAL);
            break;
          default:
            a.depthFunc(a.LEQUAL);
        }
        $ = At;
      }
    }, setLocked: function(At) {
      D = At;
    }, setClear: function(At) {
      mt !== At && (dt && (At = 1 - At), a.clearDepth(At), mt = At);
    }, reset: function() {
      D = !1, K = null, $ = null, mt = null, dt = !1;
    } };
  }
  function n() {
    let D = !1, dt = null, K = null, $ = null, mt = null, At = null, _t = null, Fe = null, _e = null;
    return { setTest: function(Me) {
      D || (Me ? j(a.STENCIL_TEST) : bt(a.STENCIL_TEST));
    }, setMask: function(Me) {
      dt !== Me && !D && (a.stencilMask(Me), dt = Me);
    }, setFunc: function(Me, Bi, $i) {
      (K !== Me || $ !== Bi || mt !== $i) && (a.stencilFunc(Me, Bi, $i), K = Me, $ = Bi, mt = $i);
    }, setOp: function(Me, Bi, $i) {
      (At !== Me || _t !== Bi || Fe !== $i) && (a.stencilOp(Me, Bi, $i), At = Me, _t = Bi, Fe = $i);
    }, setLocked: function(Me) {
      D = Me;
    }, setClear: function(Me) {
      _e !== Me && (a.clearStencil(Me), _e = Me);
    }, reset: function() {
      D = !1, dt = null, K = null, $ = null, mt = null, At = null, _t = null, Fe = null, _e = null;
    } };
  }
  let s = new e(), o = new i(), r = new n(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), h = {}, d = {}, u = /* @__PURE__ */ new WeakMap(), A = [], p = null, g = !1, m = null, f = null, x = null, M = null, b = null, V = null, S = null, w = new lt(0, 0, 0), C = 0, E = !1, q = null, R = null, F = null, z = null, H = null, G = a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS), W = !1, J = 0, P = a.getParameter(a.VERSION);
  P.indexOf("WebGL") !== -1 ? (J = parseFloat(/^WebGL (\d)/.exec(P)[1]), W = J >= 1) : P.indexOf("OpenGL ES") !== -1 && (J = parseFloat(/^OpenGL ES (\d)/.exec(P)[1]), W = J >= 2);
  let ot = null, ct = {}, qt = a.getParameter(a.SCISSOR_BOX), It = a.getParameter(a.VIEWPORT), ie = new Zt().fromArray(qt), Z = new Zt().fromArray(It);
  function N(D, dt, K, $) {
    let mt = new Uint8Array(4), At = a.createTexture();
    a.bindTexture(D, At), a.texParameteri(D, a.TEXTURE_MIN_FILTER, a.NEAREST), a.texParameteri(D, a.TEXTURE_MAG_FILTER, a.NEAREST);
    for (let _t = 0; _t < K; _t++) D === a.TEXTURE_3D || D === a.TEXTURE_2D_ARRAY ? a.texImage3D(dt, 0, a.RGBA, 1, 1, $, 0, a.RGBA, a.UNSIGNED_BYTE, mt) : a.texImage2D(dt + _t, 0, a.RGBA, 1, 1, 0, a.RGBA, a.UNSIGNED_BYTE, mt);
    return At;
  }
  let tt = {};
  tt[a.TEXTURE_2D] = N(a.TEXTURE_2D, a.TEXTURE_2D, 1), tt[a.TEXTURE_CUBE_MAP] = N(a.TEXTURE_CUBE_MAP, a.TEXTURE_CUBE_MAP_POSITIVE_X, 6), tt[a.TEXTURE_2D_ARRAY] = N(a.TEXTURE_2D_ARRAY, a.TEXTURE_2D_ARRAY, 1, 1), tt[a.TEXTURE_3D] = N(a.TEXTURE_3D, a.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), o.setClear(1), r.setClear(0), j(a.DEPTH_TEST), o.setFunc(Fs), Ht(!1), he(Hc), j(a.CULL_FACE), I(Bn);
  function j(D) {
    h[D] !== !0 && (a.enable(D), h[D] = !0);
  }
  function bt(D) {
    h[D] !== !1 && (a.disable(D), h[D] = !1);
  }
  function xt(D, dt) {
    return d[D] !== dt ? (a.bindFramebuffer(D, dt), d[D] = dt, D === a.DRAW_FRAMEBUFFER && (d[a.FRAMEBUFFER] = dt), D === a.FRAMEBUFFER && (d[a.DRAW_FRAMEBUFFER] = dt), !0) : !1;
  }
  function wt(D, dt) {
    let K = A, $ = !1;
    if (D) {
      K = u.get(dt), K === void 0 && (K = [], u.set(dt, K));
      let mt = D.textures;
      if (K.length !== mt.length || K[0] !== a.COLOR_ATTACHMENT0) {
        for (let At = 0, _t = mt.length; At < _t; At++) K[At] = a.COLOR_ATTACHMENT0 + At;
        K.length = mt.length, $ = !0;
      }
    } else K[0] !== a.BACK && (K[0] = a.BACK, $ = !0);
    $ && a.drawBuffers(K);
  }
  function Ot(D) {
    return p !== D ? (a.useProgram(D), p = D, !0) : !1;
  }
  let Wt = { [Hn]: a.FUNC_ADD, [KA]: a.FUNC_SUBTRACT, [HA]: a.FUNC_REVERSE_SUBTRACT };
  Wt[jA] = a.MIN, Wt[JA] = a.MAX;
  let ye = { [ZA]: a.ZERO, [XA]: a.ONE, [_A]: a.SRC_COLOR, [il]: a.SRC_ALPHA, [af]: a.SRC_ALPHA_SATURATE, [nf]: a.DST_COLOR, [tf]: a.DST_ALPHA, [$A]: a.ONE_MINUS_SRC_COLOR, [nl]: a.ONE_MINUS_SRC_ALPHA, [sf]: a.ONE_MINUS_DST_COLOR, [ef]: a.ONE_MINUS_DST_ALPHA, [of]: a.CONSTANT_COLOR, [rf]: a.ONE_MINUS_CONSTANT_COLOR, [lf]: a.CONSTANT_ALPHA, [cf]: a.ONE_MINUS_CONSTANT_ALPHA };
  function I(D, dt, K, $, mt, At, _t, Fe, _e, Me) {
    if (D === Bn) {
      g === !0 && (bt(a.BLEND), g = !1);
      return;
    }
    if (g === !1 && (j(a.BLEND), g = !0), D !== WA) {
      if (D !== m || Me !== E) {
        if ((f !== Hn || b !== Hn) && (a.blendEquation(a.FUNC_ADD), f = Hn, b = Hn), Me) switch (D) {
          case Bs:
            a.blendFuncSeparate(a.ONE, a.ONE_MINUS_SRC_ALPHA, a.ONE, a.ONE_MINUS_SRC_ALPHA);
            break;
          case Fo:
            a.blendFunc(a.ONE, a.ONE);
            break;
          case jc:
            a.blendFuncSeparate(a.ZERO, a.ONE_MINUS_SRC_COLOR, a.ZERO, a.ONE);
            break;
          case Jc:
            a.blendFuncSeparate(a.ZERO, a.SRC_COLOR, a.ZERO, a.SRC_ALPHA);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", D);
            break;
        }
        else switch (D) {
          case Bs:
            a.blendFuncSeparate(a.SRC_ALPHA, a.ONE_MINUS_SRC_ALPHA, a.ONE, a.ONE_MINUS_SRC_ALPHA);
            break;
          case Fo:
            a.blendFunc(a.SRC_ALPHA, a.ONE);
            break;
          case jc:
            a.blendFuncSeparate(a.ZERO, a.ONE_MINUS_SRC_COLOR, a.ZERO, a.ONE);
            break;
          case Jc:
            a.blendFunc(a.ZERO, a.SRC_COLOR);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", D);
            break;
        }
        x = null, M = null, V = null, S = null, w.set(0, 0, 0), C = 0, m = D, E = Me;
      }
      return;
    }
    mt = mt || dt, At = At || K, _t = _t || $, (dt !== f || mt !== b) && (a.blendEquationSeparate(Wt[dt], Wt[mt]), f = dt, b = mt), (K !== x || $ !== M || At !== V || _t !== S) && (a.blendFuncSeparate(ye[K], ye[$], ye[At], ye[_t]), x = K, M = $, V = At, S = _t), (Fe.equals(w) === !1 || _e !== C) && (a.blendColor(Fe.r, Fe.g, Fe.b, _e), w.copy(Fe), C = _e), m = D, E = !1;
  }
  function Le(D, dt) {
    D.side === oi ? bt(a.CULL_FACE) : j(a.CULL_FACE);
    let K = D.side === Ye;
    dt && (K = !K), Ht(K), D.blending === Bs && D.transparent === !1 ? I(Bn) : I(D.blending, D.blendEquation, D.blendSrc, D.blendDst, D.blendEquationAlpha, D.blendSrcAlpha, D.blendDstAlpha, D.blendColor, D.blendAlpha, D.premultipliedAlpha), o.setFunc(D.depthFunc), o.setTest(D.depthTest), o.setMask(D.depthWrite), s.setMask(D.colorWrite);
    let $ = D.stencilWrite;
    r.setTest($), $ && (r.setMask(D.stencilWriteMask), r.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask), r.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)), Re(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits), D.alphaToCoverage === !0 ? j(a.SAMPLE_ALPHA_TO_COVERAGE) : bt(a.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Ht(D) {
    q !== D && (D ? a.frontFace(a.CW) : a.frontFace(a.CCW), q = D);
  }
  function he(D) {
    D !== OA ? (j(a.CULL_FACE), D !== R && (D === Hc ? a.cullFace(a.BACK) : D === YA ? a.cullFace(a.FRONT) : a.cullFace(a.FRONT_AND_BACK))) : bt(a.CULL_FACE), R = D;
  }
  function Nt(D) {
    D !== F && (W && a.lineWidth(D), F = D);
  }
  function Re(D, dt, K) {
    D ? (j(a.POLYGON_OFFSET_FILL), (z !== dt || H !== K) && (a.polygonOffset(dt, K), z = dt, H = K)) : bt(a.POLYGON_OFFSET_FILL);
  }
  function zt(D) {
    D ? j(a.SCISSOR_TEST) : bt(a.SCISSOR_TEST);
  }
  function k(D) {
    D === void 0 && (D = a.TEXTURE0 + G - 1), ot !== D && (a.activeTexture(D), ot = D);
  }
  function y(D, dt, K) {
    K === void 0 && (ot === null ? K = a.TEXTURE0 + G - 1 : K = ot);
    let $ = ct[K];
    $ === void 0 && ($ = { type: void 0, texture: void 0 }, ct[K] = $), ($.type !== D || $.texture !== dt) && (ot !== K && (a.activeTexture(K), ot = K), a.bindTexture(D, dt || tt[D]), $.type = D, $.texture = dt);
  }
  function Q() {
    let D = ct[ot];
    D !== void 0 && D.type !== void 0 && (a.bindTexture(D.type, null), D.type = void 0, D.texture = void 0);
  }
  function _() {
    try {
      a.compressedTexImage2D.apply(a, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function et() {
    try {
      a.compressedTexImage3D.apply(a, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function X() {
    try {
      a.texSubImage2D.apply(a, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Ut() {
    try {
      a.texSubImage3D.apply(a, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function ut() {
    try {
      a.compressedTexSubImage2D.apply(a, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Et() {
    try {
      a.compressedTexSubImage3D.apply(a, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Ae() {
    try {
      a.texStorage2D.apply(a, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function st() {
    try {
      a.texStorage3D.apply(a, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Vt() {
    try {
      a.texImage2D.apply(a, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Pt() {
    try {
      a.texImage3D.apply(a, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Yt(D) {
    ie.equals(D) === !1 && (a.scissor(D.x, D.y, D.z, D.w), ie.copy(D));
  }
  function yt(D) {
    Z.equals(D) === !1 && (a.viewport(D.x, D.y, D.z, D.w), Z.copy(D));
  }
  function de(D, dt) {
    let K = c.get(dt);
    K === void 0 && (K = /* @__PURE__ */ new WeakMap(), c.set(dt, K));
    let $ = K.get(D);
    $ === void 0 && ($ = a.getUniformBlockIndex(dt, D.name), K.set(D, $));
  }
  function ee(D, dt) {
    let $ = c.get(dt).get(D);
    l.get(dt) !== $ && (a.uniformBlockBinding(dt, $, D.__bindingPointIndex), l.set(dt, $));
  }
  function ve() {
    a.disable(a.BLEND), a.disable(a.CULL_FACE), a.disable(a.DEPTH_TEST), a.disable(a.POLYGON_OFFSET_FILL), a.disable(a.SCISSOR_TEST), a.disable(a.STENCIL_TEST), a.disable(a.SAMPLE_ALPHA_TO_COVERAGE), a.blendEquation(a.FUNC_ADD), a.blendFunc(a.ONE, a.ZERO), a.blendFuncSeparate(a.ONE, a.ZERO, a.ONE, a.ZERO), a.blendColor(0, 0, 0, 0), a.colorMask(!0, !0, !0, !0), a.clearColor(0, 0, 0, 0), a.depthMask(!0), a.depthFunc(a.LESS), o.setReversed(!1), a.clearDepth(1), a.stencilMask(4294967295), a.stencilFunc(a.ALWAYS, 0, 4294967295), a.stencilOp(a.KEEP, a.KEEP, a.KEEP), a.clearStencil(0), a.cullFace(a.BACK), a.frontFace(a.CCW), a.polygonOffset(0, 0), a.activeTexture(a.TEXTURE0), a.bindFramebuffer(a.FRAMEBUFFER, null), a.bindFramebuffer(a.DRAW_FRAMEBUFFER, null), a.bindFramebuffer(a.READ_FRAMEBUFFER, null), a.useProgram(null), a.lineWidth(1), a.scissor(0, 0, a.canvas.width, a.canvas.height), a.viewport(0, 0, a.canvas.width, a.canvas.height), h = {}, ot = null, ct = {}, d = {}, u = /* @__PURE__ */ new WeakMap(), A = [], p = null, g = !1, m = null, f = null, x = null, M = null, b = null, V = null, S = null, w = new lt(0, 0, 0), C = 0, E = !1, q = null, R = null, F = null, z = null, H = null, ie.set(0, 0, a.canvas.width, a.canvas.height), Z.set(0, 0, a.canvas.width, a.canvas.height), s.reset(), o.reset(), r.reset();
  }
  return { buffers: { color: s, depth: o, stencil: r }, enable: j, disable: bt, bindFramebuffer: xt, drawBuffers: wt, useProgram: Ot, setBlending: I, setMaterial: Le, setFlipSided: Ht, setCullFace: he, setLineWidth: Nt, setPolygonOffset: Re, setScissorTest: zt, activeTexture: k, bindTexture: y, unbindTexture: Q, compressedTexImage2D: _, compressedTexImage3D: et, texImage2D: Vt, texImage3D: Pt, updateUBOMapping: de, uniformBlockBinding: ee, texStorage2D: Ae, texStorage3D: st, texSubImage2D: X, texSubImage3D: Ut, compressedTexSubImage2D: ut, compressedTexSubImage3D: Et, scissor: Yt, viewport: yt, reset: ve };
}
function Yh(a, t, e, i) {
  let n = Jx(i);
  switch (e) {
    case pu:
      return a * t;
    case gu:
      return a * t;
    case xu:
      return a * t * 2;
    case rc:
      return a * t / n.components * n.byteLength;
    case lc:
      return a * t / n.components * n.byteLength;
    case bu:
      return a * t * 2 / n.components * n.byteLength;
    case cc:
      return a * t * 2 / n.components * n.byteLength;
    case mu:
      return a * t * 3 / n.components * n.byteLength;
    case vi:
      return a * t * 4 / n.components * n.byteLength;
    case hc:
      return a * t * 4 / n.components * n.byteLength;
    case Co:
    case ko:
      return Math.floor((a + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Ro:
    case Bo:
      return Math.floor((a + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Al:
    case pl:
      return Math.max(a, 16) * Math.max(t, 8) / 4;
    case ul:
    case fl:
      return Math.max(a, 8) * Math.max(t, 8) / 2;
    case ml:
    case gl:
      return Math.floor((a + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case xl:
      return Math.floor((a + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case bl:
      return Math.floor((a + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Ml:
      return Math.floor((a + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case ql:
      return Math.floor((a + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case El:
      return Math.floor((a + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case Sl:
      return Math.floor((a + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case Vl:
      return Math.floor((a + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case yl:
      return Math.floor((a + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case wl:
      return Math.floor((a + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case vl:
      return Math.floor((a + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case Tl:
      return Math.floor((a + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case Cl:
      return Math.floor((a + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case kl:
      return Math.floor((a + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case Rl:
      return Math.floor((a + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case Bl:
      return Math.floor((a + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case Io:
    case Il:
    case Dl:
      return Math.ceil(a / 4) * Math.ceil(t / 4) * 16;
    case Mu:
    case Ul:
      return Math.ceil(a / 4) * Math.ceil(t / 4) * 8;
    case Ll:
    case Fl:
      return Math.ceil(a / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function Jx(a) {
  switch (a) {
    case gn:
    case uu:
      return { byteLength: 1, components: 1 };
    case va:
    case Au:
    case Ba:
      return { byteLength: 2, components: 1 };
    case ac:
    case oc:
      return { byteLength: 2, components: 4 };
    case Jn:
    case sc:
    case Qi:
      return { byteLength: 4, components: 1 };
    case fu:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${a}.`);
}
function Zx(a, t, e, i, n, s, o) {
  let r = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new te(), h = /* @__PURE__ */ new WeakMap(), d, u = /* @__PURE__ */ new WeakMap(), A = !1;
  try {
    A = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function p(k, y) {
    return A ? new OffscreenCanvas(k, y) : ka("canvas");
  }
  function g(k, y, Q) {
    let _ = 1, et = zt(k);
    if ((et.width > Q || et.height > Q) && (_ = Q / Math.max(et.width, et.height)), _ < 1) if (typeof HTMLImageElement < "u" && k instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && k instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && k instanceof ImageBitmap || typeof VideoFrame < "u" && k instanceof VideoFrame) {
      let X = Math.floor(_ * et.width), Ut = Math.floor(_ * et.height);
      d === void 0 && (d = p(X, Ut));
      let ut = y ? p(X, Ut) : d;
      return ut.width = X, ut.height = Ut, ut.getContext("2d").drawImage(k, 0, 0, X, Ut), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + et.width + "x" + et.height + ") to (" + X + "x" + Ut + ")."), ut;
    } else return "data" in k && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + et.width + "x" + et.height + ")."), k;
    return k;
  }
  function m(k) {
    return k.generateMipmaps;
  }
  function f(k) {
    a.generateMipmap(k);
  }
  function x(k) {
    return k.isWebGLCubeRenderTarget ? a.TEXTURE_CUBE_MAP : k.isWebGL3DRenderTarget ? a.TEXTURE_3D : k.isWebGLArrayRenderTarget || k.isCompressedArrayTexture ? a.TEXTURE_2D_ARRAY : a.TEXTURE_2D;
  }
  function M(k, y, Q, _, et = !1) {
    if (k !== null) {
      if (a[k] !== void 0) return a[k];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + k + "'");
    }
    let X = y;
    if (y === a.RED && (Q === a.FLOAT && (X = a.R32F), Q === a.HALF_FLOAT && (X = a.R16F), Q === a.UNSIGNED_BYTE && (X = a.R8)), y === a.RED_INTEGER && (Q === a.UNSIGNED_BYTE && (X = a.R8UI), Q === a.UNSIGNED_SHORT && (X = a.R16UI), Q === a.UNSIGNED_INT && (X = a.R32UI), Q === a.BYTE && (X = a.R8I), Q === a.SHORT && (X = a.R16I), Q === a.INT && (X = a.R32I)), y === a.RG && (Q === a.FLOAT && (X = a.RG32F), Q === a.HALF_FLOAT && (X = a.RG16F), Q === a.UNSIGNED_BYTE && (X = a.RG8)), y === a.RG_INTEGER && (Q === a.UNSIGNED_BYTE && (X = a.RG8UI), Q === a.UNSIGNED_SHORT && (X = a.RG16UI), Q === a.UNSIGNED_INT && (X = a.RG32UI), Q === a.BYTE && (X = a.RG8I), Q === a.SHORT && (X = a.RG16I), Q === a.INT && (X = a.RG32I)), y === a.RGB_INTEGER && (Q === a.UNSIGNED_BYTE && (X = a.RGB8UI), Q === a.UNSIGNED_SHORT && (X = a.RGB16UI), Q === a.UNSIGNED_INT && (X = a.RGB32UI), Q === a.BYTE && (X = a.RGB8I), Q === a.SHORT && (X = a.RGB16I), Q === a.INT && (X = a.RGB32I)), y === a.RGBA_INTEGER && (Q === a.UNSIGNED_BYTE && (X = a.RGBA8UI), Q === a.UNSIGNED_SHORT && (X = a.RGBA16UI), Q === a.UNSIGNED_INT && (X = a.RGBA32UI), Q === a.BYTE && (X = a.RGBA8I), Q === a.SHORT && (X = a.RGBA16I), Q === a.INT && (X = a.RGBA32I)), y === a.RGB && Q === a.UNSIGNED_INT_5_9_9_9_REV && (X = a.RGB9_E5), y === a.RGBA) {
      let Ut = et ? jo : le.getTransfer(_);
      Q === a.FLOAT && (X = a.RGBA32F), Q === a.HALF_FLOAT && (X = a.RGBA16F), Q === a.UNSIGNED_BYTE && (X = Ut === Se ? a.SRGB8_ALPHA8 : a.RGBA8), Q === a.UNSIGNED_SHORT_4_4_4_4 && (X = a.RGBA4), Q === a.UNSIGNED_SHORT_5_5_5_1 && (X = a.RGB5_A1);
    }
    return (X === a.R16F || X === a.R32F || X === a.RG16F || X === a.RG32F || X === a.RGBA16F || X === a.RGBA32F) && t.get("EXT_color_buffer_float"), X;
  }
  function b(k, y) {
    let Q;
    return k ? y === null || y === Jn || y === Qs ? Q = a.DEPTH24_STENCIL8 : y === Qi ? Q = a.DEPTH32F_STENCIL8 : y === va && (Q = a.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : y === null || y === Jn || y === Qs ? Q = a.DEPTH_COMPONENT24 : y === Qi ? Q = a.DEPTH_COMPONENT32F : y === va && (Q = a.DEPTH_COMPONENT16), Q;
  }
  function V(k, y) {
    return m(k) === !0 || k.isFramebufferTexture && k.minFilter !== ri && k.minFilter !== bi ? Math.log2(Math.max(y.width, y.height)) + 1 : k.mipmaps !== void 0 && k.mipmaps.length > 0 ? k.mipmaps.length : k.isCompressedTexture && Array.isArray(k.image) ? y.mipmaps.length : 1;
  }
  function S(k) {
    let y = k.target;
    y.removeEventListener("dispose", S), C(y), y.isVideoTexture && h.delete(y);
  }
  function w(k) {
    let y = k.target;
    y.removeEventListener("dispose", w), q(y);
  }
  function C(k) {
    let y = i.get(k);
    if (y.__webglInit === void 0) return;
    let Q = k.source, _ = u.get(Q);
    if (_) {
      let et = _[y.__cacheKey];
      et.usedTimes--, et.usedTimes === 0 && E(k), Object.keys(_).length === 0 && u.delete(Q);
    }
    i.remove(k);
  }
  function E(k) {
    let y = i.get(k);
    a.deleteTexture(y.__webglTexture);
    let Q = k.source, _ = u.get(Q);
    delete _[y.__cacheKey], o.memory.textures--;
  }
  function q(k) {
    let y = i.get(k);
    if (k.depthTexture && (k.depthTexture.dispose(), i.remove(k.depthTexture)), k.isWebGLCubeRenderTarget) for (let _ = 0; _ < 6; _++) {
      if (Array.isArray(y.__webglFramebuffer[_])) for (let et = 0; et < y.__webglFramebuffer[_].length; et++) a.deleteFramebuffer(y.__webglFramebuffer[_][et]);
      else a.deleteFramebuffer(y.__webglFramebuffer[_]);
      y.__webglDepthbuffer && a.deleteRenderbuffer(y.__webglDepthbuffer[_]);
    }
    else {
      if (Array.isArray(y.__webglFramebuffer)) for (let _ = 0; _ < y.__webglFramebuffer.length; _++) a.deleteFramebuffer(y.__webglFramebuffer[_]);
      else a.deleteFramebuffer(y.__webglFramebuffer);
      if (y.__webglDepthbuffer && a.deleteRenderbuffer(y.__webglDepthbuffer), y.__webglMultisampledFramebuffer && a.deleteFramebuffer(y.__webglMultisampledFramebuffer), y.__webglColorRenderbuffer) for (let _ = 0; _ < y.__webglColorRenderbuffer.length; _++) y.__webglColorRenderbuffer[_] && a.deleteRenderbuffer(y.__webglColorRenderbuffer[_]);
      y.__webglDepthRenderbuffer && a.deleteRenderbuffer(y.__webglDepthRenderbuffer);
    }
    let Q = k.textures;
    for (let _ = 0, et = Q.length; _ < et; _++) {
      let X = i.get(Q[_]);
      X.__webglTexture && (a.deleteTexture(X.__webglTexture), o.memory.textures--), i.remove(Q[_]);
    }
    i.remove(k);
  }
  let R = 0;
  function F() {
    R = 0;
  }
  function z() {
    let k = R;
    return k >= n.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + k + " texture units while this GPU supports only " + n.maxTextures), R += 1, k;
  }
  function H(k) {
    let y = [];
    return y.push(k.wrapS), y.push(k.wrapT), y.push(k.wrapR || 0), y.push(k.magFilter), y.push(k.minFilter), y.push(k.anisotropy), y.push(k.internalFormat), y.push(k.format), y.push(k.type), y.push(k.generateMipmaps), y.push(k.premultiplyAlpha), y.push(k.flipY), y.push(k.unpackAlignment), y.push(k.colorSpace), y.join();
  }
  function G(k, y) {
    let Q = i.get(k);
    if (k.isVideoTexture && Nt(k), k.isRenderTargetTexture === !1 && k.version > 0 && Q.__version !== k.version) {
      let _ = k.image;
      if (_ === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (_.complete === !1) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Z(Q, k, y);
        return;
      }
    }
    e.bindTexture(a.TEXTURE_2D, Q.__webglTexture, a.TEXTURE0 + y);
  }
  function W(k, y) {
    let Q = i.get(k);
    if (k.version > 0 && Q.__version !== k.version) {
      Z(Q, k, y);
      return;
    }
    e.bindTexture(a.TEXTURE_2D_ARRAY, Q.__webglTexture, a.TEXTURE0 + y);
  }
  function J(k, y) {
    let Q = i.get(k);
    if (k.version > 0 && Q.__version !== k.version) {
      Z(Q, k, y);
      return;
    }
    e.bindTexture(a.TEXTURE_3D, Q.__webglTexture, a.TEXTURE0 + y);
  }
  function P(k, y) {
    let Q = i.get(k);
    if (k.version > 0 && Q.__version !== k.version) {
      N(Q, k, y);
      return;
    }
    e.bindTexture(a.TEXTURE_CUBE_MAP, Q.__webglTexture, a.TEXTURE0 + y);
  }
  let ot = { [Ps]: a.REPEAT, [kn]: a.CLAMP_TO_EDGE, [No]: a.MIRRORED_REPEAT }, ct = { [ri]: a.NEAREST, [du]: a.NEAREST_MIPMAP_NEAREST, [ma]: a.NEAREST_MIPMAP_LINEAR, [bi]: a.LINEAR, [To]: a.LINEAR_MIPMAP_NEAREST, [un]: a.LINEAR_MIPMAP_LINEAR }, qt = { [wf]: a.NEVER, [Bf]: a.ALWAYS, [vf]: a.LESS, [Su]: a.LEQUAL, [Tf]: a.EQUAL, [Rf]: a.GEQUAL, [Cf]: a.GREATER, [kf]: a.NOTEQUAL };
  function It(k, y) {
    if (y.type === Qi && t.has("OES_texture_float_linear") === !1 && (y.magFilter === bi || y.magFilter === To || y.magFilter === ma || y.magFilter === un || y.minFilter === bi || y.minFilter === To || y.minFilter === ma || y.minFilter === un) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), a.texParameteri(k, a.TEXTURE_WRAP_S, ot[y.wrapS]), a.texParameteri(k, a.TEXTURE_WRAP_T, ot[y.wrapT]), (k === a.TEXTURE_3D || k === a.TEXTURE_2D_ARRAY) && a.texParameteri(k, a.TEXTURE_WRAP_R, ot[y.wrapR]), a.texParameteri(k, a.TEXTURE_MAG_FILTER, ct[y.magFilter]), a.texParameteri(k, a.TEXTURE_MIN_FILTER, ct[y.minFilter]), y.compareFunction && (a.texParameteri(k, a.TEXTURE_COMPARE_MODE, a.COMPARE_REF_TO_TEXTURE), a.texParameteri(k, a.TEXTURE_COMPARE_FUNC, qt[y.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (y.magFilter === ri || y.minFilter !== ma && y.minFilter !== un || y.type === Qi && t.has("OES_texture_float_linear") === !1) return;
      if (y.anisotropy > 1 || i.get(y).__currentAnisotropy) {
        let Q = t.get("EXT_texture_filter_anisotropic");
        a.texParameterf(k, Q.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(y.anisotropy, n.getMaxAnisotropy())), i.get(y).__currentAnisotropy = y.anisotropy;
      }
    }
  }
  function ie(k, y) {
    let Q = !1;
    k.__webglInit === void 0 && (k.__webglInit = !0, y.addEventListener("dispose", S));
    let _ = y.source, et = u.get(_);
    et === void 0 && (et = {}, u.set(_, et));
    let X = H(y);
    if (X !== k.__cacheKey) {
      et[X] === void 0 && (et[X] = { texture: a.createTexture(), usedTimes: 0 }, o.memory.textures++, Q = !0), et[X].usedTimes++;
      let Ut = et[k.__cacheKey];
      Ut !== void 0 && (et[k.__cacheKey].usedTimes--, Ut.usedTimes === 0 && E(y)), k.__cacheKey = X, k.__webglTexture = et[X].texture;
    }
    return Q;
  }
  function Z(k, y, Q) {
    let _ = a.TEXTURE_2D;
    (y.isDataArrayTexture || y.isCompressedArrayTexture) && (_ = a.TEXTURE_2D_ARRAY), y.isData3DTexture && (_ = a.TEXTURE_3D);
    let et = ie(k, y), X = y.source;
    e.bindTexture(_, k.__webglTexture, a.TEXTURE0 + Q);
    let Ut = i.get(X);
    if (X.version !== Ut.__version || et === !0) {
      e.activeTexture(a.TEXTURE0 + Q);
      let ut = le.getPrimaries(le.workingColorSpace), Et = y.colorSpace === Tn ? null : le.getPrimaries(y.colorSpace), Ae = y.colorSpace === Tn || ut === Et ? a.NONE : a.BROWSER_DEFAULT_WEBGL;
      a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL, y.flipY), a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), a.pixelStorei(a.UNPACK_ALIGNMENT, y.unpackAlignment), a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ae);
      let st = g(y.image, !1, n.maxTextureSize);
      st = Re(y, st);
      let Vt = s.convert(y.format, y.colorSpace), Pt = s.convert(y.type), Yt = M(y.internalFormat, Vt, Pt, y.colorSpace, y.isVideoTexture);
      It(_, y);
      let yt, de = y.mipmaps, ee = y.isVideoTexture !== !0, ve = Ut.__version === void 0 || et === !0, D = X.dataReady, dt = V(y, st);
      if (y.isDepthTexture) Yt = b(y.format === Gs, y.type), ve && (ee ? e.texStorage2D(a.TEXTURE_2D, 1, Yt, st.width, st.height) : e.texImage2D(a.TEXTURE_2D, 0, Yt, st.width, st.height, 0, Vt, Pt, null));
      else if (y.isDataTexture) if (de.length > 0) {
        ee && ve && e.texStorage2D(a.TEXTURE_2D, dt, Yt, de[0].width, de[0].height);
        for (let K = 0, $ = de.length; K < $; K++) yt = de[K], ee ? D && e.texSubImage2D(a.TEXTURE_2D, K, 0, 0, yt.width, yt.height, Vt, Pt, yt.data) : e.texImage2D(a.TEXTURE_2D, K, Yt, yt.width, yt.height, 0, Vt, Pt, yt.data);
        y.generateMipmaps = !1;
      } else ee ? (ve && e.texStorage2D(a.TEXTURE_2D, dt, Yt, st.width, st.height), D && e.texSubImage2D(a.TEXTURE_2D, 0, 0, 0, st.width, st.height, Vt, Pt, st.data)) : e.texImage2D(a.TEXTURE_2D, 0, Yt, st.width, st.height, 0, Vt, Pt, st.data);
      else if (y.isCompressedTexture) if (y.isCompressedArrayTexture) {
        ee && ve && e.texStorage3D(a.TEXTURE_2D_ARRAY, dt, Yt, de[0].width, de[0].height, st.depth);
        for (let K = 0, $ = de.length; K < $; K++) if (yt = de[K], y.format !== vi) if (Vt !== null) if (ee) {
          if (D) if (y.layerUpdates.size > 0) {
            let mt = Yh(yt.width, yt.height, y.format, y.type);
            for (let At of y.layerUpdates) {
              let _t = yt.data.subarray(At * mt / yt.data.BYTES_PER_ELEMENT, (At + 1) * mt / yt.data.BYTES_PER_ELEMENT);
              e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY, K, 0, 0, At, yt.width, yt.height, 1, Vt, _t);
            }
            y.clearLayerUpdates();
          } else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY, K, 0, 0, 0, yt.width, yt.height, st.depth, Vt, yt.data);
        } else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY, K, Yt, yt.width, yt.height, st.depth, 0, yt.data, 0, 0);
        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else ee ? D && e.texSubImage3D(a.TEXTURE_2D_ARRAY, K, 0, 0, 0, yt.width, yt.height, st.depth, Vt, Pt, yt.data) : e.texImage3D(a.TEXTURE_2D_ARRAY, K, Yt, yt.width, yt.height, st.depth, 0, Vt, Pt, yt.data);
      } else {
        ee && ve && e.texStorage2D(a.TEXTURE_2D, dt, Yt, de[0].width, de[0].height);
        for (let K = 0, $ = de.length; K < $; K++) yt = de[K], y.format !== vi ? Vt !== null ? ee ? D && e.compressedTexSubImage2D(a.TEXTURE_2D, K, 0, 0, yt.width, yt.height, Vt, yt.data) : e.compressedTexImage2D(a.TEXTURE_2D, K, Yt, yt.width, yt.height, 0, yt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : ee ? D && e.texSubImage2D(a.TEXTURE_2D, K, 0, 0, yt.width, yt.height, Vt, Pt, yt.data) : e.texImage2D(a.TEXTURE_2D, K, Yt, yt.width, yt.height, 0, Vt, Pt, yt.data);
      }
      else if (y.isDataArrayTexture) if (ee) {
        if (ve && e.texStorage3D(a.TEXTURE_2D_ARRAY, dt, Yt, st.width, st.height, st.depth), D) if (y.layerUpdates.size > 0) {
          let K = Yh(st.width, st.height, y.format, y.type);
          for (let $ of y.layerUpdates) {
            let mt = st.data.subarray($ * K / st.data.BYTES_PER_ELEMENT, ($ + 1) * K / st.data.BYTES_PER_ELEMENT);
            e.texSubImage3D(a.TEXTURE_2D_ARRAY, 0, 0, 0, $, st.width, st.height, 1, Vt, Pt, mt);
          }
          y.clearLayerUpdates();
        } else e.texSubImage3D(a.TEXTURE_2D_ARRAY, 0, 0, 0, 0, st.width, st.height, st.depth, Vt, Pt, st.data);
      } else e.texImage3D(a.TEXTURE_2D_ARRAY, 0, Yt, st.width, st.height, st.depth, 0, Vt, Pt, st.data);
      else if (y.isData3DTexture) ee ? (ve && e.texStorage3D(a.TEXTURE_3D, dt, Yt, st.width, st.height, st.depth), D && e.texSubImage3D(a.TEXTURE_3D, 0, 0, 0, 0, st.width, st.height, st.depth, Vt, Pt, st.data)) : e.texImage3D(a.TEXTURE_3D, 0, Yt, st.width, st.height, st.depth, 0, Vt, Pt, st.data);
      else if (y.isFramebufferTexture) {
        if (ve) if (ee) e.texStorage2D(a.TEXTURE_2D, dt, Yt, st.width, st.height);
        else {
          let K = st.width, $ = st.height;
          for (let mt = 0; mt < dt; mt++) e.texImage2D(a.TEXTURE_2D, mt, Yt, K, $, 0, Vt, Pt, null), K >>= 1, $ >>= 1;
        }
      } else if (de.length > 0) {
        if (ee && ve) {
          let K = zt(de[0]);
          e.texStorage2D(a.TEXTURE_2D, dt, Yt, K.width, K.height);
        }
        for (let K = 0, $ = de.length; K < $; K++) yt = de[K], ee ? D && e.texSubImage2D(a.TEXTURE_2D, K, 0, 0, Vt, Pt, yt) : e.texImage2D(a.TEXTURE_2D, K, Yt, Vt, Pt, yt);
        y.generateMipmaps = !1;
      } else if (ee) {
        if (ve) {
          let K = zt(st);
          e.texStorage2D(a.TEXTURE_2D, dt, Yt, K.width, K.height);
        }
        D && e.texSubImage2D(a.TEXTURE_2D, 0, 0, 0, Vt, Pt, st);
      } else e.texImage2D(a.TEXTURE_2D, 0, Yt, Vt, Pt, st);
      m(y) && f(_), Ut.__version = X.version, y.onUpdate && y.onUpdate(y);
    }
    k.__version = y.version;
  }
  function N(k, y, Q) {
    if (y.image.length !== 6) return;
    let _ = ie(k, y), et = y.source;
    e.bindTexture(a.TEXTURE_CUBE_MAP, k.__webglTexture, a.TEXTURE0 + Q);
    let X = i.get(et);
    if (et.version !== X.__version || _ === !0) {
      e.activeTexture(a.TEXTURE0 + Q);
      let Ut = le.getPrimaries(le.workingColorSpace), ut = y.colorSpace === Tn ? null : le.getPrimaries(y.colorSpace), Et = y.colorSpace === Tn || Ut === ut ? a.NONE : a.BROWSER_DEFAULT_WEBGL;
      a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL, y.flipY), a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), a.pixelStorei(a.UNPACK_ALIGNMENT, y.unpackAlignment), a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL, Et);
      let Ae = y.isCompressedTexture || y.image[0].isCompressedTexture, st = y.image[0] && y.image[0].isDataTexture, Vt = [];
      for (let $ = 0; $ < 6; $++) !Ae && !st ? Vt[$] = g(y.image[$], !0, n.maxCubemapSize) : Vt[$] = st ? y.image[$].image : y.image[$], Vt[$] = Re(y, Vt[$]);
      let Pt = Vt[0], Yt = s.convert(y.format, y.colorSpace), yt = s.convert(y.type), de = M(y.internalFormat, Yt, yt, y.colorSpace), ee = y.isVideoTexture !== !0, ve = X.__version === void 0 || _ === !0, D = et.dataReady, dt = V(y, Pt);
      It(a.TEXTURE_CUBE_MAP, y);
      let K;
      if (Ae) {
        ee && ve && e.texStorage2D(a.TEXTURE_CUBE_MAP, dt, de, Pt.width, Pt.height);
        for (let $ = 0; $ < 6; $++) {
          K = Vt[$].mipmaps;
          for (let mt = 0; mt < K.length; mt++) {
            let At = K[mt];
            y.format !== vi ? Yt !== null ? ee ? D && e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, mt, 0, 0, At.width, At.height, Yt, At.data) : e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, mt, de, At.width, At.height, 0, At.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : ee ? D && e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, mt, 0, 0, At.width, At.height, Yt, yt, At.data) : e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, mt, de, At.width, At.height, 0, Yt, yt, At.data);
          }
        }
      } else {
        if (K = y.mipmaps, ee && ve) {
          K.length > 0 && dt++;
          let $ = zt(Vt[0]);
          e.texStorage2D(a.TEXTURE_CUBE_MAP, dt, de, $.width, $.height);
        }
        for (let $ = 0; $ < 6; $++) if (st) {
          ee ? D && e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, 0, 0, 0, Vt[$].width, Vt[$].height, Yt, yt, Vt[$].data) : e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, 0, de, Vt[$].width, Vt[$].height, 0, Yt, yt, Vt[$].data);
          for (let mt = 0; mt < K.length; mt++) {
            let _t = K[mt].image[$].image;
            ee ? D && e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, mt + 1, 0, 0, _t.width, _t.height, Yt, yt, _t.data) : e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, mt + 1, de, _t.width, _t.height, 0, Yt, yt, _t.data);
          }
        } else {
          ee ? D && e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, 0, 0, 0, Yt, yt, Vt[$]) : e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, 0, de, Yt, yt, Vt[$]);
          for (let mt = 0; mt < K.length; mt++) {
            let At = K[mt];
            ee ? D && e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, mt + 1, 0, 0, Yt, yt, At.image[$]) : e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X + $, mt + 1, de, Yt, yt, At.image[$]);
          }
        }
      }
      m(y) && f(a.TEXTURE_CUBE_MAP), X.__version = et.version, y.onUpdate && y.onUpdate(y);
    }
    k.__version = y.version;
  }
  function tt(k, y, Q, _, et, X) {
    let Ut = s.convert(Q.format, Q.colorSpace), ut = s.convert(Q.type), Et = M(Q.internalFormat, Ut, ut, Q.colorSpace), Ae = i.get(y), st = i.get(Q);
    if (st.__renderTarget = y, !Ae.__hasExternalTextures) {
      let Vt = Math.max(1, y.width >> X), Pt = Math.max(1, y.height >> X);
      et === a.TEXTURE_3D || et === a.TEXTURE_2D_ARRAY ? e.texImage3D(et, X, Et, Vt, Pt, y.depth, 0, Ut, ut, null) : e.texImage2D(et, X, Et, Vt, Pt, 0, Ut, ut, null);
    }
    e.bindFramebuffer(a.FRAMEBUFFER, k), he(y) ? r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER, _, et, st.__webglTexture, 0, Ht(y)) : (et === a.TEXTURE_2D || et >= a.TEXTURE_CUBE_MAP_POSITIVE_X && et <= a.TEXTURE_CUBE_MAP_NEGATIVE_Z) && a.framebufferTexture2D(a.FRAMEBUFFER, _, et, st.__webglTexture, X), e.bindFramebuffer(a.FRAMEBUFFER, null);
  }
  function j(k, y, Q) {
    if (a.bindRenderbuffer(a.RENDERBUFFER, k), y.depthBuffer) {
      let _ = y.depthTexture, et = _ && _.isDepthTexture ? _.type : null, X = b(y.stencilBuffer, et), Ut = y.stencilBuffer ? a.DEPTH_STENCIL_ATTACHMENT : a.DEPTH_ATTACHMENT, ut = Ht(y);
      he(y) ? r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER, ut, X, y.width, y.height) : Q ? a.renderbufferStorageMultisample(a.RENDERBUFFER, ut, X, y.width, y.height) : a.renderbufferStorage(a.RENDERBUFFER, X, y.width, y.height), a.framebufferRenderbuffer(a.FRAMEBUFFER, Ut, a.RENDERBUFFER, k);
    } else {
      let _ = y.textures;
      for (let et = 0; et < _.length; et++) {
        let X = _[et], Ut = s.convert(X.format, X.colorSpace), ut = s.convert(X.type), Et = M(X.internalFormat, Ut, ut, X.colorSpace), Ae = Ht(y);
        Q && he(y) === !1 ? a.renderbufferStorageMultisample(a.RENDERBUFFER, Ae, Et, y.width, y.height) : he(y) ? r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER, Ae, Et, y.width, y.height) : a.renderbufferStorage(a.RENDERBUFFER, Et, y.width, y.height);
      }
    }
    a.bindRenderbuffer(a.RENDERBUFFER, null);
  }
  function bt(k, y) {
    if (y && y.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(a.FRAMEBUFFER, k), !(y.depthTexture && y.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let _ = i.get(y.depthTexture);
    _.__renderTarget = y, (!_.__webglTexture || y.depthTexture.image.width !== y.width || y.depthTexture.image.height !== y.height) && (y.depthTexture.image.width = y.width, y.depthTexture.image.height = y.height, y.depthTexture.needsUpdate = !0), G(y.depthTexture, 0);
    let et = _.__webglTexture, X = Ht(y);
    if (y.depthTexture.format === Is) he(y) ? r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER, a.DEPTH_ATTACHMENT, a.TEXTURE_2D, et, 0, X) : a.framebufferTexture2D(a.FRAMEBUFFER, a.DEPTH_ATTACHMENT, a.TEXTURE_2D, et, 0);
    else if (y.depthTexture.format === Gs) he(y) ? r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER, a.DEPTH_STENCIL_ATTACHMENT, a.TEXTURE_2D, et, 0, X) : a.framebufferTexture2D(a.FRAMEBUFFER, a.DEPTH_STENCIL_ATTACHMENT, a.TEXTURE_2D, et, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function xt(k) {
    let y = i.get(k), Q = k.isWebGLCubeRenderTarget === !0;
    if (y.__boundDepthTexture !== k.depthTexture) {
      let _ = k.depthTexture;
      if (y.__depthDisposeCallback && y.__depthDisposeCallback(), _) {
        let et = () => {
          delete y.__boundDepthTexture, delete y.__depthDisposeCallback, _.removeEventListener("dispose", et);
        };
        _.addEventListener("dispose", et), y.__depthDisposeCallback = et;
      }
      y.__boundDepthTexture = _;
    }
    if (k.depthTexture && !y.__autoAllocateDepthBuffer) {
      if (Q) throw new Error("target.depthTexture not supported in Cube render targets");
      bt(y.__webglFramebuffer, k);
    } else if (Q) {
      y.__webglDepthbuffer = [];
      for (let _ = 0; _ < 6; _++) if (e.bindFramebuffer(a.FRAMEBUFFER, y.__webglFramebuffer[_]), y.__webglDepthbuffer[_] === void 0) y.__webglDepthbuffer[_] = a.createRenderbuffer(), j(y.__webglDepthbuffer[_], k, !1);
      else {
        let et = k.stencilBuffer ? a.DEPTH_STENCIL_ATTACHMENT : a.DEPTH_ATTACHMENT, X = y.__webglDepthbuffer[_];
        a.bindRenderbuffer(a.RENDERBUFFER, X), a.framebufferRenderbuffer(a.FRAMEBUFFER, et, a.RENDERBUFFER, X);
      }
    } else if (e.bindFramebuffer(a.FRAMEBUFFER, y.__webglFramebuffer), y.__webglDepthbuffer === void 0) y.__webglDepthbuffer = a.createRenderbuffer(), j(y.__webglDepthbuffer, k, !1);
    else {
      let _ = k.stencilBuffer ? a.DEPTH_STENCIL_ATTACHMENT : a.DEPTH_ATTACHMENT, et = y.__webglDepthbuffer;
      a.bindRenderbuffer(a.RENDERBUFFER, et), a.framebufferRenderbuffer(a.FRAMEBUFFER, _, a.RENDERBUFFER, et);
    }
    e.bindFramebuffer(a.FRAMEBUFFER, null);
  }
  function wt(k, y, Q) {
    let _ = i.get(k);
    y !== void 0 && tt(_.__webglFramebuffer, k, k.texture, a.COLOR_ATTACHMENT0, a.TEXTURE_2D, 0), Q !== void 0 && xt(k);
  }
  function Ot(k) {
    let y = k.texture, Q = i.get(k), _ = i.get(y);
    k.addEventListener("dispose", w);
    let et = k.textures, X = k.isWebGLCubeRenderTarget === !0, Ut = et.length > 1;
    if (Ut || (_.__webglTexture === void 0 && (_.__webglTexture = a.createTexture()), _.__version = y.version, o.memory.textures++), X) {
      Q.__webglFramebuffer = [];
      for (let ut = 0; ut < 6; ut++) if (y.mipmaps && y.mipmaps.length > 0) {
        Q.__webglFramebuffer[ut] = [];
        for (let Et = 0; Et < y.mipmaps.length; Et++) Q.__webglFramebuffer[ut][Et] = a.createFramebuffer();
      } else Q.__webglFramebuffer[ut] = a.createFramebuffer();
    } else {
      if (y.mipmaps && y.mipmaps.length > 0) {
        Q.__webglFramebuffer = [];
        for (let ut = 0; ut < y.mipmaps.length; ut++) Q.__webglFramebuffer[ut] = a.createFramebuffer();
      } else Q.__webglFramebuffer = a.createFramebuffer();
      if (Ut) for (let ut = 0, Et = et.length; ut < Et; ut++) {
        let Ae = i.get(et[ut]);
        Ae.__webglTexture === void 0 && (Ae.__webglTexture = a.createTexture(), o.memory.textures++);
      }
      if (k.samples > 0 && he(k) === !1) {
        Q.__webglMultisampledFramebuffer = a.createFramebuffer(), Q.__webglColorRenderbuffer = [], e.bindFramebuffer(a.FRAMEBUFFER, Q.__webglMultisampledFramebuffer);
        for (let ut = 0; ut < et.length; ut++) {
          let Et = et[ut];
          Q.__webglColorRenderbuffer[ut] = a.createRenderbuffer(), a.bindRenderbuffer(a.RENDERBUFFER, Q.__webglColorRenderbuffer[ut]);
          let Ae = s.convert(Et.format, Et.colorSpace), st = s.convert(Et.type), Vt = M(Et.internalFormat, Ae, st, Et.colorSpace, k.isXRRenderTarget === !0), Pt = Ht(k);
          a.renderbufferStorageMultisample(a.RENDERBUFFER, Pt, Vt, k.width, k.height), a.framebufferRenderbuffer(a.FRAMEBUFFER, a.COLOR_ATTACHMENT0 + ut, a.RENDERBUFFER, Q.__webglColorRenderbuffer[ut]);
        }
        a.bindRenderbuffer(a.RENDERBUFFER, null), k.depthBuffer && (Q.__webglDepthRenderbuffer = a.createRenderbuffer(), j(Q.__webglDepthRenderbuffer, k, !0)), e.bindFramebuffer(a.FRAMEBUFFER, null);
      }
    }
    if (X) {
      e.bindTexture(a.TEXTURE_CUBE_MAP, _.__webglTexture), It(a.TEXTURE_CUBE_MAP, y);
      for (let ut = 0; ut < 6; ut++) if (y.mipmaps && y.mipmaps.length > 0) for (let Et = 0; Et < y.mipmaps.length; Et++) tt(Q.__webglFramebuffer[ut][Et], k, y, a.COLOR_ATTACHMENT0, a.TEXTURE_CUBE_MAP_POSITIVE_X + ut, Et);
      else tt(Q.__webglFramebuffer[ut], k, y, a.COLOR_ATTACHMENT0, a.TEXTURE_CUBE_MAP_POSITIVE_X + ut, 0);
      m(y) && f(a.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Ut) {
      for (let ut = 0, Et = et.length; ut < Et; ut++) {
        let Ae = et[ut], st = i.get(Ae);
        e.bindTexture(a.TEXTURE_2D, st.__webglTexture), It(a.TEXTURE_2D, Ae), tt(Q.__webglFramebuffer, k, Ae, a.COLOR_ATTACHMENT0 + ut, a.TEXTURE_2D, 0), m(Ae) && f(a.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let ut = a.TEXTURE_2D;
      if ((k.isWebGL3DRenderTarget || k.isWebGLArrayRenderTarget) && (ut = k.isWebGL3DRenderTarget ? a.TEXTURE_3D : a.TEXTURE_2D_ARRAY), e.bindTexture(ut, _.__webglTexture), It(ut, y), y.mipmaps && y.mipmaps.length > 0) for (let Et = 0; Et < y.mipmaps.length; Et++) tt(Q.__webglFramebuffer[Et], k, y, a.COLOR_ATTACHMENT0, ut, Et);
      else tt(Q.__webglFramebuffer, k, y, a.COLOR_ATTACHMENT0, ut, 0);
      m(y) && f(ut), e.unbindTexture();
    }
    k.depthBuffer && xt(k);
  }
  function Wt(k) {
    let y = k.textures;
    for (let Q = 0, _ = y.length; Q < _; Q++) {
      let et = y[Q];
      if (m(et)) {
        let X = x(k), Ut = i.get(et).__webglTexture;
        e.bindTexture(X, Ut), f(X), e.unbindTexture();
      }
    }
  }
  let ye = [], I = [];
  function Le(k) {
    if (k.samples > 0) {
      if (he(k) === !1) {
        let y = k.textures, Q = k.width, _ = k.height, et = a.COLOR_BUFFER_BIT, X = k.stencilBuffer ? a.DEPTH_STENCIL_ATTACHMENT : a.DEPTH_ATTACHMENT, Ut = i.get(k), ut = y.length > 1;
        if (ut) for (let Et = 0; Et < y.length; Et++) e.bindFramebuffer(a.FRAMEBUFFER, Ut.__webglMultisampledFramebuffer), a.framebufferRenderbuffer(a.FRAMEBUFFER, a.COLOR_ATTACHMENT0 + Et, a.RENDERBUFFER, null), e.bindFramebuffer(a.FRAMEBUFFER, Ut.__webglFramebuffer), a.framebufferTexture2D(a.DRAW_FRAMEBUFFER, a.COLOR_ATTACHMENT0 + Et, a.TEXTURE_2D, null, 0);
        e.bindFramebuffer(a.READ_FRAMEBUFFER, Ut.__webglMultisampledFramebuffer), e.bindFramebuffer(a.DRAW_FRAMEBUFFER, Ut.__webglFramebuffer);
        for (let Et = 0; Et < y.length; Et++) {
          if (k.resolveDepthBuffer && (k.depthBuffer && (et |= a.DEPTH_BUFFER_BIT), k.stencilBuffer && k.resolveStencilBuffer && (et |= a.STENCIL_BUFFER_BIT)), ut) {
            a.framebufferRenderbuffer(a.READ_FRAMEBUFFER, a.COLOR_ATTACHMENT0, a.RENDERBUFFER, Ut.__webglColorRenderbuffer[Et]);
            let Ae = i.get(y[Et]).__webglTexture;
            a.framebufferTexture2D(a.DRAW_FRAMEBUFFER, a.COLOR_ATTACHMENT0, a.TEXTURE_2D, Ae, 0);
          }
          a.blitFramebuffer(0, 0, Q, _, 0, 0, Q, _, et, a.NEAREST), l === !0 && (ye.length = 0, I.length = 0, ye.push(a.COLOR_ATTACHMENT0 + Et), k.depthBuffer && k.resolveDepthBuffer === !1 && (ye.push(X), I.push(X), a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER, I)), a.invalidateFramebuffer(a.READ_FRAMEBUFFER, ye));
        }
        if (e.bindFramebuffer(a.READ_FRAMEBUFFER, null), e.bindFramebuffer(a.DRAW_FRAMEBUFFER, null), ut) for (let Et = 0; Et < y.length; Et++) {
          e.bindFramebuffer(a.FRAMEBUFFER, Ut.__webglMultisampledFramebuffer), a.framebufferRenderbuffer(a.FRAMEBUFFER, a.COLOR_ATTACHMENT0 + Et, a.RENDERBUFFER, Ut.__webglColorRenderbuffer[Et]);
          let Ae = i.get(y[Et]).__webglTexture;
          e.bindFramebuffer(a.FRAMEBUFFER, Ut.__webglFramebuffer), a.framebufferTexture2D(a.DRAW_FRAMEBUFFER, a.COLOR_ATTACHMENT0 + Et, a.TEXTURE_2D, Ae, 0);
        }
        e.bindFramebuffer(a.DRAW_FRAMEBUFFER, Ut.__webglMultisampledFramebuffer);
      } else if (k.depthBuffer && k.resolveDepthBuffer === !1 && l) {
        let y = k.stencilBuffer ? a.DEPTH_STENCIL_ATTACHMENT : a.DEPTH_ATTACHMENT;
        a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER, [y]);
      }
    }
  }
  function Ht(k) {
    return Math.min(n.maxSamples, k.samples);
  }
  function he(k) {
    let y = i.get(k);
    return k.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && y.__useRenderToTexture !== !1;
  }
  function Nt(k) {
    let y = o.render.frame;
    h.get(k) !== y && (h.set(k, y), k.update());
  }
  function Re(k, y) {
    let Q = k.colorSpace, _ = k.format, et = k.type;
    return k.isCompressedTexture === !0 || k.isVideoTexture === !0 || Q !== li && Q !== Tn && (le.getTransfer(Q) === Se ? (_ !== vi || et !== gn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", Q)), y;
  }
  function zt(k) {
    return typeof HTMLImageElement < "u" && k instanceof HTMLImageElement ? (c.width = k.naturalWidth || k.width, c.height = k.naturalHeight || k.height) : typeof VideoFrame < "u" && k instanceof VideoFrame ? (c.width = k.displayWidth, c.height = k.displayHeight) : (c.width = k.width, c.height = k.height), c;
  }
  this.allocateTextureUnit = z, this.resetTextureUnits = F, this.setTexture2D = G, this.setTexture2DArray = W, this.setTexture3D = J, this.setTextureCube = P, this.rebindTextures = wt, this.setupRenderTarget = Ot, this.updateRenderTargetMipmap = Wt, this.updateMultisampleRenderTarget = Le, this.setupDepthRenderbuffer = xt, this.setupFrameBufferTexture = tt, this.useMultisampledRTT = he;
}
function Xx(a, t) {
  function e(i, n = Tn) {
    let s, o = le.getTransfer(n);
    if (i === gn) return a.UNSIGNED_BYTE;
    if (i === ac) return a.UNSIGNED_SHORT_4_4_4_4;
    if (i === oc) return a.UNSIGNED_SHORT_5_5_5_1;
    if (i === fu) return a.UNSIGNED_INT_5_9_9_9_REV;
    if (i === uu) return a.BYTE;
    if (i === Au) return a.SHORT;
    if (i === va) return a.UNSIGNED_SHORT;
    if (i === sc) return a.INT;
    if (i === Jn) return a.UNSIGNED_INT;
    if (i === Qi) return a.FLOAT;
    if (i === Ba) return a.HALF_FLOAT;
    if (i === pu) return a.ALPHA;
    if (i === mu) return a.RGB;
    if (i === vi) return a.RGBA;
    if (i === gu) return a.LUMINANCE;
    if (i === xu) return a.LUMINANCE_ALPHA;
    if (i === Is) return a.DEPTH_COMPONENT;
    if (i === Gs) return a.DEPTH_STENCIL;
    if (i === rc) return a.RED;
    if (i === lc) return a.RED_INTEGER;
    if (i === bu) return a.RG;
    if (i === cc) return a.RG_INTEGER;
    if (i === hc) return a.RGBA_INTEGER;
    if (i === Co || i === ko || i === Ro || i === Bo) if (o === Se) if (s = t.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
      if (i === Co) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (i === ko) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (i === Ro) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (i === Bo) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (s = t.get("WEBGL_compressed_texture_s3tc"), s !== null) {
      if (i === Co) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (i === ko) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (i === Ro) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (i === Bo) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (i === ul || i === Al || i === fl || i === pl) if (s = t.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
      if (i === ul) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (i === Al) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (i === fl) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (i === pl) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (i === ml || i === gl || i === xl) if (s = t.get("WEBGL_compressed_texture_etc"), s !== null) {
      if (i === ml || i === gl) return o === Se ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
      if (i === xl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (i === bl || i === Ml || i === ql || i === El || i === Sl || i === Vl || i === yl || i === wl || i === vl || i === Tl || i === Cl || i === kl || i === Rl || i === Bl) if (s = t.get("WEBGL_compressed_texture_astc"), s !== null) {
      if (i === bl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (i === Ml) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (i === ql) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (i === El) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (i === Sl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (i === Vl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (i === yl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (i === wl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (i === vl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (i === Tl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (i === Cl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (i === kl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (i === Rl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (i === Bl) return o === Se ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (i === Io || i === Il || i === Dl) if (s = t.get("EXT_texture_compression_bptc"), s !== null) {
      if (i === Io) return o === Se ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (i === Il) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (i === Dl) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (i === Mu || i === Ul || i === Ll || i === Fl) if (s = t.get("EXT_texture_compression_rgtc"), s !== null) {
      if (i === Io) return s.COMPRESSED_RED_RGTC1_EXT;
      if (i === Ul) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (i === Ll) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (i === Fl) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return i === Qs ? a.UNSIGNED_INT_24_8 : a[i] !== void 0 ? a[i] : null;
  }
  return { convert: e };
}
var _x = class extends ai {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}, rt = class extends Xt {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}, $x = { type: "move" }, Ir = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new rt(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new rt(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new T(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new T()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new rt(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new T(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new T()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  connect(t) {
    if (t && t.hand) {
      let e = this._hand;
      if (e) for (let i of t.hand.values()) this._getHandJoint(e, i);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(t, e, i) {
    let n = null, s = null, o = null, r = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        o = !0;
        for (let g of t.hand.values()) {
          let m = e.getJointPose(g, i), f = this._getHandJoint(c, g);
          m !== null && (f.matrix.fromArray(m.transform.matrix), f.matrix.decompose(f.position, f.rotation, f.scale), f.matrixWorldNeedsUpdate = !0, f.jointRadius = m.radius), f.visible = m !== null;
        }
        let h = c.joints["index-finger-tip"], d = c.joints["thumb-tip"], u = h.position.distanceTo(d.position), A = 0.02, p = 5e-3;
        c.inputState.pinching && u > A + p ? (c.inputState.pinching = !1, this.dispatchEvent({ type: "pinchend", handedness: t.handedness, target: this })) : !c.inputState.pinching && u <= A - p && (c.inputState.pinching = !0, this.dispatchEvent({ type: "pinchstart", handedness: t.handedness, target: this }));
      } else l !== null && t.gripSpace && (s = e.getPose(t.gripSpace, i), s !== null && (l.matrix.fromArray(s.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(s.linearVelocity)) : l.hasLinearVelocity = !1, s.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(s.angularVelocity)) : l.hasAngularVelocity = !1));
      r !== null && (n = e.getPose(t.targetRaySpace, i), n === null && s !== null && (n = s), n !== null && (r.matrix.fromArray(n.transform.matrix), r.matrix.decompose(r.position, r.rotation, r.scale), r.matrixWorldNeedsUpdate = !0, n.linearVelocity ? (r.hasLinearVelocity = !0, r.linearVelocity.copy(n.linearVelocity)) : r.hasLinearVelocity = !1, n.angularVelocity ? (r.hasAngularVelocity = !0, r.angularVelocity.copy(n.angularVelocity)) : r.hasAngularVelocity = !1, this.dispatchEvent($x)));
    }
    return r !== null && (r.visible = n !== null), l !== null && (l.visible = s !== null), c !== null && (c.visible = o !== null), this;
  }
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      let i = new rt();
      i.matrixAutoUpdate = !1, i.visible = !1, t.joints[e.jointName] = i, t.add(i);
    }
    return t.joints[e.jointName];
  }
}, tb = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, eb = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, ib = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, i) {
    if (this.texture === null) {
      let n = new We(), s = t.properties.get(n);
      s.__webglTexture = e.texture, (e.depthNear != i.depthNear || e.depthFar != i.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      let e = t.cameras[0].viewport, i = new xn({ vertexShader: tb, fragmentShader: eb, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: e.z }, depthHeight: { value: e.w } } });
      this.mesh = new Ft(new Zi(20, 20), i);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}, nb = class extends $n {
  constructor(t, e) {
    super();
    let i = this, n = null, s = 1, o = null, r = "local-floor", l = 1, c = null, h = null, d = null, u = null, A = null, p = null, g = new ib(), m = e.getContextAttributes(), f = null, x = null, M = [], b = [], V = new te(), S = null, w = new ai();
    w.viewport = new Zt();
    let C = new ai();
    C.viewport = new Zt();
    let E = [w, C], q = new _x(), R = null, F = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(Z) {
      let N = M[Z];
      return N === void 0 && (N = new Ir(), M[Z] = N), N.getTargetRaySpace();
    }, this.getControllerGrip = function(Z) {
      let N = M[Z];
      return N === void 0 && (N = new Ir(), M[Z] = N), N.getGripSpace();
    }, this.getHand = function(Z) {
      let N = M[Z];
      return N === void 0 && (N = new Ir(), M[Z] = N), N.getHandSpace();
    };
    function z(Z) {
      let N = b.indexOf(Z.inputSource);
      if (N === -1) return;
      let tt = M[N];
      tt !== void 0 && (tt.update(Z.inputSource, Z.frame, c || o), tt.dispatchEvent({ type: Z.type, data: Z.inputSource }));
    }
    function H() {
      n.removeEventListener("select", z), n.removeEventListener("selectstart", z), n.removeEventListener("selectend", z), n.removeEventListener("squeeze", z), n.removeEventListener("squeezestart", z), n.removeEventListener("squeezeend", z), n.removeEventListener("end", H), n.removeEventListener("inputsourceschange", G);
      for (let Z = 0; Z < M.length; Z++) {
        let N = b[Z];
        N !== null && (b[Z] = null, M[Z].disconnect(N));
      }
      R = null, F = null, g.reset(), t.setRenderTarget(f), A = null, u = null, d = null, n = null, x = null, ie.stop(), i.isPresenting = !1, t.setPixelRatio(S), t.setSize(V.width, V.height, !1), i.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Z) {
      s = Z, i.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Z) {
      r = Z, i.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(Z) {
      c = Z;
    }, this.getBaseLayer = function() {
      return u !== null ? u : A;
    }, this.getBinding = function() {
      return d;
    }, this.getFrame = function() {
      return p;
    }, this.getSession = function() {
      return n;
    }, this.setSession = async function(Z) {
      if (n = Z, n !== null) {
        if (f = t.getRenderTarget(), n.addEventListener("select", z), n.addEventListener("selectstart", z), n.addEventListener("selectend", z), n.addEventListener("squeeze", z), n.addEventListener("squeezestart", z), n.addEventListener("squeezeend", z), n.addEventListener("end", H), n.addEventListener("inputsourceschange", G), m.xrCompatible !== !0 && await e.makeXRCompatible(), S = t.getPixelRatio(), t.getSize(V), n.renderState.layers === void 0) {
          let N = { antialias: m.antialias, alpha: !0, depth: m.depth, stencil: m.stencil, framebufferScaleFactor: s };
          A = new XRWebGLLayer(n, e, N), n.updateRenderState({ baseLayer: A }), t.setPixelRatio(1), t.setSize(A.framebufferWidth, A.framebufferHeight, !1), x = new Zn(A.framebufferWidth, A.framebufferHeight, { format: vi, type: gn, colorSpace: t.outputColorSpace, stencilBuffer: m.stencil });
        } else {
          let N = null, tt = null, j = null;
          m.depth && (j = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, N = m.stencil ? Gs : Is, tt = m.stencil ? Qs : Jn);
          let bt = { colorFormat: e.RGBA8, depthFormat: j, scaleFactor: s };
          d = new XRWebGLBinding(n, e), u = d.createProjectionLayer(bt), n.updateRenderState({ layers: [u] }), t.setPixelRatio(1), t.setSize(u.textureWidth, u.textureHeight, !1), x = new Zn(u.textureWidth, u.textureHeight, { format: vi, type: gn, depthTexture: new Iu(u.textureWidth, u.textureHeight, tt, void 0, void 0, void 0, void 0, void 0, void 0, N), stencilBuffer: m.stencil, colorSpace: t.outputColorSpace, samples: m.antialias ? 4 : 0, resolveDepthBuffer: u.ignoreDepthValues === !1 });
        }
        x.isXRRenderTarget = !0, this.setFoveation(l), c = null, o = await n.requestReferenceSpace(r), ie.setContext(n), ie.start(), i.isPresenting = !0, i.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (n !== null) return n.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return g.getDepthTexture();
    };
    function G(Z) {
      for (let N = 0; N < Z.removed.length; N++) {
        let tt = Z.removed[N], j = b.indexOf(tt);
        j >= 0 && (b[j] = null, M[j].disconnect(tt));
      }
      for (let N = 0; N < Z.added.length; N++) {
        let tt = Z.added[N], j = b.indexOf(tt);
        if (j === -1) {
          for (let xt = 0; xt < M.length; xt++) if (xt >= b.length) {
            b.push(tt), j = xt;
            break;
          } else if (b[xt] === null) {
            b[xt] = tt, j = xt;
            break;
          }
          if (j === -1) break;
        }
        let bt = M[j];
        bt && bt.connect(tt);
      }
    }
    let W = new T(), J = new T();
    function P(Z, N, tt) {
      W.setFromMatrixPosition(N.matrixWorld), J.setFromMatrixPosition(tt.matrixWorld);
      let j = W.distanceTo(J), bt = N.projectionMatrix.elements, xt = tt.projectionMatrix.elements, wt = bt[14] / (bt[10] - 1), Ot = bt[14] / (bt[10] + 1), Wt = (bt[9] + 1) / bt[5], ye = (bt[9] - 1) / bt[5], I = (bt[8] - 1) / bt[0], Le = (xt[8] + 1) / xt[0], Ht = wt * I, he = wt * Le, Nt = j / (-I + Le), Re = Nt * -I;
      if (N.matrixWorld.decompose(Z.position, Z.quaternion, Z.scale), Z.translateX(Re), Z.translateZ(Nt), Z.matrixWorld.compose(Z.position, Z.quaternion, Z.scale), Z.matrixWorldInverse.copy(Z.matrixWorld).invert(), bt[10] === -1) Z.projectionMatrix.copy(N.projectionMatrix), Z.projectionMatrixInverse.copy(N.projectionMatrixInverse);
      else {
        let zt = wt + Nt, k = Ot + Nt, y = Ht - Re, Q = he + (j - Re), _ = Wt * Ot / k * zt, et = ye * Ot / k * zt;
        Z.projectionMatrix.makePerspective(y, Q, _, et, zt, k), Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert();
      }
    }
    function ot(Z, N) {
      N === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(N.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert();
    }
    this.updateCamera = function(Z) {
      if (n === null) return;
      let N = Z.near, tt = Z.far;
      g.texture !== null && (g.depthNear > 0 && (N = g.depthNear), g.depthFar > 0 && (tt = g.depthFar)), q.near = C.near = w.near = N, q.far = C.far = w.far = tt, (R !== q.near || F !== q.far) && (n.updateRenderState({ depthNear: q.near, depthFar: q.far }), R = q.near, F = q.far), w.layers.mask = Z.layers.mask | 2, C.layers.mask = Z.layers.mask | 4, q.layers.mask = w.layers.mask | C.layers.mask;
      let j = Z.parent, bt = q.cameras;
      ot(q, j);
      for (let xt = 0; xt < bt.length; xt++) ot(bt[xt], j);
      bt.length === 2 ? P(q, w, C) : q.projectionMatrix.copy(w.projectionMatrix), ct(Z, q, j);
    };
    function ct(Z, N, tt) {
      tt === null ? Z.matrix.copy(N.matrixWorld) : (Z.matrix.copy(tt.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(N.matrixWorld)), Z.matrix.decompose(Z.position, Z.quaternion, Z.scale), Z.updateMatrixWorld(!0), Z.projectionMatrix.copy(N.projectionMatrix), Z.projectionMatrixInverse.copy(N.projectionMatrixInverse), Z.isPerspectiveCamera && (Z.fov = Os * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1);
    }
    this.getCamera = function() {
      return q;
    }, this.getFoveation = function() {
      if (!(u === null && A === null)) return l;
    }, this.setFoveation = function(Z) {
      l = Z, u !== null && (u.fixedFoveation = Z), A !== null && A.fixedFoveation !== void 0 && (A.fixedFoveation = Z);
    }, this.hasDepthSensing = function() {
      return g.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return g.getMesh(q);
    };
    let qt = null;
    function It(Z, N) {
      if (h = N.getViewerPose(c || o), p = N, h !== null) {
        let tt = h.views;
        A !== null && (t.setRenderTargetFramebuffer(x, A.framebuffer), t.setRenderTarget(x));
        let j = !1;
        tt.length !== q.cameras.length && (q.cameras.length = 0, j = !0);
        for (let xt = 0; xt < tt.length; xt++) {
          let wt = tt[xt], Ot = null;
          if (A !== null) Ot = A.getViewport(wt);
          else {
            let ye = d.getViewSubImage(u, wt);
            Ot = ye.viewport, xt === 0 && (t.setRenderTargetTextures(x, ye.colorTexture, u.ignoreDepthValues ? void 0 : ye.depthStencilTexture), t.setRenderTarget(x));
          }
          let Wt = E[xt];
          Wt === void 0 && (Wt = new ai(), Wt.layers.enable(xt), Wt.viewport = new Zt(), E[xt] = Wt), Wt.matrix.fromArray(wt.transform.matrix), Wt.matrix.decompose(Wt.position, Wt.quaternion, Wt.scale), Wt.projectionMatrix.fromArray(wt.projectionMatrix), Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(), Wt.viewport.set(Ot.x, Ot.y, Ot.width, Ot.height), xt === 0 && (q.matrix.copy(Wt.matrix), q.matrix.decompose(q.position, q.quaternion, q.scale)), j === !0 && q.cameras.push(Wt);
        }
        let bt = n.enabledFeatures;
        if (bt && bt.includes("depth-sensing")) {
          let xt = d.getDepthInformation(tt[0]);
          xt && xt.isValid && xt.texture && g.init(t, xt, n.renderState);
        }
      }
      for (let tt = 0; tt < M.length; tt++) {
        let j = b[tt], bt = M[tt];
        j !== null && bt !== void 0 && bt.update(j, N, c || o);
      }
      qt && qt(Z, N), N.detectedPlanes && i.dispatchEvent({ type: "planesdetected", data: N }), p = null;
    }
    let ie = new Bu();
    ie.setAnimationLoop(It), this.setAnimationLoop = function(Z) {
      qt = Z;
    }, this.dispose = function() {
    };
  }
}, Pn = new Ai(), sb = new vt();
function ab(a, t) {
  function e(m, f) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), f.value.copy(m.matrix);
  }
  function i(m, f) {
    f.color.getRGB(m.fogColor.value, Cu(a)), f.isFog ? (m.fogNear.value = f.near, m.fogFar.value = f.far) : f.isFogExp2 && (m.fogDensity.value = f.density);
  }
  function n(m, f, x, M, b) {
    f.isMeshBasicMaterial || f.isMeshLambertMaterial ? s(m, f) : f.isMeshToonMaterial ? (s(m, f), d(m, f)) : f.isMeshPhongMaterial ? (s(m, f), h(m, f)) : f.isMeshStandardMaterial ? (s(m, f), u(m, f), f.isMeshPhysicalMaterial && A(m, f, b)) : f.isMeshMatcapMaterial ? (s(m, f), p(m, f)) : f.isMeshDepthMaterial ? s(m, f) : f.isMeshDistanceMaterial ? (s(m, f), g(m, f)) : f.isMeshNormalMaterial ? s(m, f) : f.isLineBasicMaterial ? (o(m, f), f.isLineDashedMaterial && r(m, f)) : f.isPointsMaterial ? l(m, f, x, M) : f.isSpriteMaterial ? c(m, f) : f.isShadowMaterial ? (m.color.value.copy(f.color), m.opacity.value = f.opacity) : f.isShaderMaterial && (f.uniformsNeedUpdate = !1);
  }
  function s(m, f) {
    m.opacity.value = f.opacity, f.color && m.diffuse.value.copy(f.color), f.emissive && m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity), f.map && (m.map.value = f.map, e(f.map, m.mapTransform)), f.alphaMap && (m.alphaMap.value = f.alphaMap, e(f.alphaMap, m.alphaMapTransform)), f.bumpMap && (m.bumpMap.value = f.bumpMap, e(f.bumpMap, m.bumpMapTransform), m.bumpScale.value = f.bumpScale, f.side === Ye && (m.bumpScale.value *= -1)), f.normalMap && (m.normalMap.value = f.normalMap, e(f.normalMap, m.normalMapTransform), m.normalScale.value.copy(f.normalScale), f.side === Ye && m.normalScale.value.negate()), f.displacementMap && (m.displacementMap.value = f.displacementMap, e(f.displacementMap, m.displacementMapTransform), m.displacementScale.value = f.displacementScale, m.displacementBias.value = f.displacementBias), f.emissiveMap && (m.emissiveMap.value = f.emissiveMap, e(f.emissiveMap, m.emissiveMapTransform)), f.specularMap && (m.specularMap.value = f.specularMap, e(f.specularMap, m.specularMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
    let x = t.get(f), M = x.envMap, b = x.envMapRotation;
    M && (m.envMap.value = M, Pn.copy(b), Pn.x *= -1, Pn.y *= -1, Pn.z *= -1, M.isCubeTexture && M.isRenderTargetTexture === !1 && (Pn.y *= -1, Pn.z *= -1), m.envMapRotation.value.setFromMatrix4(sb.makeRotationFromEuler(Pn)), m.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = f.reflectivity, m.ior.value = f.ior, m.refractionRatio.value = f.refractionRatio), f.lightMap && (m.lightMap.value = f.lightMap, m.lightMapIntensity.value = f.lightMapIntensity, e(f.lightMap, m.lightMapTransform)), f.aoMap && (m.aoMap.value = f.aoMap, m.aoMapIntensity.value = f.aoMapIntensity, e(f.aoMap, m.aoMapTransform));
  }
  function o(m, f) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, f.map && (m.map.value = f.map, e(f.map, m.mapTransform));
  }
  function r(m, f) {
    m.dashSize.value = f.dashSize, m.totalSize.value = f.dashSize + f.gapSize, m.scale.value = f.scale;
  }
  function l(m, f, x, M) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, m.size.value = f.size * x, m.scale.value = M * 0.5, f.map && (m.map.value = f.map, e(f.map, m.uvTransform)), f.alphaMap && (m.alphaMap.value = f.alphaMap, e(f.alphaMap, m.alphaMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
  }
  function c(m, f) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, m.rotation.value = f.rotation, f.map && (m.map.value = f.map, e(f.map, m.mapTransform)), f.alphaMap && (m.alphaMap.value = f.alphaMap, e(f.alphaMap, m.alphaMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
  }
  function h(m, f) {
    m.specular.value.copy(f.specular), m.shininess.value = Math.max(f.shininess, 1e-4);
  }
  function d(m, f) {
    f.gradientMap && (m.gradientMap.value = f.gradientMap);
  }
  function u(m, f) {
    m.metalness.value = f.metalness, f.metalnessMap && (m.metalnessMap.value = f.metalnessMap, e(f.metalnessMap, m.metalnessMapTransform)), m.roughness.value = f.roughness, f.roughnessMap && (m.roughnessMap.value = f.roughnessMap, e(f.roughnessMap, m.roughnessMapTransform)), f.envMap && (m.envMapIntensity.value = f.envMapIntensity);
  }
  function A(m, f, x) {
    m.ior.value = f.ior, f.sheen > 0 && (m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen), m.sheenRoughness.value = f.sheenRoughness, f.sheenColorMap && (m.sheenColorMap.value = f.sheenColorMap, e(f.sheenColorMap, m.sheenColorMapTransform)), f.sheenRoughnessMap && (m.sheenRoughnessMap.value = f.sheenRoughnessMap, e(f.sheenRoughnessMap, m.sheenRoughnessMapTransform))), f.clearcoat > 0 && (m.clearcoat.value = f.clearcoat, m.clearcoatRoughness.value = f.clearcoatRoughness, f.clearcoatMap && (m.clearcoatMap.value = f.clearcoatMap, e(f.clearcoatMap, m.clearcoatMapTransform)), f.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = f.clearcoatRoughnessMap, e(f.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), f.clearcoatNormalMap && (m.clearcoatNormalMap.value = f.clearcoatNormalMap, e(f.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale), f.side === Ye && m.clearcoatNormalScale.value.negate())), f.dispersion > 0 && (m.dispersion.value = f.dispersion), f.iridescence > 0 && (m.iridescence.value = f.iridescence, m.iridescenceIOR.value = f.iridescenceIOR, m.iridescenceThicknessMinimum.value = f.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = f.iridescenceThicknessRange[1], f.iridescenceMap && (m.iridescenceMap.value = f.iridescenceMap, e(f.iridescenceMap, m.iridescenceMapTransform)), f.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = f.iridescenceThicknessMap, e(f.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), f.transmission > 0 && (m.transmission.value = f.transmission, m.transmissionSamplerMap.value = x.texture, m.transmissionSamplerSize.value.set(x.width, x.height), f.transmissionMap && (m.transmissionMap.value = f.transmissionMap, e(f.transmissionMap, m.transmissionMapTransform)), m.thickness.value = f.thickness, f.thicknessMap && (m.thicknessMap.value = f.thicknessMap, e(f.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = f.attenuationDistance, m.attenuationColor.value.copy(f.attenuationColor)), f.anisotropy > 0 && (m.anisotropyVector.value.set(f.anisotropy * Math.cos(f.anisotropyRotation), f.anisotropy * Math.sin(f.anisotropyRotation)), f.anisotropyMap && (m.anisotropyMap.value = f.anisotropyMap, e(f.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = f.specularIntensity, m.specularColor.value.copy(f.specularColor), f.specularColorMap && (m.specularColorMap.value = f.specularColorMap, e(f.specularColorMap, m.specularColorMapTransform)), f.specularIntensityMap && (m.specularIntensityMap.value = f.specularIntensityMap, e(f.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function p(m, f) {
    f.matcap && (m.matcap.value = f.matcap);
  }
  function g(m, f) {
    let x = t.get(f).light;
    m.referencePosition.value.setFromMatrixPosition(x.matrixWorld), m.nearDistance.value = x.shadow.camera.near, m.farDistance.value = x.shadow.camera.far;
  }
  return { refreshFogUniforms: i, refreshMaterialUniforms: n };
}
function ob(a, t, e, i) {
  let n = {}, s = {}, o = [], r = a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(x, M) {
    let b = M.program;
    i.uniformBlockBinding(x, b);
  }
  function c(x, M) {
    let b = n[x.id];
    b === void 0 && (p(x), b = h(x), n[x.id] = b, x.addEventListener("dispose", m));
    let V = M.program;
    i.updateUBOMapping(x, V);
    let S = t.render.frame;
    s[x.id] !== S && (u(x), s[x.id] = S);
  }
  function h(x) {
    let M = d();
    x.__bindingPointIndex = M;
    let b = a.createBuffer(), V = x.__size, S = x.usage;
    return a.bindBuffer(a.UNIFORM_BUFFER, b), a.bufferData(a.UNIFORM_BUFFER, V, S), a.bindBuffer(a.UNIFORM_BUFFER, null), a.bindBufferBase(a.UNIFORM_BUFFER, M, b), b;
  }
  function d() {
    for (let x = 0; x < r; x++) if (o.indexOf(x) === -1) return o.push(x), x;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function u(x) {
    let M = n[x.id], b = x.uniforms, V = x.__cache;
    a.bindBuffer(a.UNIFORM_BUFFER, M);
    for (let S = 0, w = b.length; S < w; S++) {
      let C = Array.isArray(b[S]) ? b[S] : [b[S]];
      for (let E = 0, q = C.length; E < q; E++) {
        let R = C[E];
        if (A(R, S, E, V) === !0) {
          let F = R.__offset, z = Array.isArray(R.value) ? R.value : [R.value], H = 0;
          for (let G = 0; G < z.length; G++) {
            let W = z[G], J = g(W);
            typeof W == "number" || typeof W == "boolean" ? (R.__data[0] = W, a.bufferSubData(a.UNIFORM_BUFFER, F + H, R.__data)) : W.isMatrix3 ? (R.__data[0] = W.elements[0], R.__data[1] = W.elements[1], R.__data[2] = W.elements[2], R.__data[3] = 0, R.__data[4] = W.elements[3], R.__data[5] = W.elements[4], R.__data[6] = W.elements[5], R.__data[7] = 0, R.__data[8] = W.elements[6], R.__data[9] = W.elements[7], R.__data[10] = W.elements[8], R.__data[11] = 0) : (W.toArray(R.__data, H), H += J.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          a.bufferSubData(a.UNIFORM_BUFFER, F, R.__data);
        }
      }
    }
    a.bindBuffer(a.UNIFORM_BUFFER, null);
  }
  function A(x, M, b, V) {
    let S = x.value, w = M + "_" + b;
    if (V[w] === void 0) return typeof S == "number" || typeof S == "boolean" ? V[w] = S : V[w] = S.clone(), !0;
    {
      let C = V[w];
      if (typeof S == "number" || typeof S == "boolean") {
        if (C !== S) return V[w] = S, !0;
      } else if (C.equals(S) === !1) return C.copy(S), !0;
    }
    return !1;
  }
  function p(x) {
    let M = x.uniforms, b = 0, V = 16;
    for (let w = 0, C = M.length; w < C; w++) {
      let E = Array.isArray(M[w]) ? M[w] : [M[w]];
      for (let q = 0, R = E.length; q < R; q++) {
        let F = E[q], z = Array.isArray(F.value) ? F.value : [F.value];
        for (let H = 0, G = z.length; H < G; H++) {
          let W = z[H], J = g(W), P = b % V, ot = P % J.boundary, ct = P + ot;
          b += ot, ct !== 0 && V - ct < J.storage && (b += V - ct), F.__data = new Float32Array(J.storage / Float32Array.BYTES_PER_ELEMENT), F.__offset = b, b += J.storage;
        }
      }
    }
    let S = b % V;
    return S > 0 && (b += V - S), x.__size = b, x.__cache = {}, this;
  }
  function g(x) {
    let M = { boundary: 0, storage: 0 };
    return typeof x == "number" || typeof x == "boolean" ? (M.boundary = 4, M.storage = 4) : x.isVector2 ? (M.boundary = 8, M.storage = 8) : x.isVector3 || x.isColor ? (M.boundary = 16, M.storage = 12) : x.isVector4 ? (M.boundary = 16, M.storage = 16) : x.isMatrix3 ? (M.boundary = 48, M.storage = 48) : x.isMatrix4 ? (M.boundary = 64, M.storage = 64) : x.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", x), M;
  }
  function m(x) {
    let M = x.target;
    M.removeEventListener("dispose", m);
    let b = o.indexOf(M.__bindingPointIndex);
    o.splice(b, 1), a.deleteBuffer(n[M.id]), delete n[M.id], delete s[M.id];
  }
  function f() {
    for (let x in n) a.deleteBuffer(n[x]);
    o = [], n = {}, s = {};
  }
  return { bind: l, update: c, dispose: f };
}
var rb = class {
  constructor(t = {}) {
    let { canvas: e = Jf(), context: i = null, depth: n = !0, stencil: s = !1, alpha: o = !1, antialias: r = !1, premultipliedAlpha: l = !0, preserveDrawingBuffer: c = !1, powerPreference: h = "default", failIfMajorPerformanceCaveat: d = !1, reverseDepthBuffer: u = !1 } = t;
    this.isWebGLRenderer = !0;
    let A;
    if (i !== null) {
      if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      A = i.getContextAttributes().alpha;
    } else A = o;
    let p = new Uint32Array(4), g = new Int32Array(4), m = null, f = null, x = [], M = [];
    this.domElement = e, this.debug = { checkShaderErrors: !0, onShaderError: null }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Qe, this.toneMapping = In, this.toneMappingExposure = 1;
    let b = this, V = !1, S = 0, w = 0, C = null, E = -1, q = null, R = new Zt(), F = new Zt(), z = null, H = new lt(0), G = 0, W = e.width, J = e.height, P = 1, ot = null, ct = null, qt = new Zt(0, 0, W, J), It = new Zt(0, 0, W, J), ie = !1, Z = new Zo(), N = !1, tt = !1, j = new vt(), bt = new vt(), xt = new T(), wt = new Zt(), Ot = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 }, Wt = !1;
    function ye() {
      return C === null ? P : 1;
    }
    let I = i;
    function Le(v, U) {
      return e.getContext(v, U);
    }
    try {
      let v = { alpha: !0, depth: n, stencil: s, antialias: r, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: d };
      if ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${ec}`), e.addEventListener("webglcontextlost", $, !1), e.addEventListener("webglcontextrestored", mt, !1), e.addEventListener("webglcontextcreationerror", At, !1), I === null) {
        let U = "webgl2";
        if (I = Le(U, v), I === null) throw Le(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (v) {
      throw console.error("THREE.WebGLRenderer: " + v.message), v;
    }
    let Ht, he, Nt, Re, zt, k, y, Q, _, et, X, Ut, ut, Et, Ae, st, Vt, Pt, Yt, yt, de, ee, ve, D;
    function dt() {
      Ht = new u0(I), Ht.init(), ee = new Xx(I, Ht), he = new o0(I, Ht, t, ee), Nt = new jx(I, Ht), he.reverseDepthBuffer && u && Nt.buffers.depth.setReversed(!0), Re = new p0(I), zt = new Ix(), k = new Zx(I, Ht, Nt, zt, he, ee, Re), y = new l0(b), Q = new d0(b), _ = new Ep(I), ve = new s0(I, _), et = new A0(I, _, Re, ve), X = new g0(I, et, _, Re), Yt = new m0(I, he, k), st = new r0(zt), Ut = new Bx(b, y, Q, Ht, he, ve, st), ut = new ab(b, zt), Et = new Ux(), Ae = new Qx(Ht), Pt = new n0(b, y, Q, Nt, X, A, l), Vt = new Kx(b, X, he), D = new ob(I, Re, he, Nt), yt = new a0(I, Ht, Re), de = new f0(I, Ht, Re), Re.programs = Ut.programs, b.capabilities = he, b.extensions = Ht, b.properties = zt, b.renderLists = Et, b.shadowMap = Vt, b.state = Nt, b.info = Re;
    }
    dt();
    let K = new nb(b, I);
    this.xr = K, this.getContext = function() {
      return I;
    }, this.getContextAttributes = function() {
      return I.getContextAttributes();
    }, this.forceContextLoss = function() {
      let v = Ht.get("WEBGL_lose_context");
      v && v.loseContext();
    }, this.forceContextRestore = function() {
      let v = Ht.get("WEBGL_lose_context");
      v && v.restoreContext();
    }, this.getPixelRatio = function() {
      return P;
    }, this.setPixelRatio = function(v) {
      v !== void 0 && (P = v, this.setSize(W, J, !1));
    }, this.getSize = function(v) {
      return v.set(W, J);
    }, this.setSize = function(v, U, O = !0) {
      if (K.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      W = v, J = U, e.width = Math.floor(v * P), e.height = Math.floor(U * P), O === !0 && (e.style.width = v + "px", e.style.height = U + "px"), this.setViewport(0, 0, v, U);
    }, this.getDrawingBufferSize = function(v) {
      return v.set(W * P, J * P).floor();
    }, this.setDrawingBufferSize = function(v, U, O) {
      W = v, J = U, P = O, e.width = Math.floor(v * O), e.height = Math.floor(U * O), this.setViewport(0, 0, v, U);
    }, this.getCurrentViewport = function(v) {
      return v.copy(R);
    }, this.getViewport = function(v) {
      return v.copy(qt);
    }, this.setViewport = function(v, U, O, Y) {
      v.isVector4 ? qt.set(v.x, v.y, v.z, v.w) : qt.set(v, U, O, Y), Nt.viewport(R.copy(qt).multiplyScalar(P).round());
    }, this.getScissor = function(v) {
      return v.copy(It);
    }, this.setScissor = function(v, U, O, Y) {
      v.isVector4 ? It.set(v.x, v.y, v.z, v.w) : It.set(v, U, O, Y), Nt.scissor(F.copy(It).multiplyScalar(P).round());
    }, this.getScissorTest = function() {
      return ie;
    }, this.setScissorTest = function(v) {
      Nt.setScissorTest(ie = v);
    }, this.setOpaqueSort = function(v) {
      ot = v;
    }, this.setTransparentSort = function(v) {
      ct = v;
    }, this.getClearColor = function(v) {
      return v.copy(Pt.getClearColor());
    }, this.setClearColor = function() {
      Pt.setClearColor.apply(Pt, arguments);
    }, this.getClearAlpha = function() {
      return Pt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Pt.setClearAlpha.apply(Pt, arguments);
    }, this.clear = function(v = !0, U = !0, O = !0) {
      let Y = 0;
      if (v) {
        let L = !1;
        if (C !== null) {
          let at = C.texture.format;
          L = at === hc || at === cc || at === lc;
        }
        if (L) {
          let at = C.texture.type, ft = at === gn || at === Jn || at === va || at === Qs || at === ac || at === oc, kt = Pt.getClearColor(), Rt = Pt.getClearAlpha(), Kt = kt.r, $t = kt.g, Bt = kt.b;
          ft ? (p[0] = Kt, p[1] = $t, p[2] = Bt, p[3] = Rt, I.clearBufferuiv(I.COLOR, 0, p)) : (g[0] = Kt, g[1] = $t, g[2] = Bt, g[3] = Rt, I.clearBufferiv(I.COLOR, 0, g));
        } else Y |= I.COLOR_BUFFER_BIT;
      }
      U && (Y |= I.DEPTH_BUFFER_BIT), O && (Y |= I.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), I.clear(Y);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", $, !1), e.removeEventListener("webglcontextrestored", mt, !1), e.removeEventListener("webglcontextcreationerror", At, !1), Et.dispose(), Ae.dispose(), zt.dispose(), y.dispose(), Q.dispose(), X.dispose(), ve.dispose(), D.dispose(), Ut.dispose(), K.dispose(), K.removeEventListener("sessionstart", Ic), K.removeEventListener("sessionend", Dc), Dn.stop();
    };
    function $(v) {
      v.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), V = !0;
    }
    function mt() {
      console.log("THREE.WebGLRenderer: Context Restored."), V = !1;
      let v = Re.autoReset, U = Vt.enabled, O = Vt.autoUpdate, Y = Vt.needsUpdate, L = Vt.type;
      dt(), Re.autoReset = v, Vt.enabled = U, Vt.autoUpdate = O, Vt.needsUpdate = Y, Vt.type = L;
    }
    function At(v) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", v.statusMessage);
    }
    function _t(v) {
      let U = v.target;
      U.removeEventListener("dispose", _t), Fe(U);
    }
    function Fe(v) {
      _e(v), zt.remove(v);
    }
    function _e(v) {
      let U = zt.get(v).programs;
      U !== void 0 && (U.forEach(function(O) {
        Ut.releaseProgram(O);
      }), v.isShaderMaterial && Ut.releaseShaderCache(v));
    }
    this.renderBufferDirect = function(v, U, O, Y, L, at) {
      U === null && (U = Ot);
      let ft = L.isMesh && L.matrixWorld.determinant() < 0, kt = bA(v, U, O, Y, L);
      Nt.setMaterial(Y, ft);
      let Rt = O.index, Kt = 1;
      if (Y.wireframe === !0) {
        if (Rt = et.getWireframeAttribute(O), Rt === void 0) return;
        Kt = 2;
      }
      let $t = O.drawRange, Bt = O.attributes.position, fe = $t.start * Kt, Te = ($t.start + $t.count) * Kt;
      at !== null && (fe = Math.max(fe, at.start * Kt), Te = Math.min(Te, (at.start + at.count) * Kt)), Rt !== null ? (fe = Math.max(fe, 0), Te = Math.min(Te, Rt.count)) : Bt != null && (fe = Math.max(fe, 0), Te = Math.min(Te, Bt.count));
      let Be = Te - fe;
      if (Be < 0 || Be === 1 / 0) return;
      ve.setup(L, Y, kt, O, Rt);
      let ci, ge = yt;
      if (Rt !== null && (ci = _.get(Rt), ge = de, ge.setIndex(ci)), L.isMesh) Y.wireframe === !0 ? (Nt.setLineWidth(Y.wireframeLinewidth * ye()), ge.setMode(I.LINES)) : ge.setMode(I.TRIANGLES);
      else if (L.isLine) {
        let Lt = Y.linewidth;
        Lt === void 0 && (Lt = 1), Nt.setLineWidth(Lt * ye()), L.isLineSegments ? ge.setMode(I.LINES) : L.isLineLoop ? ge.setMode(I.LINE_LOOP) : ge.setMode(I.LINE_STRIP);
      } else L.isPoints ? ge.setMode(I.POINTS) : L.isSprite && ge.setMode(I.TRIANGLES);
      if (L.isBatchedMesh) if (L._multiDrawInstances !== null) ge.renderMultiDrawInstances(L._multiDrawStarts, L._multiDrawCounts, L._multiDrawCount, L._multiDrawInstances);
      else if (Ht.get("WEBGL_multi_draw")) ge.renderMultiDraw(L._multiDrawStarts, L._multiDrawCounts, L._multiDrawCount);
      else {
        let Lt = L._multiDrawStarts, tn = L._multiDrawCounts, xe = L._multiDrawCount, Ii = Rt ? _.get(Rt).bytesPerElement : 1, es = zt.get(Y).currentProgram.getUniforms();
        for (let pi = 0; pi < xe; pi++) es.setValue(I, "_gl_DrawID", pi), ge.render(Lt[pi] / Ii, tn[pi]);
      }
      else if (L.isInstancedMesh) ge.renderInstances(fe, Be, L.count);
      else if (O.isInstancedBufferGeometry) {
        let Lt = O._maxInstanceCount !== void 0 ? O._maxInstanceCount : 1 / 0, tn = Math.min(O.instanceCount, Lt);
        ge.renderInstances(fe, Be, tn);
      } else ge.render(fe, Be);
    };
    function Me(v, U, O) {
      v.transparent === !0 && v.side === oi && v.forceSinglePass === !1 ? (v.side = Ye, v.needsUpdate = !0, Fa(v, U, O), v.side = mn, v.needsUpdate = !0, Fa(v, U, O), v.side = oi) : Fa(v, U, O);
    }
    this.compile = function(v, U, O = null) {
      O === null && (O = v), f = Ae.get(O), f.init(U), M.push(f), O.traverseVisible(function(L) {
        L.isLight && L.layers.test(U.layers) && (f.pushLight(L), L.castShadow && f.pushShadow(L));
      }), v !== O && v.traverseVisible(function(L) {
        L.isLight && L.layers.test(U.layers) && (f.pushLight(L), L.castShadow && f.pushShadow(L));
      }), f.setupLights();
      let Y = /* @__PURE__ */ new Set();
      return v.traverse(function(L) {
        if (!(L.isMesh || L.isPoints || L.isLine || L.isSprite)) return;
        let at = L.material;
        if (at) if (Array.isArray(at)) for (let ft = 0; ft < at.length; ft++) {
          let kt = at[ft];
          Me(kt, O, L), Y.add(kt);
        }
        else Me(at, O, L), Y.add(at);
      }), M.pop(), f = null, Y;
    }, this.compileAsync = function(v, U, O = null) {
      let Y = this.compile(v, U, O);
      return new Promise((L) => {
        function at() {
          if (Y.forEach(function(ft) {
            zt.get(ft).currentProgram.isReady() && Y.delete(ft);
          }), Y.size === 0) {
            L(v);
            return;
          }
          setTimeout(at, 10);
        }
        Ht.get("KHR_parallel_shader_compile") !== null ? at() : setTimeout(at, 10);
      });
    };
    let Bi = null;
    function $i(v) {
      Bi && Bi(v);
    }
    function Ic() {
      Dn.stop();
    }
    function Dc() {
      Dn.start();
    }
    let Dn = new Bu();
    Dn.setAnimationLoop($i), typeof self < "u" && Dn.setContext(self), this.setAnimationLoop = function(v) {
      Bi = v, K.setAnimationLoop(v), v === null ? Dn.stop() : Dn.start();
    }, K.addEventListener("sessionstart", Ic), K.addEventListener("sessionend", Dc), this.render = function(v, U) {
      if (U !== void 0 && U.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (V === !0) return;
      if (v.matrixWorldAutoUpdate === !0 && v.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === !0 && U.updateMatrixWorld(), K.enabled === !0 && K.isPresenting === !0 && (K.cameraAutoUpdate === !0 && K.updateCamera(U), U = K.getCamera()), v.isScene === !0 && v.onBeforeRender(b, v, U, C), f = Ae.get(v, M.length), f.init(U), M.push(f), bt.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), Z.setFromProjectionMatrix(bt), tt = this.localClippingEnabled, N = st.init(this.clippingPlanes, tt), m = Et.get(v, x.length), m.init(), x.push(m), K.enabled === !0 && K.isPresenting === !0) {
        let at = b.xr.getDepthSensingMesh();
        at !== null && er(at, U, -1 / 0, b.sortObjects);
      }
      er(v, U, 0, b.sortObjects), m.finish(), b.sortObjects === !0 && m.sort(ot, ct), Wt = K.enabled === !1 || K.isPresenting === !1 || K.hasDepthSensing() === !1, Wt && Pt.addToRenderList(m, v), this.info.render.frame++, N === !0 && st.beginShadows();
      let O = f.state.shadowsArray;
      Vt.render(O, v, U), N === !0 && st.endShadows(), this.info.autoReset === !0 && this.info.reset();
      let Y = m.opaque, L = m.transmissive;
      if (f.setupLights(), U.isArrayCamera) {
        let at = U.cameras;
        if (L.length > 0) for (let ft = 0, kt = at.length; ft < kt; ft++) {
          let Rt = at[ft];
          Lc(Y, L, v, Rt);
        }
        Wt && Pt.render(v);
        for (let ft = 0, kt = at.length; ft < kt; ft++) {
          let Rt = at[ft];
          Uc(m, v, Rt, Rt.viewport);
        }
      } else L.length > 0 && Lc(Y, L, v, U), Wt && Pt.render(v), Uc(m, v, U);
      C !== null && (k.updateMultisampleRenderTarget(C), k.updateRenderTargetMipmap(C)), v.isScene === !0 && v.onAfterRender(b, v, U), ve.resetDefaultState(), E = -1, q = null, M.pop(), M.length > 0 ? (f = M[M.length - 1], N === !0 && st.setGlobalState(b.clippingPlanes, f.state.camera)) : f = null, x.pop(), x.length > 0 ? m = x[x.length - 1] : m = null;
    };
    function er(v, U, O, Y) {
      if (v.visible === !1) return;
      if (v.layers.test(U.layers)) {
        if (v.isGroup) O = v.renderOrder;
        else if (v.isLOD) v.autoUpdate === !0 && v.update(U);
        else if (v.isLight) f.pushLight(v), v.castShadow && f.pushShadow(v);
        else if (v.isSprite) {
          if (!v.frustumCulled || Z.intersectsSprite(v)) {
            Y && wt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(bt);
            let ft = X.update(v), kt = v.material;
            kt.visible && m.push(v, ft, kt, O, wt.z, null);
          }
        } else if ((v.isMesh || v.isLine || v.isPoints) && (!v.frustumCulled || Z.intersectsObject(v))) {
          let ft = X.update(v), kt = v.material;
          if (Y && (v.boundingSphere !== void 0 ? (v.boundingSphere === null && v.computeBoundingSphere(), wt.copy(v.boundingSphere.center)) : (ft.boundingSphere === null && ft.computeBoundingSphere(), wt.copy(ft.boundingSphere.center)), wt.applyMatrix4(v.matrixWorld).applyMatrix4(bt)), Array.isArray(kt)) {
            let Rt = ft.groups;
            for (let Kt = 0, $t = Rt.length; Kt < $t; Kt++) {
              let Bt = Rt[Kt], fe = kt[Bt.materialIndex];
              fe && fe.visible && m.push(v, ft, fe, O, wt.z, Bt);
            }
          } else kt.visible && m.push(v, ft, kt, O, wt.z, null);
        }
      }
      let at = v.children;
      for (let ft = 0, kt = at.length; ft < kt; ft++) er(at[ft], U, O, Y);
    }
    function Uc(v, U, O, Y) {
      let L = v.opaque, at = v.transmissive, ft = v.transparent;
      f.setupLightsView(O), N === !0 && st.setGlobalState(b.clippingPlanes, O), Y && Nt.viewport(R.copy(Y)), L.length > 0 && La(L, U, O), at.length > 0 && La(at, U, O), ft.length > 0 && La(ft, U, O), Nt.buffers.depth.setTest(!0), Nt.buffers.depth.setMask(!0), Nt.buffers.color.setMask(!0), Nt.setPolygonOffset(!1);
    }
    function Lc(v, U, O, Y) {
      if ((O.isScene === !0 ? O.overrideMaterial : null) !== null) return;
      f.state.transmissionRenderTarget[Y.id] === void 0 && (f.state.transmissionRenderTarget[Y.id] = new Zn(1, 1, { generateMipmaps: !0, type: Ht.has("EXT_color_buffer_half_float") || Ht.has("EXT_color_buffer_float") ? Ba : gn, minFilter: un, samples: 4, stencilBuffer: s, resolveDepthBuffer: !1, resolveStencilBuffer: !1, colorSpace: le.workingColorSpace }));
      let at = f.state.transmissionRenderTarget[Y.id], ft = Y.viewport || R;
      at.setSize(ft.z, ft.w);
      let kt = b.getRenderTarget();
      b.setRenderTarget(at), b.getClearColor(H), G = b.getClearAlpha(), G < 1 && b.setClearColor(16777215, 0.5), b.clear(), Wt && Pt.render(O);
      let Rt = b.toneMapping;
      b.toneMapping = In;
      let Kt = Y.viewport;
      if (Y.viewport !== void 0 && (Y.viewport = void 0), f.setupLightsView(Y), N === !0 && st.setGlobalState(b.clippingPlanes, Y), La(v, O, Y), k.updateMultisampleRenderTarget(at), k.updateRenderTargetMipmap(at), Ht.has("WEBGL_multisampled_render_to_texture") === !1) {
        let $t = !1;
        for (let Bt = 0, fe = U.length; Bt < fe; Bt++) {
          let Te = U[Bt], Be = Te.object, ci = Te.geometry, ge = Te.material, Lt = Te.group;
          if (ge.side === oi && Be.layers.test(Y.layers)) {
            let tn = ge.side;
            ge.side = Ye, ge.needsUpdate = !0, Fc(Be, O, Y, ci, ge, Lt), ge.side = tn, ge.needsUpdate = !0, $t = !0;
          }
        }
        $t === !0 && (k.updateMultisampleRenderTarget(at), k.updateRenderTargetMipmap(at));
      }
      b.setRenderTarget(kt), b.setClearColor(H, G), Kt !== void 0 && (Y.viewport = Kt), b.toneMapping = Rt;
    }
    function La(v, U, O) {
      let Y = U.isScene === !0 ? U.overrideMaterial : null;
      for (let L = 0, at = v.length; L < at; L++) {
        let ft = v[L], kt = ft.object, Rt = ft.geometry, Kt = Y === null ? ft.material : Y, $t = ft.group;
        kt.layers.test(O.layers) && Fc(kt, U, O, Rt, Kt, $t);
      }
    }
    function Fc(v, U, O, Y, L, at) {
      v.onBeforeRender(b, U, O, Y, L, at), v.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse, v.matrixWorld), v.normalMatrix.getNormalMatrix(v.modelViewMatrix), L.onBeforeRender(b, U, O, Y, v, at), L.transparent === !0 && L.side === oi && L.forceSinglePass === !1 ? (L.side = Ye, L.needsUpdate = !0, b.renderBufferDirect(O, U, Y, L, v, at), L.side = mn, L.needsUpdate = !0, b.renderBufferDirect(O, U, Y, L, v, at), L.side = oi) : b.renderBufferDirect(O, U, Y, L, v, at), v.onAfterRender(b, U, O, Y, L, at);
    }
    function Fa(v, U, O) {
      U.isScene !== !0 && (U = Ot);
      let Y = zt.get(v), L = f.state.lights, at = f.state.shadowsArray, ft = L.state.version, kt = Ut.getParameters(v, L.state, at, U, O), Rt = Ut.getProgramCacheKey(kt), Kt = Y.programs;
      Y.environment = v.isMeshStandardMaterial ? U.environment : null, Y.fog = U.fog, Y.envMap = (v.isMeshStandardMaterial ? Q : y).get(v.envMap || Y.environment), Y.envMapRotation = Y.environment !== null && v.envMap === null ? U.environmentRotation : v.envMapRotation, Kt === void 0 && (v.addEventListener("dispose", _t), Kt = /* @__PURE__ */ new Map(), Y.programs = Kt);
      let $t = Kt.get(Rt);
      if ($t !== void 0) {
        if (Y.currentProgram === $t && Y.lightsStateVersion === ft) return Nc(v, kt), $t;
      } else kt.uniforms = Ut.getUniforms(v), v.onBeforeCompile(kt, b), $t = Ut.acquireProgram(kt, Rt), Kt.set(Rt, $t), Y.uniforms = kt.uniforms;
      let Bt = Y.uniforms;
      return (!v.isShaderMaterial && !v.isRawShaderMaterial || v.clipping === !0) && (Bt.clippingPlanes = st.uniform), Nc(v, kt), Y.needsLights = qA(v), Y.lightsStateVersion = ft, Y.needsLights && (Bt.ambientLightColor.value = L.state.ambient, Bt.lightProbe.value = L.state.probe, Bt.directionalLights.value = L.state.directional, Bt.directionalLightShadows.value = L.state.directionalShadow, Bt.spotLights.value = L.state.spot, Bt.spotLightShadows.value = L.state.spotShadow, Bt.rectAreaLights.value = L.state.rectArea, Bt.ltc_1.value = L.state.rectAreaLTC1, Bt.ltc_2.value = L.state.rectAreaLTC2, Bt.pointLights.value = L.state.point, Bt.pointLightShadows.value = L.state.pointShadow, Bt.hemisphereLights.value = L.state.hemi, Bt.directionalShadowMap.value = L.state.directionalShadowMap, Bt.directionalShadowMatrix.value = L.state.directionalShadowMatrix, Bt.spotShadowMap.value = L.state.spotShadowMap, Bt.spotLightMatrix.value = L.state.spotLightMatrix, Bt.spotLightMap.value = L.state.spotLightMap, Bt.pointShadowMap.value = L.state.pointShadowMap, Bt.pointShadowMatrix.value = L.state.pointShadowMatrix), Y.currentProgram = $t, Y.uniformsList = null, $t;
    }
    function zc(v) {
      if (v.uniformsList === null) {
        let U = v.currentProgram.getUniforms();
        v.uniformsList = Do.seqWithValue(U.seq, v.uniforms);
      }
      return v.uniformsList;
    }
    function Nc(v, U) {
      let O = zt.get(v);
      O.outputColorSpace = U.outputColorSpace, O.batching = U.batching, O.batchingColor = U.batchingColor, O.instancing = U.instancing, O.instancingColor = U.instancingColor, O.instancingMorph = U.instancingMorph, O.skinning = U.skinning, O.morphTargets = U.morphTargets, O.morphNormals = U.morphNormals, O.morphColors = U.morphColors, O.morphTargetsCount = U.morphTargetsCount, O.numClippingPlanes = U.numClippingPlanes, O.numIntersection = U.numClipIntersection, O.vertexAlphas = U.vertexAlphas, O.vertexTangents = U.vertexTangents, O.toneMapping = U.toneMapping;
    }
    function bA(v, U, O, Y, L) {
      U.isScene !== !0 && (U = Ot), k.resetTextureUnits();
      let at = U.fog, ft = Y.isMeshStandardMaterial ? U.environment : null, kt = C === null ? b.outputColorSpace : C.isXRRenderTarget === !0 ? C.texture.colorSpace : li, Rt = (Y.isMeshStandardMaterial ? Q : y).get(Y.envMap || ft), Kt = Y.vertexColors === !0 && !!O.attributes.color && O.attributes.color.itemSize === 4, $t = !!O.attributes.tangent && (!!Y.normalMap || Y.anisotropy > 0), Bt = !!O.morphAttributes.position, fe = !!O.morphAttributes.normal, Te = !!O.morphAttributes.color, Be = In;
      Y.toneMapped && (C === null || C.isXRRenderTarget === !0) && (Be = b.toneMapping);
      let ci = O.morphAttributes.position || O.morphAttributes.normal || O.morphAttributes.color, ge = ci !== void 0 ? ci.length : 0, Lt = zt.get(Y), tn = f.state.lights;
      if (N === !0 && (tt === !0 || v !== q)) {
        let Ei = v === q && Y.id === E;
        st.setState(Y, v, Ei);
      }
      let xe = !1;
      Y.version === Lt.__version ? (Lt.needsLights && Lt.lightsStateVersion !== tn.state.version || Lt.outputColorSpace !== kt || L.isBatchedMesh && Lt.batching === !1 || !L.isBatchedMesh && Lt.batching === !0 || L.isBatchedMesh && Lt.batchingColor === !0 && L.colorTexture === null || L.isBatchedMesh && Lt.batchingColor === !1 && L.colorTexture !== null || L.isInstancedMesh && Lt.instancing === !1 || !L.isInstancedMesh && Lt.instancing === !0 || L.isSkinnedMesh && Lt.skinning === !1 || !L.isSkinnedMesh && Lt.skinning === !0 || L.isInstancedMesh && Lt.instancingColor === !0 && L.instanceColor === null || L.isInstancedMesh && Lt.instancingColor === !1 && L.instanceColor !== null || L.isInstancedMesh && Lt.instancingMorph === !0 && L.morphTexture === null || L.isInstancedMesh && Lt.instancingMorph === !1 && L.morphTexture !== null || Lt.envMap !== Rt || Y.fog === !0 && Lt.fog !== at || Lt.numClippingPlanes !== void 0 && (Lt.numClippingPlanes !== st.numPlanes || Lt.numIntersection !== st.numIntersection) || Lt.vertexAlphas !== Kt || Lt.vertexTangents !== $t || Lt.morphTargets !== Bt || Lt.morphNormals !== fe || Lt.morphColors !== Te || Lt.toneMapping !== Be || Lt.morphTargetsCount !== ge) && (xe = !0) : (xe = !0, Lt.__version = Y.version);
      let Ii = Lt.currentProgram;
      xe === !0 && (Ii = Fa(Y, U, L));
      let es = !1, pi = !1, na = !1, Ie = Ii.getUniforms(), Wi = Lt.uniforms;
      if (Nt.useProgram(Ii.program) && (es = !0, pi = !0, na = !0), Y.id !== E && (E = Y.id, pi = !0), es || q !== v) {
        Nt.buffers.depth.getReversed() ? (j.copy(v.projectionMatrix), Xf(j), _f(j), Ie.setValue(I, "projectionMatrix", j)) : Ie.setValue(I, "projectionMatrix", v.projectionMatrix), Ie.setValue(I, "viewMatrix", v.matrixWorldInverse);
        let bn = Ie.map.cameraPosition;
        bn !== void 0 && bn.setValue(I, xt.setFromMatrixPosition(v.matrixWorld)), he.logarithmicDepthBuffer && Ie.setValue(I, "logDepthBufFC", 2 / (Math.log(v.far + 1) / Math.LN2)), (Y.isMeshPhongMaterial || Y.isMeshToonMaterial || Y.isMeshLambertMaterial || Y.isMeshBasicMaterial || Y.isMeshStandardMaterial || Y.isShaderMaterial) && Ie.setValue(I, "isOrthographic", v.isOrthographicCamera === !0), q !== v && (q = v, pi = !0, na = !0);
      }
      if (L.isSkinnedMesh) {
        Ie.setOptional(I, L, "bindMatrix"), Ie.setOptional(I, L, "bindMatrixInverse");
        let Ei = L.skeleton;
        Ei && (Ei.boneTexture === null && Ei.computeBoneTexture(), Ie.setValue(I, "boneTexture", Ei.boneTexture, k));
      }
      L.isBatchedMesh && (Ie.setOptional(I, L, "batchingTexture"), Ie.setValue(I, "batchingTexture", L._matricesTexture, k), Ie.setOptional(I, L, "batchingIdTexture"), Ie.setValue(I, "batchingIdTexture", L._indirectTexture, k), Ie.setOptional(I, L, "batchingColorTexture"), L._colorsTexture !== null && Ie.setValue(I, "batchingColorTexture", L._colorsTexture, k));
      let sa = O.morphAttributes;
      if ((sa.position !== void 0 || sa.normal !== void 0 || sa.color !== void 0) && Yt.update(L, O, Ii), (pi || Lt.receiveShadow !== L.receiveShadow) && (Lt.receiveShadow = L.receiveShadow, Ie.setValue(I, "receiveShadow", L.receiveShadow)), Y.isMeshGouraudMaterial && Y.envMap !== null && (Wi.envMap.value = Rt, Wi.flipEnvMap.value = Rt.isCubeTexture && Rt.isRenderTargetTexture === !1 ? -1 : 1), Y.isMeshStandardMaterial && Y.envMap === null && U.environment !== null && (Wi.envMapIntensity.value = U.environmentIntensity), pi && (Ie.setValue(I, "toneMappingExposure", b.toneMappingExposure), Lt.needsLights && MA(Wi, na), at && Y.fog === !0 && ut.refreshFogUniforms(Wi, at), ut.refreshMaterialUniforms(Wi, Y, P, J, f.state.transmissionRenderTarget[v.id]), Do.upload(I, zc(Lt), Wi, k)), Y.isShaderMaterial && Y.uniformsNeedUpdate === !0 && (Do.upload(I, zc(Lt), Wi, k), Y.uniformsNeedUpdate = !1), Y.isSpriteMaterial && Ie.setValue(I, "center", L.center), Ie.setValue(I, "modelViewMatrix", L.modelViewMatrix), Ie.setValue(I, "normalMatrix", L.normalMatrix), Ie.setValue(I, "modelMatrix", L.matrixWorld), Y.isShaderMaterial || Y.isRawShaderMaterial) {
        let Ei = Y.uniformsGroups;
        for (let bn = 0, Mn = Ei.length; bn < Mn; bn++) {
          let Pc = Ei[bn];
          D.update(Pc, Ii), D.bind(Pc, Ii);
        }
      }
      return Ii;
    }
    function MA(v, U) {
      v.ambientLightColor.needsUpdate = U, v.lightProbe.needsUpdate = U, v.directionalLights.needsUpdate = U, v.directionalLightShadows.needsUpdate = U, v.pointLights.needsUpdate = U, v.pointLightShadows.needsUpdate = U, v.spotLights.needsUpdate = U, v.spotLightShadows.needsUpdate = U, v.rectAreaLights.needsUpdate = U, v.hemisphereLights.needsUpdate = U;
    }
    function qA(v) {
      return v.isMeshLambertMaterial || v.isMeshToonMaterial || v.isMeshPhongMaterial || v.isMeshStandardMaterial || v.isShadowMaterial || v.isShaderMaterial && v.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return S;
    }, this.getActiveMipmapLevel = function() {
      return w;
    }, this.getRenderTarget = function() {
      return C;
    }, this.setRenderTargetTextures = function(v, U, O) {
      zt.get(v.texture).__webglTexture = U, zt.get(v.depthTexture).__webglTexture = O;
      let Y = zt.get(v);
      Y.__hasExternalTextures = !0, Y.__autoAllocateDepthBuffer = O === void 0, Y.__autoAllocateDepthBuffer || Ht.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), Y.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(v, U) {
      let O = zt.get(v);
      O.__webglFramebuffer = U, O.__useDefaultFramebuffer = U === void 0;
    }, this.setRenderTarget = function(v, U = 0, O = 0) {
      C = v, S = U, w = O;
      let Y = !0, L = null, at = !1, ft = !1;
      if (v) {
        let Rt = zt.get(v);
        if (Rt.__useDefaultFramebuffer !== void 0) Nt.bindFramebuffer(I.FRAMEBUFFER, null), Y = !1;
        else if (Rt.__webglFramebuffer === void 0) k.setupRenderTarget(v);
        else if (Rt.__hasExternalTextures) k.rebindTextures(v, zt.get(v.texture).__webglTexture, zt.get(v.depthTexture).__webglTexture);
        else if (v.depthBuffer) {
          let Bt = v.depthTexture;
          if (Rt.__boundDepthTexture !== Bt) {
            if (Bt !== null && zt.has(Bt) && (v.width !== Bt.image.width || v.height !== Bt.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            k.setupDepthRenderbuffer(v);
          }
        }
        let Kt = v.texture;
        (Kt.isData3DTexture || Kt.isDataArrayTexture || Kt.isCompressedArrayTexture) && (ft = !0);
        let $t = zt.get(v).__webglFramebuffer;
        v.isWebGLCubeRenderTarget ? (Array.isArray($t[U]) ? L = $t[U][O] : L = $t[U], at = !0) : v.samples > 0 && k.useMultisampledRTT(v) === !1 ? L = zt.get(v).__webglMultisampledFramebuffer : Array.isArray($t) ? L = $t[O] : L = $t, R.copy(v.viewport), F.copy(v.scissor), z = v.scissorTest;
      } else R.copy(qt).multiplyScalar(P).floor(), F.copy(It).multiplyScalar(P).floor(), z = ie;
      if (Nt.bindFramebuffer(I.FRAMEBUFFER, L) && Y && Nt.drawBuffers(v, L), Nt.viewport(R), Nt.scissor(F), Nt.setScissorTest(z), at) {
        let Rt = zt.get(v.texture);
        I.framebufferTexture2D(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_CUBE_MAP_POSITIVE_X + U, Rt.__webglTexture, O);
      } else if (ft) {
        let Rt = zt.get(v.texture), Kt = U || 0;
        I.framebufferTextureLayer(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, Rt.__webglTexture, O || 0, Kt);
      }
      E = -1;
    }, this.readRenderTargetPixels = function(v, U, O, Y, L, at, ft) {
      if (!(v && v.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let kt = zt.get(v).__webglFramebuffer;
      if (v.isWebGLCubeRenderTarget && ft !== void 0 && (kt = kt[ft]), kt) {
        Nt.bindFramebuffer(I.FRAMEBUFFER, kt);
        try {
          let Rt = v.texture, Kt = Rt.format, $t = Rt.type;
          if (!he.textureFormatReadable(Kt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!he.textureTypeReadable($t)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= v.width - Y && O >= 0 && O <= v.height - L && I.readPixels(U, O, Y, L, ee.convert(Kt), ee.convert($t), at);
        } finally {
          let Rt = C !== null ? zt.get(C).__webglFramebuffer : null;
          Nt.bindFramebuffer(I.FRAMEBUFFER, Rt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(v, U, O, Y, L, at, ft) {
      if (!(v && v.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let kt = zt.get(v).__webglFramebuffer;
      if (v.isWebGLCubeRenderTarget && ft !== void 0 && (kt = kt[ft]), kt) {
        let Rt = v.texture, Kt = Rt.format, $t = Rt.type;
        if (!he.textureFormatReadable(Kt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!he.textureTypeReadable($t)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (U >= 0 && U <= v.width - Y && O >= 0 && O <= v.height - L) {
          Nt.bindFramebuffer(I.FRAMEBUFFER, kt);
          let Bt = I.createBuffer();
          I.bindBuffer(I.PIXEL_PACK_BUFFER, Bt), I.bufferData(I.PIXEL_PACK_BUFFER, at.byteLength, I.STREAM_READ), I.readPixels(U, O, Y, L, ee.convert(Kt), ee.convert($t), 0);
          let fe = C !== null ? zt.get(C).__webglFramebuffer : null;
          Nt.bindFramebuffer(I.FRAMEBUFFER, fe);
          let Te = I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return I.flush(), await Zf(I, Te, 4), I.bindBuffer(I.PIXEL_PACK_BUFFER, Bt), I.getBufferSubData(I.PIXEL_PACK_BUFFER, 0, at), I.deleteBuffer(Bt), I.deleteSync(Te), at;
        } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(v, U = null, O = 0) {
      v.isTexture !== !0 && (ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."), U = arguments[0] || null, v = arguments[1]);
      let Y = Math.pow(2, -O), L = Math.floor(v.image.width * Y), at = Math.floor(v.image.height * Y), ft = U !== null ? U.x : 0, kt = U !== null ? U.y : 0;
      k.setTexture2D(v, 0), I.copyTexSubImage2D(I.TEXTURE_2D, O, 0, 0, ft, kt, L, at), Nt.unbindTexture();
    }, this.copyTextureToTexture = function(v, U, O = null, Y = null, L = 0) {
      v.isTexture !== !0 && (ga("WebGLRenderer: copyTextureToTexture function signature has changed."), Y = arguments[0] || null, v = arguments[1], U = arguments[2], L = arguments[3] || 0, O = null);
      let at, ft, kt, Rt, Kt, $t, Bt, fe, Te, Be = v.isCompressedTexture ? v.mipmaps[L] : v.image;
      O !== null ? (at = O.max.x - O.min.x, ft = O.max.y - O.min.y, kt = O.isBox3 ? O.max.z - O.min.z : 1, Rt = O.min.x, Kt = O.min.y, $t = O.isBox3 ? O.min.z : 0) : (at = Be.width, ft = Be.height, kt = Be.depth || 1, Rt = 0, Kt = 0, $t = 0), Y !== null ? (Bt = Y.x, fe = Y.y, Te = Y.z) : (Bt = 0, fe = 0, Te = 0);
      let ci = ee.convert(U.format), ge = ee.convert(U.type), Lt;
      U.isData3DTexture ? (k.setTexture3D(U, 0), Lt = I.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (k.setTexture2DArray(U, 0), Lt = I.TEXTURE_2D_ARRAY) : (k.setTexture2D(U, 0), Lt = I.TEXTURE_2D), I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL, U.flipY), I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), I.pixelStorei(I.UNPACK_ALIGNMENT, U.unpackAlignment);
      let tn = I.getParameter(I.UNPACK_ROW_LENGTH), xe = I.getParameter(I.UNPACK_IMAGE_HEIGHT), Ii = I.getParameter(I.UNPACK_SKIP_PIXELS), es = I.getParameter(I.UNPACK_SKIP_ROWS), pi = I.getParameter(I.UNPACK_SKIP_IMAGES);
      I.pixelStorei(I.UNPACK_ROW_LENGTH, Be.width), I.pixelStorei(I.UNPACK_IMAGE_HEIGHT, Be.height), I.pixelStorei(I.UNPACK_SKIP_PIXELS, Rt), I.pixelStorei(I.UNPACK_SKIP_ROWS, Kt), I.pixelStorei(I.UNPACK_SKIP_IMAGES, $t);
      let na = v.isDataArrayTexture || v.isData3DTexture, Ie = U.isDataArrayTexture || U.isData3DTexture;
      if (v.isRenderTargetTexture || v.isDepthTexture) {
        let Wi = zt.get(v), sa = zt.get(U), Ei = zt.get(Wi.__renderTarget), bn = zt.get(sa.__renderTarget);
        Nt.bindFramebuffer(I.READ_FRAMEBUFFER, Ei.__webglFramebuffer), Nt.bindFramebuffer(I.DRAW_FRAMEBUFFER, bn.__webglFramebuffer);
        for (let Mn = 0; Mn < kt; Mn++) na && I.framebufferTextureLayer(I.READ_FRAMEBUFFER, I.COLOR_ATTACHMENT0, zt.get(v).__webglTexture, L, $t + Mn), v.isDepthTexture ? (Ie && I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER, I.COLOR_ATTACHMENT0, zt.get(U).__webglTexture, L, Te + Mn), I.blitFramebuffer(Rt, Kt, at, ft, Bt, fe, at, ft, I.DEPTH_BUFFER_BIT, I.NEAREST)) : Ie ? I.copyTexSubImage3D(Lt, L, Bt, fe, Te + Mn, Rt, Kt, at, ft) : I.copyTexSubImage2D(Lt, L, Bt, fe, Te + Mn, Rt, Kt, at, ft);
        Nt.bindFramebuffer(I.READ_FRAMEBUFFER, null), Nt.bindFramebuffer(I.DRAW_FRAMEBUFFER, null);
      } else Ie ? v.isDataTexture || v.isData3DTexture ? I.texSubImage3D(Lt, L, Bt, fe, Te, at, ft, kt, ci, ge, Be.data) : U.isCompressedArrayTexture ? I.compressedTexSubImage3D(Lt, L, Bt, fe, Te, at, ft, kt, ci, Be.data) : I.texSubImage3D(Lt, L, Bt, fe, Te, at, ft, kt, ci, ge, Be) : v.isDataTexture ? I.texSubImage2D(I.TEXTURE_2D, L, Bt, fe, at, ft, ci, ge, Be.data) : v.isCompressedTexture ? I.compressedTexSubImage2D(I.TEXTURE_2D, L, Bt, fe, Be.width, Be.height, ci, Be.data) : I.texSubImage2D(I.TEXTURE_2D, L, Bt, fe, at, ft, ci, ge, Be);
      I.pixelStorei(I.UNPACK_ROW_LENGTH, tn), I.pixelStorei(I.UNPACK_IMAGE_HEIGHT, xe), I.pixelStorei(I.UNPACK_SKIP_PIXELS, Ii), I.pixelStorei(I.UNPACK_SKIP_ROWS, es), I.pixelStorei(I.UNPACK_SKIP_IMAGES, pi), L === 0 && U.generateMipmaps && I.generateMipmap(Lt), Nt.unbindTexture();
    }, this.copyTextureToTexture3D = function(v, U, O = null, Y = null, L = 0) {
      return v.isTexture !== !0 && (ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."), O = arguments[0] || null, Y = arguments[1] || null, v = arguments[2], U = arguments[3], L = arguments[4] || 0), ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(v, U, O, Y, L);
    }, this.initRenderTarget = function(v) {
      zt.get(v).__webglFramebuffer === void 0 && k.setupRenderTarget(v);
    }, this.initTexture = function(v) {
      v.isCubeTexture ? k.setTextureCube(v, 0) : v.isData3DTexture ? k.setTexture3D(v, 0) : v.isDataArrayTexture || v.isCompressedArrayTexture ? k.setTexture2DArray(v, 0) : k.setTexture2D(v, 0), Nt.unbindTexture();
    }, this.resetState = function() {
      S = 0, w = 0, C = null, Nt.reset(), ve.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return An;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    let e = this.getContext();
    e.drawingBufferColorspace = le._getDrawingBufferColorSpace(t), e.unpackColorSpace = le._getUnpackColorSpace();
  }
}, xc = class _xc {
  constructor(t, e = 1, i = 1e3) {
    this.isFog = !0, this.name = "", this.color = new lt(t), this.near = e, this.far = i;
  }
  clone() {
    return new _xc(this.color, this.near, this.far);
  }
  toJSON() {
    return { type: "Fog", name: this.name, color: this.color.getHex(), near: this.near, far: this.far };
  }
}, lb = class extends Xt {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Ai(), this.environmentIntensity = 1, this.environmentRotation = new Ai(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}, cb = class {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = Nl, this.updateRanges = [], this.version = 0, this.uuid = Gi();
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this;
  }
  copyAt(t, e, i) {
    t *= this.stride, i *= e.stride;
    for (let n = 0, s = this.stride; n < s; n++) this.array[t + n] = e.array[i + n];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Gi()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    let e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), i = new this.constructor(e, this.stride);
    return i.setUsage(this.usage), i;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Gi()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride };
  }
}, ni = new T(), bc = class _bc {
  constructor(t, e, i, n = !1) {
    this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, this.offset = i, this.normalized = n;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(t) {
    this.data.needsUpdate = t;
  }
  applyMatrix4(t) {
    for (let e = 0, i = this.data.count; e < i; e++) ni.fromBufferAttribute(this, e), ni.applyMatrix4(t), this.setXYZ(e, ni.x, ni.y, ni.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, i = this.count; e < i; e++) ni.fromBufferAttribute(this, e), ni.applyNormalMatrix(t), this.setXYZ(e, ni.x, ni.y, ni.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, i = this.count; e < i; e++) ni.fromBufferAttribute(this, e), ni.transformDirection(t), this.setXYZ(e, ni.x, ni.y, ni.z);
    return this;
  }
  getComponent(t, e) {
    let i = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (i = Ni(i, this.array)), i;
  }
  setComponent(t, e, i) {
    return this.normalized && (i = qe(i, this.array)), this.data.array[t * this.data.stride + this.offset + e] = i, this;
  }
  setX(t, e) {
    return this.normalized && (e = qe(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = qe(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = qe(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = qe(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = Ni(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = Ni(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = Ni(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = Ni(e, this.array)), e;
  }
  setXY(t, e, i) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = qe(e, this.array), i = qe(i, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = i, this;
  }
  setXYZ(t, e, i, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = qe(e, this.array), i = qe(i, this.array), n = qe(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = i, this.data.array[t + 2] = n, this;
  }
  setXYZW(t, e, i, n, s) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = qe(e, this.array), i = qe(i, this.array), n = qe(n, this.array), s = qe(s, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = i, this.data.array[t + 2] = n, this.data.array[t + 3] = s, this;
  }
  clone(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      let e = [];
      for (let i = 0; i < this.count; i++) {
        let n = i * this.data.stride + this.offset;
        for (let s = 0; s < this.itemSize; s++) e.push(this.data.array[n + s]);
      }
      return new re(new this.array.constructor(e), this.itemSize, this.normalized);
    } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new _bc(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      let e = [];
      for (let i = 0; i < this.count; i++) {
        let n = i * this.data.stride + this.offset;
        for (let s = 0; s < this.itemSize; s++) e.push(this.data.array[n + s]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: e, normalized: this.normalized };
    } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), { isInterleavedBufferAttribute: !0, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
  }
}, Wh = new T(), Kh = new Zt(), Hh = new Zt(), hb = new T(), jh = new vt(), ro = new T(), Dr = new Ri(), Jh = new vt(), Ur = new Jo(), Mc = class extends Ft {
  constructor(t, e) {
    super(t, e), this.isSkinnedMesh = !0, this.type = "SkinnedMesh", this.bindMode = Zc, this.bindMatrix = new vt(), this.bindMatrixInverse = new vt(), this.boundingBox = null, this.boundingSphere = null;
  }
  computeBoundingBox() {
    let t = this.geometry;
    this.boundingBox === null && (this.boundingBox = new Ee()), this.boundingBox.makeEmpty();
    let e = t.getAttribute("position");
    for (let i = 0; i < e.count; i++) this.getVertexPosition(i, ro), this.boundingBox.expandByPoint(ro);
  }
  computeBoundingSphere() {
    let t = this.geometry;
    this.boundingSphere === null && (this.boundingSphere = new Ri()), this.boundingSphere.makeEmpty();
    let e = t.getAttribute("position");
    for (let i = 0; i < e.count; i++) this.getVertexPosition(i, ro), this.boundingSphere.expandByPoint(ro);
  }
  copy(t, e) {
    return super.copy(t, e), this.bindMode = t.bindMode, this.bindMatrix.copy(t.bindMatrix), this.bindMatrixInverse.copy(t.bindMatrixInverse), this.skeleton = t.skeleton, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  raycast(t, e) {
    let i = this.material, n = this.matrixWorld;
    i !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Dr.copy(this.boundingSphere), Dr.applyMatrix4(n), t.ray.intersectsSphere(Dr) !== !1 && (Jh.copy(n).invert(), Ur.copy(t.ray).applyMatrix4(Jh), !(this.boundingBox !== null && Ur.intersectsBox(this.boundingBox) === !1) && this._computeIntersections(t, e, Ur)));
  }
  getVertexPosition(t, e) {
    return super.getVertexPosition(t, e), this.applyBoneTransform(t, e), e;
  }
  bind(t, e) {
    this.skeleton = t, e === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), e = this.matrixWorld), this.bindMatrix.copy(e), this.bindMatrixInverse.copy(e).invert();
  }
  pose() {
    this.skeleton.pose();
  }
  normalizeSkinWeights() {
    let t = new Zt(), e = this.geometry.attributes.skinWeight;
    for (let i = 0, n = e.count; i < n; i++) {
      t.fromBufferAttribute(e, i);
      let s = 1 / t.manhattanLength();
      s !== 1 / 0 ? t.multiplyScalar(s) : t.set(1, 0, 0, 0), e.setXYZW(i, t.x, t.y, t.z, t.w);
    }
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.bindMode === Zc ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === xf ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
  }
  applyBoneTransform(t, e) {
    let i = this.skeleton, n = this.geometry;
    Kh.fromBufferAttribute(n.attributes.skinIndex, t), Hh.fromBufferAttribute(n.attributes.skinWeight, t), Wh.copy(e).applyMatrix4(this.bindMatrix), e.set(0, 0, 0);
    for (let s = 0; s < 4; s++) {
      let o = Hh.getComponent(s);
      if (o !== 0) {
        let r = Kh.getComponent(s);
        jh.multiplyMatrices(i.bones[r].matrixWorld, i.boneInverses[r]), e.addScaledVector(hb.copy(Wh).applyMatrix4(jh), o);
      }
    }
    return e.applyMatrix4(this.bindMatrixInverse);
  }
}, zu = class extends Xt {
  constructor() {
    super(), this.isBone = !0, this.type = "Bone";
  }
}, Nu = class extends We {
  constructor(t = null, e = 1, i = 1, n, s, o, r, l, c = ri, h = ri, d, u) {
    super(null, o, r, l, c, h, n, s, d, u), this.isDataTexture = !0, this.image = { data: t, width: e, height: i }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}, Zh = new vt(), db = new vt(), qc = class _qc {
  constructor(t = [], e = []) {
    this.uuid = Gi(), this.bones = t.slice(0), this.boneInverses = e, this.boneMatrices = null, this.boneTexture = null, this.init();
  }
  init() {
    let t = this.bones, e = this.boneInverses;
    if (this.boneMatrices = new Float32Array(t.length * 16), e.length === 0) this.calculateInverses();
    else if (t.length !== e.length) {
      console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."), this.boneInverses = [];
      for (let i = 0, n = this.bones.length; i < n; i++) this.boneInverses.push(new vt());
    }
  }
  calculateInverses() {
    this.boneInverses.length = 0;
    for (let t = 0, e = this.bones.length; t < e; t++) {
      let i = new vt();
      this.bones[t] && i.copy(this.bones[t].matrixWorld).invert(), this.boneInverses.push(i);
    }
  }
  pose() {
    for (let t = 0, e = this.bones.length; t < e; t++) {
      let i = this.bones[t];
      i && i.matrixWorld.copy(this.boneInverses[t]).invert();
    }
    for (let t = 0, e = this.bones.length; t < e; t++) {
      let i = this.bones[t];
      i && (i.parent && i.parent.isBone ? (i.matrix.copy(i.parent.matrixWorld).invert(), i.matrix.multiply(i.matrixWorld)) : i.matrix.copy(i.matrixWorld), i.matrix.decompose(i.position, i.quaternion, i.scale));
    }
  }
  update() {
    let t = this.bones, e = this.boneInverses, i = this.boneMatrices, n = this.boneTexture;
    for (let s = 0, o = t.length; s < o; s++) {
      let r = t[s] ? t[s].matrixWorld : db;
      Zh.multiplyMatrices(r, e[s]), Zh.toArray(i, s * 16);
    }
    n !== null && (n.needsUpdate = !0);
  }
  clone() {
    return new _qc(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let t = Math.sqrt(this.bones.length * 4);
    t = Math.ceil(t / 4) * 4, t = Math.max(t, 4);
    let e = new Float32Array(t * t * 4);
    e.set(this.boneMatrices);
    let i = new Nu(e, t, t, vi, Qi);
    return i.needsUpdate = !0, this.boneMatrices = e, this.boneTexture = i, this;
  }
  getBoneByName(t) {
    for (let e = 0, i = this.bones.length; e < i; e++) {
      let n = this.bones[e];
      if (n.name === t) return n;
    }
  }
  dispose() {
    this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null);
  }
  fromJSON(t, e) {
    this.uuid = t.uuid;
    for (let i = 0, n = t.bones.length; i < n; i++) {
      let s = t.bones[i], o = e[s];
      o === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", s), o = new zu()), this.bones.push(o), this.boneInverses.push(new vt().fromArray(t.boneInverses[i]));
    }
    return this.init(), this;
  }
  toJSON() {
    let t = { metadata: { version: 4.6, type: "Skeleton", generator: "Skeleton.toJSON" }, bones: [], boneInverses: [] };
    t.uuid = this.uuid;
    let e = this.bones, i = this.boneInverses;
    for (let n = 0, s = e.length; n < s; n++) {
      let o = e[n];
      t.bones.push(o.uuid);
      let r = i[n];
      t.boneInverses.push(r.toArray());
    }
    return t;
  }
}, Ql = class extends re {
  constructor(t, e, i, n = 1) {
    super(t, e, i), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = n;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, t;
  }
}, xs = new vt(), Xh = new vt(), lo = [], _h = new Ee(), ub = new vt(), ca = new Ft(), ha = new Ri(), ze = class extends Ft {
  constructor(t, e, i) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new Ql(new Float32Array(i * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = i, this.boundingBox = null, this.boundingSphere = null;
    for (let n = 0; n < i; n++) this.setMatrixAt(n, ub);
  }
  computeBoundingBox() {
    let t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Ee()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let i = 0; i < e; i++) this.getMatrixAt(i, xs), _h.copy(t.boundingBox).applyMatrix4(xs), this.boundingBox.union(_h);
  }
  computeBoundingSphere() {
    let t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Ri()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let i = 0; i < e; i++) this.getMatrixAt(i, xs), ha.copy(t.boundingSphere).applyMatrix4(xs), this.boundingSphere.union(ha);
  }
  copy(t, e) {
    return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()), t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  getColorAt(t, e) {
    e.fromArray(this.instanceColor.array, t * 3);
  }
  getMatrixAt(t, e) {
    e.fromArray(this.instanceMatrix.array, t * 16);
  }
  getMorphAt(t, e) {
    let i = e.morphTargetInfluences, n = this.morphTexture.source.data.data, s = i.length + 1, o = t * s + 1;
    for (let r = 0; r < i.length; r++) i[r] = n[o + r];
  }
  raycast(t, e) {
    let i = this.matrixWorld, n = this.count;
    if (ca.geometry = this.geometry, ca.material = this.material, ca.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), ha.copy(this.boundingSphere), ha.applyMatrix4(i), t.ray.intersectsSphere(ha) !== !1)) for (let s = 0; s < n; s++) {
      this.getMatrixAt(s, xs), Xh.multiplyMatrices(i, xs), ca.matrixWorld = Xh, ca.raycast(t, lo);
      for (let o = 0, r = lo.length; o < r; o++) {
        let l = lo[o];
        l.instanceId = s, l.object = this, e.push(l);
      }
      lo.length = 0;
    }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new Ql(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    let i = e.morphTargetInfluences, n = i.length + 1;
    this.morphTexture === null && (this.morphTexture = new Nu(new Float32Array(n * this.count), n, this.count, rc, Qi));
    let s = this.morphTexture.source.data.data, o = 0;
    for (let c = 0; c < i.length; c++) o += i[c];
    let r = this.geometry.morphTargetsRelative ? 1 : 1 - o, l = n * t;
    s[l] = r, s.set(i, l + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    return this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this;
  }
}, Pu = class extends Ci {
  static get type() {
    return "LineBasicMaterial";
  }
  constructor(t) {
    super(), this.isLineBasicMaterial = !0, this.color = new lt(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
  }
}, Go = new T(), Oo = new T(), $h = new vt(), da = new Jo(), co = new Ri(), Lr = new T(), td = new T(), Ec = class extends Xt {
  constructor(t = new ke(), e = new Pu()) {
    super(), this.isLine = !0, this.type = "Line", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  computeLineDistances() {
    let t = this.geometry;
    if (t.index === null) {
      let e = t.attributes.position, i = [0];
      for (let n = 1, s = e.count; n < s; n++) Go.fromBufferAttribute(e, n - 1), Oo.fromBufferAttribute(e, n), i[n] = i[n - 1], i[n] += Go.distanceTo(Oo);
      t.setAttribute("lineDistance", new ce(i, 1));
    } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    let i = this.geometry, n = this.matrixWorld, s = t.params.Line.threshold, o = i.drawRange;
    if (i.boundingSphere === null && i.computeBoundingSphere(), co.copy(i.boundingSphere), co.applyMatrix4(n), co.radius += s, t.ray.intersectsSphere(co) === !1) return;
    $h.copy(n).invert(), da.copy(t.ray).applyMatrix4($h);
    let r = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = r * r, c = this.isLineSegments ? 2 : 1, h = i.index, u = i.attributes.position;
    if (h !== null) {
      let A = Math.max(0, o.start), p = Math.min(h.count, o.start + o.count);
      for (let g = A, m = p - 1; g < m; g += c) {
        let f = h.getX(g), x = h.getX(g + 1), M = ho(this, t, da, l, f, x);
        M && e.push(M);
      }
      if (this.isLineLoop) {
        let g = h.getX(p - 1), m = h.getX(A), f = ho(this, t, da, l, g, m);
        f && e.push(f);
      }
    } else {
      let A = Math.max(0, o.start), p = Math.min(u.count, o.start + o.count);
      for (let g = A, m = p - 1; g < m; g += c) {
        let f = ho(this, t, da, l, g, g + 1);
        f && e.push(f);
      }
      if (this.isLineLoop) {
        let g = ho(this, t, da, l, p - 1, A);
        g && e.push(g);
      }
    }
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, i = Object.keys(e);
    if (i.length > 0) {
      let n = e[i[0]];
      if (n !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = n.length; s < o; s++) {
          let r = n[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[r] = s;
        }
      }
    }
  }
};
function ho(a, t, e, i, n, s) {
  let o = a.geometry.attributes.position;
  if (Go.fromBufferAttribute(o, n), Oo.fromBufferAttribute(o, s), e.distanceSqToSegment(Go, Oo, Lr, td) > i) return;
  Lr.applyMatrix4(a.matrixWorld);
  let l = t.ray.origin.distanceTo(Lr);
  if (!(l < t.near || l > t.far)) return { distance: l, point: td.clone().applyMatrix4(a.matrixWorld), index: n, face: null, faceIndex: null, barycoord: null, object: a };
}
var ed = new T(), id = new T(), Ab = class extends Ec {
  constructor(t, e) {
    super(t, e), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    let t = this.geometry;
    if (t.index === null) {
      let e = t.attributes.position, i = [];
      for (let n = 0, s = e.count; n < s; n += 2) ed.fromBufferAttribute(e, n), id.fromBufferAttribute(e, n + 1), i[n] = n === 0 ? 0 : i[n - 1], i[n + 1] = i[n] + ed.distanceTo(id);
      t.setAttribute("lineDistance", new ce(i, 1));
    } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}, fb = class extends Ec {
  constructor(t, e) {
    super(t, e), this.isLineLoop = !0, this.type = "LineLoop";
  }
}, Sc = class extends Ci {
  static get type() {
    return "PointsMaterial";
  }
  constructor(t) {
    super(), this.isPointsMaterial = !0, this.color = new lt(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}, nd = new vt(), Gl = new Jo(), uo = new Ri(), Ao = new T(), Qu = class extends Xt {
  constructor(t = new ke(), e = new Sc()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    let i = this.geometry, n = this.matrixWorld, s = t.params.Points.threshold, o = i.drawRange;
    if (i.boundingSphere === null && i.computeBoundingSphere(), uo.copy(i.boundingSphere), uo.applyMatrix4(n), uo.radius += s, t.ray.intersectsSphere(uo) === !1) return;
    nd.copy(n).invert(), Gl.copy(t.ray).applyMatrix4(nd);
    let r = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = r * r, c = i.index, d = i.attributes.position;
    if (c !== null) {
      let u = Math.max(0, o.start), A = Math.min(c.count, o.start + o.count);
      for (let p = u, g = A; p < g; p++) {
        let m = c.getX(p);
        Ao.fromBufferAttribute(d, m), sd(Ao, m, l, n, t, e, this);
      }
    } else {
      let u = Math.max(0, o.start), A = Math.min(d.count, o.start + o.count);
      for (let p = u, g = A; p < g; p++) Ao.fromBufferAttribute(d, p), sd(Ao, p, l, n, t, e, this);
    }
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, i = Object.keys(e);
    if (i.length > 0) {
      let n = e[i[0]];
      if (n !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = n.length; s < o; s++) {
          let r = n[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[r] = s;
        }
      }
    }
  }
};
function sd(a, t, e, i, n, s, o) {
  let r = Gl.distanceSqToPoint(a);
  if (r < e) {
    let l = new T();
    Gl.closestPointToPoint(a, l), l.applyMatrix4(i);
    let c = n.ray.origin.distanceTo(l);
    if (c < n.near || c > n.far) return;
    s.push({ distance: c, distanceToRay: Math.sqrt(r), point: l, index: t, face: null, faceIndex: null, barycoord: null, object: o });
  }
}
var _o = class extends We {
  constructor(t, e, i, n, s, o, r, l, c) {
    super(t, e, i, n, s, o, r, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}, ts = class _ts extends ke {
  constructor(t = 1, e = 32, i = 0, n = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = { radius: t, segments: e, thetaStart: i, thetaLength: n }, e = Math.max(3, e);
    let s = [], o = [], r = [], l = [], c = new T(), h = new te();
    o.push(0, 0, 0), r.push(0, 0, 1), l.push(0.5, 0.5);
    for (let d = 0, u = 3; d <= e; d++, u += 3) {
      let A = i + d / e * n;
      c.x = t * Math.cos(A), c.y = t * Math.sin(A), o.push(c.x, c.y, c.z), r.push(0, 0, 1), h.x = (o[u] / t + 1) / 2, h.y = (o[u + 1] / t + 1) / 2, l.push(h.x, h.y);
    }
    for (let d = 1; d <= e; d++) s.push(d, d + 1, 0);
    this.setIndex(s), this.setAttribute("position", new ce(o, 3)), this.setAttribute("normal", new ce(r, 3)), this.setAttribute("uv", new ce(l, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new _ts(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}, Ve = class _Ve extends ke {
  constructor(t = 1, e = 1, i = 1, n = 32, s = 1, o = !1, r = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: t, radiusBottom: e, height: i, radialSegments: n, heightSegments: s, openEnded: o, thetaStart: r, thetaLength: l };
    let c = this;
    n = Math.floor(n), s = Math.floor(s);
    let h = [], d = [], u = [], A = [], p = 0, g = [], m = i / 2, f = 0;
    x(), o === !1 && (t > 0 && M(!0), e > 0 && M(!1)), this.setIndex(h), this.setAttribute("position", new ce(d, 3)), this.setAttribute("normal", new ce(u, 3)), this.setAttribute("uv", new ce(A, 2));
    function x() {
      let b = new T(), V = new T(), S = 0, w = (e - t) / i;
      for (let C = 0; C <= s; C++) {
        let E = [], q = C / s, R = q * (e - t) + t;
        for (let F = 0; F <= n; F++) {
          let z = F / n, H = z * l + r, G = Math.sin(H), W = Math.cos(H);
          V.x = R * G, V.y = -q * i + m, V.z = R * W, d.push(V.x, V.y, V.z), b.set(G, w, W).normalize(), u.push(b.x, b.y, b.z), A.push(z, 1 - q), E.push(p++);
        }
        g.push(E);
      }
      for (let C = 0; C < n; C++) for (let E = 0; E < s; E++) {
        let q = g[E][C], R = g[E + 1][C], F = g[E + 1][C + 1], z = g[E][C + 1];
        (t > 0 || E !== 0) && (h.push(q, R, z), S += 3), (e > 0 || E !== s - 1) && (h.push(R, F, z), S += 3);
      }
      c.addGroup(f, S, 0), f += S;
    }
    function M(b) {
      let V = p, S = new te(), w = new T(), C = 0, E = b === !0 ? t : e, q = b === !0 ? 1 : -1;
      for (let F = 1; F <= n; F++) d.push(0, m * q, 0), u.push(0, q, 0), A.push(0.5, 0.5), p++;
      let R = p;
      for (let F = 0; F <= n; F++) {
        let H = F / n * l + r, G = Math.cos(H), W = Math.sin(H);
        w.x = E * W, w.y = m * q, w.z = E * G, d.push(w.x, w.y, w.z), u.push(0, q, 0), S.x = G * 0.5 + 0.5, S.y = W * 0.5 * q + 0.5, A.push(S.x, S.y), p++;
      }
      for (let F = 0; F < n; F++) {
        let z = V + F, H = R + F;
        b === !0 ? h.push(H, H + 1, z) : h.push(H + 1, H, z), C += 3;
      }
      c.addGroup(f, C, b === !0 ? 1 : 2), f += C;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new _Ve(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}, Oi = class _Oi extends Ve {
  constructor(t = 1, e = 1, i = 32, n = 1, s = !1, o = 0, r = Math.PI * 2) {
    super(0, t, e, i, n, s, o, r), this.type = "ConeGeometry", this.parameters = { radius: t, height: e, radialSegments: i, heightSegments: n, openEnded: s, thetaStart: o, thetaLength: r };
  }
  static fromJSON(t) {
    return new _Oi(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}, $o = class _$o extends ke {
  constructor(t = [], e = [], i = 1, n = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: t, indices: e, radius: i, detail: n };
    let s = [], o = [];
    r(n), c(i), h(), this.setAttribute("position", new ce(s, 3)), this.setAttribute("normal", new ce(s.slice(), 3)), this.setAttribute("uv", new ce(o, 2)), n === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function r(x) {
      let M = new T(), b = new T(), V = new T();
      for (let S = 0; S < e.length; S += 3) A(e[S + 0], M), A(e[S + 1], b), A(e[S + 2], V), l(M, b, V, x);
    }
    function l(x, M, b, V) {
      let S = V + 1, w = [];
      for (let C = 0; C <= S; C++) {
        w[C] = [];
        let E = x.clone().lerp(b, C / S), q = M.clone().lerp(b, C / S), R = S - C;
        for (let F = 0; F <= R; F++) F === 0 && C === S ? w[C][F] = E : w[C][F] = E.clone().lerp(q, F / R);
      }
      for (let C = 0; C < S; C++) for (let E = 0; E < 2 * (S - C) - 1; E++) {
        let q = Math.floor(E / 2);
        E % 2 === 0 ? (u(w[C][q + 1]), u(w[C + 1][q]), u(w[C][q])) : (u(w[C][q + 1]), u(w[C + 1][q + 1]), u(w[C + 1][q]));
      }
    }
    function c(x) {
      let M = new T();
      for (let b = 0; b < s.length; b += 3) M.x = s[b + 0], M.y = s[b + 1], M.z = s[b + 2], M.normalize().multiplyScalar(x), s[b + 0] = M.x, s[b + 1] = M.y, s[b + 2] = M.z;
    }
    function h() {
      let x = new T();
      for (let M = 0; M < s.length; M += 3) {
        x.x = s[M + 0], x.y = s[M + 1], x.z = s[M + 2];
        let b = m(x) / 2 / Math.PI + 0.5, V = f(x) / Math.PI + 0.5;
        o.push(b, 1 - V);
      }
      p(), d();
    }
    function d() {
      for (let x = 0; x < o.length; x += 6) {
        let M = o[x + 0], b = o[x + 2], V = o[x + 4], S = Math.max(M, b, V), w = Math.min(M, b, V);
        S > 0.9 && w < 0.1 && (M < 0.2 && (o[x + 0] += 1), b < 0.2 && (o[x + 2] += 1), V < 0.2 && (o[x + 4] += 1));
      }
    }
    function u(x) {
      s.push(x.x, x.y, x.z);
    }
    function A(x, M) {
      let b = x * 3;
      M.x = t[b + 0], M.y = t[b + 1], M.z = t[b + 2];
    }
    function p() {
      let x = new T(), M = new T(), b = new T(), V = new T(), S = new te(), w = new te(), C = new te();
      for (let E = 0, q = 0; E < s.length; E += 9, q += 6) {
        x.set(s[E + 0], s[E + 1], s[E + 2]), M.set(s[E + 3], s[E + 4], s[E + 5]), b.set(s[E + 6], s[E + 7], s[E + 8]), S.set(o[q + 0], o[q + 1]), w.set(o[q + 2], o[q + 3]), C.set(o[q + 4], o[q + 5]), V.copy(x).add(M).add(b).divideScalar(3);
        let R = m(V);
        g(S, q + 0, x, R), g(w, q + 2, M, R), g(C, q + 4, b, R);
      }
    }
    function g(x, M, b, V) {
      V < 0 && x.x === 1 && (o[M] = x.x - 1), b.x === 0 && b.z === 0 && (o[M] = V / 2 / Math.PI + 0.5);
    }
    function m(x) {
      return Math.atan2(x.z, -x.x);
    }
    function f(x) {
      return Math.atan2(-x.y, Math.sqrt(x.x * x.x + x.z * x.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new _$o(t.vertices, t.indices, t.radius, t.details);
  }
}, Ia = class _Ia extends $o {
  constructor(t = 1, e = 0) {
    let i = (1 + Math.sqrt(5)) / 2, n = 1 / i, s = [-1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -n, -i, 0, -n, i, 0, n, -i, 0, n, i, -n, -i, 0, -n, i, 0, n, -i, 0, n, i, 0, -i, 0, -n, i, 0, -n, -i, 0, n, i, 0, n], o = [3, 11, 7, 3, 7, 15, 3, 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2, 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19, 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9];
    super(s, o, t, e), this.type = "DodecahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new _Ia(t.radius, t.detail);
  }
}, qi = class _qi extends $o {
  constructor(t = 1, e = 0) {
    let i = (1 + Math.sqrt(5)) / 2, n = [-1, i, 0, 1, i, 0, -1, -i, 0, 1, -i, 0, 0, -1, i, 0, 1, i, 0, -1, -i, 0, 1, -i, i, 0, -1, i, 0, 1, -i, 0, -1, -i, 0, 1], s = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
    super(n, s, t, e), this.type = "IcosahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new _qi(t.radius, t.detail);
  }
}, Xs = class _Xs extends ke {
  constructor(t = 0.5, e = 1, i = 32, n = 1, s = 0, o = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = { innerRadius: t, outerRadius: e, thetaSegments: i, phiSegments: n, thetaStart: s, thetaLength: o }, i = Math.max(3, i), n = Math.max(1, n);
    let r = [], l = [], c = [], h = [], d = t, u = (e - t) / n, A = new T(), p = new te();
    for (let g = 0; g <= n; g++) {
      for (let m = 0; m <= i; m++) {
        let f = s + m / i * o;
        A.x = d * Math.cos(f), A.y = d * Math.sin(f), l.push(A.x, A.y, A.z), c.push(0, 0, 1), p.x = (A.x / e + 1) / 2, p.y = (A.y / e + 1) / 2, h.push(p.x, p.y);
      }
      d += u;
    }
    for (let g = 0; g < n; g++) {
      let m = g * (i + 1);
      for (let f = 0; f < i; f++) {
        let x = f + m, M = x, b = x + i + 1, V = x + i + 2, S = x + 1;
        r.push(M, b, S), r.push(b, V, S);
      }
    }
    this.setIndex(r), this.setAttribute("position", new ce(l, 3)), this.setAttribute("normal", new ce(c, 3)), this.setAttribute("uv", new ce(h, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new _Xs(t.innerRadius, t.outerRadius, t.thetaSegments, t.phiSegments, t.thetaStart, t.thetaLength);
  }
}, ki = class _ki extends ke {
  constructor(t = 1, e = 32, i = 16, n = 0, s = Math.PI * 2, o = 0, r = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: t, widthSegments: e, heightSegments: i, phiStart: n, phiLength: s, thetaStart: o, thetaLength: r }, e = Math.max(3, Math.floor(e)), i = Math.max(2, Math.floor(i));
    let l = Math.min(o + r, Math.PI), c = 0, h = [], d = new T(), u = new T(), A = [], p = [], g = [], m = [];
    for (let f = 0; f <= i; f++) {
      let x = [], M = f / i, b = 0;
      f === 0 && o === 0 ? b = 0.5 / e : f === i && l === Math.PI && (b = -0.5 / e);
      for (let V = 0; V <= e; V++) {
        let S = V / e;
        d.x = -t * Math.cos(n + S * s) * Math.sin(o + M * r), d.y = t * Math.cos(o + M * r), d.z = t * Math.sin(n + S * s) * Math.sin(o + M * r), p.push(d.x, d.y, d.z), u.copy(d).normalize(), g.push(u.x, u.y, u.z), m.push(S + b, 1 - M), x.push(c++);
      }
      h.push(x);
    }
    for (let f = 0; f < i; f++) for (let x = 0; x < e; x++) {
      let M = h[f][x + 1], b = h[f][x], V = h[f + 1][x], S = h[f + 1][x + 1];
      (f !== 0 || o > 0) && A.push(M, b, S), (f !== i - 1 || l < Math.PI) && A.push(b, V, S);
    }
    this.setIndex(A), this.setAttribute("position", new ce(p, 3)), this.setAttribute("normal", new ce(g, 3)), this.setAttribute("uv", new ce(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new _ki(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}, Xn = class _Xn extends ke {
  constructor(t = 1, e = 0.4, i = 12, n = 48, s = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: t, tube: e, radialSegments: i, tubularSegments: n, arc: s }, i = Math.floor(i), n = Math.floor(n);
    let o = [], r = [], l = [], c = [], h = new T(), d = new T(), u = new T();
    for (let A = 0; A <= i; A++) for (let p = 0; p <= n; p++) {
      let g = p / n * s, m = A / i * Math.PI * 2;
      d.x = (t + e * Math.cos(m)) * Math.cos(g), d.y = (t + e * Math.cos(m)) * Math.sin(g), d.z = e * Math.sin(m), r.push(d.x, d.y, d.z), h.x = t * Math.cos(g), h.y = t * Math.sin(g), u.subVectors(d, h).normalize(), l.push(u.x, u.y, u.z), c.push(p / n), c.push(A / i);
    }
    for (let A = 1; A <= i; A++) for (let p = 1; p <= n; p++) {
      let g = (n + 1) * A + p - 1, m = (n + 1) * (A - 1) + p - 1, f = (n + 1) * (A - 1) + p, x = (n + 1) * A + p;
      o.push(g, m, x), o.push(m, f, x);
    }
    this.setIndex(o), this.setAttribute("position", new ce(r, 3)), this.setAttribute("normal", new ce(l, 3)), this.setAttribute("uv", new ce(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new _Xn(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
}, Ue = class extends Ci {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new lt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new lt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = uc, this.normalScale = new te(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ai(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}, Xi = class extends Ue {
  static get type() {
    return "MeshPhysicalMaterial";
  }
  constructor(t) {
    super(), this.isMeshPhysicalMaterial = !0, this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new te(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", { get: function() {
      return ii(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
    }, set: function(e) {
      this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
    } }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new lt(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new lt(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new lt(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t);
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(t) {
    this._anisotropy > 0 != t > 0 && this.version++, this._anisotropy = t;
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(t) {
    this._clearcoat > 0 != t > 0 && this.version++, this._clearcoat = t;
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(t) {
    this._iridescence > 0 != t > 0 && this.version++, this._iridescence = t;
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(t) {
    this._dispersion > 0 != t > 0 && this.version++, this._dispersion = t;
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(t) {
    this._sheen > 0 != t > 0 && this.version++, this._sheen = t;
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(t) {
    this._transmission > 0 != t > 0 && this.version++, this._transmission = t;
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropy = t.anisotropy, this.anisotropyRotation = t.anisotropyRotation, this.anisotropyMap = t.anisotropyMap, this.clearcoat = t.clearcoat, this.clearcoatMap = t.clearcoatMap, this.clearcoatRoughness = t.clearcoatRoughness, this.clearcoatRoughnessMap = t.clearcoatRoughnessMap, this.clearcoatNormalMap = t.clearcoatNormalMap, this.clearcoatNormalScale.copy(t.clearcoatNormalScale), this.dispersion = t.dispersion, this.ior = t.ior, this.iridescence = t.iridescence, this.iridescenceMap = t.iridescenceMap, this.iridescenceIOR = t.iridescenceIOR, this.iridescenceThicknessRange = [...t.iridescenceThicknessRange], this.iridescenceThicknessMap = t.iridescenceThicknessMap, this.sheen = t.sheen, this.sheenColor.copy(t.sheenColor), this.sheenColorMap = t.sheenColorMap, this.sheenRoughness = t.sheenRoughness, this.sheenRoughnessMap = t.sheenRoughnessMap, this.transmission = t.transmission, this.transmissionMap = t.transmissionMap, this.thickness = t.thickness, this.thicknessMap = t.thicknessMap, this.attenuationDistance = t.attenuationDistance, this.attenuationColor.copy(t.attenuationColor), this.specularIntensity = t.specularIntensity, this.specularIntensityMap = t.specularIntensityMap, this.specularColor.copy(t.specularColor), this.specularColorMap = t.specularColorMap, this;
  }
}, _s = class extends Ci {
  static get type() {
    return "MeshLambertMaterial";
  }
  constructor(t) {
    super(), this.isMeshLambertMaterial = !0, this.color = new lt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new lt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = uc, this.normalScale = new te(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ai(), this.combine = nc, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
};
function fo(a, t, e) {
  return !a || !e && a.constructor === t ? a : typeof t.BYTES_PER_ELEMENT == "number" ? new t(a) : Array.prototype.slice.call(a);
}
function pb(a) {
  return ArrayBuffer.isView(a) && !(a instanceof DataView);
}
function mb(a) {
  function t(n, s) {
    return a[n] - a[s];
  }
  let e = a.length, i = new Array(e);
  for (let n = 0; n !== e; ++n) i[n] = n;
  return i.sort(t), i;
}
function ad(a, t, e) {
  let i = a.length, n = new a.constructor(i);
  for (let s = 0, o = 0; o !== i; ++s) {
    let r = e[s] * t;
    for (let l = 0; l !== t; ++l) n[o++] = a[r + l];
  }
  return n;
}
function Gu(a, t, e, i) {
  let n = 1, s = a[0];
  for (; s !== void 0 && s[i] === void 0; ) s = a[n++];
  if (s === void 0) return;
  let o = s[i];
  if (o !== void 0) if (Array.isArray(o)) do
    o = s[i], o !== void 0 && (t.push(s.time), e.push.apply(e, o)), s = a[n++];
  while (s !== void 0);
  else if (o.toArray !== void 0) do
    o = s[i], o !== void 0 && (t.push(s.time), o.toArray(e, e.length)), s = a[n++];
  while (s !== void 0);
  else do
    o = s[i], o !== void 0 && (t.push(s.time), e.push(o)), s = a[n++];
  while (s !== void 0);
}
var Da = class {
  constructor(t, e, i, n) {
    this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = n !== void 0 ? n : new e.constructor(i), this.sampleValues = e, this.valueSize = i, this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(t) {
    let e = this.parameterPositions, i = this._cachedIndex, n = e[i], s = e[i - 1];
    t: {
      e: {
        let o;
        i: {
          n: if (!(t < n)) {
            for (let r = i + 2; ; ) {
              if (n === void 0) {
                if (t < s) break n;
                return i = e.length, this._cachedIndex = i, this.copySampleValue_(i - 1);
              }
              if (i === r) break;
              if (s = n, n = e[++i], t < n) break e;
            }
            o = e.length;
            break i;
          }
          if (!(t >= s)) {
            let r = e[1];
            t < r && (i = 2, s = r);
            for (let l = i - 2; ; ) {
              if (s === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (i === l) break;
              if (n = s, s = e[--i - 1], t >= s) break e;
            }
            o = i, i = 0;
            break i;
          }
          break t;
        }
        for (; i < o; ) {
          let r = i + o >>> 1;
          t < e[r] ? o = r : i = r + 1;
        }
        if (n = e[i], s = e[i - 1], s === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (n === void 0) return i = e.length, this._cachedIndex = i, this.copySampleValue_(i - 1);
      }
      this._cachedIndex = i, this.intervalChanged_(i, s, n);
    }
    return this.interpolate_(i, s, t, n);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(t) {
    let e = this.resultBuffer, i = this.sampleValues, n = this.valueSize, s = t * n;
    for (let o = 0; o !== n; ++o) e[o] = i[s + o];
    return e;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {
  }
}, gb = class extends Da {
  constructor(t, e, i, n) {
    super(t, e, i, n), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: vs, endingEnd: vs };
  }
  intervalChanged_(t, e, i) {
    let n = this.parameterPositions, s = t - 2, o = t + 1, r = n[s], l = n[o];
    if (r === void 0) switch (this.getSettings_().endingStart) {
      case Ts:
        s = t, r = 2 * e - i;
        break;
      case Po:
        s = n.length - 2, r = e + n[s] - n[s + 1];
        break;
      default:
        s = t, r = i;
    }
    if (l === void 0) switch (this.getSettings_().endingEnd) {
      case Ts:
        o = t, l = 2 * i - e;
        break;
      case Po:
        o = 1, l = i + n[1] - n[0];
        break;
      default:
        o = t - 1, l = e;
    }
    let c = (i - e) * 0.5, h = this.valueSize;
    this._weightPrev = c / (e - r), this._weightNext = c / (l - i), this._offsetPrev = s * h, this._offsetNext = o * h;
  }
  interpolate_(t, e, i, n) {
    let s = this.resultBuffer, o = this.sampleValues, r = this.valueSize, l = t * r, c = l - r, h = this._offsetPrev, d = this._offsetNext, u = this._weightPrev, A = this._weightNext, p = (i - e) / (n - e), g = p * p, m = g * p, f = -u * m + 2 * u * g - u * p, x = (1 + u) * m + (-1.5 - 2 * u) * g + (-0.5 + u) * p + 1, M = (-1 - A) * m + (1.5 + A) * g + 0.5 * p, b = A * m - A * g;
    for (let V = 0; V !== r; ++V) s[V] = f * o[h + V] + x * o[c + V] + M * o[l + V] + b * o[d + V];
    return s;
  }
}, Ou = class extends Da {
  constructor(t, e, i, n) {
    super(t, e, i, n);
  }
  interpolate_(t, e, i, n) {
    let s = this.resultBuffer, o = this.sampleValues, r = this.valueSize, l = t * r, c = l - r, h = (i - e) / (n - e), d = 1 - h;
    for (let u = 0; u !== r; ++u) s[u] = o[c + u] * d + o[l + u] * h;
    return s;
  }
}, xb = class extends Da {
  constructor(t, e, i, n) {
    super(t, e, i, n);
  }
  interpolate_(t) {
    return this.copySampleValue_(t - 1);
  }
}, _i = class {
  constructor(t, e, i, n) {
    if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
    this.name = t, this.times = fo(e, this.TimeBufferType), this.values = fo(i, this.ValueBufferType), this.setInterpolation(n || this.DefaultInterpolation);
  }
  static toJSON(t) {
    let e = t.constructor, i;
    if (e.toJSON !== this.toJSON) i = e.toJSON(t);
    else {
      i = { name: t.name, times: fo(t.times, Array), values: fo(t.values, Array) };
      let n = t.getInterpolation();
      n !== t.DefaultInterpolation && (i.interpolation = n);
    }
    return i.type = t.ValueTypeName, i;
  }
  InterpolantFactoryMethodDiscrete(t) {
    return new xb(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodLinear(t) {
    return new Ou(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodSmooth(t) {
    return new gb(this.times, this.values, this.getValueSize(), t);
  }
  setInterpolation(t) {
    let e;
    switch (t) {
      case Ta:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case Ca:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case or:
        e = this.InterpolantFactoryMethodSmooth;
        break;
    }
    if (e === void 0) {
      let i = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0) if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
      else throw new Error(i);
      return console.warn("THREE.KeyframeTrack:", i), this;
    }
    return this.createInterpolant = e, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return Ta;
      case this.InterpolantFactoryMethodLinear:
        return Ca;
      case this.InterpolantFactoryMethodSmooth:
        return or;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(t) {
    if (t !== 0) {
      let e = this.times;
      for (let i = 0, n = e.length; i !== n; ++i) e[i] += t;
    }
    return this;
  }
  scale(t) {
    if (t !== 1) {
      let e = this.times;
      for (let i = 0, n = e.length; i !== n; ++i) e[i] *= t;
    }
    return this;
  }
  trim(t, e) {
    let i = this.times, n = i.length, s = 0, o = n - 1;
    for (; s !== n && i[s] < t; ) ++s;
    for (; o !== -1 && i[o] > e; ) --o;
    if (++o, s !== 0 || o !== n) {
      s >= o && (o = Math.max(o, 1), s = o - 1);
      let r = this.getValueSize();
      this.times = i.slice(s, o), this.values = this.values.slice(s * r, o * r);
    }
    return this;
  }
  validate() {
    let t = !0, e = this.getValueSize();
    e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t = !1);
    let i = this.times, n = this.values, s = i.length;
    s === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t = !1);
    let o = null;
    for (let r = 0; r !== s; r++) {
      let l = i[r];
      if (typeof l == "number" && isNaN(l)) {
        console.error("THREE.KeyframeTrack: Time is not a valid number.", this, r, l), t = !1;
        break;
      }
      if (o !== null && o > l) {
        console.error("THREE.KeyframeTrack: Out of order keys.", this, r, l, o), t = !1;
        break;
      }
      o = l;
    }
    if (n !== void 0 && pb(n)) for (let r = 0, l = n.length; r !== l; ++r) {
      let c = n[r];
      if (isNaN(c)) {
        console.error("THREE.KeyframeTrack: Value is not a valid number.", this, r, c), t = !1;
        break;
      }
    }
    return t;
  }
  optimize() {
    let t = this.times.slice(), e = this.values.slice(), i = this.getValueSize(), n = this.getInterpolation() === or, s = t.length - 1, o = 1;
    for (let r = 1; r < s; ++r) {
      let l = !1, c = t[r], h = t[r + 1];
      if (c !== h && (r !== 1 || c !== t[0])) if (n) l = !0;
      else {
        let d = r * i, u = d - i, A = d + i;
        for (let p = 0; p !== i; ++p) {
          let g = e[d + p];
          if (g !== e[u + p] || g !== e[A + p]) {
            l = !0;
            break;
          }
        }
      }
      if (l) {
        if (r !== o) {
          t[o] = t[r];
          let d = r * i, u = o * i;
          for (let A = 0; A !== i; ++A) e[u + A] = e[d + A];
        }
        ++o;
      }
    }
    if (s > 0) {
      t[o] = t[s];
      for (let r = s * i, l = o * i, c = 0; c !== i; ++c) e[l + c] = e[r + c];
      ++o;
    }
    return o !== t.length ? (this.times = t.slice(0, o), this.values = e.slice(0, o * i)) : (this.times = t, this.values = e), this;
  }
  clone() {
    let t = this.times.slice(), e = this.values.slice(), i = this.constructor, n = new i(this.name, t, e);
    return n.createInterpolant = this.createInterpolant, n;
  }
};
_i.prototype.TimeBufferType = Float32Array;
_i.prototype.ValueBufferType = Float32Array;
_i.prototype.DefaultInterpolation = Ca;
var $s = class extends _i {
  constructor(t, e, i) {
    super(t, e, i);
  }
};
$s.prototype.ValueTypeName = "bool";
$s.prototype.ValueBufferType = Array;
$s.prototype.DefaultInterpolation = Ta;
$s.prototype.InterpolantFactoryMethodLinear = void 0;
$s.prototype.InterpolantFactoryMethodSmooth = void 0;
var Yu = class extends _i {
};
Yu.prototype.ValueTypeName = "color";
var Ws = class extends _i {
};
Ws.prototype.ValueTypeName = "number";
var bb = class extends Da {
  constructor(t, e, i, n) {
    super(t, e, i, n);
  }
  interpolate_(t, e, i, n) {
    let s = this.resultBuffer, o = this.sampleValues, r = this.valueSize, l = (i - e) / (n - e), c = t * r;
    for (let h = c + r; c !== h; c += 4) pe.slerpFlat(s, 0, o, c - r, o, c, l);
    return s;
  }
}, Ks = class extends _i {
  InterpolantFactoryMethodLinear(t) {
    return new bb(this.times, this.values, this.getValueSize(), t);
  }
};
Ks.prototype.ValueTypeName = "quaternion";
Ks.prototype.InterpolantFactoryMethodSmooth = void 0;
var ta = class extends _i {
  constructor(t, e, i) {
    super(t, e, i);
  }
};
ta.prototype.ValueTypeName = "string";
ta.prototype.ValueBufferType = Array;
ta.prototype.DefaultInterpolation = Ta;
ta.prototype.InterpolantFactoryMethodLinear = void 0;
ta.prototype.InterpolantFactoryMethodSmooth = void 0;
var Hs = class extends _i {
};
Hs.prototype.ValueTypeName = "vector";
var Ol = class {
  constructor(t = "", e = -1, i = [], n = dc) {
    this.name = t, this.tracks = i, this.duration = e, this.blendMode = n, this.uuid = Gi(), this.duration < 0 && this.resetDuration();
  }
  static parse(t) {
    let e = [], i = t.tracks, n = 1 / (t.fps || 1);
    for (let o = 0, r = i.length; o !== r; ++o) e.push(qb(i[o]).scale(n));
    let s = new this(t.name, t.duration, e, t.blendMode);
    return s.uuid = t.uuid, s;
  }
  static toJSON(t) {
    let e = [], i = t.tracks, n = { name: t.name, duration: t.duration, tracks: e, uuid: t.uuid, blendMode: t.blendMode };
    for (let s = 0, o = i.length; s !== o; ++s) e.push(_i.toJSON(i[s]));
    return n;
  }
  static CreateFromMorphTargetSequence(t, e, i, n) {
    let s = e.length, o = [];
    for (let r = 0; r < s; r++) {
      let l = [], c = [];
      l.push((r + s - 1) % s, r, (r + 1) % s), c.push(0, 1, 0);
      let h = mb(l);
      l = ad(l, 1, h), c = ad(c, 1, h), !n && l[0] === 0 && (l.push(s), c.push(c[0])), o.push(new Ws(".morphTargetInfluences[" + e[r].name + "]", l, c).scale(1 / i));
    }
    return new this(t, -1, o);
  }
  static findByName(t, e) {
    let i = t;
    if (!Array.isArray(t)) {
      let n = t;
      i = n.geometry && n.geometry.animations || n.animations;
    }
    for (let n = 0; n < i.length; n++) if (i[n].name === e) return i[n];
    return null;
  }
  static CreateClipsFromMorphTargetSequences(t, e, i) {
    let n = {}, s = /^([\w-]*?)([\d]+)$/;
    for (let r = 0, l = t.length; r < l; r++) {
      let c = t[r], h = c.name.match(s);
      if (h && h.length > 1) {
        let d = h[1], u = n[d];
        u || (n[d] = u = []), u.push(c);
      }
    }
    let o = [];
    for (let r in n) o.push(this.CreateFromMorphTargetSequence(r, n[r], e, i));
    return o;
  }
  static parseAnimation(t, e) {
    if (!t) return console.error("THREE.AnimationClip: No animation in JSONLoader data."), null;
    let i = function(d, u, A, p, g) {
      if (A.length !== 0) {
        let m = [], f = [];
        Gu(A, m, f, p), m.length !== 0 && g.push(new d(u, m, f));
      }
    }, n = [], s = t.name || "default", o = t.fps || 30, r = t.blendMode, l = t.length || -1, c = t.hierarchy || [];
    for (let d = 0; d < c.length; d++) {
      let u = c[d].keys;
      if (!(!u || u.length === 0)) if (u[0].morphTargets) {
        let A = {}, p;
        for (p = 0; p < u.length; p++) if (u[p].morphTargets) for (let g = 0; g < u[p].morphTargets.length; g++) A[u[p].morphTargets[g]] = -1;
        for (let g in A) {
          let m = [], f = [];
          for (let x = 0; x !== u[p].morphTargets.length; ++x) {
            let M = u[p];
            m.push(M.time), f.push(M.morphTarget === g ? 1 : 0);
          }
          n.push(new Ws(".morphTargetInfluence[" + g + "]", m, f));
        }
        l = A.length * o;
      } else {
        let A = ".bones[" + e[d].name + "]";
        i(Hs, A + ".position", u, "pos", n), i(Ks, A + ".quaternion", u, "rot", n), i(Hs, A + ".scale", u, "scl", n);
      }
    }
    return n.length === 0 ? null : new this(s, l, n, r);
  }
  resetDuration() {
    let t = this.tracks, e = 0;
    for (let i = 0, n = t.length; i !== n; ++i) {
      let s = this.tracks[i];
      e = Math.max(e, s.times[s.times.length - 1]);
    }
    return this.duration = e, this;
  }
  trim() {
    for (let t = 0; t < this.tracks.length; t++) this.tracks[t].trim(0, this.duration);
    return this;
  }
  validate() {
    let t = !0;
    for (let e = 0; e < this.tracks.length; e++) t = t && this.tracks[e].validate();
    return t;
  }
  optimize() {
    for (let t = 0; t < this.tracks.length; t++) this.tracks[t].optimize();
    return this;
  }
  clone() {
    let t = [];
    for (let e = 0; e < this.tracks.length; e++) t.push(this.tracks[e].clone());
    return new this.constructor(this.name, this.duration, t, this.blendMode);
  }
  toJSON() {
    return this.constructor.toJSON(this);
  }
};
function Mb(a) {
  switch (a.toLowerCase()) {
    case "scalar":
    case "double":
    case "float":
    case "number":
    case "integer":
      return Ws;
    case "vector":
    case "vector2":
    case "vector3":
    case "vector4":
      return Hs;
    case "color":
      return Yu;
    case "quaternion":
      return Ks;
    case "bool":
    case "boolean":
      return $s;
    case "string":
      return ta;
  }
  throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + a);
}
function qb(a) {
  if (a.type === void 0) throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
  let t = Mb(a.type);
  if (a.times === void 0) {
    let e = [], i = [];
    Gu(a.keys, e, i, "value"), a.times = e, a.values = i;
  }
  return t.parse !== void 0 ? t.parse(a) : new t(a.name, a.times, a.values, a.interpolation);
}
var Rn = { enabled: !1, files: {}, add: function(a, t) {
  this.enabled !== !1 && (this.files[a] = t);
}, get: function(a) {
  if (this.enabled !== !1) return this.files[a];
}, remove: function(a) {
  delete this.files[a];
}, clear: function() {
  this.files = {};
} }, Eb = class {
  constructor(t, e, i) {
    let n = this, s = !1, o = 0, r = 0, l, c = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = i, this.itemStart = function(h) {
      r++, s === !1 && n.onStart !== void 0 && n.onStart(h, o, r), s = !0;
    }, this.itemEnd = function(h) {
      o++, n.onProgress !== void 0 && n.onProgress(h, o, r), o === r && (s = !1, n.onLoad !== void 0 && n.onLoad());
    }, this.itemError = function(h) {
      n.onError !== void 0 && n.onError(h);
    }, this.resolveURL = function(h) {
      return l ? l(h) : h;
    }, this.setURLModifier = function(h) {
      return l = h, this;
    }, this.addHandler = function(h, d) {
      return c.push(h, d), this;
    }, this.removeHandler = function(h) {
      let d = c.indexOf(h);
      return d !== -1 && c.splice(d, 2), this;
    }, this.getHandler = function(h) {
      for (let d = 0, u = c.length; d < u; d += 2) {
        let A = c[d], p = c[d + 1];
        if (A.global && (A.lastIndex = 0), A.test(h)) return p;
      }
      return null;
    };
  }
}, Sb = new Eb(), ea = class {
  constructor(t) {
    this.manager = t !== void 0 ? t : Sb, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
  }
  load() {
  }
  loadAsync(t, e) {
    let i = this;
    return new Promise(function(n, s) {
      i.load(t, n, e, s);
    });
  }
  parse() {
  }
  setCrossOrigin(t) {
    return this.crossOrigin = t, this;
  }
  setWithCredentials(t) {
    return this.withCredentials = t, this;
  }
  setPath(t) {
    return this.path = t, this;
  }
  setResourcePath(t) {
    return this.resourcePath = t, this;
  }
  setRequestHeader(t) {
    return this.requestHeader = t, this;
  }
};
ea.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var rn = {}, Vb = class extends Error {
  constructor(t, e) {
    super(t), this.response = e;
  }
}, Wu = class extends ea {
  constructor(t) {
    super(t);
  }
  load(t, e, i, n) {
    t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    let s = Rn.get(t);
    if (s !== void 0) return this.manager.itemStart(t), setTimeout(() => {
      e && e(s), this.manager.itemEnd(t);
    }, 0), s;
    if (rn[t] !== void 0) {
      rn[t].push({ onLoad: e, onProgress: i, onError: n });
      return;
    }
    rn[t] = [], rn[t].push({ onLoad: e, onProgress: i, onError: n });
    let o = new Request(t, { headers: new Headers(this.requestHeader), credentials: this.withCredentials ? "include" : "same-origin" }), r = this.mimeType, l = this.responseType;
    fetch(o).then((c) => {
      if (c.status === 200 || c.status === 0) {
        if (c.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."), typeof ReadableStream > "u" || c.body === void 0 || c.body.getReader === void 0) return c;
        let h = rn[t], d = c.body.getReader(), u = c.headers.get("X-File-Size") || c.headers.get("Content-Length"), A = u ? parseInt(u) : 0, p = A !== 0, g = 0, m = new ReadableStream({ start(f) {
          x();
          function x() {
            d.read().then(({ done: M, value: b }) => {
              if (M) f.close();
              else {
                g += b.byteLength;
                let V = new ProgressEvent("progress", { lengthComputable: p, loaded: g, total: A });
                for (let S = 0, w = h.length; S < w; S++) {
                  let C = h[S];
                  C.onProgress && C.onProgress(V);
                }
                f.enqueue(b), x();
              }
            }, (M) => {
              f.error(M);
            });
          }
        } });
        return new Response(m);
      } else throw new Vb(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`, c);
    }).then((c) => {
      switch (l) {
        case "arraybuffer":
          return c.arrayBuffer();
        case "blob":
          return c.blob();
        case "document":
          return c.text().then((h) => new DOMParser().parseFromString(h, r));
        case "json":
          return c.json();
        default:
          if (r === void 0) return c.text();
          {
            let d = /charset="?([^;"\s]*)"?/i.exec(r), u = d && d[1] ? d[1].toLowerCase() : void 0, A = new TextDecoder(u);
            return c.arrayBuffer().then((p) => A.decode(p));
          }
      }
    }).then((c) => {
      Rn.add(t, c);
      let h = rn[t];
      delete rn[t];
      for (let d = 0, u = h.length; d < u; d++) {
        let A = h[d];
        A.onLoad && A.onLoad(c);
      }
    }).catch((c) => {
      let h = rn[t];
      if (h === void 0) throw this.manager.itemError(t), c;
      delete rn[t];
      for (let d = 0, u = h.length; d < u; d++) {
        let A = h[d];
        A.onError && A.onError(c);
      }
      this.manager.itemError(t);
    }).finally(() => {
      this.manager.itemEnd(t);
    }), this.manager.itemStart(t);
  }
  setResponseType(t) {
    return this.responseType = t, this;
  }
  setMimeType(t) {
    return this.mimeType = t, this;
  }
}, yb = class extends ea {
  constructor(t) {
    super(t);
  }
  load(t, e, i, n) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    let s = this, o = Rn.get(t);
    if (o !== void 0) return s.manager.itemStart(t), setTimeout(function() {
      e && e(o), s.manager.itemEnd(t);
    }, 0), o;
    let r = ka("img");
    function l() {
      h(), Rn.add(t, this), e && e(this), s.manager.itemEnd(t);
    }
    function c(d) {
      h(), n && n(d), s.manager.itemError(t), s.manager.itemEnd(t);
    }
    function h() {
      r.removeEventListener("load", l, !1), r.removeEventListener("error", c, !1);
    }
    return r.addEventListener("load", l, !1), r.addEventListener("error", c, !1), t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (r.crossOrigin = this.crossOrigin), s.manager.itemStart(t), r.src = t, r;
  }
}, wb = class extends ea {
  constructor(t) {
    super(t);
  }
  load(t, e, i, n) {
    let s = new We(), o = new yb(this.manager);
    return o.setCrossOrigin(this.crossOrigin), o.setPath(this.path), o.load(t, function(r) {
      s.image = r, s.needsUpdate = !0, e !== void 0 && e(s);
    }, i, n), s;
  }
}, tr = class extends Xt {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new lt(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e;
  }
}, vb = class extends tr {
  constructor(t, e, i) {
    super(t, i), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Xt.DEFAULT_UP), this.updateMatrix(), this.groundColor = new lt(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}, Fr = new vt(), od = new T(), rd = new T(), Vc = class {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new te(512, 512), this.map = null, this.mapPass = null, this.matrix = new vt(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Zo(), this._frameExtents = new te(1, 1), this._viewportCount = 1, this._viewports = [new Zt(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    let e = this.camera, i = this.matrix;
    od.setFromMatrixPosition(t.matrixWorld), e.position.copy(od), rd.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(rd), e.updateMatrixWorld(), Fr.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Fr), i.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), i.multiply(Fr);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    let t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t;
  }
}, Tb = class extends Vc {
  constructor() {
    super(new ai(50, 1, 0.5, 500)), this.isSpotLightShadow = !0, this.focus = 1;
  }
  updateMatrices(t) {
    let e = this.camera, i = Os * 2 * t.angle * this.focus, n = this.mapSize.width / this.mapSize.height, s = t.distance || e.far;
    (i !== e.fov || n !== e.aspect || s !== e.far) && (e.fov = i, e.aspect = n, e.far = s, e.updateProjectionMatrix()), super.updateMatrices(t);
  }
  copy(t) {
    return super.copy(t), this.focus = t.focus, this;
  }
}, Cb = class extends tr {
  constructor(t, e, i = 0, n = Math.PI / 3, s = 0, o = 2) {
    super(t, e), this.isSpotLight = !0, this.type = "SpotLight", this.position.copy(Xt.DEFAULT_UP), this.updateMatrix(), this.target = new Xt(), this.distance = i, this.angle = n, this.penumbra = s, this.decay = o, this.map = null, this.shadow = new Tb();
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(t) {
    this.intensity = t / Math.PI;
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.angle = t.angle, this.penumbra = t.penumbra, this.decay = t.decay, this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}, ld = new vt(), ua = new T(), zr = new T(), kb = class extends Vc {
  constructor() {
    super(new ai(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new te(4, 2), this._viewportCount = 6, this._viewports = [new Zt(2, 1, 1, 1), new Zt(0, 1, 1, 1), new Zt(3, 1, 1, 1), new Zt(1, 1, 1, 1), new Zt(3, 0, 1, 1), new Zt(1, 0, 1, 1)], this._cubeDirections = [new T(1, 0, 0), new T(-1, 0, 0), new T(0, 0, 1), new T(0, 0, -1), new T(0, 1, 0), new T(0, -1, 0)], this._cubeUps = [new T(0, 1, 0), new T(0, 1, 0), new T(0, 1, 0), new T(0, 1, 0), new T(0, 0, 1), new T(0, 0, -1)];
  }
  updateMatrices(t, e = 0) {
    let i = this.camera, n = this.matrix, s = t.distance || i.far;
    s !== i.far && (i.far = s, i.updateProjectionMatrix()), ua.setFromMatrixPosition(t.matrixWorld), i.position.copy(ua), zr.copy(i.position), zr.add(this._cubeDirections[e]), i.up.copy(this._cubeUps[e]), i.lookAt(zr), i.updateMatrixWorld(), n.makeTranslation(-ua.x, -ua.y, -ua.z), ld.multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse), this._frustum.setFromProjectionMatrix(ld);
  }
}, Rb = class extends tr {
  constructor(t, e, i = 0, n = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = i, this.decay = n, this.shadow = new kb();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(t) {
    this.intensity = t / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this;
  }
}, Bb = class extends Vc {
  constructor() {
    super(new mc(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}, Ku = class extends tr {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Xt.DEFAULT_UP), this.updateMatrix(), this.target = new Xt(), this.shadow = new Bb();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}, ya = class {
  static decodeText(t) {
    if (console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."), typeof TextDecoder < "u") return new TextDecoder().decode(t);
    let e = "";
    for (let i = 0, n = t.length; i < n; i++) e += String.fromCharCode(t[i]);
    try {
      return decodeURIComponent(escape(e));
    } catch {
      return e;
    }
  }
  static extractUrlBase(t) {
    let e = t.lastIndexOf("/");
    return e === -1 ? "./" : t.slice(0, e + 1);
  }
  static resolveURL(t, e) {
    return typeof t != "string" || t === "" ? "" : (/^https?:\/\//i.test(e) && /^\//.test(t) && (e = e.replace(/(^https?:\/\/[^\/]+).*/i, "$1")), /^(https?:)?\/\//i.test(t) || /^data:.*,.*$/i.test(t) || /^blob:.*$/i.test(t) ? t : e + t);
  }
}, Ib = class extends ea {
  constructor(t) {
    super(t), this.isImageBitmapLoader = !0, typeof createImageBitmap > "u" && console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."), typeof fetch > "u" && console.warn("THREE.ImageBitmapLoader: fetch() not supported."), this.options = { premultiplyAlpha: "none" };
  }
  setOptions(t) {
    return this.options = t, this;
  }
  load(t, e, i, n) {
    t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    let s = this, o = Rn.get(t);
    if (o !== void 0) {
      if (s.manager.itemStart(t), o.then) {
        o.then((c) => {
          e && e(c), s.manager.itemEnd(t);
        }).catch((c) => {
          n && n(c);
        });
        return;
      }
      return setTimeout(function() {
        e && e(o), s.manager.itemEnd(t);
      }, 0), o;
    }
    let r = {};
    r.credentials = this.crossOrigin === "anonymous" ? "same-origin" : "include", r.headers = this.requestHeader;
    let l = fetch(t, r).then(function(c) {
      return c.blob();
    }).then(function(c) {
      return createImageBitmap(c, Object.assign(s.options, { colorSpaceConversion: "none" }));
    }).then(function(c) {
      return Rn.add(t, c), e && e(c), s.manager.itemEnd(t), c;
    }).catch(function(c) {
      n && n(c), Rn.remove(t), s.manager.itemError(t), s.manager.itemEnd(t);
    });
    Rn.add(t, l), s.manager.itemStart(t);
  }
}, Db = class {
  constructor(t, e, i) {
    this.binding = t, this.valueSize = i;
    let n, s, o;
    switch (e) {
      case "quaternion":
        n = this._slerp, s = this._slerpAdditive, o = this._setAdditiveIdentityQuaternion, this.buffer = new Float64Array(i * 6), this._workIndex = 5;
        break;
      case "string":
      case "bool":
        n = this._select, s = this._select, o = this._setAdditiveIdentityOther, this.buffer = new Array(i * 5);
        break;
      default:
        n = this._lerp, s = this._lerpAdditive, o = this._setAdditiveIdentityNumeric, this.buffer = new Float64Array(i * 5);
    }
    this._mixBufferRegion = n, this._mixBufferRegionAdditive = s, this._setIdentity = o, this._origIndex = 3, this._addIndex = 4, this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, this.useCount = 0, this.referenceCount = 0;
  }
  accumulate(t, e) {
    let i = this.buffer, n = this.valueSize, s = t * n + n, o = this.cumulativeWeight;
    if (o === 0) {
      for (let r = 0; r !== n; ++r) i[s + r] = i[r];
      o = e;
    } else {
      o += e;
      let r = e / o;
      this._mixBufferRegion(i, s, 0, r, n);
    }
    this.cumulativeWeight = o;
  }
  accumulateAdditive(t) {
    let e = this.buffer, i = this.valueSize, n = i * this._addIndex;
    this.cumulativeWeightAdditive === 0 && this._setIdentity(), this._mixBufferRegionAdditive(e, n, 0, t, i), this.cumulativeWeightAdditive += t;
  }
  apply(t) {
    let e = this.valueSize, i = this.buffer, n = t * e + e, s = this.cumulativeWeight, o = this.cumulativeWeightAdditive, r = this.binding;
    if (this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, s < 1) {
      let l = e * this._origIndex;
      this._mixBufferRegion(i, n, l, 1 - s, e);
    }
    o > 0 && this._mixBufferRegionAdditive(i, n, this._addIndex * e, 1, e);
    for (let l = e, c = e + e; l !== c; ++l) if (i[l] !== i[l + e]) {
      r.setValue(i, n);
      break;
    }
  }
  saveOriginalState() {
    let t = this.binding, e = this.buffer, i = this.valueSize, n = i * this._origIndex;
    t.getValue(e, n);
    for (let s = i, o = n; s !== o; ++s) e[s] = e[n + s % i];
    this._setIdentity(), this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0;
  }
  restoreOriginalState() {
    let t = this.valueSize * 3;
    this.binding.setValue(this.buffer, t);
  }
  _setAdditiveIdentityNumeric() {
    let t = this._addIndex * this.valueSize, e = t + this.valueSize;
    for (let i = t; i < e; i++) this.buffer[i] = 0;
  }
  _setAdditiveIdentityQuaternion() {
    this._setAdditiveIdentityNumeric(), this.buffer[this._addIndex * this.valueSize + 3] = 1;
  }
  _setAdditiveIdentityOther() {
    let t = this._origIndex * this.valueSize, e = this._addIndex * this.valueSize;
    for (let i = 0; i < this.valueSize; i++) this.buffer[e + i] = this.buffer[t + i];
  }
  _select(t, e, i, n, s) {
    if (n >= 0.5) for (let o = 0; o !== s; ++o) t[e + o] = t[i + o];
  }
  _slerp(t, e, i, n) {
    pe.slerpFlat(t, e, t, e, t, i, n);
  }
  _slerpAdditive(t, e, i, n, s) {
    let o = this._workIndex * s;
    pe.multiplyQuaternionsFlat(t, o, t, e, t, i), pe.slerpFlat(t, e, t, e, t, o, n);
  }
  _lerp(t, e, i, n, s) {
    let o = 1 - n;
    for (let r = 0; r !== s; ++r) {
      let l = e + r;
      t[l] = t[l] * o + t[i + r] * n;
    }
  }
  _lerpAdditive(t, e, i, n, s) {
    for (let o = 0; o !== s; ++o) {
      let r = e + o;
      t[r] = t[r] + t[i + o] * n;
    }
  }
}, yc = "\\[\\]\\.:\\/", Ub = new RegExp("[" + yc + "]", "g"), wc = "[^" + yc + "]", Lb = "[^" + yc.replace("\\.", "") + "]", Fb = /((?:WC+[\/:])*)/.source.replace("WC", wc), zb = /(WCOD+)?/.source.replace("WCOD", Lb), Nb = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", wc), Pb = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", wc), Qb = new RegExp("^" + Fb + zb + Nb + Pb + "$"), Gb = ["material", "materials", "bones", "map"], Ob = class {
  constructor(t, e, i) {
    let n = i || be.parseTrackName(e);
    this._targetGroup = t, this._bindings = t.subscribe_(e, n);
  }
  getValue(t, e) {
    this.bind();
    let i = this._targetGroup.nCachedObjects_, n = this._bindings[i];
    n !== void 0 && n.getValue(t, e);
  }
  setValue(t, e) {
    let i = this._bindings;
    for (let n = this._targetGroup.nCachedObjects_, s = i.length; n !== s; ++n) i[n].setValue(t, e);
  }
  bind() {
    let t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, i = t.length; e !== i; ++e) t[e].bind();
  }
  unbind() {
    let t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, i = t.length; e !== i; ++e) t[e].unbind();
  }
}, be = class _be {
  constructor(t, e, i) {
    this.path = e, this.parsedPath = i || _be.parseTrackName(e), this.node = _be.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
  static create(t, e, i) {
    return t && t.isAnimationObjectGroup ? new _be.Composite(t, e, i) : new _be(t, e, i);
  }
  static sanitizeNodeName(t) {
    return t.replace(/\s/g, "_").replace(Ub, "");
  }
  static parseTrackName(t) {
    let e = Qb.exec(t);
    if (e === null) throw new Error("PropertyBinding: Cannot parse trackName: " + t);
    let i = { nodeName: e[2], objectName: e[3], objectIndex: e[4], propertyName: e[5], propertyIndex: e[6] }, n = i.nodeName && i.nodeName.lastIndexOf(".");
    if (n !== void 0 && n !== -1) {
      let s = i.nodeName.substring(n + 1);
      Gb.indexOf(s) !== -1 && (i.nodeName = i.nodeName.substring(0, n), i.objectName = s);
    }
    if (i.propertyName === null || i.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t);
    return i;
  }
  static findNode(t, e) {
    if (e === void 0 || e === "" || e === "." || e === -1 || e === t.name || e === t.uuid) return t;
    if (t.skeleton) {
      let i = t.skeleton.getBoneByName(e);
      if (i !== void 0) return i;
    }
    if (t.children) {
      let i = function(s) {
        for (let o = 0; o < s.length; o++) {
          let r = s[o];
          if (r.name === e || r.uuid === e) return r;
          let l = i(r.children);
          if (l) return l;
        }
        return null;
      }, n = i(t.children);
      if (n) return n;
    }
    return null;
  }
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  _getValue_direct(t, e) {
    t[e] = this.targetObject[this.propertyName];
  }
  _getValue_array(t, e) {
    let i = this.resolvedProperty;
    for (let n = 0, s = i.length; n !== s; ++n) t[e++] = i[n];
  }
  _getValue_arrayElement(t, e) {
    t[e] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(t, e) {
    this.resolvedProperty.toArray(t, e);
  }
  _setValue_direct(t, e) {
    this.targetObject[this.propertyName] = t[e];
  }
  _setValue_direct_setNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.needsUpdate = !0;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _setValue_array(t, e) {
    let i = this.resolvedProperty;
    for (let n = 0, s = i.length; n !== s; ++n) i[n] = t[e++];
  }
  _setValue_array_setNeedsUpdate(t, e) {
    let i = this.resolvedProperty;
    for (let n = 0, s = i.length; n !== s; ++n) i[n] = t[e++];
    this.targetObject.needsUpdate = !0;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
    let i = this.resolvedProperty;
    for (let n = 0, s = i.length; n !== s; ++n) i[n] = t[e++];
    this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _setValue_arrayElement(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e];
  }
  _setValue_arrayElement_setNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.needsUpdate = !0;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _setValue_fromArray(t, e) {
    this.resolvedProperty.fromArray(t, e);
  }
  _setValue_fromArray_setNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.needsUpdate = !0;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _getValue_unbound(t, e) {
    this.bind(), this.getValue(t, e);
  }
  _setValue_unbound(t, e) {
    this.bind(), this.setValue(t, e);
  }
  bind() {
    let t = this.node, e = this.parsedPath, i = e.objectName, n = e.propertyName, s = e.propertyIndex;
    if (t || (t = _be.findNode(this.rootNode, e.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
      console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
      return;
    }
    if (i) {
      let c = e.objectIndex;
      switch (i) {
        case "materials":
          if (!t.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.materials) {
            console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            return;
          }
          t = t.material.materials;
          break;
        case "bones":
          if (!t.skeleton) {
            console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          t = t.skeleton.bones;
          for (let h = 0; h < t.length; h++) if (t[h].name === c) {
            c = h;
            break;
          }
          break;
        case "map":
          if ("map" in t) {
            t = t.map;
            break;
          }
          if (!t.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.map) {
            console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            return;
          }
          t = t.material.map;
          break;
        default:
          if (t[i] === void 0) {
            console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          t = t[i];
      }
      if (c !== void 0) {
        if (t[c] === void 0) {
          console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
          return;
        }
        t = t[c];
      }
    }
    let o = t[n];
    if (o === void 0) {
      let c = e.nodeName;
      console.error("THREE.PropertyBinding: Trying to update property for track: " + c + "." + n + " but it wasn't found.", t);
      return;
    }
    let r = this.Versioning.None;
    this.targetObject = t, t.needsUpdate !== void 0 ? r = this.Versioning.NeedsUpdate : t.matrixWorldNeedsUpdate !== void 0 && (r = this.Versioning.MatrixWorldNeedsUpdate);
    let l = this.BindingType.Direct;
    if (s !== void 0) {
      if (n === "morphTargetInfluences") {
        if (!t.geometry) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          return;
        }
        if (!t.geometry.morphAttributes) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
          return;
        }
        t.morphTargetDictionary[s] !== void 0 && (s = t.morphTargetDictionary[s]);
      }
      l = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = s;
    } else o.fromArray !== void 0 && o.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (l = this.BindingType.EntireArray, this.resolvedProperty = o) : this.propertyName = n;
    this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][r];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
be.Composite = Ob;
be.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
be.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
be.prototype.GetterByBindingType = [be.prototype._getValue_direct, be.prototype._getValue_array, be.prototype._getValue_arrayElement, be.prototype._getValue_toArray];
be.prototype.SetterByBindingTypeAndVersioning = [[be.prototype._setValue_direct, be.prototype._setValue_direct_setNeedsUpdate, be.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [be.prototype._setValue_array, be.prototype._setValue_array_setNeedsUpdate, be.prototype._setValue_array_setMatrixWorldNeedsUpdate], [be.prototype._setValue_arrayElement, be.prototype._setValue_arrayElement_setNeedsUpdate, be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [be.prototype._setValue_fromArray, be.prototype._setValue_fromArray_setNeedsUpdate, be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var Yb = class {
  constructor(t, e, i = null, n = e.blendMode) {
    this._mixer = t, this._clip = e, this._localRoot = i, this.blendMode = n;
    let s = e.tracks, o = s.length, r = new Array(o), l = { endingStart: vs, endingEnd: vs };
    for (let c = 0; c !== o; ++c) {
      let h = s[c].createInterpolant(null);
      r[c] = h, h.settings = l;
    }
    this._interpolantSettings = l, this._interpolants = r, this._propertyBindings = new Array(o), this._cacheIndex = null, this._byClipCacheIndex = null, this._timeScaleInterpolant = null, this._weightInterpolant = null, this.loop = bf, this._loopCount = -1, this._startTime = null, this.time = 0, this.timeScale = 1, this._effectiveTimeScale = 1, this.weight = 1, this._effectiveWeight = 1, this.repetitions = 1 / 0, this.paused = !1, this.enabled = !0, this.clampWhenFinished = !1, this.zeroSlopeAtStart = !0, this.zeroSlopeAtEnd = !0;
  }
  play() {
    return this._mixer._activateAction(this), this;
  }
  stop() {
    return this._mixer._deactivateAction(this), this.reset();
  }
  reset() {
    return this.paused = !1, this.enabled = !0, this.time = 0, this._loopCount = -1, this._startTime = null, this.stopFading().stopWarping();
  }
  isRunning() {
    return this.enabled && !this.paused && this.timeScale !== 0 && this._startTime === null && this._mixer._isActiveAction(this);
  }
  isScheduled() {
    return this._mixer._isActiveAction(this);
  }
  startAt(t) {
    return this._startTime = t, this;
  }
  setLoop(t, e) {
    return this.loop = t, this.repetitions = e, this;
  }
  setEffectiveWeight(t) {
    return this.weight = t, this._effectiveWeight = this.enabled ? t : 0, this.stopFading();
  }
  getEffectiveWeight() {
    return this._effectiveWeight;
  }
  fadeIn(t) {
    return this._scheduleFading(t, 0, 1);
  }
  fadeOut(t) {
    return this._scheduleFading(t, 1, 0);
  }
  crossFadeFrom(t, e, i) {
    if (t.fadeOut(e), this.fadeIn(e), i) {
      let n = this._clip.duration, s = t._clip.duration, o = s / n, r = n / s;
      t.warp(1, o, e), this.warp(r, 1, e);
    }
    return this;
  }
  crossFadeTo(t, e, i) {
    return t.crossFadeFrom(this, e, i);
  }
  stopFading() {
    let t = this._weightInterpolant;
    return t !== null && (this._weightInterpolant = null, this._mixer._takeBackControlInterpolant(t)), this;
  }
  setEffectiveTimeScale(t) {
    return this.timeScale = t, this._effectiveTimeScale = this.paused ? 0 : t, this.stopWarping();
  }
  getEffectiveTimeScale() {
    return this._effectiveTimeScale;
  }
  setDuration(t) {
    return this.timeScale = this._clip.duration / t, this.stopWarping();
  }
  syncWith(t) {
    return this.time = t.time, this.timeScale = t.timeScale, this.stopWarping();
  }
  halt(t) {
    return this.warp(this._effectiveTimeScale, 0, t);
  }
  warp(t, e, i) {
    let n = this._mixer, s = n.time, o = this.timeScale, r = this._timeScaleInterpolant;
    r === null && (r = n._lendControlInterpolant(), this._timeScaleInterpolant = r);
    let l = r.parameterPositions, c = r.sampleValues;
    return l[0] = s, l[1] = s + i, c[0] = t / o, c[1] = e / o, this;
  }
  stopWarping() {
    let t = this._timeScaleInterpolant;
    return t !== null && (this._timeScaleInterpolant = null, this._mixer._takeBackControlInterpolant(t)), this;
  }
  getMixer() {
    return this._mixer;
  }
  getClip() {
    return this._clip;
  }
  getRoot() {
    return this._localRoot || this._mixer._root;
  }
  _update(t, e, i, n) {
    if (!this.enabled) {
      this._updateWeight(t);
      return;
    }
    let s = this._startTime;
    if (s !== null) {
      let l = (t - s) * i;
      l < 0 || i === 0 ? e = 0 : (this._startTime = null, e = i * l);
    }
    e *= this._updateTimeScale(t);
    let o = this._updateTime(e), r = this._updateWeight(t);
    if (r > 0) {
      let l = this._interpolants, c = this._propertyBindings;
      switch (this.blendMode) {
        case qf:
          for (let h = 0, d = l.length; h !== d; ++h) l[h].evaluate(o), c[h].accumulateAdditive(r);
          break;
        case dc:
        default:
          for (let h = 0, d = l.length; h !== d; ++h) l[h].evaluate(o), c[h].accumulate(n, r);
      }
    }
  }
  _updateWeight(t) {
    let e = 0;
    if (this.enabled) {
      e = this.weight;
      let i = this._weightInterpolant;
      if (i !== null) {
        let n = i.evaluate(t)[0];
        e *= n, t > i.parameterPositions[1] && (this.stopFading(), n === 0 && (this.enabled = !1));
      }
    }
    return this._effectiveWeight = e, e;
  }
  _updateTimeScale(t) {
    let e = 0;
    if (!this.paused) {
      e = this.timeScale;
      let i = this._timeScaleInterpolant;
      if (i !== null) {
        let n = i.evaluate(t)[0];
        e *= n, t > i.parameterPositions[1] && (this.stopWarping(), e === 0 ? this.paused = !0 : this.timeScale = e);
      }
    }
    return this._effectiveTimeScale = e, e;
  }
  _updateTime(t) {
    let e = this._clip.duration, i = this.loop, n = this.time + t, s = this._loopCount, o = i === Mf;
    if (t === 0) return s === -1 ? n : o && (s & 1) === 1 ? e - n : n;
    if (i === qu) {
      s === -1 && (this._loopCount = 0, this._setEndings(!0, !0, !1));
      t: {
        if (n >= e) n = e;
        else if (n < 0) n = 0;
        else {
          this.time = n;
          break t;
        }
        this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, this.time = n, this._mixer.dispatchEvent({ type: "finished", action: this, direction: t < 0 ? -1 : 1 });
      }
    } else {
      if (s === -1 && (t >= 0 ? (s = 0, this._setEndings(!0, this.repetitions === 0, o)) : this._setEndings(this.repetitions === 0, !0, o)), n >= e || n < 0) {
        let r = Math.floor(n / e);
        n -= e * r, s += Math.abs(r);
        let l = this.repetitions - s;
        if (l <= 0) this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, n = t > 0 ? e : 0, this.time = n, this._mixer.dispatchEvent({ type: "finished", action: this, direction: t > 0 ? 1 : -1 });
        else {
          if (l === 1) {
            let c = t < 0;
            this._setEndings(c, !c, o);
          } else this._setEndings(!1, !1, o);
          this._loopCount = s, this.time = n, this._mixer.dispatchEvent({ type: "loop", action: this, loopDelta: r });
        }
      } else this.time = n;
      if (o && (s & 1) === 1) return e - n;
    }
    return n;
  }
  _setEndings(t, e, i) {
    let n = this._interpolantSettings;
    i ? (n.endingStart = Ts, n.endingEnd = Ts) : (t ? n.endingStart = this.zeroSlopeAtStart ? Ts : vs : n.endingStart = Po, e ? n.endingEnd = this.zeroSlopeAtEnd ? Ts : vs : n.endingEnd = Po);
  }
  _scheduleFading(t, e, i) {
    let n = this._mixer, s = n.time, o = this._weightInterpolant;
    o === null && (o = n._lendControlInterpolant(), this._weightInterpolant = o);
    let r = o.parameterPositions, l = o.sampleValues;
    return r[0] = s, l[0] = e, r[1] = s + t, l[1] = i, this;
  }
}, Wb = new Float32Array(1), Kb = class extends $n {
  constructor(t) {
    super(), this._root = t, this._initMemoryManager(), this._accuIndex = 0, this.time = 0, this.timeScale = 1;
  }
  _bindAction(t, e) {
    let i = t._localRoot || this._root, n = t._clip.tracks, s = n.length, o = t._propertyBindings, r = t._interpolants, l = i.uuid, c = this._bindingsByRootAndName, h = c[l];
    h === void 0 && (h = {}, c[l] = h);
    for (let d = 0; d !== s; ++d) {
      let u = n[d], A = u.name, p = h[A];
      if (p !== void 0) ++p.referenceCount, o[d] = p;
      else {
        if (p = o[d], p !== void 0) {
          p._cacheIndex === null && (++p.referenceCount, this._addInactiveBinding(p, l, A));
          continue;
        }
        let g = e && e._propertyBindings[d].binding.parsedPath;
        p = new Db(be.create(i, A, g), u.ValueTypeName, u.getValueSize()), ++p.referenceCount, this._addInactiveBinding(p, l, A), o[d] = p;
      }
      r[d].resultBuffer = p.buffer;
    }
  }
  _activateAction(t) {
    if (!this._isActiveAction(t)) {
      if (t._cacheIndex === null) {
        let i = (t._localRoot || this._root).uuid, n = t._clip.uuid, s = this._actionsByClip[n];
        this._bindAction(t, s && s.knownActions[0]), this._addInactiveAction(t, n, i);
      }
      let e = t._propertyBindings;
      for (let i = 0, n = e.length; i !== n; ++i) {
        let s = e[i];
        s.useCount++ === 0 && (this._lendBinding(s), s.saveOriginalState());
      }
      this._lendAction(t);
    }
  }
  _deactivateAction(t) {
    if (this._isActiveAction(t)) {
      let e = t._propertyBindings;
      for (let i = 0, n = e.length; i !== n; ++i) {
        let s = e[i];
        --s.useCount === 0 && (s.restoreOriginalState(), this._takeBackBinding(s));
      }
      this._takeBackAction(t);
    }
  }
  _initMemoryManager() {
    this._actions = [], this._nActiveActions = 0, this._actionsByClip = {}, this._bindings = [], this._nActiveBindings = 0, this._bindingsByRootAndName = {}, this._controlInterpolants = [], this._nActiveControlInterpolants = 0;
    let t = this;
    this.stats = { actions: { get total() {
      return t._actions.length;
    }, get inUse() {
      return t._nActiveActions;
    } }, bindings: { get total() {
      return t._bindings.length;
    }, get inUse() {
      return t._nActiveBindings;
    } }, controlInterpolants: { get total() {
      return t._controlInterpolants.length;
    }, get inUse() {
      return t._nActiveControlInterpolants;
    } } };
  }
  _isActiveAction(t) {
    let e = t._cacheIndex;
    return e !== null && e < this._nActiveActions;
  }
  _addInactiveAction(t, e, i) {
    let n = this._actions, s = this._actionsByClip, o = s[e];
    if (o === void 0) o = { knownActions: [t], actionByRoot: {} }, t._byClipCacheIndex = 0, s[e] = o;
    else {
      let r = o.knownActions;
      t._byClipCacheIndex = r.length, r.push(t);
    }
    t._cacheIndex = n.length, n.push(t), o.actionByRoot[i] = t;
  }
  _removeInactiveAction(t) {
    let e = this._actions, i = e[e.length - 1], n = t._cacheIndex;
    i._cacheIndex = n, e[n] = i, e.pop(), t._cacheIndex = null;
    let s = t._clip.uuid, o = this._actionsByClip, r = o[s], l = r.knownActions, c = l[l.length - 1], h = t._byClipCacheIndex;
    c._byClipCacheIndex = h, l[h] = c, l.pop(), t._byClipCacheIndex = null;
    let d = r.actionByRoot, u = (t._localRoot || this._root).uuid;
    delete d[u], l.length === 0 && delete o[s], this._removeInactiveBindingsForAction(t);
  }
  _removeInactiveBindingsForAction(t) {
    let e = t._propertyBindings;
    for (let i = 0, n = e.length; i !== n; ++i) {
      let s = e[i];
      --s.referenceCount === 0 && this._removeInactiveBinding(s);
    }
  }
  _lendAction(t) {
    let e = this._actions, i = t._cacheIndex, n = this._nActiveActions++, s = e[n];
    t._cacheIndex = n, e[n] = t, s._cacheIndex = i, e[i] = s;
  }
  _takeBackAction(t) {
    let e = this._actions, i = t._cacheIndex, n = --this._nActiveActions, s = e[n];
    t._cacheIndex = n, e[n] = t, s._cacheIndex = i, e[i] = s;
  }
  _addInactiveBinding(t, e, i) {
    let n = this._bindingsByRootAndName, s = this._bindings, o = n[e];
    o === void 0 && (o = {}, n[e] = o), o[i] = t, t._cacheIndex = s.length, s.push(t);
  }
  _removeInactiveBinding(t) {
    let e = this._bindings, i = t.binding, n = i.rootNode.uuid, s = i.path, o = this._bindingsByRootAndName, r = o[n], l = e[e.length - 1], c = t._cacheIndex;
    l._cacheIndex = c, e[c] = l, e.pop(), delete r[s], Object.keys(r).length === 0 && delete o[n];
  }
  _lendBinding(t) {
    let e = this._bindings, i = t._cacheIndex, n = this._nActiveBindings++, s = e[n];
    t._cacheIndex = n, e[n] = t, s._cacheIndex = i, e[i] = s;
  }
  _takeBackBinding(t) {
    let e = this._bindings, i = t._cacheIndex, n = --this._nActiveBindings, s = e[n];
    t._cacheIndex = n, e[n] = t, s._cacheIndex = i, e[i] = s;
  }
  _lendControlInterpolant() {
    let t = this._controlInterpolants, e = this._nActiveControlInterpolants++, i = t[e];
    return i === void 0 && (i = new Ou(new Float32Array(2), new Float32Array(2), 1, Wb), i.__cacheIndex = e, t[e] = i), i;
  }
  _takeBackControlInterpolant(t) {
    let e = this._controlInterpolants, i = t.__cacheIndex, n = --this._nActiveControlInterpolants, s = e[n];
    t.__cacheIndex = n, e[n] = t, s.__cacheIndex = i, e[i] = s;
  }
  clipAction(t, e, i) {
    let n = e || this._root, s = n.uuid, o = typeof t == "string" ? Ol.findByName(n, t) : t, r = o !== null ? o.uuid : t, l = this._actionsByClip[r], c = null;
    if (i === void 0 && (o !== null ? i = o.blendMode : i = dc), l !== void 0) {
      let d = l.actionByRoot[s];
      if (d !== void 0 && d.blendMode === i) return d;
      c = l.knownActions[0], o === null && (o = c._clip);
    }
    if (o === null) return null;
    let h = new Yb(this, o, e, i);
    return this._bindAction(h, c), this._addInactiveAction(h, r, s), h;
  }
  existingAction(t, e) {
    let i = e || this._root, n = i.uuid, s = typeof t == "string" ? Ol.findByName(i, t) : t, o = s ? s.uuid : t, r = this._actionsByClip[o];
    return r !== void 0 && r.actionByRoot[n] || null;
  }
  stopAllAction() {
    let t = this._actions, e = this._nActiveActions;
    for (let i = e - 1; i >= 0; --i) t[i].stop();
    return this;
  }
  update(t) {
    t *= this.timeScale;
    let e = this._actions, i = this._nActiveActions, n = this.time += t, s = Math.sign(t), o = this._accuIndex ^= 1;
    for (let c = 0; c !== i; ++c) e[c]._update(n, t, s, o);
    let r = this._bindings, l = this._nActiveBindings;
    for (let c = 0; c !== l; ++c) r[c].apply(o);
    return this;
  }
  setTime(t) {
    this.time = 0;
    for (let e = 0; e < this._actions.length; e++) this._actions[e].time = 0;
    return this.update(t);
  }
  getRoot() {
    return this._root;
  }
  uncacheClip(t) {
    let e = this._actions, i = t.uuid, n = this._actionsByClip, s = n[i];
    if (s !== void 0) {
      let o = s.knownActions;
      for (let r = 0, l = o.length; r !== l; ++r) {
        let c = o[r];
        this._deactivateAction(c);
        let h = c._cacheIndex, d = e[e.length - 1];
        c._cacheIndex = null, c._byClipCacheIndex = null, d._cacheIndex = h, e[h] = d, e.pop(), this._removeInactiveBindingsForAction(c);
      }
      delete n[i];
    }
  }
  uncacheRoot(t) {
    let e = t.uuid, i = this._actionsByClip;
    for (let o in i) {
      let r = i[o].actionByRoot, l = r[e];
      l !== void 0 && (this._deactivateAction(l), this._removeInactiveAction(l));
    }
    let n = this._bindingsByRootAndName, s = n[e];
    if (s !== void 0) for (let o in s) {
      let r = s[o];
      r.restoreOriginalState(), this._removeInactiveBinding(r);
    }
  }
  uncacheAction(t, e) {
    let i = this.existingAction(t, e);
    i !== null && (this._deactivateAction(i), this._removeInactiveAction(i));
  }
};
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: ec } }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = ec);
var Hb = `
#define LOOK_WRAP 0.22
#define LOOK_WARM vec3( 0.16, 0.06, -0.01 )
#define LOOK_RIM 0.34
#define LOOK_KEY vec3( 1.2, 1.03, 0.76 )
#define LOOK_FILL vec3( 0.8, 0.9, 1.22 )
#define LOOK_AO 0.62
#define LOOK_SAT 1.14
#define LOOK_TINT vec3( 1.03, 1.0, 0.96 )
float lookH( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float lookN( vec2 p ) { vec2 i = floor( p ); vec2 f = fract( p ); vec2 u = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( lookH( i ), lookH( i + vec2( 1, 0 ) ), u.x ), mix( lookH( i + vec2( 0, 1 ) ), lookH( i + vec2( 1, 1 ) ), u.x ), u.y ); }
`, cd = !1;
function jb() {
  if (cd) return;
  cd = !0;
  let a = jt;
  a.shadowmap_pars_vertex += `
varying vec3 vLookW;
`, a.shadowmap_vertex += `
{
  vec4 lkP = vec4( transformed, 1.0 );
  #ifdef USE_BATCHING
  lkP = batchingMatrix * lkP;
  #endif
  #ifdef USE_INSTANCING
  lkP = instanceMatrix * lkP;
  #endif
  vLookW = ( modelMatrix * lkP ).xyz;
}
`, a.lights_pars_begin = `
#ifndef LOOK_DEFS
#define LOOK_DEFS 1
${Hb}
#endif
` + a.lights_pars_begin, a.shadowmap_pars_fragment += `
varying vec3 vLookW;
#define LOOK_LIT 1
`;
  let t = "vec3 irradiance = dotNL * directLight.color;", e = `float lkW = dot( geometryNormal, directLight.direction );
	vec3 irradiance = saturate( ( lkW + LOOK_WRAP ) / ( 1.0 + LOOK_WRAP ) ) * directLight.color * LOOK_KEY;
	irradiance += directLight.color * LOOK_WARM * ( smoothstep( -0.3, 0.05, lkW ) - smoothstep( 0.05, 0.5, lkW ) );`;
  for (let i of ["lights_lambert_pars_fragment", "lights_phong_pars_fragment", "lights_physical_pars_fragment"]) a[i].includes(t) && (a[i] = a[i].replace(t, e));
  a.color_fragment += `
#ifdef LOOK_LIT
{
  vec3 lkC = diffuseColor.rgb;
  float lkG = step( lkC.r * 1.08, lkC.g ) * step( lkC.b * 1.05, lkC.g );
  float lkN = lookN( vLookW.xz * 0.42 ) - 0.5 + ( lookN( vLookW.xz * 1.7 + 7.0 ) - 0.5 ) * 0.4;
  diffuseColor.rgb *= 1.0 + lkG * vec3( 0.1 * lkN - 0.1, 0.1 * lkN - 0.05, -0.06 * lkN - 0.16 );
}
#endif
`, a.lights_fragment_end = `
#if defined( LOOK_LIT ) && defined( RE_IndirectDiffuse )
{
  float lkUp = inverseTransformDirection( geometryNormal, viewMatrix ).y;
  float lkF = pow( 1.0 - saturate( dot( geometryNormal, geometryViewDir ) ), 3.0 );
  #if NUM_HEMI_LIGHTS > 0
  irradiance += hemisphereLights[ 0 ].skyColor * lkF * LOOK_RIM * saturate( 0.35 + lkUp );
  #endif
  float lkH = vLookW.y;
  float lkAO = ( 1.0 - smoothstep( 0.0, 0.8, lkH ) ) * step( -0.08, lkH ) * ( 1.0 - smoothstep( 0.35, 0.8, lkUp ) );
  irradiance *= ( 1.0 - LOOK_AO * lkAO ) * LOOK_FILL;
  reflectedLight.directDiffuse *= 1.0 - LOOK_AO * 0.6 * lkAO;
  reflectedLight.indirectDiffuse *= vec3( 0.97, 0.97, 1.04 );
}
#endif
` + a.lights_fragment_end, a.opaque_fragment = `
#ifdef LOOK_LIT
{
  float lkL = dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) );
  float lkM = 1.0 - abs( clamp( lkL, 0.0, 1.0 ) * 2.0 - 1.0 );
  outgoingLight = max( mix( vec3( lkL ), outgoingLight, mix( 1.04, LOOK_SAT + 0.06, lkM ) ), 0.0 );
  outgoingLight *= mix( vec3( 0.93, 0.95, 1.08 ), LOOK_TINT, smoothstep( 0.05, 0.45, lkL ) );
}
#endif
` + a.opaque_fragment, a.fog_fragment = `
#if defined( LOOK_LIT ) && defined( USE_FOG )
{
  float lkD = length( vLookW - cameraPosition );
  float lkA = smoothstep( 12.0, 48.0, lkD ) * 0.55;
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor * vec3( 0.95, 0.99, 1.05 ), lkA );
}
#endif
` + a.fog_fragment;
}
jb();
var Yo = 12, Ss = { value: { x: 0, y: 0, z: 0, w: 0 } }, Hu = { value: Array.from({ length: Yo }, () => new Zt(999, 999, 0.01, 0)) }, Jb = `
uniform vec4 uCloud;
uniform vec4 uCloudP[${Yo}];
float cwH(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 23758.5453); }
float cwN(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(cwH(i),cwH(i+vec2(1,0)),u.x),mix(cwH(i+vec2(0,1)),cwH(i+vec2(1,1)),u.x),u.y); }
float cloudShade(vec2 p){
  if (uCloud.z < 0.001) return 1.0;
  float best = 9.0;
  for (int i = 0; i < ${Yo}; i++) {
    if (float(i) >= uCloud.w) break;
    vec2 d = (p - uCloudP[i].xy) / (uCloudP[i].z * vec2(1.3, 0.9));
    best = min(best, length(d));
  }
  if (best > 1.25) return 1.0;
  float n = cwN(p * 0.42 + uCloud.xy) * 0.7 + cwN(p * 1.1 - uCloud.yx) * 0.3 - 0.5;
  return 1.0 - (1.0 - smoothstep(0.42, 1.0, best + n * 0.38)) * uCloud.z;
}
`, hd = !1;
function Zb() {
  if (hd) return;
  hd = !0;
  let a = jt;
  a.shadowmap_pars_vertex += `
#ifdef USE_SHADOWMAP
varying vec2 vCloudW;
#endif
`, a.shadowmap_vertex += `
#ifdef USE_SHADOWMAP
vCloudW = worldPosition.xz;
#endif
`, a.shadowmap_pars_fragment += `
#ifdef USE_SHADOWMAP
varying vec2 vCloudW;
${Jb}
#endif
`;
  let t = "directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;";
  a.lights_fragment_begin.includes(t) && (a.lights_fragment_begin = `#ifdef USE_SHADOWMAP
float cloudK = cloudShade( vCloudW );
#endif
` + a.lights_fragment_begin.replace(t, t + `
		directLight.color *= cloudK;`), a.lights_fragment_end += `
#ifdef USE_SHADOWMAP
reflectedLight.indirectDiffuse *= mix( 1.0, cloudK, 0.5 );
#endif
`);
  let e = zi;
  for (let i of ["standard", "physical", "lambert", "phong", "toon"]) e[i] && (e[i].uniforms.uCloud = Ss, e[i].uniforms.uCloudP = Hu);
}
Zb();
var mo = null, dd = /* @__PURE__ */ new Map(), ud = null;
function Xb() {
  if (mo) return mo;
  let a = document.createElement("canvas");
  a.width = a.height = 64;
  let t = a.getContext("2d"), e = t.createRadialGradient(32, 32, 0, 32, 32, 32);
  return e.addColorStop(0, "rgba(255,255,255,1)"), e.addColorStop(0.45, "rgba(255,255,255,0.55)"), e.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = e, t.fillRect(0, 0, 64, 64), mo = new _o(a), mo;
}
function ui(a = 0.45, t = 0.32) {
  let e = Math.round(t * 20), i = dd.get(e);
  i || (i = new we({ map: Xb(), color: 2365498, transparent: !0, opacity: e / 20, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: !1 }), dd.set(e, i)), ud ??= new ts(1, 20).rotateX(-Math.PI / 2);
  let n = new Ft(ud, i);
  return n.scale.setScalar(a), n.position.y = 0.03, n.renderOrder = 1, n;
}
function _b(a, t) {
  let e = ui(1, t), i = new ze(e.geometry, e.material, Math.max(1, a.length)), n = new vt();
  return a.forEach((s, o) => i.setMatrixAt(o, n.makeScale(s.r, 1, s.r).setPosition(s.x, 0.03, s.z))), i.count = a.length, i.renderOrder = 1, i.computeBoundingSphere(), i.name = "contact-shadows", i;
}
function campGroundInk60() {
  let neutral = document.createElement("canvas");
  neutral.width = neutral.height = 2;
  let brush = neutral.getContext("2d");
  brush.fillStyle = "rgb(128,128,128)", brush.fillRect(0, 0, 2, 2);
  let texture = new _o(neutral);
  texture.name = "Camp grass strokes and trail grit", texture.wrapS = texture.wrapT = Ps;
  let image = new Image();
  return image.onload = () => {
    texture.image = image, texture.needsUpdate = !0;
  }, image.src = "assets/images/ui/img-7cd57d6105.png", texture;
}
