// node --test scripts/test-tools.mjs
// 仅在内存里打包源码，模拟浏览器和所有网络请求。
import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { resolve } from 'node:path';

const storage = new Map();
globalThis.window = {
  addEventListener() {},
  setTimeout(fn, delay) { return setTimeout(fn, delay < 1000 ? 0 : delay); },
  clearTimeout, setInterval, clearInterval,
};
Object.defineProperty(globalThis, 'localStorage', { value: {
  getItem: key => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
  removeItem: key => storage.delete(key),
}});
let respond;
globalThis.fetch = async (url, options) => {
  const path = new URL(url).pathname.slice('/api'.length);
  const data = await respond(path, options.method);
  return Response.json(data);
};
const ok = Value => ({ State: 0, Value });
const { outputFiles } = await build({
  stdin: {
    contents: [
      'lib/guidepost-market', 'lib/guidepost', 'lib/guidepost-history', 'lib/temple-scan', 'lib/temple-trade',
      'tools/query-task', 'lib/toast', 'lib/rate-limit', 'tools/mount', 'components/stardust-boost/plan', 'components/stardust-boost/execute',
      'tools/order-book', 'lib/charts', 'lib/weekly-history', 'lib/order-book', 'lib/auction-cost', 'lib/order-actions', 'lib/order-snapshot', 'lib/order-scan', 'store/auto-replenish', 'lib/class-merge',
    ].map(path => `export * from '@/${path}';`).join('\n') + `\nexport { createElement, render } from 'preact';`,
    resolveDir: process.cwd(),
  },
  bundle: true, write: false, format: 'esm', jsx: 'automatic',
  alias: { '@': resolve('src'), react: 'preact/compat' },
});
const {
  scanGuidepostMarket, checkTarget, guidepostSources, castGuidepost,
  filterGuidepostSources, recordGuidepost, guidepostWeeks, guidepostKey,
  useQueryTask, toast, createElement, render, createRateLimiter,
  scanTemples, ignoreTemple, restoreTemple, refreshTempleHolding, visibleTemples, summarizeAsks,
  templeNeeds, forTempleGoal, templeSellOrders, estimateBuyCost, submitTempleOrder, readAuctionOffer,
  keepToolsMounted, OrderCharacter, readBook, belowMarket, levelName, levelColor, groupName, groupLevels, levelGroup, repeatedCharacters, latestPerWeek, bidSpend, weeklyHistory, auctionPeriod, readAuction, reviseAuction,
  auctionLevels, loadAuctionLevels, auctionSummary, shareScale, splitChunks, getRatio, executeBoost, runOrderScan, getCachedScan, measureAuctionCost,
  editBuyOrder, loadOrderSnapshot, saveOrderSnapshot, useAutoReplenishStore: store, mergeClassNames,
} = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));

test('中断只通知一次，旧任务不能清除新查询，正常完成不提示', async t => {
  const messages = [];
  t.mock.method(toast, 'info', message => messages.push(message));
  const root = { nodeType: 1, childNodes: [] };
  globalThis.document = { documentElement: root };
  t.after(() => { delete globalThis.document; });
  let query;
  function Probe({ previous, open = true }) {
    query = useQueryTask(open, previous);
    return null;
  }
  render(createElement(Probe, { previous: false }), root);
  const old = query.start('first');
  assert.equal(query.start('duplicate'), undefined);
  query.interrupt();
  query.interrupt();
  assert.equal(old.aborted, true);
  assert.deepEqual(messages, ['查询已中断，未保存不完整的结果']);
  render(createElement(Probe, { previous: true }), root);
  assert.equal(query.notice, messages[0]);
  const next = query.start('second');
  query.finish(old);
  await Promise.resolve();
  assert.equal(query.progress, 'second');
  assert.equal(query.notice, '');
  query.finish(next);
  query.interrupt();
  assert.equal(messages.length, 1);
  query.start('third');
  query.interrupt();
  await Promise.resolve();
  assert.equal(query.progress, null);
  assert.equal(query.notice, '查询已中断，已保留上一次结果');
  assert.equal(messages[1], query.notice);
  const onClose = query.start('fourth');
  render(createElement(Probe, { previous: true, open: false }), root);
  // 再渲染一次，触发上一次渲染的 useEffect。
  render(createElement(Probe, { previous: true, open: false }), root);
  assert.equal(onClose.aborted, true);
  assert.equal(messages.length, 3);
  render(null, root);
});

test('道标先筛现价再逐个读取盘口，等价入选，降序聚合所有达标档位', async () => {
  const market = [99.99, 100, 201, 101, 105].map((Current, i) => ({ Id: i+1, Current, Level: i }));
  const calls = [];
  respond = path => {
    calls.push(path);
    if (path.startsWith('/chara/recent/')) return ok({ TotalItems: 5, Items: market.slice(0, Number(path.split('/').pop())) });
    if (path.endsWith('/2')) return ok({ Bids: [{ Price: 100, Amount: 15 }] });
    if (path.endsWith('/3')) return ok({ Bids: [{ Price: 99, Amount: 20 }, { Price: 110, Amount: 0 }] });
    if (path.endsWith('/4')) return ok({ Bids: [
      { Price: 100, Amount: 1 }, { Price: 105.25, Amount: 2 }, { Price: 90, Amount: 8 },
    ] });
    return { State: 1 };
  };
  const signal = new AbortController().signal;
  await assert.rejects(scanGuidepostMarket(0, signal, () => {}), /价格/);
  assert.equal(calls.length, 0);
  const scan = await scanGuidepostMarket(100, signal, () => {});
  assert.equal(scan.failed, 1);
  assert.equal(scan.candidates, 4);
  assert.equal(calls.length, 6);
  assert.ok(!calls.includes('/chara/depth/1'));
  assert.deepEqual(scan.rows.map(r => [r.characterId, r.price, r.shares, r.total]),
    [[4, 105.25, 3, 310.50], [2, 100, 15, 1500]]);
});

test('道标遇到服务器限流立即停止派发后续盘口', async t => {
  const Items = Array.from({ length: 12 }, (_, i) => ({ Id: i + 1, Current: 100, Level: 0 }));
  let reads = 0;
  t.mock.method(globalThis, 'fetch', async url => {
    if (url.includes('/recent/')) return Response.json(ok({ TotalItems: Items.length, Items }));
    reads++;
    return Response.json({}, { status: 429 });
  });
  await assert.rejects(scanGuidepostMarket(100, new AbortController().signal, () => {}), /限流/);
  assert.equal(reads, 1);
});

test('道标拒绝不完整市场数据，中断后不再拉取盘口', async () => {
  const task = new AbortController();
  const item = { Id: 1, Current: 200, Level: 0 };
  respond = () => ok({ TotalItems: 2, Items: [item, item] });
  await assert.rejects(scanGuidepostMarket(100, task.signal, () => {}), /不完整/);
  let requests = 0;
  respond = () => { requests++; return ok({ TotalItems: 1, Items: [item] }); };
  await assert.rejects(scanGuidepostMarket(100, task.signal, () => task.abort()), { name: 'AbortError' });
  assert.equal(requests, 2);
});

