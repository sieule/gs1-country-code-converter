/* =========================================================
 * tra-cuu-gs1 - i18n (vi/en/ja)
 * Từ điển mặc định được nhúng trực tiếp (không cần lang.json)
 * ========================================================= */

/* ---------- TỪ ĐIỂN MẶC ĐỊNH (thay cho lang.json) ---------- */
const DEFAULT_TRANSLATIONS = {
  vi: {
    page_title: "Chuyển đổi mã GS1 các quốc gia",
    heading: "Chuyển đổi mã GS1 các quốc gia",
    lang_label: "Ngôn ngữ",
    button_home: "Về trang chủ",
    label_description: "Tên quốc gia/ mục đích:",
    label_prefix: "Các chữ số đầu mã vạch:",
    placeholder_description: "Tên quốc gia/ mục đích",
    hint_input: "* Nhập từ 3 đến 7 chữ số đầu mã vạch để tìm kết quả. Lưu ý: nhập 2 chữ số (trừ '99') sẽ không chính xác.",
    error_load: "Không thể tải dữ liệu. Vui lòng kiểm tra file data.json.",
    descriptions: {}
  },
  en: {
    page_title: "GS1 Country Code Lookup",
    heading: "GS1 Country Code Lookup",
    lang_label: "Language",
    button_home: "Back to Home",
    label_description: "Country / purpose:",
    label_prefix: "Barcode leading digits:",
    placeholder_description: "Country / purpose",
    hint_input: "* Enter the first 3 to 7 digits of the barcode to find a result. Note: entering 2 digits (except '99') is not accurate.",
    error_load: "Failed to load data. Please check data.json.",
    descriptions: {
      "Được sử dụng để cấp Số lưu hành hạn chế trong một công ty": "Used for Restricted Circulation Numbers within a company",
      "Được sử dụng để cấp Số lưu hành hạn chế trong một công ty 04x": "Used for Restricted Circulation Numbers within a company 04x",
      "Không sử dụng để tránh va chạm với GTIN-8": "Not used to avoid collision with GTIN-8",
      "Mỹ/ Canada": "USA / Canada",
      "Được sử dụng để cấp Số lưu hành hạn chế trong một khu vực địa lý (MO được xác định) 02x": "Used for Restricted Circulation Numbers within a geographic region (MO defined) 02x",
      "Được sử dụng để cấp Số lưu hành hạn chế trong một khu vực địa lý (MO được xác định) 200-229": "Used for Restricted Circulation Numbers within a geographic region (MO defined) 200-229",
      "Mỹ 03x": "United States 03x",
      "Mỹ 060-138": "United States 060-138",
      "Mỹ được dành riêng cho mục đích sử dụng trong tương lai": "USA reserved for future use",
      "Pháp": "France",
      "Đức": "Germany",
      "Nhật Bản": "Japan",
      "Nga": "Russia",
      "Đài Loan": "Taiwan",
      "Hồng Kông": "Hong Kong",
      "Anh": "United Kingdom",
      "Hy Lạp": "Greece",
      "Bỉ & Luxembourg": "Belgium & Luxembourg",
      "Bồ Đào Nha": "Portugal",
      "Đan Mạch": "Denmark",
      "Ba Lan": "Poland",
      "Nam Phi": "South Africa",
      "Quản lý bởi GS1 Global Office cho tương lai 610": "Managed by GS1 Global Office for future use 610",
      "Quản lý bởi GS1 Global Office cho tương lai 614": "Managed by GS1 Global Office for future use 614",
      "Quản lý bởi GS1 Global Office cho tương lai 623": "Managed by GS1 Global Office for future use 623",
      "Quản lý bởi GS1 Global Office cho tương lai 758": "Managed by GS1 Global Office for future use 758",
      "Quản lý bởi GS1 Global Office cho tương lai 894": "Managed by GS1 Global Office for future use 894",
      "Ai Cập": "Egypt",
      "Ả Rập Xê Út": "Saudi Arabia",
      "Phần Lan": "Finland",
      "Trung Quốc": "China",
      "Na Uy": "Norway",
      "Thụy Điển": "Sweden",
      "Cộng hòa Dominicana": "Dominican Republic",
      "Thụy Sĩ": "Switzerland",
      "Brasil": "Brazil",
      "Tây Ban Nha": "Spain",
      "Mông Cổ": "Mongolia",
      "Triều Tiên": "North Korea",
      "Thổ Nhĩ Kỳ": "Turkey",
      "Hà Lan": "Netherlands",
      "Hàn Quốc": "South Korea",
      "Campuchia": "Cambodia",
      "Thái Lan": "Thailand",
      "Ấn Độ": "India",
      "Việt Nam": "Vietnam",
      "Áo": "Austria",
      "Úc": "Australia",
      "Số Quản lí chung EPC General Identifier (GID)": "EPC General Identifier (GID)",
      "Được sử dụng cho các buổi trình diễn và ví dụ của hệ thống": "Used for demonstration and sample purposes",
      "Các ấn phẩm định kỳ (ISSN)": "Periodical publications (ISSN)",
      "Biên lai hoàn tiền": "Refund receipts",
      "Nhận diện coupon cho các khu vực tiền tệ chung": "Coupon identification for common currency areas",
      "Nhận diện coupon": "Coupon identification"
    }
  },
  ja: {
    page_title: "GS1国コード検索",
    heading: "GS1国コード検索",
    lang_label: "言語",
    button_home: "ホームに戻る",
    label_description: "国 / 用途:",
    label_prefix: "バーコードの先頭数字:",
    placeholder_description: "国 / 用途",
    hint_input: "* バーコードの先頭3〜7桁を入力して検索します。注意: 2桁（'99'を除く）では正確ではありません。",
    error_load: "データの読み込みに失敗しました。data.json を確認してください。",
    descriptions: {
      "Được sử dụng để cấp Số lưu hành hạn chế trong một công ty": "企業内の制限付き流通番号の発行に使用",
      "Được sử dụng để cấp Số lưu hành hạn chế trong một công ty 04x": "企業内の制限付き流通番号の発行に使用「04x」",
      "Không sử dụng để tránh va chạm với GTIN-8": "GTIN-8との衝突を避けるため使用しない",
      "Mỹ/ Canada": "アメリカ / カナダ",
      "Được sử dụng để cấp Số lưu hành hạn chế trong một khu vực địa lý (MO được xác định) 02x": "地理的地域内の制限付き流通番号の発行に使用（MOが定義済み）「02x」",
      "Được sử dụng để cấp Số lưu hành hạn chế trong một khu vực địa lý (MO được xác định) 200-229": "地理的地域内の制限付き流通番号の発行に使用（MOが定義済み）「200-229」",
      "Mỹ 03x": "アメリカ「03x」",
      "Mỹ 060-138": "アメリカ「060-138」",
      "Mỹ được dành riêng cho mục đích sử dụng trong tương lai": "アメリカは将来の使用のために予約済み",
      "Pháp": "フランス",
      "Bulgaria": "ブルガリア",
      "Slovenia": "スロベニア",
      "Croatia": "クロアチア",
      "Bosnia & Herzegovina": "ボスニア・ヘルツェゴビナ",
      "Montenegro": "モンテネグロ",
      "Đức": "ドイツ",
      "Nhật Bản": "日本",
      "Nga": "ロシア",
      "Kyrgyzstan": "キルギス",
      "Đài Loan": "台湾",
      "Estonia": "エストニア",
      "Latvia": "ラトビア",
      "Azerbaijan": "アゼルバイジャン",
      "Lithuania": "リトアニア",
      "Uzbekistan": "ウズベキスタン",
      "Sri Lanka": "スリランカ",
      "Philippines": "フィリピン",
      "Belarus": "ベラルーシ",
      "Ukraine": "ウクライナ",
      "Turkmenistan": "トルクメニスタン",
      "Moldova": "モルドバ",
      "Armenia": "アルメニア",
      "Georgia": "ジョージア",
      "Kazakhstan": "カザフスタン",
      "Tajikistan": "タジキスタン",
      "Hồng Kông": "香港",
      "Anh": "イギリス",
      "Hy Lạp": "ギリシャ",
      "Lebanon": "レバノン",
      "Cyprus": "キプロス",
      "Albania": "アルバニア",
      "Macedonia": "マケドニア",
      "Malta": "マルタ",
      "Ireland": "アイルランド",
      "Bỉ & Luxembourg": "ベルギー & ルクセンブルク",
      "Bồ Đào Nha": "ポルトガル",
      "Iceland": "アイスランド",
      "Đan Mạch": "デンマーク",
      "Ba Lan": "ポーランド",
      "Romania": "ルーマニア",
      "Hungary": "ハンガリー",
      "Nam Phi": "南アフリカ",
      "Ghana": "ガーナ",
      "Senegal": "セネガル",
      "Uganda": "ウガンダ",
      "Angola": "アンゴラ",
      "Oman": "オマーン",
      "Bahrain": "バーレーン",
      "Mauritius": "モーリシャス",
      "Quản lý bởi GS1 Global Office cho tương lai 610": "GS1グローバルオフィスが将来のために管理「610」",
      "Quản lý bởi GS1 Global Office cho tương lai 614": "GS1グローバルオフィスが将来のために管理「614」",
      "Quản lý bởi GS1 Global Office cho tương lai 623": "GS1グローバルオフィスが将来のために管理「623」",
      "Quản lý bởi GS1 Global Office cho tương lai 758": "GS1グローバルオフィスが将来のために管理「758」",
      "Quản lý bởi GS1 Global Office cho tương lai 894": "GS1グローバルオフィスが将来のために管理「894」",
      "Morocco": "モロッコ",
      "Algeria": "アルジェリア",
      "Nigeria": "ナイジェリア",
      "Kenya": "ケニア",
      "Cameroon": "カメルーン",
      "Côte d'Ivoire": "コートジボワール",
      "Tunisia": "チュニジア",
      "Tanzania": "タンザニア",
      "Syria": "シリア",
      "Ai Cập": "エジプト",
      "Libya": "リビア",
      "Jordan": "ヨルダン",
      "Iran": "イラン",
      "Kuwait": "クウェート",
      "Ả Rập Xê Út": "サウジアラビア",
      "UAE": "アラブ首長国連邦",
      "Qatar": "カタール",
      "Namibia": "ナミビア",
      "Rwanda": "ルワンダ",
      "Phần Lan": "フィンランド",
      "Trung Quốc": "中国",
      "Na Uy": "ノルウェー",
      "Israel": "イスラエル",
      "Thụy Điển": "スウェーデン",
      "Guatemala": "グアテマラ",
      "El Salvador": "エルサルバドル",
      "Honduras": "ホンジュラス",
      "Nicaragua": "ニカラグア",
      "Costa Rica": "コスタリカ",
      "Panama": "パナマ",
      "Cộng hòa Dominicana": "ドミニカ共和国",
      "Mexico": "メキシコ",
      "Canada": "カナダ",
      "Venezuela": "ベネズエラ",
      "Thụy Sĩ": "スイス",
      "Colombia": "コロンビア",
      "Uruguay": "ウルグアイ",
      "Peru": "ペルー",
      "Bolivia": "ボリビア",
      "Argentina": "アルゼンチン",
      "Chile": "チリ",
      "Paraguay": "パラグアイ",
      "Ecuador": "エクアドル",
      "Brasil": "ブラジル",
      "Italy": "イタリア",
      "Tây Ban Nha": "スペイン",
      "Cuba": "キューバ",
      "Slovakia": "スロバキア",
      "Czech": "チェコ",
      "Serbia": "セルビア",
      "Mông Cổ": "モンゴル",
      "Triều Tiên": "北朝鮮",
      "Thổ Nhĩ Kỳ": "トルコ",
      "Hà Lan": "オランダ",
      "Hàn Quốc": "韓国",
      "Myanmar": "ミャンマー",
      "Campuchia": "カンボジア",
      "Thái Lan": "タイ",
      "Singapore": "シンガポール",
      "Ấn Độ": "インド",
      "Việt Nam": "ベトナム",
      "Pakistan": "パキスタン",
      "Indonesia": "インドネシア",
      "Áo": "オーストリア",
      "Úc": "オーストラリア",
      "New Zealand": "ニュージーランド",
      "Global Office": "グローバルオフィス",
      "Số Quản lí chung EPC General Identifier (GID)": "EPC一般識別子（GID）",
      "Được sử dụng cho các buổi trình diễn và ví dụ của hệ thống": "デモンストレーションやサンプル目的で使用",
      "Malaysia": "マレーシア",
      "Macau": "マカオ",
      "Global Office - GTIN-8": "グローバルオフィス - GTIN-8",
      "Các ấn phẩm định kỳ (ISSN)": "定期刊行物（ISSN）",
      "Bookland (ISBN)": "ブックランド（ISBN）",
      "Biên lai hoàn tiền": "返金レシート",
      "Nhận diện coupon cho các khu vực tiền tệ chung": "共通通貨地域のクーポン識別",
      "Nhận diện coupon": "クーポン識別"
    }
  }
};

