# Omni Scope

Omni Scope 是一個可直接複製開案的輕量 React Three Fiber 3D starter。
它保留最少、穩定的 Canvas 基礎，並把 NTPU＋UAV 放在可整包替換的 demo
層；未來做衛星展示、遊戲或一般 3D viewer，都不需要先拆掉特定領域架構。

這個 repository 是應用程式模板，不是通用引擎或 npm component library。
它刻意不加入 scene registry、plugin system、ECS、router、全域 store
或尚未出現第二個使用者的抽象。

## 快速開始

需求：

- Node.js `^20.19.0` 或 `>=22.12.0`
- npm
- Git LFS（clone 時取得兩個 demo GLB）

```bash
npm ci
npm run dev
```

預設網址是 `http://localhost:3000`。其他可用指令：

```bash
npm run typecheck
npm run build
npm run preview
```

## 架構

```text
src/
├── App.tsx
├── components/
│   └── scene/
│       └── SceneViewport.tsx   # 通用 Canvas、renderer、Suspense 邊界
├── demo/
│   ├── NTPUDemo.tsx           # camera、controls、lights、demo 組裝
│   ├── NTPUScene.tsx
│   ├── UAV.tsx
│   ├── Starfield.tsx
│   ├── ntpu-demo.config.ts
│   ├── ntpu-demo.css
│   └── assets/
└── styles/
    └── main.css
```

唯一的共用邊界是 `SceneViewport`：

- `children` 決定場景內容。
- `shadows` 預設關閉，需要陰影的場景才明示打開。
- Canvas、WebGL renderer 與通用載入狀態集中在這裡。

相機、controls、燈光、GLB、星空和 NTPU 設定都屬於 demo，不會污染
foundation。

## 換成自己的場景

最小做法是改寫 `src/App.tsx`，不需要修改 `SceneViewport`：

```tsx
import { SceneViewport } from '@/components/scene/SceneViewport';

export function App() {
  return (
    <SceneViewport>
      <color attach="background" args={['#10151f']} />
      <ambientLight intensity={1.5} />
      <mesh rotation={[0.4, 0.6, 0]}>
        <boxGeometry />
        <meshStandardMaterial color="#6de7ff" />
      </mesh>
    </SceneViewport>
  );
}
```

確認新場景不再需要 NTPU demo 後，整個 `src/demo/` 可一起移除。GLB
跟著 demo module graph，不會再被新的 production build 複製。衛星專案
可在 demo 層接 TLE／軌道資料；遊戲可在同一層接
自己的 world、camera rig 和 input。`SceneViewport` 本身不包含 TLE、
SGP4、SINR、地理座標或遊戲規則。

## Demo 資產

| 資產 | 目前大小 | 用途 |
|---|---:|---|
| `src/demo/assets/NTPU.glb` | 1.34 MB | NTPU 校園與靜態衛星底圖 |
| `src/demo/assets/uav.glb` | 4.47 MB | 無 animation clip 的 UAV 展示 |

兩個 GLB 合計由 18.43 MB 降到 5.81 MB，約減少 68%。為維持簡單的
瀏覽器 runtime，UAV 已轉成目前支援的 PBR 材質、移除未使用動畫，並採
標準 glTF mesh quantization；它仍保留原模型的 skin hierarchy，沒有
假裝成已 bake 的純靜態 mesh，也沒有加入 Draco 或 KTX2 decoder。NTPU
的大型內嵌 PNG 則以高品質 JPEG 重新編碼。

資產不是 foundation 的必要部分。來源、授權與修改說明請先讀
[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)，尤其 NTPU 底圖在
對外散布前仍需補齊來源與權利確認。

## 授權狀態

這個 repository 目前標記為 `UNLICENSED`，尚未提供可對外再散布原創
程式碼的授權。正式發布 starter 前，owner 需選定並補上 LICENSE。兩個
demo GLB 不會自動跟隨未來的程式碼授權，仍各自受
`THIRD_PARTY_NOTICES.md` 的來源與權利限制。

## 設計原則

- 先保持可讀、可刪、可替換，再為真實的第二個需求抽象。
- 顯示層不假裝擁有衛星、物理或遊戲規則的 truth。
- 重資產只由選用它的 demo 載入；移除 demo import 後也不進 production build。
- 每次修改至少跑 `npm run typecheck` 與 `npm run build`。