const tower = (CharacterId, Assets, Sacrifices, Refine, CharacterLevel = 4) => ({
  CharacterId, Assets, Sacrifices, Refine, CharacterLevel, Level: 1, UserId: 7, Name: '塔' + CharacterId,
});
test('建塔补充按上限判断目标，恢复部分每股补两点，奇数向上取整', () => {
  assert.equal(templeNeeds(484,4241,500), null);
  assert.equal(templeNeeds(484,4241,2500), null);
  assert.deepEqual(templeNeeds(484,4241,12500), {goal:12500,restore:1879,upgrade:8259,missing:10138});
  assert.equal(templeNeeds(5480,15698,12500), null);
  assert.equal(templeNeeds(0,0,500), null);
  assert.equal(templeNeeds(0,50,500,20).missing,455);
  assert.equal(templeNeeds(0,105,500,450).missing,0);
  assert.equal(templeNeeds(107,108,500,null).missing,null);
  for (const goal of [500,2500,12500]) {
    assert.equal(templeNeeds(0,goal,goal), null);
    assert.equal(templeNeeds(goal-1,goal-1,goal).missing, 1);
    assert.equal(templeNeeds(goal-3,goal-1,goal).missing, 2);
  }
});

test('建塔补充遍历分页，按目标过滤，保留零级塔和已补满但上限不足的塔', async () => {
  const pages = [
    [{...tower(1, 0, 100), Level: 0}, tower(2, 0, 500), tower(3, 500, 500)],
    [{...tower(4, 2300, 2500), Level: 2}, {...tower(5, 5480, 15698, 0, 0), Level: 3}],
  ];
  const calls = [];
  respond = (path, method) => {
    calls.push({ path, method });
    if (path === '/chara/user/assets') return ok({ Id: 7, Name: 'me' });
    if (path.startsWith('/chara/user/temple/')) {
      const CurrentPage = Number(path.split('/')[5]);
      return ok({ CurrentPage, TotalPages: 2, TotalItems: 5, Items: pages[CurrentPage - 1] });
    }
    if (path.startsWith('/chara/depth/')) {
      if (path.endsWith('/4')) return ok({ Asks: [] });
      if (path.endsWith('/3')) throw new Error('offline');
      return ok({ Asks: [{ Price: 15, Amount: 10 }, { Price: 12.5, Amount: 20 }, { Price: 0, Amount: 300, Type: 1 }] });
    }
    const CharacterId = Number(path.split('/')[3]);
    if (path.endsWith('/me/false')) return ok({
      CharacterId, UserId: CharacterId === 3 ? 8 : 7,
      Total: CharacterId === 1 ? 400 : 0, Amount: CharacterId === 1 ? 200 : 0,
    });
    if (path.includes('/blueleaf/')) return ok({ CharacterId, Amount: 50, Total: 90 });
    if (path.includes('/tinygrail/')) return ok({ CharacterId: CharacterId === 3 ? 7 : CharacterId, Amount: 0, Total: 10 });
    throw new Error(path);
  };
  const updates = [];
  const result = await scanTemples(new AbortController().signal, (...args) => updates.push(args));
  assert.equal(result.checked, 5);
  assert.equal(result.partial, 1);
  const plans = forTempleGoal(result.rows, 12500);
  assert.deepEqual(plans.map(r => [r.characterId, r.missing, r.valhalla, r.gensokyo, r.lowest, r.shares, r.unpriced]),
    [[1,12250,0,50,12.5,30,300],[2,12250,0,50,12.5,30,300],[3,null,null,50,null,null,0],[4,10100,0,50,null,0,0]]);
  assert.deepEqual(plans.map(r => [r.held, r.available]), [[400,200],[0,0],[null,null],[0,0]]);
  assert.equal(calls.length, 19);
  assert.ok(calls.every(call => call.method === 'GET'));
  assert.deepEqual(updates.filter(([stage]) => stage === 'market'), [0,1,2,3,4].map(done => ['market', done, 4]));
  assert.deepEqual(forTempleGoal(result.rows, 500).map(t => t.characterId), [1]);
  assert.equal(forTempleGoal(result.rows, 500)[0].missing, 250);
  assert.deepEqual(forTempleGoal(result.rows, 2500).map(t => t.characterId), [1,2,3]);
  assert.deepEqual(visibleTemples(plans, '', 'missing', false).map(t => t.characterId), [4,1,2,3]);
  assert.deepEqual(visibleTemples(plans, '', 'held', true).map(t => t.characterId), [1,2,4,3]);
  assert.deepEqual(visibleTemples(plans, ' 塔4 ', 'shares', true).map(t => t.characterId), [4]);
  assert.deepEqual(visibleTemples(plans, '', 'shares', false).map(t => t.characterId), [4,1,2,3]);
  assert.deepEqual(summarizeAsks([{Price:0,Amount:15,Type:1},{Price:15,Amount:0}]), {lowest:null,shares:0,unpriced:15});
});

test('建塔忽略按账号保存，跨等级排除，后续跳过四项请求，恢复只查一个角色', async () => {
  let owner = 7, reads = 0;
  const scan = () => scanTemples(new AbortController().signal, () => {});
  respond = path => {
    if (path.endsWith('/assets')) return ok({ Id: owner, Name: 'me' });
    if (path.includes('/temple/')) return ok({ CurrentPage:1, TotalPages:1, TotalItems:2,
      Items: [11,12].map(id => ({...tower(id, 50, 100), UserId: owner})) });
    reads++;
    if (path.includes('/depth/')) return ok({ Asks: [] });
    return ok({ UserId:owner, CharacterId:Number(path.split('/')[3]), Amount:25, Total:30 });
  };
  const original = await scan();
  const ignored = ignoreTemple(original, 11);
  assert.equal(original.rows.length, 2);
  for (const goal of [500,2500,12500]) assert.deepEqual(forTempleGoal(ignored.rows,goal).map(r=>r.characterId), [12]);
  reads = 0;
  const again = await scan();
  assert.equal(reads, 4);
  assert.deepEqual(again.ignored.map(r=>r.characterId), [11]);
  owner = 8;
  assert.equal((await scan()).rows.length, 2);
  owner = 7;
  await assert.rejects(restoreTemple(again, 11, AbortSignal.abort()), {name:'AbortError'});
  assert.equal((await scan()).ignored.length, 1);
  reads = 0;
  const restored = await restoreTemple(again, 11, new AbortController().signal);
  assert.equal(reads, 4);
  assert.equal(restored.ignored.length, 0);
  assert.equal(restored.rows.find(r => r.characterId === 11).available, 25);
  assert.equal((await scan()).rows.length, 2);
});

