# 产品数据完善实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将路由器数据库从149款扩充到200款，品牌从19个扩展到24个，同时修复WiFi 7命名不一致问题，补齐薄弱品牌产品线。

**Architecture:** 通过批量脚本向 `public/data/routers.json` 添加结构化数据，保持现有字段格式不变。重点扩展D-Link、TOTOLINK、Aruba等薄弱品牌，新增Synology、Belkin、Google、Eero、Netcomm等品牌，并统一WiFi 7标准命名为"WiFi 7 BE"。

**Tech Stack:** Node.js数据脚本、JSON数据文件、Next.js应用验证

---

## 数据分析总结

### 当前状态（149款/19品牌）
- **品牌分布不均**：D-Link(1)、TOTOLINK(1)、Aruba(1)、Phicomm(1) 需补充
- **WiFi 7命名不一致**：5款路由器使用"WiFi 7"而非"WiFi 7 BE"需修正
- **价格分布**：入门55、中端38、中高端21、高端22、旗舰13（中高端偏少）
- **缺失品牌**：Synology、Belkin、Google、Eero等主流品牌未收录

### 目标状态（200款/24品牌）
- 新增51款路由器
- 新增5个品牌：Synology、Belkin、Google、Eero、Netcomm
- 统一所有WiFi 7标准为"WiFi 7 BE"
- 补充中高端和高端价格区间产品
- 增加2024-2025年新品

---

## 文件结构

- **修改**: `public/data/routers.json` - 添加51款新路由器数据
- **修改**: `app/components/footer.tsx` - 更新统计数据从149/19到200/24
- **修改**: `app/lib/translations.ts` - 更新badge翻译文本
- **创建**: `scripts/expand-routers-phase2.js` - 批量添加脚本（执行后删除）

---

## Task 1: 修复WiFi 7命名不一致

**Files:**
- Modify: `public/data/routers.json`

- [ ] **Step 1: 编写修复脚本**

创建 `scripts/fix-wifi7-naming.js`：

```javascript
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'public', 'data', 'routers.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

let fixed = 0;
data.forEach(router => {
  if (router.wifi_standard === 'WiFi 7') {
    router.wifi_standard = 'WiFi 7 BE';
    fixed++;
    console.log(`Fixed: ${router.id}`);
  }
});

fs.writeFileSync(dataPath, JSON.stringify(data, null, 2) + '\n', 'utf-8');
console.log(`\nTotal fixed: ${fixed} routers`);
console.log(`Total routers: ${data.length}`);
```

- [ ] **Step 2: 运行修复脚本**

Run: `node scripts/fix-wifi7-naming.js`
Expected: 修复5款路由器（tp-link-archer-be800、ruijie-xe-75-pro、tp-link-archer-be230、asus-tuf-be3600、xiaomi-router-be3600）

- [ ] **Step 3: 验证修复结果**

Run: `node -e "const d=require('./public/data/routers.json'); const w7=d.filter(r=>r.wifi_standard==='WiFi 7'); console.log('WiFi 7 (without BE):', w7.length);"`
Expected: 0

- [ ] **Step 4: 删除修复脚本**

```bash
rm scripts/fix-wifi7-naming.js
```

- [ ] **Step 5: 提交修复**

```bash
git add public/data/routers.json
git commit -m "fix: unify WiFi 7 standard naming to 'WiFi 7 BE'"
```

---

## Task 2: 添加新品牌路由器（Synology、Belkin、Google、Eero、Netcomm）

**Files:**
- Create: `scripts/expand-routers-phase2.js`
- Modify: `public/data/routers.json`

- [ ] **Step 1: 创建批量添加脚本**

创建 `scripts/expand-routers-phase2.js`，包含以下新品牌路由器数据：

**Synology（4款）**：
- synology-rt6600ax（WiFi 6，¥1500-¥2000）
- synology-wrxt570（WiFi 6，¥800-¥1200）
- synology-rt2600ac（WiFi 5，¥1000-¥1500）
- synology-mr2200ac（WiFi 5，¥600-¥900）

**Belkin（3款）**：
- belkin-linksys-e9450（WiFi 6，¥500-¥800）
- belkin-boost-3（WiFi 6E，¥800-¥1200）
- belkin-linksys-velop-3-pack（WiFi 6，¥1500-¥2500）

**Google（3款）**：
- google-nest-wifi-6e（WiFi 6E，¥1200-¥1800）
- google-nest-wifi-pro-6（WiFi 6，¥1000-¥1500）
- google-nest-wifi-2-pack（WiFi 5，¥800-¥1200）

**Eero（3款）**：
- eero-pro-6e（WiFi 6E，¥1500-¥2000）
- eero-6-plus（WiFi 6，¥800-¥1200）
- eero-pro-7（WiFi 7 BE，¥2500-¥3500）