/* ---------- STATE ---------- */
let rawData = [];                    // Nội dung gốc từ data.json (không đổi)
let translations = {};
let currentLang = localStorage.getItem('lang') || 'vi';

/* ====================== i18n ====================== */

function t(key) {
    if (!translations[currentLang]) return key;
    const val = translations[currentLang][key];
    return val != null ? val : key;
}

/* Lấy text hiển thị cho 1 item: dùng bản dịch nếu có, ngược lại dùng gốc */
function getDescription(item) {
    const map = (translations[currentLang] && translations[currentLang].descriptions) || {};
    return map[item.description] || item.description;
}

function loadLang() {
    translations = JSON.parse(JSON.stringify(DEFAULT_TRANSLATIONS));
    if (!translations[currentLang]) currentLang = 'vi';
}

function applyLanguage(lang) {
    if (!translations[lang]) lang = 'vi';
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    document.title = t('page_title');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;

    // Cập nhật lại text của các option (giữ nguyên value = description gốc tiếng Việt)
    refreshDescriptions();
}

function refreshDescriptions() {
    const select = document.getElementById('description');
    if (!select) return;
    const currentValue = select.value;

    Array.from(select.options).forEach(opt => {
        if (opt.value === '') return;                // placeholder đã xử lý qua data-i18n
        const item = rawData.find(d => d.description === opt.value);
        if (item) opt.textContent = getDescription(item);
    });

    // Khôi phục lựa chọn (value không đổi, chỉ text đổi)
    select.value = currentValue;
}