test('建塔返回乱序时按完整角色计数，不按累计请求数除以四', async () => {
  const updates = [];
  let release, beforeLast;
  const blocked = new Promise(resolve => { release = resolve; });
  respond = async path => {
    if (path.endsWith('/assets')) return ok({ Id: 7, Name: 'me' });
    if (path.includes('/temple/')) return ok({ CurrentPage:1, TotalPages:1, TotalItems:2,
      Items:[tower(1, 0, 100), tower(2, 0, 100)] });
    if (path.includes('/user/1/me/')) await blocked;
    if (path.endsWith('/depth/2')) {
      beforeLast = [...updates];
      release();
      return ok({ Asks: [] });
    }
    if (path.endsWith('/depth/1')) return ok({ Asks: [] });
    return ok({ UserId:7, CharacterId:Number(path.split('/')[3]), Amount:0, Total:0 });
  };
  const result = await scanTemples(new AbortController().signal, (stage,done) => {
    if (stage === 'market') updates.push(done);
  });
  assert.equal(result.partial, 0);
  assert.deepEqual(beforeLast, [0]);
  assert.deepEqual(updates, [0,1,2]);
});

test('建塔遇到限流停止，不把未查全的角色算入进度', async t => {
  const updates = [];
  let reads = 0;
  t.mock.method(globalThis, 'fetch', async url => {
    if (url.endsWith('/assets')) return Response.json(ok({ Id: 7, Name: 'me' }));
    if (url.includes('/temple/')) return Response.json(ok({ CurrentPage:1, TotalPages:1, TotalItems:2,
      Items:[tower(1, 0, 100), tower(2, 0, 100)] }));
    reads++;
    return Response.json({}, {status:429});
  });
  const scan = await scanTemples(new AbortController().signal, (...args) => updates.push(args));
  assert.equal(reads, 1);
  assert.equal(scan.limited, true);
  assert.equal(scan.partial, 2);
  assert.deepEqual(updates.at(-1), ['market',0,2]);
});

test('建塔查询并发对照，12 个角色共 48 次请求，每次模拟耗时 550 ms', async () => {
  const Items = Array.from({length:12}, (_, i) => tower(i+1, 0, 100));
  let active = 0, peak = 0, requests = 0;
  async function read() {
    peak = Math.max(peak, ++active);
    requests++;
    await new Promise(resolve => setTimeout(resolve, 550));
    active--;
  }
  const limit = createRateLimiter(12);
  const start = performance.now();
  await Promise.all(Array.from({length:6}, async () => {
    for (let i=0; i<8; i++) { await limit(); await read(); }
  }));
  const before = performance.now() - start;
  const oldPeak = peak;
  active = peak = requests = 0;
  respond = async path => {
    if (path.endsWith('/assets')) return ok({ Id: 7, Name: 'me' });
    if (path.includes('/temple/')) return ok({ CurrentPage:1, TotalPages:1, TotalItems:Items.length, Items });
    await read();
    if (path.includes('/depth/')) return ok({ Asks: [] });
    return ok({ UserId:7, CharacterId:Number(path.split('/')[3]), Amount:0, Total:0 });
  };
  const updates = [];
  const now = performance.now();
  const result = await scanTemples(new AbortController().signal, (stage,done,total) => {
    if (stage === 'market') updates.push([done,total]);
  });
  const after = performance.now() - now;
  console.log(`建塔旧参数峰值 ${oldPeak}，${before.toFixed(0)} ms，新参数峰值 ${peak}，${after.toFixed(0)} ms`);
  assert.equal(requests, 48);
  assert.equal(result.partial, 0);
  assert.ok(peak <= 12 && peak > 6);
  assert.deepEqual(updates, Array.from({length:13}, (_,i) => [i,12]));
});

test('建塔刷新仅查询当前角色，扣除可用股，冻结股不抵扣，读取失败不沿用旧持股', async () => {
  const row = {characterId:88,assets:0,capacity:50,held:100,available:10};
  const scan = {owner:7, userName:'me', rows:[row]};
  const calls = [];
  respond = (path,method) => {
    calls.push([path,method]);
    return ok({CharacterId:88,UserId:7,Total:150,Amount:60});
  };
  const next = await refreshTempleHolding(scan,88);
  assert.deepEqual(calls,[['/chara/user/88/me/false','GET']]);
  assert.equal(next.rows[0].held,150);
  assert.equal(forTempleGoal(next.rows,500)[0].missing,415);
  assert.equal(forTempleGoal(scan.rows,500)[0].missing,465);
  respond = () => ({State:1});
  const failed = await refreshTempleHolding(next,88);
  assert.equal(failed.rows[0].held,null);
  assert.equal(forTempleGoal(failed.rows,500)[0].missing,null);
});

test('建塔补充拒绝混入其他账号和重复分页，中断后不发出市场请求', async () => {
  let items = [tower(1,0,500), tower(1,0,500)];
  let extra = 0;
  respond = path => {
    if (path === '/chara/user/assets') return ok({ Id:7, Name:'me' });
    if (path === '/chara/user/temple/me/1/50') return ok({ CurrentPage:1, TotalPages:1, TotalItems:items.length, Items:items });
    extra++;
    throw new Error(path);
  };
  const task = new AbortController();
  await assert.rejects(scanTemples(task.signal, () => {}), /重复/);
  items = [{...tower(1,0,500),UserId:9}];
  await assert.rejects(scanTemples(task.signal, () => {}), /归属/);
  items = [tower(2,0,500)];
  await assert.rejects(scanTemples(task.signal, stage => { if (stage === 'market') task.abort(); }), {name:'AbortError'});
  assert.equal(extra, 0);
});

test('道标圣殿跨页按差额升序，再按精炼降序，100 点和角色等级 +2 均可选', async () => {
  const temples = [
    [tower(1, 9990, 10000, 10), tower(2, 100, 100, 0), tower(3, 99, 100, 0)],
    [tower(4, 9990, 10000, 12), tower(5, 100, 101, 0), tower(6, 3000, 3000, 12, 3)],
  ];
  respond = path => {
    if (path === '/chara/user/assets') return ok({ Id: 7, Name: 'me' });
    const CurrentPage = Number(path.split('/')[5]);
    return ok({ TotalPages: 2, TotalItems: 6, CurrentPage, Items: temples[CurrentPage - 1] });
  };
  const list = await guidepostSources(6, new AbortController().signal, () => {});
  assert.deepEqual(list.map(s => [s.id, s.missing, s.name]), [[2,0,'塔2'], [5,1,'塔5'], [4,10,'塔4'], [1,10,'塔1']]);
  assert.deepEqual(filterGuidepostSources(list, '').map(s => s.id), [4, 1]);
  assert.deepEqual(filterGuidepostSources(list, ' 塔1 ').map(s => s.id), [1]);
  assert.equal(filterGuidepostSources(list, '5').length, 0);
  assert.deepEqual(filterGuidepostSources(list, '5', false).map(s => s.id), [5]);
  assert.deepEqual(filterGuidepostSources(list, '', false), list);
});

