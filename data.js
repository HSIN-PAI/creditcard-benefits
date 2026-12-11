// ==========================================
// 信用卡權益資料檔（2026 下半年）
// 更新權益只需要改這個檔案，index.html 不用動。
// 每張卡的 officialUrl 同時是 GitHub Actions 異動監測的目標網址。
// ==========================================
window.CARD_DATA = {
    meta: {
        title: "2026 下半年信用卡權益百科",
        period: "2026/07/01 - 2026/12/31",
        updated: "2026-12-11"
    },
    cards: [
        {
            bank: "國泰世華",
            name: "CUBE 卡",
            tags: ["全聯", "百貨", "日本", "AI", "蝦皮", "旅遊"],
            rate: "2% ~ 3.3%",
            note: "權益自選、指定通路實質無上限。12/11 查證：集精選 2% 官方確認（不分等級）；LINE Pay 領券 11 月起無檔期；2027 上半年未公告。",
            validThrough: "2026-12-31",
            officialUrl: "https://www.cathay-cube.com.tw/cathaybk/personal/product/credit-card/cards/cube-list",
            lastVerified: "2026-12-11",
            warning: {
                title: "💡 2026/12/11 查證重點：",
                items: [
                    "<span class='highlight'>集精選 2% 官方頁已直接確認</span>（L1/L2/L3 不分等級一律 2%）；通路含充電停車（U-POWER/EVOASIS 等）、全聯實體（<span class='highlight'>不含大全聯</span>）。玩數位/趣旅行/樂饗購維持 L2 3%。",
                    "<span class='highlight'>LINE Pay 領券 10/31 到期後無新檔期</span>（11–12 月官方活動頁查無），LINE Pay 目前僅 0.3%。",
                    "8/3 起新增「固定回饋」方案：一般 1.2%／海外實體 2.5%（期間限切換一次，與指定通路方案互斥）。",
                    "<span class='highlight'>2027 上半年權益未公告</span>（往年 12 月下旬公布，近兩週留意）。⚠️ 已公告 2027 起<span class='highlight'>小樹點轉哩程大貶</span>：長榮 300→380 點/千哩、華航→1,000 點/千哩（媒體引官方）。"
                ]
            },
            caps: [
                { label: "指定通路方案", detail: "回饋 % 無點數上限，但每月指定消費金額以「信用額度 + 50 萬」為限，超過剩 0.3%。日常使用視同<span class='highlight'>無上限</span>。" },
                { label: "LINE Pay 領券 (2%)", detail: "加碼 1.7% 每戶每月上限 50 點。👉 <span class='highlight'>刷 NT$ 2,941 封頂</span>（超過剩 0.3%；排除外送、百貨內門市、海外門市）。<span class='highlight'>限 10/31 前</span>。" }
            ],
            sections: [
                {
                    title: "權益方案 (Level 2 = 3%，Level 3 = 3.3%)",
                    items: [
                        { label: "玩數位", text: "AI 工具（ChatGPT/Gemini/Claude/Notion/Canva）、蝦皮、momo、PChome、Netflix、Disney+、Spotify、Apple 服務。" },
                        { label: "趣旅行", text: "海外實體、迪士尼/環球影城、國內外交通、20 家航空、Klook、Agoda、Booking.com。" },
                        { label: "樂饗購", text: "全台餐飲、SOGO/新光三越/誠品、Uber Eats/foodpanda、麥當勞、屈臣氏/康是美。" },
                        { label: "集精選", text: "全聯、家樂福、LOPIA、7-11、全家、中油直營、IKEA（<span class='highlight'>9 月查證疑降為 2%</span>，待官方確認）。" },
                        { label: "慶生月", text: "7/1–9/30 改版：3.5%/10%，新增多家甜點與台中特選餐廳。" }
                    ]
                }
            ]
        },
        {
            bank: "台新銀行",
            name: "Richart 卡（原 @GoGo）",
            tags: ["LINE Pay", "台新Pay", "蝦皮", "momo", "網購", "超商", "手搖", "AI"],
            rate: "3.3% ~ 10%",
            note: "7+1 大方案權益至 2027/12/31。✅ LINE Pay 領券 3.8% Q4 回歸（至 12/31）；保費 1.3% 免切換。切換窗口 2027 待確認。",
            validThrough: "2027-12-31",
            officialUrl: "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg047/card001/",
            lastVerified: "2026-12-11",
            warning: {
                title: "💡 2026/12/11 查證重點：",
                items: [
                    "<span class='highlight'>LINE Pay 領券 Q4 已回歸（10/1–12/31）</span>：Richart Life 領券 +1.5% 合計 3.8%，每月上限 500 點、限量 25 萬張（12 月券 11/30 起領），需台新帳戶扣繳。",
                    "消費適用至 2027/12/31，但<span class='highlight'>方案切換窗口官方只寫到 2026/12/31</span>，2027 年切換窗口待確認。",
                    "天天刷魔鬼細節：全家/7-11 <span class='highlight'>限台新 Pay 綁定</span>才有 3.3%，實體卡或 LINE Pay 刷超商 = 0 回饋。",
                    "LINE Pay 只適用 Chill刷/Pay著刷/假日刷；<span class='highlight'>街口、全支付、OPEN錢包一律不適用加碼</span>（全盈+Pay 2.3% 已入 Pay著刷）。",
                    "需 <span class='highlight'>Richart 帳戶自扣</span>才有 LEVEL 2（未設定僅 0.3%）；保費 1.3% 免切換；10/1 起 Chill刷數位外掛新增 Pinkoi。"
                ]
            },
            caps: [
                { label: "主方案 (3.3%~10%)", detail: "回饋無點數上限，但每期加碼消費金額以「信用額度 + 30 萬」為限。日常使用視同<span class='highlight'>無上限</span>。" },
                { label: "LINE Pay 領券加碼 (+1.5%)", detail: "每戶每月上限 500 點。👉 <span class='highlight'>刷 NT$ 33,333/月 封頂</span>（Q4 回歸至 12/31，每月領券）。" }
            ],
            sections: [
                {
                    title: "7+1 大方案（LEVEL 2，至 2027/12/31）",
                    items: [
                        { label: "Chill刷 10%", text: "已轉常設：歡樂微醺（詹記/海底撈/屋馬/茶六等火鍋燒肉）＋手搖（50嵐/得正/%Arabica 等）10%；約會犒賞/追星/數位外掛等 5%。經外送/蝦皮平台降 3.3%；momo/百貨/大全聯不加碼。" },
                        { label: "Pay著刷 3.8%", text: "台新 Pay/Pay+ 3.8%、全盈+Pay 2.3%（7/8 新增）；LINE Pay 2.3%。" },
                        { label: "數趣刷 3.3%", text: "通路擴充：蝦皮、momo、酷澎、PChome、淘寶、Amazon、東森、博客來、PayEasy、iHerb、SHEIN、Farfetch、Olive Young＋線上課程（Hahow 等）、遊戲影音（Steam/Netflix/Disney+）、AI 服務（ChatGPT/Claude/Notion/Canva/Perplexity）。" },
                        { label: "天天刷 3.3%", text: "超商（限台新 Pay）、台鐵/高鐵/Uber、中油直營、寶雅/康是美/屈臣氏。" },
                        { label: "其他方案", text: "大筆刷/好饗刷/玩旅刷 各 3.3%、假日刷（國定假日不限通路）2%、保費 1.3%（免切換）、一般消費 0.3%。" }
                    ]
                }
            ]
        },
        {
            bank: "星展銀行",
            name: "eco 永續卡",
            tags: ["日本", "歐洲", "海外", "特斯拉", "Gogoro"],
            rate: "1% / 5% / 10%",
            note: "國內外 1% 無上限。海外指定國 5%。12/11 查證：續行至 12/31 無變動，2027 尚未公告。",
            validThrough: "2026-12-31",
            officialUrl: "https://www.dbs.com.tw/personal-zh/cards/dbs_eco/index.html",
            lastVerified: "2026-12-11",
            warning: {
                title: "💡 2026 下半年變動：",
                items: [
                    "綠色消費加碼上限<span class='highlight'>調升為 500 點/期</span>（上半年為 300 點），活動至 2026/12/31。",
                    "海外加碼限「實體卡或 Apple Pay/Samsung Pay 於當地實體商店」消費。",
                    "新戶限定：LINE Pay 最高 10%（7/1–9/30，上限 300 點，需累積滿 NT$3,000）。"
                ]
            },
            caps: [
                { label: "海外指定 (5%)", detail: "加碼 4% 每期上限 600 點。👉 <span class='highlight'>刷 NT$ 15,000 封頂</span>（超過剩 1%）。<i>適用：日/韓/泰/星/美洲/歐洲實體</i>" },
                { label: "綠色消費 (10%)", detail: "加碼 9% 每期上限 500 點。👉 <span class='highlight'>刷 NT$ 5,555 封頂</span>（超過剩 1%）。" }
            ],
            sections: [
                {
                    title: "詳細權益",
                    items: [
                        { label: "一般消費", text: "國內外 1% 現金積點無上限（含保費代扣、超商）。點數效期 18 個月，需登錄 i 客服兌換。" },
                        { label: "綠色 10%", text: "Tesla 充電、Gogoro 電池資費（含 PBGN）、星展支持之社會企業。" },
                        { label: "海外 5%", text: "日本、韓國、泰國、新加坡、美洲、歐洲實體門市感應/刷卡。" },
                        { label: "限時活動", text: "海外餐飲最高 10% 刷卡金（9/1–12/31，單筆/單日上限 NT$300、每月 NT$1,000，需每月登錄）。" }
                    ]
                }
            ]
        },
        {
            bank: "聯邦銀行",
            name: "賴點卡",
            tags: ["LINE Pay", "海外", "萊爾富", "偶數日", "保費"],
            rate: "2% / 3% / 最高11%",
            note: "結構延續上半年：LINE Pay 2%、偶數日指定通路 +5%、海外 3% 無上限。需電子帳單 + 綁 LINE Pay。",
            validThrough: "2026-12-31",
            officialUrl: "https://activity.ubot.com.tw/2026LaiDianCard/index.htm",
            lastVerified: "2026-12-11",
            warning: {
                title: "💡 必要條件：",
                items: [
                    "<span class='highlight'>2027 年度權益尚未公告</span>（12/11 查證：2027 活動頁還是 404；聯邦慣例 12 月下旬公告，屆時監測網址要換 2027LaiDianCard）。",
                    "須申辦<span class='highlight'>電子化帳單</span>且卡片成功<span class='highlight'>綁定 LINE Pay</span>，才享各項加碼。",
                    "各加碼有單筆滿 NT$100 門檻。",
                    "偶數日（每月 2、4、6…日）於指定通路刷 LINE Pay 再 +5%（麥當勞、星巴克、王品、屈臣氏、IKEA、NIKE 等 50+ 家）。"
                ]
            },
            caps: [
                { label: "LINE Pay 一般消費 (2%)", detail: "加碼 1% 每月上限 200 點。👉 <span class='highlight'>刷 NT$ 20,000 封頂</span>（超過剩 1%）。" },
                { label: "偶數日指定通路 (+5%)", detail: "每月上限 150 點。👉 <span class='highlight'>刷 NT$ 3,000 封頂</span>。" },
                { label: "新戶加碼 (+4%)", detail: "核卡次月起 6 個月，每月上限 300 點。👉 <span class='highlight'>每月刷 NT$ 7,500 封頂</span>（新戶偶數日最高 11%）。" },
                { label: "海外消費 (3%)", detail: "<span class='highlight'>無上限</span>（含歐洲實體，出國神卡）。" }
            ],
            sections: [
                {
                    title: "回饋詳情",
                    items: [
                        { label: "國內一般", text: "1% LINE POINTS 無上限。" },
                        { label: "海外", text: "3% 無上限（需電子帳單）。" },
                        { label: "萊爾富", text: "全年 5% 現折至 12/31（全行卡片適用，含綁 HiPay/iPASS MONEY；LINE Pay、街口不適用；排除菸品/代收等）。" },
                        { label: "IP商店/售票/影城", text: "+5% 至 <span class='highlight'>12/31</span>（查證更正，原記 9/30）：CHIIKAWA SHOP、OPENTIX、拓元、寬宏、KKTIX、威秀、秀泰等，每月歸戶上限 200 點（刷 NT$4,000/月封頂）。" },
                        { label: "保費", text: "新戶一次付清最高 2%（加碼刷卡金每戶上限 NT$1,000）。" }
                    ]
                }
            ]
        },
        {
            bank: "台新銀行",
            name: "Gogoro Rewards",
            tags: ["Gogoro", "GoShare", "7-11", "全家", "高鐵"],
            rate: "4% / 15%",
            note: "✅ 12/11 查證：官方已延長至 2027/6/30，內容不變。電池資費 4% 無上限、GoShare 15%、夥伴通路 4%。",
            validThrough: "2027-06-30",
            officialUrl: "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg042/card001/",
            lastVerified: "2026-12-11",
            warning: {
                title: "⚠️ 2026 下半年權益縮水：",
                items: [
                    "電池資費由上半年最高 10% <span class='highlight'>降為最高 4%</span>（無上限，需 Gogoro 官網/App/Wallet 刷卡或自扣），且取消滿 5,000 加碼機制。",
                    "夥伴通路加碼任務：當期帳單需設定<span class='highlight'>台新帳戶扣繳 + 啟用數位帳單</span>。",
                    "Gogoro 官網部分頁面仍顯示舊文案（15/16%），以台新官網條款為準。"
                ]
            },
            caps: [
                { label: "電池資費 (4%)", detail: "<span class='highlight'>無上限</span>。" },
                { label: "GoShare (15%)", detail: "每月上限 500 點。👉 <span class='highlight'>月騎乘費 NT$ 3,333 封頂</span>。" },
                { label: "夥伴通路 (4%)", detail: "加碼 3.7%：單筆上限 100 點、每月上限 500 點。👉 <span class='highlight'>單筆超過 NT$ 2,700 就不划算</span>，每月約 NT$ 13,500 封頂。" },
                { label: "海外消費 (4%)", detail: "<span class='highlight'>無上限</span>（0.3% + 3.7% 任務加碼）。" }
            ],
            sections: [
                {
                    title: "Gogoro 生態系",
                    items: [
                        { label: "門市消費 4%", text: "基本 2% + 綁 Gogoro Wallet 加碼 2%（限直營門市/官網，加碼每期上限 500 點）。" },
                        { label: "夥伴通路", text: "7-11、全家、高鐵、Uber、Uber Eats、foodpanda、Klook、KKday、北捷、康是美、IKEA、易遊網。另享高鐵商務車廂升等 NT$450。" },
                        { label: "一般消費", text: "最高 1%（0.3% + 0.7%）無上限。" }
                    ]
                }
            ]
        },
        {
            bank: "玉山銀行",
            name: "U Bear 卡",
            tags: ["網購", "訂閱", "ChatGPT", "Netflix"],
            rate: "1% / 3% / 10%",
            note: "網購 3%＋數位訂閱 10%（獨立專案，12/11 更正：9 月誤判為取消）。LINE Pay 5% 已於 11/30 結束無新檔期。權益至 2027/2/28。",
            validThrough: "2027-02-28",
            officialUrl: "https://event.esunbank.com.tw/credit/ubear/index.html",
            lastVerified: "2026-12-11",
            warning: {
                title: "💡 2026/12/11 查證（含 9 月誤判更正）：",
                items: [
                    "<span class='highlight'>數位訂閱 10% 仍在</span>（9 月誤讀為取消——官方寫「排除於網購回饋」是因為訂閱有自己的 10% 專案）：Netflix/ChatGPT/Gemini/Steam/Nintendo/PlayStation，上限 100 元/期，<span class='highlight'>限原平台直刷</span>（Google Play/PayPal 代扣不算；Gemini 請款名稱需為 Google One）。",
                    "基本回饋分級：帳單 e 化＋玉山帳戶自扣<span class='highlight'>兩者都綁 = 1%</span>；只綁一項 = 0.5%；<span class='highlight'>都沒綁 = 0%</span>。",
                    "<span class='highlight'>LINE Pay 5% 專案已於 11/30 結束</span>，12 月無新檔期（LINE Pay 消費仍可走網購 3% 認列）。",
                    "行動支付實體感應視為實體卡交易，不列入網購回饋。2027/3 起方案未公告。"
                ]
            },
            caps: [
                { label: "網路消費 (最高3%)", detail: "基本 1% + 加碼 2%（需帳單 e 化），加碼每期上限 150 元。👉 <span class='highlight'>刷 NT$ 7,500 封頂</span>（超過剩基本 1%）。" },
                { label: "數位訂閱 (10%)", detail: "每期上限 100 元。👉 <span class='highlight'>刷 NT$ 1,000 封頂</span>（超過無回饋；限原平台直刷）。" },
                { label: "LINE Pay 專案 (5%)", detail: "<span class='highlight'>⛔ 已於 2026/11/30 結束</span>，12 月無新檔期。" }
            ],
            sections: [
                {
                    title: "權益內容（2026/9/1 – 2027/2/28）",
                    items: [
                        { label: "網購 3%", text: "網路消費加碼 2%＋基本 1%；行動支付實體感應不算網購。" },
                        { label: "訂閱 10%", text: "六大平台獨立專案（排除於網購計算因為走自己的 10%）；限原平台直刷。" },
                        { label: "排除", text: "保費、超商、小額支付平台不列入網購回饋。" },
                        { label: "其他專案", text: "悠遊付週五 2%（至 12/25）、中油直營加碼 3%、icash Pay 登錄 6% OPENPOINT（月上限 200 點）。" }
                    ]
                }
            ]
        },
        {
            bank: "永豐銀行",
            name: "DAWAY 卡",
            tags: ["LINE Pay", "海外", "新戶"],
            rate: "新戶 8~10% / 舊戶 2~4%",
            note: "舊戶 GO 國內 2%、海外 4%。12/11 查證：核心權益至 12/31 無變動（每週監測異動=限時活動輪動：千日慶+3%、遊韓刷等依官網）；2027 尚未公告。",
            validThrough: "2026-12-31",
            officialUrl: "https://bank.sinopac.com/sinopacbt/personal/credit-card/introduction/bankcard/DAWAY.html",
            lastVerified: "2026-12-11",
            warning: {
                title: "💡 2026 下半年加碼放大：",
                items: [
                    "新戶加碼由 +4% 提高為 <span class='highlight'>+6%</span>（上限 500 點/期），限 7/1–12/31 進件核卡；新戶 = 從未持有永豐卡或停卡滿 6 個月。",
                    "DAWAY GO 升級三條件（結帳日當月底前完成）：永豐帳戶自扣 + 電子/行動帳單 + 網銀會員完成投資屬性問卷。",
                    "須於消費前成功<span class='highlight'>綁定 LINE Pay</span> 才有加碼點數。"
                ]
            },
            caps: [
                { label: "新戶加碼 (+6%)", detail: "每期上限 500 點。👉 <span class='highlight'>刷 NT$ 8,333 封頂</span>。" },
                { label: "GO 等級加碼 (+1.5%)", detail: "每期上限 300 點。👉 <span class='highlight'>刷 NT$ 20,000 封頂</span>。" },
                { label: "基礎回饋", detail: "國內 0.5%、國外 2.5%，<span class='highlight'>無上限</span>。" }
            ],
            sections: [
                {
                    title: "回饋組成（LINE POINTS）",
                    items: [
                        { label: "新戶", text: "國內 0.5+1.5+6 = 最高 8%；海外 2.5+1.5+6 = 最高 10%。" },
                        { label: "舊戶 (GO)", text: "國內 2%、海外 4%。" }
                    ]
                }
            ]
        },
        {
            bank: "永豐銀行",
            name: "DAWHO 大戶卡",
            tags: ["無腦刷", "全通路", "海外", "大戶"],
            rate: "3.5% ~ 6%",
            note: "⚠️ 大戶門檻 30 萬（7/1 起，有替代任務）。全通路一般消費加碼。12/11 查證：至 12/31 無變動，2027 尚未公告；大全聯不回饋（永豐全行）。",
            validThrough: "2026-12-31",
            officialUrl: "https://dawho.tw/hot/2026h2offer/",
            lastVerified: "2026-12-11",
            warning: {
                title: "⚠️ 2026 下半年重點變動：",
                items: [
                    "「大戶」資產門檻 <span class='highlight'>10 萬 → 30 萬</span>，但新增替代任務擇一即可：當月單筆換匯 NT$5,000+、DAWHO 帳戶為永豐信貸扣款戶、綁證券交割戶且當月台股成交、新網銀會員（享至次月底）。",
                    "已<span class='highlight'>取消七大指定通路制</span>，加碼適用全通路一般消費（無腦刷）。",
                    "加碼任務：DAWHO 帳戶扣繳卡款 + 電子/行動帳單（保費代繳不計）。"
                ]
            },
            caps: [
                { label: "大戶 (30萬資產或任務)", detail: "國內 3.5% / 國外 4.5%，加碼上限 400 元/月。👉 <span class='highlight'>刷 NT$ 16,000 封頂</span>。悠遊卡自動加值 3%（上限 100 元）。" },
                { label: "大戶Plus (100萬 + 理財任務)", detail: "國內 5% / 國外 6%，加碼上限 1,000 元/月。👉 <span class='highlight'>刷 NT$ 25,000 封頂</span>。悠遊卡自動加值 5%（上限 500 元）。" },
                { label: "大大 (無門檻)", detail: "國內 1% / 國外 2%，無加碼。" }
            ],
            sections: [
                {
                    title: "等級門檻",
                    items: [
                        { label: "大戶", text: "當月平均財富 30 萬+，或替代任務擇一（換匯 5,000/信貸扣款/台股成交/新會員）。" },
                        { label: "大戶Plus", text: "當月平均財富 100 萬+，且完成換匯或台股成交任一理財任務。" }
                    ]
                }
            ]
        },
        {
            bank: "永豐銀行",
            name: "幣倍卡",
            tags: ["海外", "Amazon", "日韓", "訂房", "外幣"],
            rate: "最高 6%",
            note: "單一門檻制，精選通路 6%（加碼上限 800 元/期）。12/11 查證：至 12/31 無變動，2027 尚未公告。",
            validThrough: "2026-12-31",
            officialUrl: "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/dual-currency-card.html",
            lastVerified: "2026-12-11",
            warning: {
                title: "💡 2026 下半年改制：",
                items: [
                    "等級制簡化為<span class='highlight'>單一門檻</span>，兩項須同時滿足：(1) 永豐臺/外幣帳戶自扣 + 電子/行動帳單；(2) 前月永豐資產月平均 10 萬+，或當月為大戶/大戶Plus 等級。",
                    "取消單期消費門檻（原約 NT$2,000）。",
                    "取消「實體飯店」加碼，住宿需經訂房平台才有 +4%。新卡友行動支付加碼由 5% 降為 2%。"
                ]
            },
            caps: [
                { label: "精選通路 (6%)", detail: "加碼 4% 每期上限 800 元。👉 <span class='highlight'>刷 NT$ 20,000 封頂</span>（海外合計 6%）。" },
                { label: "國外一般消費 (2%)", detail: "<span class='highlight'>無上限</span>（回饋存入外幣帳戶）。" },
                { label: "新卡友行動支付 (+2%)", detail: "Apple Pay/Google Pay，每月上限 200 元。👉 <span class='highlight'>刷 NT$ 10,000 封頂</span>。" }
            ],
            sections: [
                {
                    title: "精選通路 +4%",
                    items: [
                        { label: "海外實體", text: "交易地區非臺灣且非新臺幣，不限國家。" },
                        { label: "指定網購", text: "Amazon、iHerb、Rakuten、Mercari、淘寶、大國藥妝、Sugi、Gmarket、Olive Young、日本三大交通卡儲值。" },
                        { label: "旅遊平台", text: "航空、雄獅/易飛網、Booking.com、Agoda、Hotels.com、Expedia、Trip.com、Airbnb、Klook、KKday、AsiaYo。" },
                        { label: "保費", text: "1.2% 無上限。國內一般消費 1% 無上限。" }
                    ]
                }
            ]
        },
        {
            bank: "中國信託",
            name: "LINE Pay 卡",
            tags: ["LINE Pay", "海外", "蝦皮", "淘寶", "旅遊"],
            rate: "1% / 最高5%",
            note: "全回饋 LINE POINTS。國內外 1% 無上限、海外實體 2.8%。電商/海外 5% 為限量登錄制。",
            validThrough: "2026-12-31",
            officialUrl: "https://www.ctbcbank.com/content/dam/minisite/long/creditcard/LINEPay/notice.html",
            lastVerified: "2026-12-11",
            warning: {
                title: "💡 2026/12/11 查證：",
                items: [
                    "海外實體 5% <span class='highlight'>Q4 以新檔回歸（10/1–12/31）</span>：「不限國別國外實體店 5%」，每週二 00:00 開放登錄（每週 3,000 名、總量 2 萬名）。",
                    "脆自遊項下 <span class='highlight'>Trip.com/Airbnb 5%、台灣虎航 10%</span> 持續至 12/31（每月 6 日限量登錄）。",
                    "需<span class='highlight'>綁定台灣 LINE Pay 帳號</span>；活動期間解綁或換手機型號可能喪失回饋資格。",
                    "海外 2.8% 限<span class='highlight'>實體面對面交易</span>（實體卡/Apple Pay/Google Pay），網路交易、條碼支付不適用。",
                    "脆好購<span class='highlight'>每季需重新登錄</span>（每月 6 日 10:00 開放 8,000 名）。<span class='highlight'>2027 上半年尚未公告</span>（慣例 12 月下旬，屆時複查）。"
                ]
            },
            caps: [
                { label: "海外實體 (2.8%)", detail: "1% + 加碼 1.8%，加碼<span class='highlight'>無上限</span>（7/1–12/31）。" },
                { label: "國外實體店 5% (Q4)", detail: "再加碼 2.2% 每歸戶上限 450 點。👉 加碼部分<span class='highlight'>刷 NT$ 20,455/季 封頂</span>（10/1–12/31，每週二登錄）。" },
                { label: "Trip.com/Airbnb (5%)", detail: "加碼每季上限 100 點。👉 <span class='highlight'>刷 NT$ 2,500/季 封頂</span>（至 12/31，需登錄）。" },
                { label: "台灣虎航 (10%)", detail: "加碼每季上限 200 點。👉 <span class='highlight'>刷 NT$ 2,222/季 封頂</span>（至 12/31，每月 6 日 13:00 登錄）。" },
                { label: "脆好購電商 (5%)", detail: "淘寶/蝦皮/酷澎，加碼 4% 每季上限 100 點。👉 <span class='highlight'>刷 NT$ 2,500/季 封頂</span>（需登錄，每季重登）。" },
                { label: "國內外一般 (1%)", detail: "<span class='highlight'>無上限</span>。" }
            ],
            sections: [
                {
                    title: "其他通路",
                    items: [
                        { label: "旅遊平台", text: "Klook、Hotels.com、Expedia、KKday 等另有活動（多需指定連結/登錄，變動頻繁依官網為準）。" },
                        { label: "UNIQLO/GU", text: "限 JCB 卡加碼，每季上限 200 點（每月 5,000 名）。" },
                        { label: "一卡通", text: "儲值搭大眾運輸 1% 無上限（高鐵除外）。" }
                    ]
                }
            ]
        },
        {
            bank: "台北富邦",
            name: "J 卡",
            tags: ["日本", "韓國", "泰國", "交通卡", "新戶"],
            rate: "3% / 最高6%",
            note: "✅ Q4 加碼補公告：日韓泰實體 6%、日本交通卡 10% 延長至 12/31（各月有登錄時段）。2027 上半年尚未公告。",
            validThrough: "2026-12-31",
            officialUrl: "https://www.fubon.com/banking/Personal/credit_card/all_card/omiyage/omiyage.htm",
            lastVerified: "2026-12-11",
            warning: {
                title: "💡 2026/12/11 查證：",
                items: [
                    "Q4 加碼<span class='highlight'>已補公告延長至 12/31</span>：日韓泰 6% 各月 20 日 16:00 起登錄（每季登錄一次即可）；交通卡 10% 各月 18 日起登錄。12 月場次 <span class='highlight'>12/20 開放</span>。",
                    "日韓泰基礎 3% 需設定富邦帳戶自扣或電子帳單（且取消實體帳單），否則僅 0.5%；泰國基礎與日韓同為 3%。",
                    "Q4 消費須 2027/1/15 前請款，回饋 2027/2 月底起發放。",
                    "<span class='highlight'>2027 上半年權益尚未公告</span>（富邦慣例季末後補公告，1 月中複查）。"
                ]
            },
            caps: [
                { label: "日韓泰基礎 (3%)", detail: "<span class='highlight'>無上限</span>（至 12/31，需自扣或電子帳單）。" },
                { label: "日韓泰實體 (最高6%)", detail: "加碼 3% 每季每戶上限 NT$1,000。👉 <span class='highlight'>刷 NT$ 33,333/季 封頂</span>（至 12/31，需登錄、單筆滿千）。" },
                { label: "日本交通卡 (10%)", detail: "加碼 7% 每戶上限 NT$200。👉 <span class='highlight'>儲值 NT$ 2,857/季 封頂</span>（至 12/31，Apple Pay 綁卡、單筆滿 2,000、需登錄）。" },
                { label: "新戶 LINE Pay (10%)", detail: "核卡 60 天內，上限 NT$500。👉 <span class='highlight'>刷 NT$ 5,556 封頂</span>（需富邦帳戶自扣）。" }
            ],
            sections: [
                {
                    title: "其他權益",
                    items: [
                        { label: "國內一般", text: "1%（J Points 卡回饋 LINE POINTS / J Cash 卡回饋現金），需電子帳單或自扣。" },
                        { label: "伴手禮", text: "每季 1 次，領取前一週日韓消費滿 ¥10,000 或泰國 250 泰銖。" },
                        { label: "保費", text: "0.5% 或最高 12 期 0 利率二選一。" },
                        { label: "已結束", text: "日韓泰加碼 6%（單筆滿千+登錄）、交通卡儲值 10%，皆至 2026/9/30 止。" }
                    ]
                }
            ]
        },
        {
            bank: "玉山銀行",
            name: "Only 卡",
            tags: ["等級制", "保費", "紅利", "停發"],
            rate: "0.4% ~ 3.2%",
            note: "⚠️ 已於 2026/9/1 終止發行，僅補發/到期才換 Unicard。2026 權益至 12/31，2027 尚未公告（12/11 查證，Unicard 2027 也未公告）。",
            validThrough: "2026-12-31",
            officialUrl: "https://event.esunbank.com.tw/credit/1070615card_2/index.html",
            lastVerified: "2026-12-11",
            warning: {
                title: "⚠️ 退場中（9/30 查證：權益照舊到年底）：",
                items: [
                    "已於 <span class='highlight'>9/1 終止發行</span>；只有毀損/掛失補發及 11 月起到期的卡片會換發 Unicard，<span class='highlight'>沒有提前全面換發</span>，換卡前照 2026 權益回饋。",
                    "Unicard 參考：簡單選最高 3%（百大通路 2%＋一般 1%，上限 1,000 點/月）、任意選最高 3.5%（自選 8 家）、UP 選最高 4.5%（需月刷 3 萬＋資產 30 萬，或月付 149 點）。",
                    "回饋改為<span class='highlight'>玉山 e point</span>（1 點折 NT$1，效期 1 年，單筆最高折 30%）。",
                    "海外交易另收 1.5% 手續費，海外實質回饋需扣減。"
                ]
            },
            caps: [
                { label: "等級加碼", detail: "加碼上限歸戶每月 1,500 點（基礎 0.4% 無上限）。LV5 (3.2%) 👉 <span class='highlight'>刷 NT$ 53,571/月 封頂</span>；LV4 (2.4%) 刷 75,000/月；LV3 (1.6%) 刷 125,000/月。" }
            ],
            sections: [
                {
                    title: "等級門檻（年消費）",
                    items: [
                        { label: "LV2 0.8%", text: "年消費 NT$16,800。" },
                        { label: "LV3 1.6%", text: "年消費 NT$168,000。" },
                        { label: "LV4 2.4%", text: "年消費 NT$388,000。" },
                        { label: "LV5 3.2%", text: "年消費 NT$688,000。" },
                        { label: "特色", text: "保費計入回饋與等級累積；國內外同回饋率。免年費：電子帳單＋自動扣繳。" }
                    ]
                }
            ]
        },
        {
            bank: "滙豐銀行",
            name: "Live+ 現金回饋卡",
            tags: ["餐飲", "百貨", "娛樂", "蝦皮"],
            rate: "3.88% ~ 5.88%",
            note: "✅ 官方再公告辦法不變展延至 2027/3/31。餐飲/購物/娛樂 3.88%，自扣＋精選國家餐飲最高 5.88%。⚠️ 第三方支付只有 0.88%。",
            validThrough: "2027-03-31",
            officialUrl: "https://www.hsbc.com.tw/content/dam/hsbc/tw/docs/credit-cards/live-plus/cashback-cash-points-method.pdf",
            lastVerified: "2026-12-11",
            warning: {
                title: "💡 2026/12/11 查證：",
                items: [
                    "官方公告：<span class='highlight'>新活動辦法維持不變，有效期間 2027/1/1–2027/3/31</span>（連兩季原樣展延）。",
                    "限<span class='highlight'>實體卡/卡號直接結帳</span>：透過 LINE Pay、街口、Apple Pay 等支付僅 0.88%。",
                    "餐飲<span class='highlight'>排除 foodpanda、Uber Eats</span> 外送；<span class='highlight'>歐盟 27 國＋英國實體交易不回饋</span>。",
                    "點數 1 點=1 元刷卡金，亦可 1 點換 2 哩。自扣任務以前兩期帳單計算，設定 45 個工作天內生效。"
                ]
            },
            caps: [
                { label: "三大通路 (3.88%)", detail: "餐飲/購物/娛樂加碼 3% 每期上限 888 點。👉 <span class='highlight'>刷 NT$ 29,600 封頂</span>。" },
                { label: "自扣任務 (+1%)", detail: "滙豐帳戶自扣，每期上限 200 點。👉 <span class='highlight'>刷 NT$ 20,000 封頂</span>。" },
                { label: "精選國家餐飲 (+1%)", detail: "日/新/馬/越/菲/印度/斯里蘭卡當地實體餐飲，每期上限 200 點。👉 <span class='highlight'>刷 NT$ 20,000 封頂</span>。" },
                { label: "一般消費 (0.88%)", detail: "<span class='highlight'>無上限</span>。" }
            ],
            sections: [
                {
                    title: "三大通路認定（MCC）",
                    items: [
                        { label: "餐飲", text: "一般餐廳、烘焙、酒吧（排除外送平台）。" },
                        { label: "購物", text: "百貨、禮品、玩具，含蝦皮。" },
                        { label: "娛樂", text: "電影院、遊樂園、娛樂展演。" }
                    ]
                }
            ]
        },
        {
            bank: "華南銀行",
            name: "SnY 卡",
            tags: ["紅利", "數位帳戶"],
            rate: "約 0.6%",
            note: "⚠️ 網購 5%、行動支付 5%、影音回饋均已移除！僅剩一般消費紅利 3 倍（約 0.6%）。9 月查證：活動期間為全年（至 12/31）。",
            validThrough: "2026-12-31",
            officialUrl: "https://www.hncb.com.tw/wps/portal/HNCB/card/introduce/bonus_feedback_card/card_sny",
            lastVerified: "2026-12-11",
            warning: {
                title: "⚠️ 權益已大幅縮水：",
                items: [
                    "網購 5%、行動支付 5%、影音（Netflix/Spotify）回饋已於 2025 年陸續<span class='highlight'>全數移除</span>。",
                    "紅利 3 倍需當期一般消費滿 NT$1,000（歸戶、正附卡合併），上限 3,000 點/期。",
                    "12/11 查證：活動至 12/31，<span class='highlight'>2027 尚未公告</span>。「不含網路消費」字樣已從活動條款消失，改依「一般消費定義」PDF（官網抓不到、未能驗證），引擎保守沿用排除、待人工開 PDF 或致電確認。辦卡限持有 SnY 數位帳戶者。"
                ]
            },
            caps: [
                { label: "紅利 3 倍 (約0.6%)", detail: "每期上限 3,000 點。👉 約<span class='highlight'>刷 NT$ 25,000 封頂</span>。" }
            ],
            sections: [
                {
                    title: "數位帳戶（主要價值所在）",
                    items: [
                        { label: "活存優利", text: "2.3%（10 萬內，至 2026/12/31），需當月完成任務四選一（餘額 1 萬+/美金 300+/指定電支月扣 888+）。" },
                        { label: "新戶", text: "開戶無條件享 6 個月 2.5%（10 萬內）。" },
                        { label: "年費", text: "1,200 元，申請電子帳單免次年年費。" }
                    ]
                }
            ]
        },
        {
            bank: "台灣樂天",
            name: "Panda J 卡",
            tags: ["日本", "韓國", "泰國", "LINE Pay", "加油"],
            rate: "1.5% / 4%",
            note: "日韓泰當地實體 4%、指定通路 3%（LINE Pay/街口/航空/加油/旅行社），免登錄。12/11 查證：權益照舊至 12/31，2027 尚未公告。",
            validThrough: "2026-12-31",
            officialUrl: "https://www.card.rakuten.com.tw/corp/ads/04.xhtml",
            lastVerified: "2026-12-11",
            warning: {
                title: "💡 2026 下半年變動：",
                items: [
                    "總回饋 % 不變，但加碼上限<span class='highlight'>由每期 500 元砍半</span>：日韓泰 300 元、指定通路 250 元。",
                    "樂天經典卡/玫瑰金卡的消費回饋已移轉，2026 主力為本卡；玫瑰金卡僅剩日本機場貴賓室與商店折扣。",
                    "免登錄。次年免年費需電子帳單＋年刷 12 次。"
                ]
            },
            caps: [
                { label: "日韓泰實體 (4%)", detail: "1.5% + 加碼 2.5%，每期上限 300 元。👉 <span class='highlight'>刷 NT$ 12,000 封頂</span>。" },
                { label: "指定通路 (3%)", detail: "0.5% + 加碼 2.5%，每期上限 250 元。👉 <span class='highlight'>刷 NT$ 10,000 封頂</span>。" },
                { label: "海外一般 (1.5%)", detail: "<span class='highlight'>無上限</span>（國內一般 0.5% 無上限）。" }
            ],
            sections: [
                {
                    title: "指定通路 3%",
                    items: [
                        { label: "支付", text: "LINE Pay、街口。" },
                        { label: "交通旅遊", text: "華航/長榮/星宇、中油等 7 家加油、雄獅等 12 家旅行社。" },
                        { label: "日本樂天", text: "日本樂天市場滿額贈 1,000 日圓券＋RGX 轉運 2% 無上限（至 12/31）。" }
                    ]
                }
            ]
        }
    ]
};
