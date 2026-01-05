/**
 * 十戒占式 - メインアプリケーション
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM要素
    const form = document.getElementById('fortune-form');
    const inputSection = document.getElementById('input-section');
    const resultSection = document.getElementById('result-section');
    const retryBtn = document.getElementById('retry-btn');

    // 結果表示要素
    const resultName = document.getElementById('result-name');
    const cardSymbol = document.getElementById('card-symbol');
    const cardTitle = document.getElementById('card-title');
    const cardElement = document.getElementById('card-element');
    const personality = document.getElementById('personality');
    const love = document.getElementById('love');
    const work = document.getElementById('work');
    const advice = document.getElementById('advice');

    // 日付入力の最大値を今日に設定
    const birthdateInput = document.getElementById('birthdate');
    const today = new Date().toISOString().split('T')[0];
    birthdateInput.setAttribute('max', today);

    // フォーム送信処理
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 入力値を取得
        const name = document.getElementById('name').value.trim();
        const birthdate = document.getElementById('birthdate').value;
        const gender = document.querySelector('input[name="gender"]:checked')?.value;

        if (!name || !birthdate || !gender) {
            alert('すべての項目を入力してください');
            return;
        }

        // 生年月日をDateオブジェクトに変換
        const birthDate = new Date(birthdate);

        // 占い結果を取得
        const fortune = getFortune(name, birthDate, gender);

        // 結果を表示
        displayResult(fortune);

        // 画面を切り替え
        inputSection.classList.remove('active');
        resultSection.classList.add('active');

        // ページトップにスクロール
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 結果表示関数
    function displayResult(fortune) {
        const card = fortune.card;

        resultName.textContent = fortune.name;
        cardSymbol.textContent = card.symbol;
        cardTitle.textContent = card.name;
        cardElement.textContent = `${fortune.nikkan}（${fortune.nikkanReading}）・${card.element}`;
        personality.textContent = card.personality;
        love.textContent = card.love;
        work.textContent = card.work;
        advice.textContent = card.advice;

        // カードの色を適用
        const fortuneCard = document.getElementById('fortune-card');
        fortuneCard.style.setProperty('--card-accent', card.color);
    }

    // 再占いボタン
    retryBtn.addEventListener('click', () => {
        // フォームをリセット
        form.reset();

        // 画面を切り替え
        resultSection.classList.remove('active');
        inputSection.classList.add('active');

        // アニメーションをリセット
        const card = document.getElementById('fortune-card');
        card.style.animation = 'none';
        card.offsetHeight; // リフロー
        card.style.animation = null;

        // ページトップにスクロール
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Service Workerの登録
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('Service Worker registered:', registration.scope);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    }
});