test('道标周图按北京时间周日切换，同周按各次买价累加，空周补零、账号隔离', () => {
  const before = '2026-12-26T15:59:59.999Z';
  const boundary = '2026-12-26T16:00:00Z';
  const monday = '2026-12-28T12:00:00Z';
  assert.equal(recordGuidepost(31, 10, 100.25, before), true);
  assert.equal(recordGuidepost(31, 30, 110.01, boundary), true);
  assert.equal(recordGuidepost(31, 25, 99, monday), true);
  assert.equal(recordGuidepost(31, 0, 200, monday), false);
  assert.equal(recordGuidepost(31, 10, NaN, monday), false);
  assert.deepEqual(guidepostWeeks(31, '2027-01-10T12:00:00Z'), [
    {week:'2026-12-20', shares:10, cents:100250},
    {week:'2026-12-27', shares:55, cents:577530},
    {week:'2027-01-03', shares:0, cents:0},
    {week:'2027-01-10', shares:0, cents:0},
  ]);
  assert.equal(JSON.parse(storage.get(guidepostKey(31))).length, 2);
  assert.deepEqual(guidepostWeeks(32, monday), []);
  storage.set(guidepostKey(32), 'bad json');
  assert.equal(guidepostWeeks(32, monday), null);
  assert.equal(recordGuidepost(32, 30, 110, monday), false);
  assert.equal(storage.get(guidepostKey(32)), 'bad json');
});

test('道标提交前复核账号、固定资产、等级和价格，连点只提交一次，超时不重试', async () => {
  let account = 7, amount = 100, Level = 6, Current = 200, Price = 150, timeout = false;
  const writes = [];
  respond = (path, method) => {
    if (method === 'POST') {
      writes.push(path);
      if (timeout) throw new Error('timeout');
      return ok({ Amount: 52 });
    }
    if (path === '/chara/user/assets') return ok({ Id: account, Name: 'me' });
    if (path === '/chara/user/temple/me/1/50') return ok({
      CurrentPage: 1, TotalItems: 1, TotalPages: 1, Items: [tower(5, amount, 100, 0)],
    });
    if (path === '/chara/10') return ok({ Id: 10, Name: '目标', Current, Level });
    if (path === '/chara/depth/10') return ok({ Bids: [{ Price, Amount: 80 }] });
    throw new Error(path);
  };
  const [source] = await guidepostSources(6, new AbortController().signal, () => {});
  const target = await checkTarget(10, 100);
  const cast = () => castGuidepost(source, target, 100);
  account = 8;
  await assert.rejects(cast(), /账号/);
  account = 7; amount = 99;
  await assert.rejects(cast(), /固定资产/);
  amount = 100; Level = 7;
  await assert.rejects(cast(), /等级/);
  Level = 6; Current = 99;
  await assert.rejects(cast(), /现价/);
  Current = 100; Price = 99;
  await assert.rejects(cast(), /买单/);
  Price = 149;
  await assert.rejects(cast(), /最高买价/);
  assert.equal(writes.length, 0);
  Price = 160;
  assert.deepEqual(guidepostWeeks(7), []);
  const first = cast();
  await assert.rejects(cast(), /重复/);
  assert.match(await first, /52 股/);
  assert.deepEqual(writes, ['/magic/guidepost/5/10']);
  const recorded = guidepostWeeks(7);
  assert.equal(recorded.length, 1);
  assert.equal(recorded[0].shares, 52);
  assert.equal(recorded[0].cents, 52 * 160 * 100);
  timeout = true;
  await assert.rejects(cast(), /未知/);
  assert.equal(writes.length, 2);
  assert.deepEqual(guidepostWeeks(7), recorded);
  timeout = false;
  storage.set(guidepostKey(7), 'bad json');
  assert.match(await cast(), /道标成功.*未能保存/);
  assert.equal(writes.length, 3);
  storage.delete(guidepostKey(7));
});

test('首次加载、清空页面、替换 body 和返回页面均只保留一套工具', (t) => {
  const watched = new Set();
  let changed;
  let pageshow;
  const listeners = t.mock.method(window, 'addEventListener', (type, callback) => {
    if (type === 'pageshow') pageshow = callback;
  });
  const html = {};
  const portal = {};
  const launcher = { menuOpen: true };
  const appended = [];
  const makeBody = () => ({
    appendChild(node) { node.parentNode = this; appended.push(node); },
  });
  globalThis.document = { documentElement: html, body: null };
  globalThis.MutationObserver = class {
    constructor(callback) { changed = callback; }
    observe(node, options) {
      assert.deepEqual(options, {childList:true});
      watched.add(node);
    }
    disconnect() { watched.clear(); }
  };
  t.after(() => {
    delete globalThis.document;
    delete globalThis.MutationObserver;
  });
  keepToolsMounted(portal, launcher);
  assert.deepEqual([...watched], [html]);
  document.body = makeBody();
  changed();
  changed();
  assert.deepEqual(appended, [portal, launcher]);
  launcher.parentNode = null;
  changed();
  assert.deepEqual(appended, [portal, launcher, launcher]);
  document.body = makeBody();
  changed();
  assert.deepEqual([...watched], [html, document.body]);
  assert.equal(portal.parentNode, document.body);
  assert.equal(launcher.parentNode, document.body);
  assert.equal(launcher.menuOpen, true);
  pageshow();
  assert.equal(appended.length, 5);
  assert.equal(listeners.mock.callCount(), 1);
});

test('等级差、1:1、33 股档位、余数和单张超额冻结', () => {
  assert.equal(getRatio({ Level: 2 }, { Level: 3 }), 1);
  assert.equal(getRatio({ Level: 2 }, { Level: 4 }), 2);
  assert.equal(getRatio({ Level: 2 }, { Level: 12 }), 32);
  assert.deepEqual(splitChunks(5, 1, 3), [1, 1, 1, 2]);
  assert.deepEqual(splitChunks(120, 32, 67), [33, 33, 1, 53]);
  for (const ratio of [1, 2, 4, 8, 16, 32]) {
    for (let n = 1; n < 230; n++) {
      const chunks = splitChunks(n, ratio, 87);
      assert.equal(chunks.reduce((a, b) => a + b), n);
      if (n > 87) assert.equal(chunks.pop(), n - 87);
      assert.ok(chunks.every(x => x > 0 && x <= (ratio === 1 ? 1 : ratio + 1)));
    }
  }
});