**Netcomm（2款）**：
- netcomm-nf18mesh（WiFi 6，¥500-¥800）
- netcomm-nx5450（WiFi 6E，¥800-¥1200）

每款路由器需包含完整字段：id、brand、model、price_range、release_date、release_year、wifi_standard、cpu、ram、flash、wireless_speed、ports、features、chipset、antennas、protocols、dimensions、weight

- [ ] **Step 2: 运行脚本验证数据格式**

Run: `node -e "const r=require('./scripts/expand-routers-phase2.js'); console.log('New routers:', r.length);"`
Expected: 15

- [ ] **Step 3: 执行批量添加**

Run: `node scripts/expand-routers-phase2.js`
Expected: 添加15款新路由器，总数从149增至164

- [ ] **Step 4: 验证数据完整性**

Run: `node -e "const d=require('./public/data/routers.json'); console.log('Total:', d.length); const brands=[...new Set(d.map(r=>r.brand))]; console.log('Brands:', brands.length, brands);"`
Expected: 164款，24个品牌

- [ ] **Step 5: 提交**

```bash
git add public/data/routers.json scripts/expand-routers-phase2.js
git commit -m "data: add 15 routers from 5 new brands (Synology, Belkin, Google, Eero, Netcomm)"
```

---

## Task 3: 扩充薄弱品牌产品线

**Files:**
- Modify: `scripts/expand-routers-phase2.js`
- Modify: `public/data/routers.json`

- [ ] **Step 1: 添加薄弱品牌新产品**

在脚本中追加以下路由器数据：

**D-Link（补充5款，共6款）**：
- d-link-dir-3040（WiFi 6，¥800-¥1200）
- d-link-dir-3060（WiFi 6，¥1200-¥1800）
- d-link-aqua-pro-6（WiFi 6，¥500-¥800）
- d-link-eagle-pro-ai-ax3200（WiFi 6，¥600-¥900）
- d-link-velop-pro-6e（WiFi 6E，¥1500-¥2000）

**TOTOLINK（补充4款，共5款）**：
- totolink-x5000r（WiFi 6，¥400-¥600）
- totolink-x6000rx（WiFi 6，¥500-¥800）
- totolink-a7000r（WiFi 5，¥300-¥500）
- totolink-a8000ru（WiFi 6，¥600-¥900）

**Aruba（补充3款，共4款）**：
- aruba-ap-515（WiFi 6，¥1500-¥2000）
- aruba-ap-535（WiFi 6，¥2500-¥3500）
- aruba-ap-635（WiFi 6E，¥3000-¥4000）

**Phicomm（补充2款，共3款）**：
- phicomm-k2p（WiFi 5，¥200-¥400）
- phicomm-k3（WiFi 5，¥400-¥600）

**Mercusys（补充4款，共8款）**：
- mercusys-mr80x（WiFi 6，¥300-¥500）
- mercusys-mr90x（WiFi 6，¥500-¥800）
- mercusys-mb21000（WiFi 7 BE，¥1500-¥2000）
- mercusys-halo-h80x（WiFi 6，¥600-¥900）

- [ ] **Step 2: 运行扩充脚本**

Run: `node scripts/expand-routers-phase2.js`
Expected: 新增18款路由器，总数从164增至182

- [ ] **Step 3: 验证品牌分布**

Run: `node -e "const d=require('./public/data/routers.json'); const b={}; d.forEach(r=>b[r.brand]=(b[r.brand]||0)+1); Object.entries(b).sort((a,b)=>a[0].localeCompare(b[0])).forEach(([k,v])=>console.log(k+': '+v));"`
Expected: D-Link:6, TOTOLINK:5, Aruba:4, Phicomm:3, Mercusys:8

- [ ] **Step 4: 提交**

```bash
git add public/data/routers.json scripts/expand-routers-phase2.js
git commit -m "data: expand weak brands (D-Link +5, TOTOLINK +4, Aruba +3, Phicomm +2, Mercusys +4)"
```

---

## Task 4: 补充主流品牌2024-2025新品

**Files:**
- Modify: `scripts/expand-routers-phase2.js`
- Modify: `public/data/routers.json`

- [ ] **Step 1: 添加主流品牌新产品**

在脚本中追加以下路由器数据：

**TP-Link（补充5款）**：
- tp-link-archer-be805（WiFi 7 BE，¥2000-¥3000，2024）
- tp-link-deco-be85（WiFi 7 BE，¥3500-¥4500，2024）
- tp-link-archer-ax55-pro（WiFi 6，¥500-¥800，2024）
- tp-link-archer-ax3000-v2（WiFi 6，¥300-¥500，2024）
- tp-link-deco-x50-5g（WiFi 6，¥1500-¥2000，2024）

