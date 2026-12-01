# Omni Scope

輕量、可直接複製開案的 React Three Fiber 3D starter。通用層只負責 Canvas、
renderer、載入及錯誤邊界；場景、相機規則、物理與應用狀態由各專案決定。
不包含 router、全域 store、ECS、plugin registry 或預設的領域模型。

## 快速開始

需求：Node.js `^20.19.0` 或 `>=22.12.0`、npm、Git。不需 Git LFS
即可取得目前 main 的兩個小型 GLB。舊歷史版本的 LFS pointer 保留不重寫。

```bash
npm ci
npm run dev
```

預設開發網址為 http://localhost:5173/（僅本機，strictPort）。
如需其他埠請明確指定 `npm run dev -- --port <port>`；需要網路存取時自行
指定 `--host`。不會因埠衝突而自動換埠。

| 入口 | 內容 | 載入 GLB |
|---|---|---:|
| `/` | 輕量 primitive 場景、grid、OrbitControls | 0 |
| `/?demo=ntpu` | NTPU 校園地景、靜態星空 | 1.34 MB |
| `/?demo=ntpu&uav=1` | 原完整 NTPU＋UAV 範例 | 5.81 MB |

NTPU demo 使用動態 import，預設首頁不載入其程式與 GLB；不需要 router。
靜態範例採 `frameloop="demand"`，互動時更新畫面、停止互動時不持續空轉。
預設 Canvas DPR 上限1.5，陰影按需開啟；NTPU 星空為單一靜態 SVG 背景，
不再讓180個DOM節點無限閃爍。

## 架構

```text
src/
├── App.tsx                         # 範例入口選擇，可直接替換
├── components/scene/SceneViewport.tsx # 唯一通用 Canvas 邊界
├── demo/                           # 所有範例及重資產
│   ├── PrimitiveDemo.tsx
│   ├── NTPUDemo.tsx
│   ├── NTPUScene.tsx
│   ├── UAV.tsx
│   ├── Starfield.tsx
│   ├── ntpu-demo.config.ts
│   ├── ntpu-demo.css
│   └── assets/
└── styles/main.css
```

### 換成自己的場景

只需改寫 App.tsx；不依賴 demo 的通用組件不需要改。替換後可以整個刪除
src/demo，沒有使用的資產不會進入 production build。

```tsx
import { SceneViewport } from '@/components/scene/SceneViewport';

export function App() {
  return (
    <SceneViewport camera={{ position: [4, 3, 6], fov: 50 }}>
      <color attach="background" args={['#10151f']} />
      <ambientLight intensity={1.5} />
      <mesh>
        <boxGeometry />
        <meshStandardMaterial color="#6de7ff" />
      </mesh>
    </SceneViewport>
  );
}
```

SceneViewport 支援 Canvas 的 camera、dpr、frameloop、shadows、gl、
onCreated、onPointerMissed，以及外層 className、style、label、
loadingFallback、unavailableFallback、onRetry。預設 frameloop 為 always，
讓 useFrame 驅動的動態場景能直接使用；靜態場景可自行選 demand（外部
命令或連續動畫需要自行 invalidate 或選 always）。gl 提供時取代
預設 renderer 選項。camera 由 Canvas 一次建立，不在範例另掛
第二台 makeDefault camera。載入與錯誤訊息使用 DOM；預設 WebGL2 renderer 在掛載前先做一次可用性
檢查並立即釋放探測 context，自訂 renderer/factory 由使用者負責初始化能力檢查。Retry 重建 Canvas；NTPU demo 透過 onRetry 清除所選 GLB 的 loader cache，
以便重新下載。新專案可按需設定自己的錯誤恢復策略。

衛星、遊戲或 viewer 專案自行建立 domain/source/clock，不將資料決策
放入 SceneViewport。大量相同物體優先共用 geometry/material，
依實測再引入 instancing；相機、顯示清單與物理真值保持獨立。

## 資產與 Git

| 資產 | 大小 | 說明 |
|---|---:|---|
| NTPU.glb | 1.34 MB | 2,531 triangles、JPEG 貼圖 |
| uav.glb | 4.47 MB | 83,712 triangles、77 meshes/skins、無動畫 clip |

先前已將兩個模型從18.43 MB降到5.81 MB；此次保留原始已優化 GLB bytes，
避免再次有損壓縮或為小型資產增加 Draco/KTX2 decoder。UAV 按需載入，
保留 SkeletonUtils 的 instance clone，卸載只釋放 instance-owned skeleton，
不處置 loader cache 共用的 geometry/material/texture。
目前 GLB 直接以普通 Git 二進位物件管理，不重寫歷史；大型原始資產
或頻繁更新的大檔案再評估 LFS／外部資產庫。LFS 本身不改善 runtime。
詳細來源、權利及 UAV 歸屬請見 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
NTPU 貼圖來源未確認，外部散布前須確認權利或更換；本次未擴大資產使用權。

## 驗證與部署

```bash
npm run typecheck
npm run build
npm run check:build
npm run preview
```

build 先執行 TypeScript，輸出 dist 及 Vite manifest。check:build 檢查
manifest 引用、GLB header 與完整長度，並列出初始靜態 import graph
的 JS 大小與 GLB。範例首頁 initialGlbs 應為空。preview 預設本機4173；
正式部署交付 dist，開發及 preview server 不是 production server。
新增場景時至少驗證冷載入、相機互動、resize、載入／錯誤狀態、
實際資產請求及 production build。不要為未經量測的瓶頸引入通用引擎。

## 授權

本 repo 仍為 UNLICENSED；沒有自動授予對外再散布原創程式碼或資產的權利。
發布 template 前由 owner 選擇 LICENSE，個別資產授權另行確認。