function market(mode) {
  const old = { Id: 7, Amount: 33, Price: 100 };
  const state = { Amount: 100, Asks: [old] };
  const used = [], cancelled = [];
  let next = 10;
  let stop = false;
  respond = path => {
    const parts = path.split('/');
    const amount = Number(parts.at(-1));
    if (path === '/chara/user/1') return ok(state);
    if (path.startsWith('/chara/ask/1/100/')) {
      state.Amount -= amount;
      state.Asks.unshift({ Id: next++, Amount: amount, Price: 100 });
      if (mode === 'stop') stop = true;
      return ok('');
    }
    if (path.startsWith('/chara/ask/cancel/')) {
      cancelled.push(amount);
      const [ask] = state.Asks.splice(state.Asks.findIndex(x => x.Id === amount), 1);
      state.Amount += ask.Amount;
      return ok('');
    }
    if (path.startsWith('/magic/stardust/1/2/')) {
      if (mode === 'error') return { State: 1, Message: '模拟失败' };
      used.push(state.Amount);
      state.Amount -= Number(parts.at(-2));
      return ok('');
    }
    throw Error(path);
  };
  const run = () => executeBoost({
    sourceId: 1, targetId: 2, ratio: 32, price: 100, maxShares: 67,
    stopped: () => stop, log() {},
  });
  return { run, used, cancelled, state, old };
}

for (const mode of ['normal', 'stop', 'error']) {
  test(`碎片 ${mode} 保留原卖单、清理临时单`, async () => {
    const { run, state, old, used, cancelled } = market(mode);
    if (mode === 'error') await assert.rejects(run(), /模拟失败/);
    else await run();
    assert.deepEqual(state.Asks, [old]);
    assert.deepEqual(used, mode === 'normal' ? [33, 33, 1] : []);
    assert.deepEqual(cancelled, mode === 'stop' ? [10] : [10, 11, 12, 13]);
    assert.equal(state.Amount, mode === 'normal' ? 33 : 100);
  });
}

test('买单第二页失败不能生成完整扫描或污染缓存', async () => {
  respond = path => path.includes('/0/1/')
    ? ok({ TotalItems: 2, TotalPages: 2, Items: [{ CharacterId: 1 }] })
    : { State: 1, Message: '缺页' };
  await assert.rejects(runOrderScan(), /缺页/);
  assert.equal(getCachedScan(), null);
});

const order = { characterId: 2, characterName: '测试', orderId: 9, amount: 12, price: 8, level: 1, type: 0 };
const scanTime = '2026-01-01T10:00:00.000Z';
function prepare(replacePrice = 8) {
  storage.clear();
  const posts = [];
  store.setState({
    phase: 'paused', userId: 1, initialized: true,
    globalMaxPrice: 10, replacePrice, replaceShares: 12, characterOverrides: {},
  });
  saveOrderSnapshot([order], 1);
  respond = (path, method) => {
    if (method === 'POST') posts.push(path);
    if (path === '/chara/user/2') return ok({ Bids: [] });
    return ok({ Items: [] });
  };
  return posts;
}
const replenish = items => store.getState().replenishFromSnapshot(items, scanTime);
test('重挂价超限及角色股数为零，均不撤单', async () => {
  const posts = prepare(11);
  await replenish([{ ...order, amount: 4 }]);
  assert.deepEqual(posts, []);
  const zero = prepare();
  store.setState({ characterOverrides: { 2: { replaceShares: 0 } } });
  await replenish([{ ...order, amount: 4 }]);
  assert.deepEqual(zero, []);
});
test('部分成交补单移除已撤旧单，拒绝重复使用同一明细', async () => {
  const posts = prepare();
  respond = (path, method) => {
    if (method === 'POST') posts.push(path);
    if (path === '/chara/user/2') return ok({ Bids: posts.length ? []
      : [{ Id: 9, Price: 8, Amount: 4, Type: 0 }] });
    return ok({ Items: [] });
  };
  await replenish([{ ...order, amount: 4 }]);
  assert.deepEqual(loadOrderSnapshot(1).items, []);
  assert.equal(loadOrderSnapshot(2), null);
  await assert.rejects(replenish([]), /重新统计/);
  assert.deepEqual(posts, ['/chara/bid/cancel/9', '/chara/bid/2/8/12']);
});
test('完整统计为零仍可补齐全部成交', async () => {
  const posts = prepare();
  await replenish([]);
  assert.deepEqual(posts, ['/chara/bid/2/8/12']);
});
test('读取日志失败时保持基准并解除检查状态', async () => {
  prepare();
  respond = () => ({ State: 1 });
  await assert.rejects(replenish([]), /资金日志/);
  assert.equal(store.getState().phase, 'paused');
  assert.deepEqual(loadOrderSnapshot(1).items, [order]);
});
test('布局和颜色样式互不覆盖', () => {
  const input = 'text-left text-sm text-red-400 flex-1 flex-col flex-wrap border border-dashed border-input rounded-lg rounded-xl';
  assert.equal(mergeClassNames(input), input.replace('rounded-lg ', ''));
});

test('竞拍跨页去重，只统计有效出价与剩余股数', async () => {
  const first = { CharacterId: 11, Id: 5, State: 0, Price: 3, Type: 7 };
  const pages = [[first, { ...first, CharacterId: 12, State: 1 }],
    [{ ...first, Id: 6, Price: 5 }, { ...first, CharacterId: 13, Type: 0 }]];
  respond = path => ok({
    TotalPages: 2, TotalItems: 4, Items: pages[Number(path.split('/').at(-2)) - 1],
  });
  const result = await measureAuctionCost();
  assert.deepEqual(result.summary, { cost: 35, characters: 1, shares: 7, spend: undefined });
  pages[1] = [];
  await assert.rejects(measureAuctionCost(), /不完整/);
});
test('关闭竞拍窗口后不再请求下一页', async () => {
  let requests = 0;
  const task = new AbortController();
  respond = () => {
    requests++;
    task.abort();
    return ok({ TotalPages: 2, TotalItems: 2, Items: [{}] });
  };
  assert.equal(await measureAuctionCost(task.signal), null);
  assert.equal(requests, 1);
});

test('股数纵轴贴合数据并为柱顶留白，兼容零值与单点', () => {
  for (const values of [[498000, 502000, 511000], [500000], [500000, 500001]]) {
    const { lower, upper, ticks } = shareScale(values);
    assert.ok(lower > 0 && lower < Math.min(...values));
    assert.ok((Math.max(...values) - lower) / (upper - lower) < 0.7);
    assert.ok(ticks.every(Number.isInteger));
  }
  assert.equal(shareScale([0, 500]).lower, 0);
  assert.ok(shareScale([0]).upper > 0);
  assert.deepEqual(shareScale([850, 4800]).ticks, [250, 2000, 4000, 6000, 8000, 10000]);
});

const fakeList = count => ok({
  TotalItems: count, TotalPages: 1,
  Items: Array.from({ length: count }, (_, i) => ({ CharacterId: i + 1 })),
});
test('中断统计后不再启动新任务或发布残缺结果', async () => {
  let requests = 0;
  const task = new AbortController();
  respond = path => {
    if (path.includes('bids/0')) return fakeList(40);
    requests++;
    return ok({ Bids: [] });
  };
  const before = getCachedScan();
  const result = await runOrderScan({
    signal: task.signal, onProgress: () => task.abort(),
  });
  assert.equal(result.complete, false);
  assert.equal(requests, 1);
  assert.equal(getCachedScan(), before);
});