**ASUS（补充4款）**：
- asus-rt-be89u（WiFi 7 BE，¥2500-¥3500，2024）
- asus-zenwifi-bt10（WiFi 7 BE，¥3000-¥4000，2024）
- asus-rt-ax86u-pro（WiFi 6，¥1000-¥1500，2024）
- asus-tuf-ax3000-v2（WiFi 6，¥500-¥800，2024）

**Netgear（补充3款）**：
- netgear-nighthawk-rs600（WiFi 7 BE，¥4000-¥5000，2024）
- netgear-orbi-770-series（WiFi 7 BE，¥3500-¥4500，2024）
- netgear-nighthawk-ax3000（WiFi 6，¥500-¥800，2024）

**Xiaomi/Redmi（补充4款）**：
- xiaomi-router-be1000-pro（WiFi 7 BE，¥1000-¥1500，2024）
- redmi-router-ax3000-2024（WiFi 6，¥200-¥400，2024）
- xiaomi-router-ax9000-v2（WiFi 6，¥800-¥1200，2024）
- redmi-router-be7000（WiFi 7 BE，¥1500-¥2000，2024）

**Huawei（补充2款）**：
- huawei-be5-pro（WiFi 7 BE，¥1500-¥2000，2024）
- huawei-router-ax6-pro（WiFi 6+，¥500-¥800，2024）

- [ ] **Step 2: 运行扩充脚本**

Run: `node scripts/expand-routers-phase2.js`
Expected: 新增18款路由器，总数从182增至200

- [ ] **Step 3: 验证总数和年份分布**

Run: `node -e "const d=require('./public/data/routers.json'); console.log('Total:', d.length); const y={}; d.forEach(r=>y[r.release_year]=(y[r.release_year]||0)+1); Object.entries(y).sort().forEach(([k,v])=>console.log(k+': '+v));"`
Expected: 200款，2024年产品显著增加

- [ ] **Step 4: 提交**

```bash
git add public/data/routers.json scripts/expand-routers-phase2.js
git commit -m "data: add 18 new 2024 models across major brands (TP-Link, ASUS, Netgear, Xiaomi, Huawei)"
```

---

## Task 5: 更新应用统计数据

**Files:**
- Modify: `app/components/footer.tsx`
- Modify: `app/lib/translations.ts`

- [ ] **Step 1: 更新footer.tsx统计数据**

修改 `app/components/footer.tsx` 中的统计数据：
- "149 款路由器" → "200 款路由器"
- "19 个品牌" → "24 个品牌"

- [ ] **Step 2: 更新translations.ts中的badge文本**

修改 `app/lib/translations.ts`：
- 中文：`"支持 149 款路由器，涵盖 19 个品牌"` → `"支持 200 款路由器，涵盖 24 个品牌"`
- 英文：`"149 routers, 19 brands supported"` → `"200 routers, 24 brands supported"`

- [ ] **Step 3: 运行生产构建验证**

Run: `npm run build`
Expected: 构建成功，无错误

- [ ] **Step 4: 提交**

```bash
git add app/components/footer.tsx app/lib/translations.ts
git commit -m "feat: update stats to 200 routers across 24 brands"
```

---

## Task 6: 清理和最终验证

**Files:**
- Delete: `scripts/expand-routers-phase2.js`

- [ ] **Step 1: 删除临时脚本**

```bash
rm scripts/expand-routers-phase2.js
```

- [ ] **Step 2: 全面验证数据完整性**

Run:
```bash
node -e "
const d=require('./public/data/routers.json');
console.log('Total routers:', d.length);
const brands=[...new Set(d.map(r=>r.brand))];
console.log('Total brands:', brands.length);
const standards={};
d.forEach(r=>standards[r.wifi_standard]=(standards[r.wifi_standard]||0)+1);
console.log('WiFi standards:', standards);
const w7bad=d.filter(r=>r.wifi_standard==='WiFi 7');
console.log('WiFi 7 (without BE):', w7bad.length);
const ids=d.map(r=>r.id);
const dupes=ids.filter((id,i)=>ids.indexOf(id)!==i);
console.log('Duplicate IDs:', dupes.length);
"
```
Expected: 200款路由器，24个品牌，0个WiFi 7（无BE），0个重复ID

- [ ] **Step 3: 运行生产构建**

Run: `npm run build`
Expected: 构建成功，所有页面正常生成

- [ ] **Step 4: 提交清理**

```bash
git add -A
git commit -m "chore: cleanup temporary scripts after data expansion"
```

- [ ] **Step 5: 推送到远程**

```bash
git push origin HEAD
```

---

## 验收标准

- [ ] 路由器总数达到200款
- [ ] 品牌总数达到24个
- [ ] 所有WiFi 7路由器标准统一为"WiFi 7 BE"
- [ ] 无重复ID
- [ ] footer和translations中的统计数据已更新
- [ ] 生产构建成功
- [ ] 所有更改已提交并推送
