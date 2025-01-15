
## 실행법 
pnpm이 없다면 -> 

npm install -g pnpm 

of

brew install pnpm


```bash
pnpm run web:dev
```

### .env 이전이랑 똑같이, web폴더 루트에 위치
#### canvas와 auth 리팩토링은 코드 이해를 좀 더 하고 하겠습니다.. flow 시각화도 같이

## pnpm turborepo 모노레포 구조입니다.

### Next.js 14, TailwindCSS, zustand, @tanstack/react-query 사용 예정. ui는 일단 shadcn인데 쓸지 안쓸지는 모르겠습니다.

### 이전 레퍼지토리와 주요 차이점.:

#### 1. 폴더 구조 변경. src 폴더 구조 사용, components,constants, types등의 폴더 구조를 apps 바깥 위치시켰습니다.
#### 2. emotion, mui 사용중단: tailwindcss와 궁합이 안좋은 이유로 삭제하였습니다. + shadcn ui 사용은 고민해봐야할듯. (admin 만들 때는 필요할 것 같아요.)
#### 3. monorepo 구조 사용. root Dir의 packages에서 style, ui, eslint, tsconfig등을 관리합니다.