test('统计并发对照（60 个角色，每次模拟响应 550 ms）', async () => {
  for (const options of [{ workers: 10, perSecond: 20 }, {}]) {
    const ids = new Set();
    const starts = [];
    let active = 0, peak = 0;
    respond = async path => {
      if (path.includes('bids/0')) return fakeList(60);
      starts.push(performance.now());
      ids.add(path);
      peak = Math.max(peak, ++active);
      await new Promise(resolve => setTimeout(resolve, 550));
      active--;
      return ok({ Bids: [] });
    };
    const start = performance.now();
    const scan = await runOrderScan(options);
    const duration = Math.round(performance.now() - start);
    const rate = (starts.length - 1) * 1000 / (starts.at(-1) - starts[0]);
    console.log(`${options.workers ?? 12} 并发档，峰值 ${peak}，用时 ${duration} ms，平均发出 ${rate.toFixed(1)} 次/秒`);
    assert.ok(scan.complete);
    assert.equal(scan.tradingByCharacter.size, 60);
    assert.equal(starts.length, 60);
    assert.equal(ids.size, 60);
    assert.ok(peak <= (options.workers ?? 12));
    assert.ok(rate <= (options.perSecond ?? 24) + 0.5);
  }
});

// 模拟截图中的角色和 10 × 500 目标委托，所有写请求均被内存桩截获。
const sample = { ...order, characterId: 197925, price: 10, amount: 500 };
const quoted = { Id: 99, Price: 10, Amount: 500, Type: 0 };
function scenario(previous, bids = () => [], postResult = () => ok('')) {
  prepare(10);
  store.setState({ replaceShares: 500, trackedOrders: previous });
  saveOrderSnapshot(previous, 1);
  const posts = [];
  respond = (path, method) => {
    if (method === 'POST') {
      posts.push(path);
      return postResult(path);
    }
    if (path.startsWith('/chara/user/balance/')) return ok({ Items: [] });
    return ok({ Bids: bids(posts) });
  };
  return posts;
}

test('同角色多个成交来源合并为一张 ₵10 × 500，跟踪实际新单号', async () => {
  const posts = scenario([sample, { ...sample, orderId: 17, price: 9 }],
    writes => writes.length ? [quoted] : []);
  const result = await replenish([]);
  assert.deepEqual(result, { filled: 2, placed: 1 });
  assert.deepEqual(posts, ['/chara/bid/197925/10/500']);
  assert.deepEqual(loadOrderSnapshot(1).items.map(item => item.orderId), [99]);
});

test('同价位已有委托，不撤原单也不重复挂单', async () => {
  for (const Amount of [120, 500]) {
    const posts = scenario([sample], () => [{ ...quoted, Amount }]);
    await replenish([]);
    assert.deepEqual(posts, []);
  }
  const posts = scenario([sample]);
  await replenish([{ ...sample, orderId: 99 }]);
  assert.deepEqual(posts, []);
});

test('部分成交撤单后已有同价新委托，不再重挂', async () => {
  const posts = scenario([sample], writes => writes.length
    ? [quoted] : [{ ...quoted, Id: sample.orderId, Amount: 120 }]);
  await replenish([{ ...sample, amount: 120 }]);
  assert.deepEqual(posts, ['/chara/bid/cancel/9']);
});

test('盘口未更新或回执超时，同一批同价订单不得重试', async () => {
  for (const outcome of [() => ok(''), () => { throw Error('模拟超时'); }]) {
    const posts = scenario([sample, { ...sample, orderId: 88 }], () => [], outcome);
    await replenish([]);
    assert.deepEqual(posts, ['/chara/bid/197925/10/500']);
    await assert.rejects(replenish([]), /重新统计/);
    assert.equal(posts.length, 1);
  }
});

test('过期快照也只走一条补单流程，不触发旧全局扫描', async () => {
  const posts = scenario([sample]);
  const snapshot = loadOrderSnapshot(1);
  storage.set('tinygrail-tools:order-snapshot', JSON.stringify({
    ...snapshot, time: new Date(Date.now() - 2 * 86400000).toISOString(),
  }));
  const requests = [];
  const initial = respond;
  respond = (path, method) => { requests.push(path); return initial(path, method); };
  await replenish([]);
  assert.deepEqual(posts, ['/chara/bid/197925/10/500']);
  assert.equal(requests.some(path => path.startsWith('/chara/bids/')), false);
});

test('手动改单只发两个写请求，保留原统计，下一次补单忽略该旧单', async () => {
  prepare();
  const original = loadOrderSnapshot(1);
  const calls = [];
  respond = (path, method) => { calls.push([method, path]); return ok(''); };
  await editBuyOrder(1, order, 9, 30, scanTime);
  assert.deepEqual(calls, [
    ['POST', '/chara/bid/cancel/9'], ['POST', '/chara/bid/2/9/30'],
  ]);
  assert.deepEqual(loadOrderSnapshot(1), original);
  await assert.rejects(editBuyOrder(1, order, 9, 30, scanTime), /已处理/);
  const changed = { ...order, orderId: 10, price: 9, amount: 30 };
  await replenish([changed]);
  assert.equal(calls.length, 2);
  assert.deepEqual(loadOrderSnapshot(1).items, [changed]);
});

test('首次建立基线只使用已有统计，绝不下单', async () => {
  prepare();
  storage.clear();
  const calls = [];
  respond = path => { calls.push(path); return ok(''); };
  await store.getState().initializeAndCheck(10, 10, 500, [sample], scanTime);
  assert.deepEqual(calls, []);
  assert.deepEqual(loadOrderSnapshot(1).items, [sample]);
});


test('现价严格大于买入价，等价和旧明细缺价均排除，等级零显示 ST3', () => {
  assert.equal(levelName(0), 'ST3');
  assert.equal(levelName(8), 'Lv.8');
  assert.deepEqual([9, 10, 11, undefined, null, 0].map(current => belowMarket({ price: 10, current })),
    [false, false, true, false, false, false]);
});

test('市场盘口自动读取个人委托，按最优价排列并过滤零股', async () => {
  const calls = [];
  respond = (path, method) => {
    calls.push([path, method]);
    const quotes = [3, 8, 4, 1].map(Price => ({ Price, Amount: Price === 4 ? 0 : 200 }));
    return ok({ Bids: quotes, Asks: quotes });
  };
  const book = await readBook(10);
  assert.deepEqual(book.bids.map(b => b.Price), [8, 3, 1]);
  assert.deepEqual(book.asks.map(b => b.Price), [1, 3, 8]);
  assert.equal(book.bids[0].mine, 200);
  assert.deepEqual(calls, [['/chara/depth/10', 'GET'], ['/chara/user/10', 'GET']]);
});