/* ====================== LOAD DATA ====================== */

async function loadData() {
    const descriptionSelect = document.getElementById('description');
    const prefixInput = document.getElementById('prefix');

    try {
        const response = await fetch("data.json");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        rawData = await response.json();

        // Đổ options (value = description gốc VN, text = bản dịch theo lang hiện tại)
        rawData.forEach(item => {
            const option = document.createElement("option");
            option.value = item.description;
            option.textContent = getDescription(item);
            descriptionSelect.appendChild(option);
        });

        // Chọn 1 quốc gia → hiển thị prefix
        descriptionSelect.addEventListener("change", () => {
            const selectedDescription = descriptionSelect.value;
            const selectedData = rawData.find(item => item.description === selectedDescription);

            if (selectedData) {
                const prefixes = Array.isArray(selectedData.prefix)
                    ? selectedData.prefix
                    : [selectedData.prefix];
                prefixInput.value = prefixes.join("; ");
            } else {
                prefixInput.value = "";
            }
        });

        // Nhập prefix → tự động chọn quốc gia
        prefixInput.addEventListener("input", () => {
            const inputPrefix = prefixInput.value.trim();

            // Bug fix: tránh trường hợp "" khớp mọi prefix (startsWith("") === true)
            if (!inputPrefix) {
                descriptionSelect.value = "";
                return;
            }

            const matchingData = rawData.find(item =>
                Array.isArray(item.prefix)
                    ? item.prefix.some(prefix => prefix.startsWith(inputPrefix))
                    : item.prefix.startsWith(inputPrefix)
            );

            descriptionSelect.value = matchingData ? matchingData.description : "";
        });
    } catch (error) {
        console.error("Error loading or processing data:", error);
        alert(t('error_load'));
    }
}

/* ====================== INIT ====================== */

async function init() {
    loadLang(); // đồng bộ

    document.getElementById('langSelect')
        .addEventListener('change', e => applyLanguage(e.target.value));

    // Áp dụng ngôn ngữ cho UI tĩnh trước (placeholder, label...)
    applyLanguage(currentLang);

    // Rồi load data (options sẽ được tạo bằng ngôn ngữ hiện tại)
    await loadData();
}

init();