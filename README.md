<div align="center">

# 🗂️ link-vault

**노션에 붙여 쓰는 나만의 생활 관리 웹앱 모음**

정리 · 링크 · 수납 · 화장품 · 웰니스를 한곳에서, 오늘 챙길 것은 한 장으로 ✨

[📅 오늘](https://yunsaera.github.io/link-vault/today.html) ·
[🫙 Clean Quest](https://yunsaera.github.io/link-vault/cleanup.html) ·
[🗂️ Link Vault](https://yunsaera.github.io/link-vault/) ·
[🏠 Home Vault](https://yunsaera.github.io/link-vault/home.html) ·
[🧴 Cosmetic Vault](https://yunsaera.github.io/link-vault/cosmetic.html) ·
[🌿 Wellness Vault](https://yunsaera.github.io/link-vault/wellness.html)

</div>

---

## ✨ 앱 소개

| | 앱 | 이런 걸 해요 |
|:-:|---|---|
| 📅 | **[오늘 · 챙길 것](https://yunsaera.github.io/link-vault/today.html)** | 다섯 앱에서 '오늘 챙길 것'만 한 장에 모아, 그 자리에서 바로 체크 |
| 🫙 | **[Clean Quest](https://yunsaera.github.io/link-vault/cleanup.html)** | 집 정리를 퀘스트처럼 — XP · 레벨 · 잔디 기록 · 지난주 리포트 · 🌱 테라리움 정원 |
| 🗂️ | **[Link Vault](https://yunsaera.github.io/link-vault/)** | 카테고리별 나만의 링크 보관함 — 고정 · 최신순 · 많이 연 순 |
| 🏠 | **[Home Vault](https://yunsaera.github.io/link-vault/home.html)** | 우리집 물건 위치 · 냉장고 식품과 유통기한 · 장보기 · 레시피 |
| 🧴 | **[Cosmetic Vault](https://yunsaera.github.io/link-vault/cosmetic.html)** | 화장품 재고 · 개봉 후 사용기한 · 다시 살 것 · 여러 개 한 번에 넣기 |
| 🌿 | **[Wellness Vault](https://yunsaera.github.io/link-vault/wellness.html)** | 미용기기 · 마사지 · 운동 · 이너뷰티 — 오늘 2~3개만 골라 쓰고 변화 기록 |

> 💰 **[Money Vault](https://yunsaera.github.io/link-vault/money.html)** — 이번 달 돈 흐름 · 고정 지출 · 가계부. 위 앱 바와는 따로 여는 앱이에요.

## 🔗 앱끼리 이어져요

- 🧴 화장품 보관 위치를 🏠 Home Vault 서랍에서 골라요
- 🧴 다시 살 화장품을 🏠 장보기 목록으로 바로 보내요
- 🌿 기기와 같이 쓰는 화장품은 🧴 카드에 🌿 표시가 붙어요
- 📅 오늘 화면에서 다 먹음 · 다 썼어요 · 했어요를 바로 체크해요
- 🫙 Clean Quest 리포트에 집 정리 · 화장품 · 냉장고 기록이 함께 보여요

## 🧰 함께 쓰는 기능

| | 기능 |
|:-:|---|
| 🔎 | **다섯 앱 검색** — 앱 바의 🔎 또는 <kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>K</kbd> |
| 🔌 | **연결 점검** — 앱 · 데이터 파일 · 토큰 상태를 한 번에 확인 |
| ☁️ | **GitHub 동기화** — 한 번 연결하면 여러 기기 · 여러 앱이 같은 연결로 저장 |
| 💾 | **백업 · 복원** — JSON 파일로 저장하고 되살리기 |
| 🌓 | **다크 모드 · 화면 크기 · 글꼴** — Noto Sans KR · 주아체 · 고운돋움 |
| 📱 | **홈 화면에 추가** — 앱처럼 바로 열기 |

## 🚀 쓰는 법

1. 위 링크로 열기 — 설치 · 회원가입 없이 바로 써요
2. **노션에 넣기** — 노션 페이지에서 `/임베드` → 앱 주소 붙여넣기
3. **(선택) 여러 기기에서 같이 쓰기** — ⚙ 설정 → GitHub 아이디 · 데이터 저장소 이름 · 토큰 → 저장 · 연결

## 🔒 데이터와 보안

- 이 저장소에는 **앱 파일만** 있어요. 개인 데이터와 토큰은 올리지 않아요.
- 데이터는 그 기기 브라우저와, 연결하면 **본인의 비공개 GitHub 저장소**에 JSON 파일로 저장돼요.
- 토큰은 그 기기의 ⚙ 설정에만 보관돼요. 데이터 저장소 하나에 Contents 읽기 · 쓰기 권한만 준 토큰을 추천해요.

<details>
<summary><b>📁 파일 구성</b></summary>
<br>

| 파일 | 내용 |
|---|---|
| `index.html` | 🗂️ Link Vault |
| `today.html` | 📅 오늘 · 챙길 것 |
| `cleanup.html` | 🫙 Clean Quest |
| `home.html` | 🏠 Home Vault |
| `cosmetic.html` | 🧴 Cosmetic Vault |
| `wellness.html` | 🌿 Wellness Vault |
| `money.html` | 💰 Money Vault |
| `money-sw.js` | 💰 메시지 앱에서 '공유 → Money'로 보낸 글을 앱으로 넘겨주는 도우미 |
| `*-manifest.json` · `*-icon-*.png` | 📱 홈 화면 아이콘 |

앱마다 HTML 파일 하나로 돌아가요 — 순수 HTML · CSS · JavaScript, 빌드 · 서버 없이 GitHub Pages로 열려요.

</details>

<details>
<summary><b>🛠️ 앱을 업데이트할 때</b></summary>
<br>

1. 바뀐 `○○.html` 파일 **하나만** `Add file` → `Upload files` 로 올려요 (폴더 · zip 통째로 올리지 않기)
2. `Commit changes` → 1~2분 뒤 새로고침
3. 그래도 예전 화면이면 브라우저 캐시는 **'캐시된 이미지 및 파일'만** 지워요 ('쿠키 및 사이트 데이터'는 지우지 않기 — 그 기기에 저장된 데이터까지 지워져요)

</details>

<div align="center">
<sub>🗂️ 나를 위해 만든 작은 앱들 · GitHub Pages</sub>
</div>