test('拍卖按北京时间周日零点切换，跨年与周一不另开一期，保留最后一次', () => {
  const dates = ['2026-12-26T15:59:59.999Z', '2026-12-26T16:00:00.000Z',
    '2026-12-28T04:00:00Z', '2027-01-02T15:59:59Z', '2027-01-02T16:00:00Z'];
  assert.deepEqual(dates.map(auctionPeriod), ['2026-12-20','2026-12-27','2026-12-27','2026-12-27','2027-01-03']);
  const entries = dates.map((time, id) => ({ time, id, shares: 40, characters: 1, cost: 12 }));
  const merged = weeklyHistory([entries[1], entries[3], entries[0], entries[2], entries[4]]);
  assert.deepEqual(merged.map(x => x.id), [4,3,0]);
  assert.deepEqual(weeklyHistory(merged), merged);
  const corrupt = { ...entries[0], levels: [null, {level: -1, count: 3}, {level: 0, count: 1}] };
  assert.deepEqual(weeklyHistory([corrupt])[0].levels, [{level: 0, count: 1}]);
});

test('等级按需读取，接口失败不归入 ST3', async () => {
  const calls = [];
  respond = path => {
    calls.push(path);
    return path === '/chara/2' ? ok({ Level: 0 }) : { State: 1 };
  };
  const rows = await loadAuctionLevels([{characterId: 1, level: 4}, {characterId: 2}, {characterId: 3}]);
  assert.deepEqual(calls, ['/chara/2', '/chara/3']);
  assert.deepEqual(auctionLevels(rows), [{level: 4, count: 1}, {level: 0, count: 1}]);
});

const auctionRow = { characterId: 111328, auctionId: 42, quantity: 97, price: 300, valhalla: 355 };
const myBid = { Id: 42, CharacterId: 111328, Amount: 97, Price: 300, Type: 51517, State: 6 };
function mockAuction() {
  const market = { bid: myBid, writes: [] };
  respond = (path, method) => {
    if (path === '/chara/auction/list') return ok(market.bid ? [market.bid] : []);
    if (path === '/chara/user/111328/tinygrail/false') return ok({
      Total: 355, Price: 50, AuctionUsers: 6, AuctionTotal: 51517,
    });
    market.writes.push([method, path]);
    return ok('已修改');
  };
  return market;
}

test('建塔买入按卖价从低到高逐档计算，最后一档只算所需股数', () => {
  const levels = [{price:2580, shares:20}, {price:3000, shares:30}, {price:3500.01, shares:5000}];
  assert.equal(estimateBuyCost(levels, 3000, 50), 141600);
  assert.equal(estimateBuyCost(levels, 3500.01, 25), 66600);
  assert.equal(estimateBuyCost(levels, 3000, 10), 25800);
  assert.equal(estimateBuyCost(levels, 3500.01, 53), 152100.03);
  assert.equal(estimateBuyCost(levels, 3000, 51), null);
  assert.equal(estimateBuyCost(levels, 3000, 0), null);
});

test('建塔卖单按限价累计，排除自己的挂单及冰山汇总，复核缩量、变贵、换账号和连点', async () => {
  let owner = 7, amount = 20, firstPrice = 12;
  const writes = [];
  respond = (path, method) => {
    if (method === 'POST') { writes.push(path); return ok('已受理'); }
    if (path === '/chara/user/assets') return ok({Id:owner,Name:'me'});
    if (path === '/chara/user/88') return ok({ Bids:[], Asks:[{ Price:12, Amount:3 }] });
    if (path === '/chara/depth/88') return ok({ Bids:[], Asks:[
      {Price:15,Amount:amount}, {Price:0,Amount:400,Type:1}, {Price:firstPrice,Amount:10},
    ] });
    throw new Error(path);
  };
  const levels = await templeSellOrders(88);
  assert.deepEqual(levels, [{price:12, shares:7, cumulative:7},{price:15, shares:20, cumulative:27}]);
  const order = {kind:'buy', characterId:88, levels};
  const submit = (price = 15, shares = 27) => submitTempleOrder(7, order, price, shares);
  await assert.rejects(submit(15,28), /累计/);
  await assert.rejects(submit(15,1.1), /正整数/);
  await assert.rejects(submit(19), /卖价/);
  owner = 8;
  await assert.rejects(submit(), /账号/);
  owner = 7; amount = 19;
  await assert.rejects(submit(), /变化/);
  firstPrice = 14;
  await assert.rejects(submit(), /预计金额增加/);
  firstPrice = 12;
  assert.deepEqual(writes, []);
  amount = 20;
  const first = submit();
  await assert.rejects(submit(), /重复/);
  await first;
  assert.deepEqual(writes, ['/chara/bid/88/15/27']);
});

test('建塔英灵殿首次参拍及改拍，原单变化、跨期或无效价格均不写入', async () => {
  const market = mockAuction();
  const normal = respond;
  respond = (path, method) => path === '/chara/user/assets' ? ok({Id:7,Name:'me'}) : normal(path, method);
  market.bid = null;
  const info = await readAuctionOffer(111328);
  const submit = (snapshot, price, amount) => submitTempleOrder(7, {kind:'auction', info:snapshot}, price, amount);
  await assert.rejects(submit(info, 49, 10), /底价/);
  await assert.rejects(submit(info, 80, 356), /可拍/);
  await assert.rejects(submit({...info, period:'2020-01-01'}, 50, 10), /变化/);
  market.bid = myBid;
  await assert.rejects(submit(info, 50, 10), /变化/);
  assert.deepEqual(market.writes, []);
  market.bid = null;
  await submit(info, 50, 10);
  market.bid = myBid;
  const existing = await readAuctionOffer(111328);
  assert.equal(existing.auctionId, 42);
  await assert.rejects(submit(existing, 300, 97), /修改/);
  await submit(existing, 310.25, 101);
  assert.deepEqual(market.writes, [['POST','/chara/auction/111328/50/10'],['POST','/chara/auction/111328/310.25/101']]);
});

test('拍卖修改预填真实原单，直接改一次，所需 CC 使用英灵殿数量', async () => {
  const market = mockAuction();
  const info = await readAuction(auctionRow);
  assert.deepEqual([info.users, info.demand, info.valhalla, info.price, info.quantity], [6,51517,355,300,97]);
  const next = await reviseAuction(auctionRow, info, 400, 100);
  assert.deepEqual(market.writes, [['POST','/chara/auction/111328/400/100']]);
  assert.equal(next.quantity, 100);
  assert.deepEqual(auctionSummary([next]), {cost: 142000, shares: 355, characters: 1, spend: 40000});
});

test('原单消失、变价、换单、跨期或输入无效时不提交', async () => {
  const market = mockAuction();
  const info = await readAuction(auctionRow);
  for (const [price, qty] of [[0,355],[51.123,355],[10,355],[300,97],[500,1.4]]) {
    await assert.rejects(reviseAuction(auctionRow, info, price, qty));
  }
  await assert.rejects(reviseAuction(auctionRow, {...info, period:'2020-01-01'}, 400, 355));
  for (const bid of [null, {...myBid, Id: 43}, {...myBid, Price: 299}, {...myBid, Amount: 99}]) {
    market.bid = bid;
    await assert.rejects(reviseAuction(auctionRow, info, 400, 355));
  }
  assert.deepEqual(market.writes, []);
});

test('缺少原竞拍编号或英灵殿角色不符时不能修改', async () => {
  await assert.rejects(readAuction({...auctionRow, auctionId: undefined}), /编号/);
  respond = path => path === '/chara/auction/list' ? ok([myBid]) :
    ok({Total: 355, Price: 400, CharacterId: 2});
  await assert.rejects(readAuction(auctionRow), /英灵殿/);
});

test('合并同价个人股数，不重复计入盘口，买卖和冰山单分开匹配', async () => {
  const quote = (Amount, Type = 0) => ({ Price: 19, Amount, Type });
  respond = path => ok(path.includes('depth')
    ? { Bids: [quote(400),quote(600),quote(10, 1)], Asks: [quote(500)] }
    : { Bids: [quote(150),quote(100)], Asks: [quote(300)] });
  const book = await readBook(3);
  assert.deepEqual(book.bids.map(x => [x.Amount,x.mine]), [[1000,250],[10,0]]);
  assert.equal(book.asks[0].mine, 300);
  respond = path => path.includes('depth') ? ok({ Bids: [quote(200)], Asks: [] }) : {State: 1};
  const partial = await readBook(3);
  assert.equal(partial.personalLoaded, false);
  assert.equal(partial.bids[0].mine, 0);
});
test('重复角色按角色编号筛选，三张挂单也只算一个重复角色', () => {
  const orders = [1,2,1,3,1,4,3].map(characterId => ({characterId, characterName: '同名'}));
  assert.deepEqual([...repeatedCharacters(orders)], [1,3]);
  assert.deepEqual([0,1,4,9,10,16].map(levelColor),
    ['#d2d2d2','#45d216','#ff9800','#ffb851','#ffc107','#ffc107']);
});
test('两个工具跨 86 期无上限，乱序同周保留最后一次，未知花费留空', () => {
  const entries = Array.from({length:86}, (_, i) => ({time: new Date(Date.UTC(2024,0,7 + i*7)).toISOString(),
    shares: 10, characters: 3, cost: 100, amount: 5}));
  entries.unshift({...entries[0], time:'2024-01-08T15:59:59Z', spend: 22, amount: 10});
  assert.equal(latestPerWeek(entries).length, 86);
  assert.equal(latestPerWeek(entries).at(-1).amount, 10);
  const weeks = weeklyHistory(entries);
  assert.equal(weeks.length, 86);
  assert.equal(weeks.at(-1).spend, 22);
  assert.equal(weeks[0].spend, undefined);
});
test('竞拍等级按编号批量补齐，当前竞拍和英灵殿所需金额分别统计', async () => {
  const calls = [];
  respond = path => {
    calls.push(path);
    if (path === '/chara/list') return ok([{Id: 11, Level: 5},{CharacterId: 10, Level: 0}]);
    return ok({TotalItems: 3, TotalPages: 1, Items: [10,11,12].map(Id => ({
      CharacterId:Id, Id, Type:100, State:0, Price:10.23, Amount:3, Level:Id === 12 ? 2 : undefined,
    }))});
  };
  const {rows,summary} = await measureAuctionCost();
  assert.deepEqual(rows.map(row => row.level),[0,5,2]);
  assert.equal(calls.length, 2);
  assert.equal(bidSpend(rows[0]), 30.69);
  assert.equal(summary.spend, 92.07);
  assert.equal(summary.cost, 3069);
  assert.equal(auctionSummary([...rows,{...rows[0], quantity:undefined}]).spend, undefined);
});

test('挂单与竞拍分布统一合并 Lv.12+，不改变实际等级或重复计数', () => {
  const input = [20,18,15,14,13,12,11,0].map((level,i) => ({level, count:[1,1,1,4,4,5,10,4][i]}));
  const groups = groupLevels(input);
  assert.deepEqual(groups, [{level:12,count:16},{level:11,count:10},{level:0,count:4}]);
  assert.deepEqual(groupLevels(groups), groups);
  assert.deepEqual(groups.map(g => groupName(g.level)), ['Lv.12+','Lv.11','ST3']);
  assert.equal(levelName(input[0].level), 'Lv.20');
  const rows = [0,11,12,13,18,20,undefined].map(level => ({level}));
  assert.deepEqual(rows.filter(row => levelGroup(row.level) === 12).map(row => row.level), [12,13,18,20]);
  assert.deepEqual(groupLevels(auctionLevels(rows))[0], {level:12,count:4});
  assert.deepEqual(groupLevels([{level:20,count:1}]), [{level:12,count:1}]);
});

test('合并旧版补单记录按事件编号去重，保留同角色多次补单、跳过和失败', () => {
  const time = new Date().toISOString();
  const success = {id:'a',time,characterId:2,status:'success',kind:'replace'};
  const old = {...success, id:'old',time:new Date(Date.now() - 25 * 3600000).toISOString()};
  storage.set('tinygrail-magic:auto-replenish:v1:27', JSON.stringify({
    initialized:true, events:[success, {...success,id:'b',status:'skipped'}, {...success,id:'c',status:'failed'}],
    replenishHistory:[success,{...success,id:'d'},old],
  }));
  store.getState().hydrateForUser(27);
  const state = store.getState();
  assert.deepEqual(state.events.map(item => item.id), ['a','b','c','d']);
  assert.equal('replenishHistory' in state, false);
  store.getState().hydrateForUser(null);
});

test('等级右侧的 Bangumi 外链独立于买卖盘按钮，使用角色编号打开新标签页', () => {
  let clicks = 0;
  const props = { characterId: 52876, name: '休比', level: 18, expanded: false, onToggle: () => clicks++ };
  const row = OrderCharacter(props);
  const [toggle, link] = row.props.children;
  assert.equal(toggle.type, 'button');
  assert.equal(toggle.props.children.at(-1).props.level, 18);
  assert.equal(link.type, 'a');
  assert.equal(link.props.href, 'https://bangumi.tv/character/52876');
  assert.equal(link.props.target, '_blank');
  assert.equal(link.props.rel, 'noopener noreferrer');
  assert.match(link.props['aria-label'], /休比/);
  assert.equal(link.props.onClick, undefined);
  assert.equal(row.props.onClick, undefined);
  toggle.props.onClick();
  assert.equal(clicks, 1);
  assert.equal(OrderCharacter({...props, characterId: 0}).props.children[1], false);
});
