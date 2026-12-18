<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <title>디지로그 (DIGIROGUE): 디지털 커넥트</title>
    <!-- PWA 앱 설치 및 전체화면 설정 -->
    <link rel="manifest" href="./manifest.json">
    <meta name="theme-color" content="#060b16">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="apple-mobile-web-app-title" content="디지로그">
    <link rel="icon" type="image/png" href="./icon.png">
    <link rel="apple-touch-icon" href="./icon.png">
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&family=Orbitron:wght@600;800;900&display=swap" rel="stylesheet">
    <style>
        :root { --battle-speed: 1; }
        * {
            font-family: 'Noto Sans KR', sans-serif;
            -webkit-tap-highlight-color: transparent;
            user-select: none;
            box-sizing: border-box;
        }
        .font-cyber { font-family: 'Orbitron', 'Noto Sans KR', sans-serif; }
        body {
            background-color: #030712;
            color: #f1f5f9;
            margin: 0;
            padding: 0;
            overflow: hidden;
        }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: rgba(15, 23, 42, 0.4); }
        ::-webkit-scrollbar-thumb { background: rgba(0, 229, 255, 0.45); border-radius: 4px; }

        .cyber-bg {
            background: radial-gradient(circle at 50% 15%, #0f1c38 0%, #060b16 62%, #02050c 100%);
        }
        .holo-card {
            background: linear-gradient(145deg, rgba(15, 23, 42, 0.94), rgba(6, 11, 22, 0.98));
            border: 1px solid rgba(0, 229, 255, 0.22);
            box-shadow: 0 4px 18px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05);
        }
        .ultra-frame {
            border: 1.5px solid rgba(255, 213, 79, 0.9) !important;
            box-shadow: 0 0 16px rgba(255, 213, 79, 0.35), inset 0 0 10px rgba(0, 229, 255, 0.25);
        }
        .jogress-glow {
            border: 1.5px solid rgba(179, 136, 255, 0.95);
            background: linear-gradient(135deg, rgba(88, 28, 135, 0.55), rgba(14, 116, 144, 0.45));
            box-shadow: 0 0 18px rgba(179, 136, 255, 0.45);
        }
        .cyber-btn { transition: transform 0.1s ease, filter 0.15s ease; }
        .cyber-btn:active:not(:disabled) { transform: scale(0.95); filter: brightness(0.9); }
        .cyber-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .train-hold-btn {
            user-select: none;
            -webkit-user-select: none;
            -webkit-touch-callout: none;
            touch-action: manipulation;
        }
        .train-btn-holding {
            transform: scale(0.95);
            border-color: #00e5ff !important;
            background: linear-gradient(180deg, rgba(0, 229, 255, 0.35), rgba(30, 58, 138, 0.7)) !important;
            box-shadow: 0 0 14px rgba(0, 229, 255, 0.55);
        }

        @keyframes dashUp {
            0% { transform: translateY(0) scale(1); }
            45% { transform: translateY(-20px) scale(1.08); }
            100% { transform: translateY(0) scale(1); }
        }
        @keyframes dashDown {
            0% { transform: translateY(0) scale(1); }
            45% { transform: translateY(20px) scale(1.08); }
            100% { transform: translateY(0) scale(1); }
        }
        @keyframes hitShake {
            0%, 100% { transform: translateX(0); filter: brightness(1); }
            25% { transform: translateX(-6px); filter: brightness(2) drop-shadow(0 0 10px #ff4081); }
            55% { transform: translateX(6px); filter: brightness(1.6) drop-shadow(0 0 10px #ff4081); }
            80% { transform: translateX(-4px); }
        }
        @keyframes healPulse {
            0% { filter: brightness(1); transform: scale(1); }
            50% { filter: brightness(1.5) drop-shadow(0 0 14px #22c55e); transform: scale(1.07); }
            100% { filter: brightness(1); transform: scale(1); }
        }
        @keyframes floatDmg {
            0% { opacity: 1; transform: translate(-50%, 0) scale(0.85); }
            25% { opacity: 1; transform: translate(-50%, -14px) scale(1.15); }
            100% { opacity: 0; transform: translate(-50%, -36px) scale(0.95); }
        }
        @keyframes toastSlide {
            0% { opacity: 0; transform: translate(-50%, -16px); }
            12% { opacity: 1; transform: translate(-50%, 0); }
            88% { opacity: 1; transform: translate(-50%, 0); }
            100% { opacity: 0; transform: translate(-50%, -12px); }
        }

        .anim-dash-up { animation: dashUp calc(0.32s / var(--battle-speed)) ease-out; }
        .anim-dash-down { animation: dashDown calc(0.32s / var(--battle-speed)) ease-out; }
        .anim-hit { animation: hitShake calc(0.36s / var(--battle-speed)) ease-in-out; }
        .anim-heal { animation: healPulse calc(0.45s / var(--battle-speed)) ease-out; }
        .dmg-float {
            position: absolute;
            left: 50%;
            top: 8%;
            z-index: 40;
            pointer-events: none;
            font-weight: 900;
            white-space: nowrap;
            text-shadow: 0 2px 6px #000, 0 0 2px #000;
            animation: floatDmg calc(0.75s / var(--battle-speed)) ease-out forwards;
        }
        .toast-item { animation: toastSlide 2.2s ease-in-out forwards; }
    </style>
</head>
<body class="flex justify-center items-center min-h-[100dvh]">

    <!-- 모바일 프레임 (최대 460px) -->
    <div id="app-shell" class="w-full max-w-[460px] h-[100dvh] cyber-bg flex flex-col relative overflow-hidden border-x border-cyan-500/20 shadow-[0_0_50px_rgba(0,0,0,0.95)]">

        <!-- 상단 헤더 -->
        <header class="bg-[#060b16]/95 border-b border-cyan-500/25 px-3 py-2 flex items-center justify-between gap-2 shrink-0 z-20">
            <div class="min-w-0">
                <div class="text-xs font-cyber font-black tracking-wider text-[#00e5ff] leading-none">DIGIROGUE</div>
                <div class="text-[10px] text-slate-400 mt-0.5 truncate">디지털 커넥트 · 최고 <span id="ui-best-wave" class="text-[#ffd54f] font-bold">W0</span></div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
                <div class="bg-slate-900 border border-amber-500/35 rounded-lg px-2 py-1 text-[11px] font-bold text-[#ffd54f] flex items-center gap-1" title="영구 메타 Bit">
                    <span>🪙</span><span id="ui-meta-bit">0</span>
                </div>
                <div class="bg-slate-900 border border-purple-500/40 rounded-lg px-2 py-1 text-[11px] font-bold text-[#b388ff] flex items-center gap-1" title="디지타마 티켓">
                    <span>🎟️</span><span id="ui-tickets">0</span>
                </div>
                <button onclick="openResetModal()" title="데이터 초기화" class="cyber-btn w-7 h-7 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-rose-400 flex items-center justify-center text-xs">↺</button>
            </div>
        </header>

        <!-- 메인 콘텐츠 -->
        <main class="flex-1 overflow-y-auto relative flex flex-col">

            <!-- ================= 1. 모험 (런 준비 / 실시간 웨이브 전투) ================= -->
            <section id="tab-run" class="flex-1 flex flex-col p-2.5 gap-2 h-full">

                <!-- 1-A. 런 준비 (스타팅 선택) -->
                <div id="view-run-prep" class="flex-1 flex flex-col gap-2 min-h-0">
                    <div class="holo-card rounded-2xl p-3 shrink-0">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-xs font-black text-[#00e5ff]">🚀 디지로그 런 준비</span>
                            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-[#ffd54f]">
                                코스트 <span id="prep-cost-used">0</span> / <span id="prep-cost-max">10</span>
                            </span>
                        </div>
                        <!-- 모드 선택 -->
                        <div class="grid grid-cols-2 gap-1.5 mb-2.5">
                            <button onclick="setRunMode('classic')" id="btn-mode-classic" class="cyber-btn py-2 px-2 rounded-xl border text-xs font-black">🏆 클래식 (100W)</button>
                            <button onclick="setRunMode('endless')" id="btn-mode-endless" class="cyber-btn py-2 px-2 rounded-xl border text-xs font-black">∞ 무한 모드</button>
                        </div>
                        <!-- 선택된 스타터 슬롯 -->
                        <div id="prep-selected-slots" class="grid grid-cols-3 gap-1.5 mb-2.5"></div>
                        <button onclick="startNewRun()" id="btn-start-run" class="cyber-btn w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-black text-xs shadow-lg">
                            ⚔️ 웨이브 1 출격하기
                        </button>
                    </div>

                    <!-- 해금된 스타터 목록 -->
                    <div class="holo-card rounded-2xl p-3 flex-1 flex flex-col min-h-0">
                        <div class="flex items-center justify-between mb-2 shrink-0">
                            <span class="text-xs font-black text-slate-200">🧬 해금된 스타터 (<span id="prep-unlocked-cnt">0</span>)</span>
                            <span class="text-[10px] text-slate-400">시작 3마리 · 포획으로 최대 6마리 운영</span>
                        </div>
                        <div id="prep-starter-grid" class="grid grid-cols-3 gap-1.5 overflow-y-auto pr-0.5 flex-1 content-start"></div>
                    </div>
                </div>

                <!-- 1-B. 실시간 웨이브 전투 -->
                <div id="view-combat" class="hidden flex-1 flex-col gap-2 min-h-0 relative">
                    <!-- 상단 웨이브/바이옴 HUD -->
                    <div class="holo-card rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-1.5 shrink-0">
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-1.5">
                                <span id="combat-wave-badge" class="text-[10px] font-cyber font-black px-1.5 py-0.5 rounded bg-cyan-500/20 text-[#00e5ff] border border-cyan-400/40">W1</span>
                                <span id="combat-biome-name" class="text-[11px] font-black text-white truncate">파일 섬</span>
                                <span id="combat-run-bit" class="text-[10px] font-bold text-[#ffd54f] shrink-0">🪙0</span>
                            </div>
                            <div id="turn-timeline" class="flex items-center gap-1 mt-1 overflow-hidden"></div>
                        </div>
                        <div class="flex items-center gap-1 shrink-0">
                            <button onclick="confirmAbandonRun()" class="cyber-btn px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-rose-300 text-[10px] font-bold">포기</button>
                        </div>
                    </div>

                    <!-- 런 버프 요약 바 -->
                    <div id="combat-buff-bar" class="flex items-center gap-1.5 overflow-x-auto px-1 shrink-0 text-[9px] text-slate-300"></div>

                    <!-- 3v3 전투 아레나 -->
                    <div id="battle-arena" class="holo-card rounded-2xl p-2.5 flex-1 min-h-[235px] flex flex-col justify-between relative overflow-hidden">
                        <div class="absolute inset-0 opacity-10 pointer-events-none" style="background-image: radial-gradient(#00e5ff 1px, transparent 1px); background-size: 18px 18px;"></div>

                        <!-- 적군 3슬롯 -->
                        <div id="enemy-row" class="grid grid-cols-3 gap-1.5 z-10"></div>

                        <!-- 중앙 VS -->
                        <div class="flex items-center justify-center gap-2 my-0.5 z-10">
                            <div class="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"></div>
                            <span id="arena-boss-tag" class="text-[10px] font-cyber font-black text-cyan-400/80">VS</span>
                            <div class="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"></div>
                        </div>

                        <!-- 아군 3슬롯 -->
                        <div id="ally-row" class="grid grid-cols-3 gap-1.5 z-10"></div>

                        <!-- 런 종료 (패배/클리어) 오버레이 -->
                        <div id="run-end-overlay" class="hidden absolute inset-0 bg-[#060b16]/95 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-4 text-center">
                            <div id="run-end-title" class="text-2xl font-black font-cyber text-rose-400 mb-1">RUN OVER</div>
                            <div id="run-end-summary" class="text-xs text-slate-200 mb-3 leading-relaxed"></div>
                            <button onclick="finishAndExitRun()" class="cyber-btn w-full max-w-[240px] py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-black text-xs">
                                스타터 선택으로 돌아가기
                            </button>
                        </div>
                    </div>

                    <!-- 전투 중 벤치 대기열 미니 바 (슬롯 4~6) -->
                    <div id="combat-bench-bar" class="holo-card rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-1.5 shrink-0"></div>

                    <!-- 전투 로그 -->
                    <div id="battle-log" class="bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-1.5 text-[11px] text-slate-200 h-10 flex items-center justify-center text-center leading-tight shrink-0">
                        웨이브 전투를 시작합니다!
                    </div>

                    <!-- 하단 전투 액션 버튼 (엄지손가락 최적화: 스킬 2개 + 기본 4액션) -->
                    <div class="flex flex-col gap-1.5 shrink-0">
                        <div class="grid grid-cols-2 gap-1.5">
                            <button onclick="playerAction('skill1')" id="btn-act-skill1" class="cyber-btn py-2 px-2 rounded-xl bg-gradient-to-b from-cyan-600 to-blue-700 border border-cyan-400/50 text-white font-black text-xs">
                                <span class="block truncate">✨ <span id="btn-skill1-name">스킬 1</span></span>
                                <span id="btn-skill1-meta" class="block text-[9px] font-normal text-cyan-100 mt-0.5">SP 25</span>
                            </button>
                            <button onclick="playerAction('skill2')" id="btn-act-skill2" class="cyber-btn py-2 px-2 rounded-xl bg-gradient-to-b from-amber-600 to-orange-700 border border-amber-400/50 text-white font-black text-xs">
                                <span class="block truncate">🔥 <span id="btn-skill2-name">스킬 2</span></span>
                                <span id="btn-skill2-meta" class="block text-[9px] font-normal text-amber-100 mt-0.5">SP 30</span>
                            </button>
                        </div>
                        <div class="grid grid-cols-4 gap-1.5">
                            <button onclick="playerAction('attack')" id="btn-act-attack" class="cyber-btn py-2 px-1 rounded-xl bg-gradient-to-b from-rose-600 to-rose-700 border border-rose-400/40 text-white font-black text-[11px]">
                                ⚔️ 공격 <span class="block text-[8px] font-normal text-rose-100">SP +14</span>
                            </button>
                            <button onclick="playerAction('guard')" id="btn-act-guard" class="cyber-btn py-2 px-1 rounded-xl bg-gradient-to-b from-slate-700 to-slate-800 border border-sky-400/40 text-white font-black text-[11px]">
                                🛡️ 방어 <span class="block text-[8px] font-normal text-sky-200">SP +28</span>
                            </button>
                            <button onclick="playerAction('capture')" id="btn-act-capture" class="cyber-btn py-2 px-1 rounded-xl bg-gradient-to-b from-purple-600 to-indigo-700 border border-purple-400/40 text-white font-black text-[11px]">
                                📡 포획 <span id="btn-capture-rate" class="block text-[8px] font-normal text-purple-100 truncate">확인</span>
                            </button>
                            <button onclick="openCombatSwapModal(null)" id="btn-act-swap" class="cyber-btn py-2 px-1 rounded-xl bg-gradient-to-b from-emerald-600 to-teal-700 border border-emerald-400/40 text-white font-black text-[11px]">
                                🔄 교체 <span id="btn-swap-count" class="block text-[8px] font-normal text-emerald-100">대기 0</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <!-- ================= 2. 파티 / 진화 / 조그레스 탭 ================= -->
            <section id="tab-party" class="hidden flex-col p-3 gap-3">
                <div id="party-no-run" class="holo-card rounded-2xl p-6 text-center text-xs text-slate-400">
                    진행 중인 런이 없습니다.<br>먼저 <span class="text-[#00e5ff] font-bold">모험</span> 탭에서 스타터를 선택하고 출격하세요!
                </div>
                <div id="party-run-content" class="hidden flex-col gap-3">
                    <!-- 조그레스 진화 알림 배너 (조건 충족 시 자동 표시) -->
                    <div id="jogress-banner-area" class="flex flex-col gap-2"></div>

                    <!-- 출격 파티 (3) & 벤치 (3) -->
                    <div class="holo-card rounded-2xl p-3">
                        <div class="flex items-center justify-between mb-2">
                            <h2 class="text-xs font-black text-[#00e5ff]">⚔️ 런 파티 (출격 3 + 벤치 3)</h2>
                            <span class="text-[10px] text-slate-400">터치하여 상세/진화/교체</span>
                        </div>
                        <div class="text-[10px] text-emerald-300 font-bold mb-1">출격 멤버 (ACTIVE)</div>
                        <div id="run-active-grid" class="grid grid-cols-3 gap-1.5 mb-2.5"></div>
                        <div class="text-[10px] text-slate-400 font-bold mb-1">대기 벤치 (BENCH)</div>
                        <div id="run-bench-grid" class="grid grid-cols-3 gap-1.5"></div>
                    </div>

                    <!-- 선택된 디지몬 상세 & 진화 -->
                    <div id="run-member-detail" class="holo-card rounded-2xl p-3.5"></div>
                </div>
            </section>

            <!-- ================= 3. 디지랩 (디지타마 가챠 & 영구 특훈) ================= -->
            <section id="tab-lab" class="hidden flex-col p-3 gap-3">
                <!-- 디지타마 가챠 -->
                <div class="holo-card rounded-2xl p-3.5 border-purple-500/40">
                    <div class="flex items-center justify-between mb-1.5">
                        <h2 class="text-sm font-black text-[#b388ff]">🥚 디지타마 가챠 (영구 해금)</h2>
                        <span class="text-xs font-black text-[#b388ff]">🎟️ <span id="lab-tickets-cnt">0</span>장</span>
                    </div>
                    <p class="text-[11px] text-slate-300 mb-3">보스 처치와 보상 드래프트로 얻은 티켓으로 새로운 스타터를 해금하고 영구 재능(IV)을 강화합니다.</p>
                    <div class="grid grid-cols-3 gap-1.5">
                        <button onclick="hatchGacha('common')" class="cyber-btn py-2.5 px-2 rounded-xl bg-gradient-to-b from-amber-600 to-orange-700 text-white font-black text-[11px] shadow">
                            🥚 일반 알<br><span class="text-[9px] font-normal text-amber-100">성장기 해금</span><br><span class="text-[10px] text-amber-200">🎟️ 1장</span>
                        </button>
                        <button onclick="hatchGacha('rare')" class="cyber-btn py-2.5 px-2 rounded-xl bg-gradient-to-b from-purple-600 to-indigo-700 text-white font-black text-[11px] shadow">
                            ✨ 레어 알<br><span class="text-[9px] font-normal text-purple-100">희귀/재능+5</span><br><span class="text-[10px] text-purple-200">🎟️ 3장</span>
                        </button>
                        <button onclick="hatchGacha('legend')" class="cyber-btn py-2.5 px-2 rounded-xl bg-gradient-to-b from-cyan-500 via-blue-600 to-purple-700 border border-amber-300/60 text-white font-black text-[11px] shadow">
                            👑 전설 알<br><span class="text-[9px] font-normal text-cyan-100">궁극/재능+12</span><br><span class="text-[10px] text-amber-300">🎟️ 5장</span>
                        </button>
                    </div>
                </div>

                <!-- 영구 특훈 (꾹 눌러서 연속 강화) -->
                <div class="holo-card rounded-2xl p-3.5">
                    <div class="flex items-center justify-between mb-1">
                        <h3 class="text-xs font-black text-[#00e5ff]">🏋️ 영구 메타 특훈 (모든 런 적용)</h3>
                        <span id="meta-train-combo" class="hidden text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/25 border border-amber-400/60 text-[#ffd54f]">🔥 x2</span>
                    </div>
                    <div class="text-[10px] text-cyan-300/80 mb-2.5">💡 버튼을 꾹 누르면 연속으로 빠르게 올라갑니다 (메타 Bit 소모)</div>
                    <div id="meta-train-list" class="flex flex-col gap-2"></div>
                </div>
            </section>

            <!-- ================= 4. 도감 (DIGIDEX & 이미지 ID 목록) ================= -->
            <section id="tab-dex" class="hidden flex-col p-3 gap-3">
                <div class="holo-card rounded-2xl p-3.5">
                    <div class="flex items-center justify-between mb-1.5 gap-2">
                        <h2 class="text-sm font-black text-[#00e5ff] truncate">📖 디지몬 도감</h2>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <button onclick="openImageListModal()" class="cyber-btn px-2 py-1 rounded-lg bg-slate-800 border border-cyan-500/40 text-cyan-200 text-[10px] font-bold">🖼️ 이미지 ID</button>
                            <span id="dex-progress-text" class="text-xs font-black text-[#ffd54f]">0 / 124</span>
                        </div>
                    </div>
                    <div class="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-cyan-500/30 mb-2.5">
                        <div id="dex-progress-bar" class="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300" style="width:0%"></div>
                    </div>
                    <div id="dex-tier-filters" class="flex gap-1 overflow-x-auto pb-1 mb-1.5"></div>
                    <div id="dex-attr-filters" class="flex gap-1 overflow-x-auto pb-0.5"></div>
                </div>
                <div id="dex-grid" class="grid grid-cols-3 gap-2 pb-4"></div>
            </section>

        </main>

        <!-- 하단 고정 4탭 네비게이션 -->
        <nav class="bg-[#060b16]/95 border-t border-cyan-500/25 grid grid-cols-4 px-1.5 py-1.5 shrink-0 z-20">
            <button onclick="switchTab('run')" id="nav-run" class="flex flex-col items-center justify-center py-1.5 rounded-xl text-[#00e5ff] bg-cyan-500/15">
                <span class="text-base leading-none">⚔️</span>
                <span class="text-[10px] font-bold mt-1">모험</span>
            </button>
            <button onclick="switchTab('party')" id="nav-party" class="relative flex flex-col items-center justify-center py-1.5 rounded-xl text-slate-400">
                <span id="badge-jogress" class="hidden absolute top-1 right-4 w-2.5 h-2.5 rounded-full bg-[#b388ff] animate-ping"></span>
                <span id="badge-jogress-dot" class="hidden absolute top-1 right-4 w-2.5 h-2.5 rounded-full bg-[#b388ff]"></span>
                <span class="text-base leading-none">🧬</span>
                <span class="text-[10px] font-bold mt-1">파티/진화</span>
            </button>
            <button onclick="switchTab('lab')" id="nav-lab" class="relative flex flex-col items-center justify-center py-1.5 rounded-xl text-slate-400">
                <span id="badge-lab" class="hidden absolute top-1 right-5 w-2 h-2 rounded-full bg-[#ffd54f]"></span>
                <span class="text-base leading-none">🧪</span>
                <span class="text-[10px] font-bold mt-1">디지랩</span>
            </button>
            <button onclick="switchTab('dex')" id="nav-dex" class="flex flex-col items-center justify-center py-1.5 rounded-xl text-slate-400">
                <span class="text-base leading-none">📖</span>
                <span class="text-[10px] font-bold mt-1">도감</span>
            </button>
        </nav>

        <!-- 토스트 알림 -->
        <div id="toast-container" class="pointer-events-none fixed top-14 left-1/2 -translate-x-1/2 z-50 w-full max-w-[380px] flex flex-col items-center gap-1.5"></div>

        <!-- 웨이브 클리어 정비 & 보상 드래프트 모달 (전투 종료 인터미션) -->
        <div id="draft-modal" class="hidden fixed inset-0 bg-[#030712]/92 backdrop-blur-sm z-40 flex items-center justify-center p-2.5">
            <div class="bg-slate-900 border border-cyan-400/50 rounded-2xl max-w-[430px] w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-[0_0_40px_rgba(0,229,255,0.22)]">
                <!-- 상단 헤더 -->
                <div class="px-3.5 pt-3 pb-2 bg-slate-950/90 border-b border-slate-800 shrink-0">
                    <div class="flex items-center justify-between gap-2">
                        <h3 id="draft-title" class="text-sm font-black font-cyber text-[#00e5ff] truncate">WAVE CLEAR!</h3>
                        <span class="text-xs font-bold text-[#ffd54f] shrink-0">런 Bit: 🪙<span id="draft-run-bit">0</span></span>
                    </div>
                    <p id="draft-subtitle" class="text-[10px] text-slate-300 mt-0.5 truncate">보상을 수령하고 파티를 정비한 뒤 다음 웨이브로 출격하세요.</p>

                    <!-- 3개 정비 서브탭 -->
                    <div class="grid grid-cols-3 gap-1.5 mt-2.5">
                        <button onclick="switchIntermissionTab('reward')" id="itab-reward" class="cyber-btn py-1.5 px-1 rounded-xl border text-[11px] font-black flex items-center justify-center gap-1">
                            🎁 보상 선택
                        </button>
                        <button onclick="switchIntermissionTab('party')" id="itab-party" class="cyber-btn relative py-1.5 px-1 rounded-xl border text-[11px] font-black flex items-center justify-center gap-1">
                            ⚡ 파티 / 진화
                            <span id="intermission-evo-badge" class="hidden absolute -top-1.5 -right-1 px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[8px] font-black animate-bounce shadow">⚡진화!</span>
                        </button>
                        <button onclick="switchIntermissionTab('bag')" id="itab-bag" class="cyber-btn py-1.5 px-1 rounded-xl border text-[11px] font-black flex items-center justify-center gap-1">
                            🎒 아이템 (<span id="intermission-bag-cnt">0</span>)
                        </button>
                    </div>
                </div>

                <!-- 스크롤 가능한 정비 본문 -->
                <div class="flex-1 overflow-y-auto p-3 space-y-3">
                    <!-- 1) 보상 선택 탭 -->
                    <div id="intermission-pane-reward" class="space-y-2.5">
                        <div id="draft-claimed-banner" class="hidden rounded-xl p-2.5 bg-emerald-950/70 border border-emerald-400/60 text-center">
                            <div class="text-xs font-black text-emerald-300">✅ 보상 수령 완료!</div>
                            <div id="draft-claimed-desc" class="text-[10px] text-emerald-100 mt-0.5"></div>
                        </div>
                        <div id="draft-cards" class="flex flex-col gap-2"></div>
                        <button onclick="rerollDraft()" id="btn-draft-reroll" class="cyber-btn w-full py-2 rounded-xl bg-slate-800 border border-amber-400/50 text-[#ffd54f] font-black text-xs">
                            🔄 보상 리롤 (🪙<span id="draft-reroll-cost">50</span>)
                        </button>

                        <!-- 파티 상태 요약 스트립 -->
                        <div class="bg-slate-950/80 border border-slate-800 rounded-xl p-2.5">
                            <div class="flex items-center justify-between mb-1.5">
                                <span class="text-[10px] font-black text-cyan-300">📊 현재 파티 상태 (터치 시 파티/진화 이동)</span>
                                <span id="intermission-evo-hint" class="hidden text-[9px] font-black text-[#ffd54f] animate-pulse">✨ 진화 가능!</span>
                            </div>
                            <div id="intermission-party-strip" class="grid grid-cols-3 gap-1.5"></div>
                        </div>
                    </div>

                    <!-- 2) 파티 / 진화 탭 -->
                    <div id="intermission-pane-party" class="hidden space-y-2.5">
                        <div id="intermission-jogress-area" class="flex flex-col gap-2"></div>
                        <div class="text-[10px] text-slate-400 flex items-center justify-between">
                            <span>출격 3 + 벤치 3 (카드를 터치하여 디지몬 선택)</span>
                        </div>
                        <div id="intermission-party-grid" class="grid grid-cols-3 gap-1.5"></div>
                        <div id="intermission-member-detail" class="bg-slate-950/85 border border-cyan-500/30 rounded-xl p-3"></div>
                    </div>

                    <!-- 3) 아이템 사용 탭 (런 가방) -->
                    <div id="intermission-pane-bag" class="hidden space-y-2.5">
                        <div class="text-[11px] font-black text-[#00e5ff]">🎒 런 가방 아이템 선택</div>
                        <div id="intermission-bag-list" class="grid grid-cols-2 gap-1.5"></div>
                        <div id="intermission-bag-target-wrap" class="bg-slate-950/85 border border-slate-800 rounded-xl p-2.5">
                            <div id="intermission-bag-target-title" class="text-[10px] font-bold text-slate-300 mb-2">사용할 아이템을 먼저 선택하세요.</div>
                            <div id="intermission-bag-targets" class="grid grid-cols-2 gap-1.5"></div>
                        </div>
                    </div>
                </div>

                <!-- 하단 고정 푸터: 자동출격 토글 + 다음 웨이브 출격 버튼 -->
                <div class="px-3.5 py-2.5 bg-slate-950/95 border-t border-slate-800 flex items-center justify-between gap-2 shrink-0">
                    <button onclick="toggleAutoAdvance()" id="btn-auto-advance" class="cyber-btn px-2.5 py-2 rounded-xl border text-[10px] font-bold shrink-0 flex items-center gap-1">
                        <span id="auto-advance-dot">⬜</span> 보상 후 자동출격
                    </button>
                    <button onclick="proceedToNextWave()" id="btn-next-wave" class="cyber-btn flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-black text-xs shadow-lg">
                        ▶ 다음 웨이브 출격
                    </button>
                </div>
            </div>
        </div>

        <!-- 공용 모달 -->
        <div id="custom-modal" class="hidden fixed inset-0 bg-black/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div class="bg-slate-900 border border-cyan-500/40 rounded-2xl max-w-[360px] w-full p-4 shadow-2xl max-h-[85dvh] flex flex-col">
                <h3 id="modal-title" class="text-sm font-black text-[#00e5ff] mb-2 shrink-0">알림</h3>
                <div id="modal-body" class="text-xs text-slate-200 overflow-y-auto mb-4"></div>
                <div class="flex gap-2 justify-end shrink-0">
                    <button onclick="closeModal()" class="cyber-btn px-3.5 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold">닫기</button>
                    <button id="modal-confirm-btn" class="cyber-btn px-3.5 py-2 rounded-xl bg-cyan-600 text-white text-xs font-black">확인</button>
                </div>
            </div>
        </div>

        <!-- 전투 중 파티 교체 / 긴급 투입 모달 -->
        <div id="combat-swap-modal" class="hidden fixed inset-0 bg-[#030712]/88 backdrop-blur-sm z-45 flex items-center justify-center p-4">
            <div class="bg-slate-900 border border-emerald-400/60 rounded-2xl max-w-[380px] w-full p-4 shadow-[0_0_30px_rgba(16,185,129,0.25)]">
                <div class="flex items-center justify-between mb-1">
                    <h3 id="swap-modal-title" class="text-sm font-black text-emerald-300">🔄 벤치 디지몬 교체</h3>
                    <button id="swap-modal-close" onclick="closeCombatSwapModal()" class="cyber-btn text-xs text-slate-400 hover:text-white px-2 py-0.5 rounded bg-slate-800">닫기 ✕</button>
                </div>
                <p id="swap-modal-desc" class="text-[11px] text-slate-300 mb-3">투입할 벤치 디지몬을 선택하세요.</p>
                <div id="swap-modal-list" class="flex flex-col gap-2 max-h-64 overflow-y-auto"></div>
            </div>
        </div>

    </div>

    <script>
    (function () {
        'use strict';

        /* ==========================================================================
           1. 상수 및 124종 디지몬 마스터 DB (가트몬-엔젤우몬/레이디데블몬-마스테몬 완벽 포함)
           ========================================================================== */
        const SAVE_KEY = 'digirogue_dc_save_v1';
        const MAX_LV = 100;

        const ATTR_INFO = {
            vaccine: { name: '백신', icon: '🛡️', color: 'text-sky-300' },
            virus:   { name: '바이러스', icon: '☣️', color: 'text-rose-400' },
            data:    { name: '데이터', icon: '💾', color: 'text-emerald-300' },
            free:    { name: '프리', icon: '✦', color: 'text-amber-300' }
        };

        const STAGE_BADGE = {
            1: { label: '성장기', cls: 'bg-slate-800 border-slate-600 text-slate-300' },
            2: { label: '성숙기', cls: 'bg-emerald-950 border-emerald-500/60 text-emerald-300' },
            3: { label: '완전체', cls: 'bg-sky-950 border-sky-500/60 text-sky-300' },
            4: { label: '궁극체', cls: 'bg-purple-950 border-purple-400/70 text-purple-200' },
            5: { label: '초궁극체', cls: 'bg-gradient-to-r from-amber-500/30 to-cyan-500/30 border-amber-400 text-amber-200' }
        };

        const DEFAULT_STARTERS = ['agumon', 'gabumon', 'plotmon', 'veemon', 'guilmon', 'patamon', 'tentomon', 'picodevimon', 'impmon', 'gammamon'];

        const SKILL_TYPE_LABEL = {
            single: '단일',
            aoe: '전체',
            heal: '회복',
            pierce: '관통',
            drain: '흡수'
        };

        function buildDefaultSkill2(name, stage, attr, motif, skType, skSp, skMult) {
            if (skType === 'heal') {
                return {
                    name: motif === 'plant' ? '플라워 스톰' : '천상의 섬광',
                    type: stage >= 3 ? 'aoe' : 'single',
                    sp: Math.max(18, skSp - 2),
                    mult: stage >= 3 ? 1.52 : 1.72
                };
            }
            if (skType === 'aoe') {
                if (motif === 'demon' || attr === 'virus') {
                    return { name: '다크 드레인', type: 'drain', sp: Math.max(18, skSp - 6), mult: Math.min(2.05, +(skMult + 0.14).toFixed(2)) };
                }
                if (motif === 'knight' || motif === 'dragon' || motif === 'bug') {
                    return { name: '브레이크 슬래시', type: 'pierce', sp: Math.max(18, skSp - 6), mult: Math.min(2.05, +(skMult + 0.12).toFixed(2)) };
                }
                return { name: '집중 포격', type: 'single', sp: Math.max(16, skSp - 6), mult: Math.min(2.15, +(skMult + 0.25).toFixed(2)) };
            }
            if (motif === 'angel') {
                return { name: '성스러운 치유', type: 'heal', sp: Math.min(44, skSp + 8), mult: 0.36 };
            }
            if (motif === 'demon') {
                return { name: '나이트메어 웨이브', type: 'aoe', sp: Math.min(48, skSp + 8), mult: stage >= 3 ? 1.52 : 1.34 };
            }
            const aoeName = motif === 'dino' || motif === 'dragon' ? '화염 폭풍'
                : motif === 'wolf' || motif === 'fox' ? '빙설 선풍'
                : motif === 'sea' ? '해일 충격파'
                : motif === 'bird' ? '폭풍 날개'
                : motif === 'plant' ? '가시 덩굴 폭풍'
                : motif === 'bug' ? '전자기 펄스'
                : '에너지 버스트';
            return { name: aoeName, type: 'aoe', sp: Math.min(48, skSp + 8), mult: stage >= 3 ? 1.5 : 1.34 };
        }

        const SPECIES_DB = {};
        function addSp(id, name, stage, attr, motif, c1, c2, hp, sp, atk, def, spd, skName, skType, skSp, skMult, cost, evos, lore) {
            SPECIES_DB[id] = {
                id, name, stage, attr, motif, c1, c2, hp, sp, atk, def, spd, cost: cost || 3,
                skill: { name: skName, type: skType, sp: skSp, mult: skMult },
                skill2: buildDefaultSkill2(name, stage, attr, motif, skType, skSp, skMult),
                evos: evos || [],
                lore: lore || `${name} - 디지털 월드의 강인한 디지몬.`
            };
        }

        // ★ 핵심 요청 라인: 플롯트몬 -> 가트몬 -> 엔젤우몬/레이디데블몬 -> 오파니몬/리리스몬 & 조그레스 마스테몬 (7)
        addSp('plotmon', '플롯트몬', 1, 'vaccine', 'wolf', '#fde68a', '#f8fafc', 104, 62, 22, 16, 17, '파피 하울링', 'single', 18, 1.55, 3, [{to:'gatomon',reqLv:10}], '신성한 힘을 품은 강아지형 디지몬.');
        addSp('gatomon', '가트몬', 2, 'vaccine', 'wolf', '#f8fafc', '#fde047', 162, 78, 37, 25, 25, '고양이 펀치', 'single', 22, 1.72, 4, [{to:'angewomon',reqLv:22},{to:'ladydevimon',reqLv:22}], '홀리링을 꼬리에 찬 성수형 디지몬. 빛과 어둠의 갈림길에 서 있다.');
        addSp('angewomon', '엔젤우몬', 3, 'vaccine', 'angel', '#f8fafc', '#f472b6', 250, 115, 56, 37, 31, '홀리 애로우', 'heal', 32, 0.44, 5, [{to:'ophanimon',reqLv:38}], '8장의 날개를 가진 대천사형 여전사. 레이디데블몬과 조그레스 가능.');
        addSp('ophanimon', '오파니몬', 4, 'vaccine', 'angel', '#2dd4bf', '#fde047', 370, 145, 84, 58, 38, '에덴즈 자벨린', 'aoe', 44, 1.74, 6, [], '자애와 사랑을 관장하는 3대 천사.');
        addSp('ladydevimon', '레이디데블몬', 3, 'virus', 'demon', '#1f2937', '#a855f7', 245, 108, 64, 33, 33, '다크니스 웨이브', 'aoe', 34, 1.58, 5, [{to:'lilithmon',reqLv:38}], '강렬한 암흑 에너지를 품은 타천사형. 엔젤우몬과 조그레스 가능.');
        addSp('lilithmon', '리리스몬', 4, 'virus', 'demon', '#581c87', '#f472b6', 360, 140, 90, 52, 41, '팬텀 페인', 'aoe', 45, 1.78, 6, [], '7대 마왕 중 색욕을 관장하는 어둠의 여신.');
        addSp('mastemon', '마스테몬', 5, 'vaccine', 'angel', '#f8fafc', '#b388ff', 545, 170, 132, 84, 49, '카오스 디그레이드', 'aoe', 54, 2.25, 7, [], '엔젤우몬과 레이디데블몬이 조그레스 진화한 빛과 어둠의 대천사.');

        // 1. 아구몬 라인 (8)
        addSp('agumon', '아구몬', 1, 'vaccine', 'dino', '#f59e0b', '#fef08a', 112, 52, 25, 15, 16, '꼬마 불꽃', 'single', 18, 1.58, 3, [{to:'greymon',reqLv:10},{to:'tyranomon',reqLv:10}], '용기의 문장을 계승하는 파충류형.');
        addSp('greymon', '그레이몬', 2, 'vaccine', 'dino', '#ea580c', '#38bdf8', 178, 66, 39, 25, 20, '메가 플레임', 'single', 24, 1.72, 4, [{to:'metalgreymon',reqLv:22},{to:'skullgreymon',reqLv:22}], '단단한 두개골 갑각의 공룡 디지몬.');
        addSp('tyranomon', '티라노몬', 2, 'data', 'dino', '#dc2626', '#fbbf24', 186, 62, 36, 27, 18, '파이어 브레스', 'aoe', 28, 1.38, 4, [{to:'metalgreymon',reqLv:22}], '야생의 붉은 공룡 디지몬.');
        addSp('metalgreymon', '메탈그레이몬', 3, 'vaccine', 'dino', '#f97316', '#94a3b8', 268, 86, 60, 38, 26, '기가 디스트로이어', 'aoe', 34, 1.54, 5, [{to:'wargreymon',reqLv:38}], '신체의 절반을 사이보그화한 완전체.');
        addSp('skullgreymon', '스컬그레이몬', 3, 'virus', 'dino', '#e2e8f0', '#a855f7', 252, 82, 66, 30, 24, '그라운드 제로', 'single', 34, 2.02, 5, [{to:'blackwargreymon',reqLv:38}], '투쟁 본능만이 남은 암흑 진화체.');
        addSp('wargreymon', '워그레이몬', 4, 'vaccine', 'knight', '#f59e0b', '#e2e8f0', 380, 115, 88, 56, 35, '가이아 포스', 'aoe', 44, 1.74, 6, [], '크롬디지조이드 갑옷의 용인형 전사. 메탈가루몬과 조그레스 가능.');
        addSp('omegamon', '오메가몬', 5, 'vaccine', 'knight', '#f8fafc', '#38bdf8', 535, 155, 126, 80, 48, '그레이 소드', 'aoe', 54, 2.15, 7, [{to:'omegamon_mm',reqLv:75}], '워그레이몬과 메탈가루몬이 융합한 성기사.');
        addSp('omegamon_mm', '오메가몬 머시풀 모드', 5, 'vaccine', 'angel', '#f8fafc', '#00e5ff', 580, 175, 138, 88, 52, '구레이 도(刀)', 'aoe', 58, 2.28, 7, [], '자비의 푸른 눈물과 백은의 날개로 강림한 성기사.');

        // 2. 파피몬 라인 (4)
        addSp('gabumon', '파피몬', 1, 'data', 'wolf', '#38bdf8', '#facc15', 106, 56, 24, 15, 18, '쁘띠 파이어', 'single', 18, 1.56, 3, [{to:'garurumon',reqLv:10}], '가루몬의 모피를 뒤집어쓴 디지몬.');
        addSp('garurumon', '가루몬', 2, 'vaccine', 'wolf', '#e2e8f0', '#0284c7', 168, 68, 38, 23, 25, '폭스 파이어', 'single', 24, 1.72, 4, [{to:'weregarurumon',reqLv:22}], '전설의 은빛 늑대 디지몬.');
        addSp('weregarurumon', '워가루몬', 3, 'vaccine', 'wolf', '#cbd5e1', '#2563eb', 248, 86, 59, 34, 33, '카이저 네일', 'single', 32, 1.98, 5, [{to:'metalgarurumon',reqLv:38}], '이족 보행 격투형 늑대 디지몬.');
        addSp('metalgarurumon', '메탈가루몬', 4, 'data', 'wolf', '#38bdf8', '#94a3b8', 365, 118, 86, 54, 41, '코큐토스 브레스', 'aoe', 44, 1.74, 6, [], '절대영도의 화력을 지닌 궁극체. 워그레이몬과 조그레스 가능.');

        // 3. 파닥몬 / 텐타몬 / 피요몬 / 팔몬 / 고마몬 (20)
        addSp('patamon', '파닥몬', 1, 'data', 'angel', '#fbbf24', '#fef3c7', 102, 66, 21, 15, 17, '에어 샷', 'single', 18, 1.52, 3, [{to:'angemon',reqLv:10}], '큰 귀로 하늘을 나는 포유류형.');
        addSp('angemon', '엔젤몬', 2, 'vaccine', 'angel', '#f8fafc', '#38bdf8', 164, 86, 36, 24, 23, '헤븐즈 너클', 'single', 25, 1.76, 4, [{to:'holyangemon',reqLv:22}], '6장의 순백 날개를 지닌 천사형.');
        addSp('holyangemon', '홀리엔젤몬', 3, 'vaccine', 'angel', '#e2e8f0', '#a855f7', 248, 112, 52, 38, 29, '헤븐즈 힐', 'heal', 32, 0.44, 5, [{to:'seraphimon',reqLv:38}], '8장의 날개를 지닌 대천사.');
        addSp('seraphimon', '세라피몬', 4, 'vaccine', 'angel', '#38bdf8', '#fde047', 365, 142, 82, 58, 36, '세븐 헤븐즈', 'aoe', 45, 1.74, 6, [], '3대 천사 최고위 치천사형.');

        addSp('tentomon', '텐타몬', 1, 'vaccine', 'bug', '#ef4444', '#94a3b8', 106, 56, 22, 17, 15, '꼬마 번개', 'single', 18, 1.55, 2, [{to:'kabuterimon',reqLv:10}], '지식욕이 풍부한 무당벌레형.');
        addSp('kabuterimon', '캅테리몬', 2, 'vaccine', 'bug', '#3b82f6', '#cbd5e1', 172, 70, 37, 27, 20, '메가 블래스터', 'single', 24, 1.72, 3, [{to:'atlurkabuterimon',reqLv:22}], '단단한 외골격의 곤충형.');
        addSp('atlurkabuterimon', '아트라캅테리몬', 3, 'vaccine', 'bug', '#dc2626', '#fbbf24', 268, 90, 58, 42, 25, '혼 버스터', 'single', 34, 1.98, 4, [{to:'herculeskabuterimon',reqLv:38}], '강인한 갑각을 얻은 완전체.');
        addSp('herculeskabuterimon', '헤라클레스캅테리몬', 4, 'vaccine', 'bug', '#eab308', '#fef08a', 380, 118, 86, 60, 33, '기가 블래스터', 'aoe', 45, 1.74, 5, [], '황금 갑각의 곤충형 정점.');

        addSp('piyomon', '피요몬', 1, 'vaccine', 'bird', '#f472b6', '#38bdf8', 100, 56, 23, 14, 18, '매지컬 파이어', 'single', 18, 1.55, 2, [{to:'birdramon',reqLv:10}], '활발한 병아리형 디지몬.');
        addSp('birdramon', '버드라몬', 2, 'vaccine', 'bird', '#f97316', '#fde047', 162, 70, 38, 22, 24, '메테오 윙', 'aoe', 28, 1.38, 3, [{to:'garudamon',reqLv:22}], '불꽃을 휘감은 거대 조류형.');
        addSp('garudamon', '가루다몬', 3, 'vaccine', 'bird', '#ea580c', '#fef08a', 248, 92, 60, 34, 32, '섀도 윙', 'single', 32, 1.96, 4, [{to:'hououmon',reqLv:38}], '대지의 수호신 조류형 완전체.');
        addSp('hououmon', '피닉스몬', 4, 'vaccine', 'bird', '#facc15', '#f97316', 360, 132, 84, 52, 40, '스타라이트 익스플로전', 'aoe', 45, 1.76, 5, [], '4장의 황금 날개를 지닌 불사조.');

        addSp('palmon', '팔몬', 1, 'data', 'plant', '#22c55e', '#f472b6', 106, 58, 22, 15, 16, '포이즌 아이비', 'single', 18, 1.55, 2, [{to:'togemon',reqLv:10}], '열대 꽃을 피운 식물형.');
        addSp('togemon', '니드몬', 2, 'data', 'plant', '#16a34a', '#ef4444', 176, 66, 37, 26, 18, '가시 바늘 펀치', 'aoe', 28, 1.38, 3, [{to:'lilimon',reqLv:22}], '권투 글러브를 낀 선인장형.');
        addSp('lilimon', '릴리몬', 3, 'data', 'plant', '#ec4899', '#4ade80', 238, 112, 55, 35, 31, '플라워 캐논', 'heal', 32, 0.44, 4, [{to:'rosemon',reqLv:38}], '꽃봉오리에서 태어난 요정형.');
        addSp('rosemon', '로제몬', 4, 'data', 'plant', '#e11d48', '#fbbf24', 350, 128, 85, 50, 39, '쏜 휩', 'aoe', 44, 1.74, 5, [], '꽃의 여왕 궁극체.');

        addSp('gomamon', '쉬라몬', 1, 'vaccine', 'sea', '#f8fafc', '#a855f7', 114, 54, 22, 16, 15, '물고기 행진', 'single', 18, 1.55, 2, [{to:'ikkakumon',reqLv:10}], '장난기 넘치는 바다표범형.');
        addSp('ikkakumon', '원뿔몬', 2, 'vaccine', 'sea', '#e2e8f0', '#38bdf8', 186, 66, 37, 28, 17, '하푼 발칸', 'single', 24, 1.72, 3, [{to:'zudomon',reqLv:22}], '극한의 바다를 헤엄치는 해수형.');
        addSp('zudomon', '쥬드몬', 3, 'vaccine', 'sea', '#0284c7', '#fbbf24', 278, 86, 58, 43, 23, '토르 해머', 'single', 34, 1.98, 4, [{to:'vikemon',reqLv:38}], '번개 망치를 휘두르는 전사.');
        addSp('vikemon', '바이킹몬', 4, 'free', 'sea', '#cbd5e1', '#38bdf8', 405, 112, 84, 64, 30, '아크틱 블리자드', 'aoe', 45, 1.72, 5, [], '극지방을 다스리는 수인형 궁극체.');

        // 4. 브이몬 & 웜몬 라인 (13)
        addSp('veemon', '브이몬', 1, 'free', 'dino', '#2563eb', '#f8fafc', 108, 56, 25, 15, 18, '브이몬 헤드', 'single', 18, 1.58, 3, [{to:'exveemon',reqLv:10},{to:'veedramon',reqLv:10},{to:'fladramon',reqLv:10}], '고대종의 잠재력을 지닌 용형.');
        addSp('exveemon', '엑스브이몬', 2, 'free', 'dragon', '#1d4ed8', '#f8fafc', 172, 70, 40, 24, 25, '엑스 레이저', 'single', 24, 1.76, 4, [], '순수 진화한 고대 환룡형. 스팅몬과 조그레스 가능.');
        addSp('veedramon', '브이드라몬', 2, 'vaccine', 'dragon', '#0284c7', '#f8fafc', 176, 70, 40, 25, 26, '브이 브레스 애로우', 'single', 24, 1.76, 4, [{to:'aeroveedramon',reqLv:22}], '신속한 고대 용형 디지몬.');
        addSp('aeroveedramon', '에어로브이드라몬', 3, 'vaccine', 'dragon', '#0369a1', '#f8fafc', 258, 92, 62, 36, 35, '브이 윙 블레이드', 'aoe', 34, 1.56, 5, [{to:'ulforceveedramon',reqLv:38}], '하늘을 가르는 성룡형 완전체.');
        addSp('ulforceveedramon', '알포스브이드라몬', 4, 'vaccine', 'knight', '#0284c7', '#fde047', 375, 125, 90, 56, 46, '샤이닝 브이 포스', 'aoe', 45, 1.78, 6, [], '로얄 나이츠 최속의 성기사.');
        addSp('fladramon', '화염드라몬', 2, 'free', 'dragon', '#dc2626', '#f59e0b', 168, 70, 42, 22, 25, '파이어 로켓', 'single', 24, 1.78, 4, [{to:'magnamon',reqLv:26}], '용기의 캡슐로 아머 진화한 전사.');
        addSp('magnamon', '매그너몬', 4, 'free', 'knight', '#eab308', '#3b82f6', 375, 118, 84, 65, 35, '익스트림 지하드', 'aoe', 45, 1.74, 6, [], '기적의 캡슐로 탄생한 로얄 나이츠.');
        addSp('paildramon', '파일드라몬', 3, 'free', 'dragon', '#1e40af', '#22c55e', 270, 95, 64, 38, 32, '데스페라도 블래스터', 'aoe', 34, 1.6, 5, [{to:'imperialdramon',reqLv:38}], '엑스브이몬과 스팅몬의 조그레스 완전체.');
        addSp('imperialdramon', '황제드라몬 FM', 4, 'free', 'knight', '#1d4ed8', '#f8fafc', 410, 125, 92, 60, 38, '포지트론 레이저', 'single', 45, 2.2, 6, [{to:'imperialdramon_pm',reqLv:58}], '전투 능력을 극대화한 파이터 모드.');
        addSp('imperialdramon_pm', '황제드라몬 팔라딘 모드', 5, 'vaccine', 'knight', '#f8fafc', '#facc15', 550, 160, 130, 82, 48, '오메가 블레이드', 'aoe', 56, 2.18, 7, [], '로얄 나이츠의 시조가 된 백은의 성기사.');

        addSp('wormmon', '웜몬', 1, 'free', 'bug', '#16a34a', '#a3e635', 104, 56, 22, 16, 16, '네바네바 네트', 'single', 18, 1.55, 2, [{to:'stingmon',reqLv:10}], '친절함의 문장을 계승하는 유충형.');
        addSp('stingmon', '스팅몬', 2, 'free', 'bug', '#15803d', '#facc15', 170, 70, 41, 24, 27, '스파이킹 피니시', 'single', 24, 1.78, 3, [{to:'grankuwagamon',reqLv:32}], '냉철한 곤충형 전사. 엑스브이몬과 조그레스 가능.');
        addSp('grankuwagamon', '그랑쿠와가몬', 4, 'virus', 'bug', '#1e1b4b', '#22c55e', 375, 115, 89, 56, 36, '디멘션 시저', 'single', 44, 2.16, 5, [{to:'grandiskuwagamon',reqLv:52}], '깊은 숲의 어둠을 지배하는 곤충.');
        addSp('grandiskuwagamon', '그랜드리스쿠와가몬', 5, 'virus', 'bug', '#0f172a', '#a855f7', 530, 150, 128, 78, 46, '그랑 킬러', 'aoe', 55, 2.15, 7, [], '공간을 찢는 칠흑의 암살자.');

        // 5. 테이머즈 라인: 길몬 / 레나몬 / 테리어몬 / 임프몬 (18)
        addSp('guilmon', '길몬', 1, 'virus', 'dino', '#dc2626', '#fbbf24', 112, 52, 26, 14, 16, '파이어 볼', 'single', 18, 1.6, 3, [{to:'growlmon',reqLv:10}], '디지털 해저드 마크의 붉은 공룡.');
        addSp('growlmon', '그라우몬', 2, 'virus', 'dino', '#b91c1c', '#f8fafc', 182, 66, 41, 24, 20, '이그조스트 플레임', 'single', 24, 1.75, 4, [{to:'megalogrowlmon',reqLv:22}], '심홍의 마룡형 디지몬.');
        addSp('megalogrowlmon', '메가로그라우몬', 3, 'virus', 'dino', '#991b1b', '#cbd5e1', 272, 86, 63, 38, 25, '아토믹 블래스터', 'aoe', 35, 1.56, 5, [{to:'dukemon',reqLv:38}], '크롬디지조이드 장갑의 대마룡.');
        addSp('dukemon', '듀크몬', 4, 'virus', 'knight', '#f8fafc', '#dc2626', 385, 120, 90, 58, 36, '로얄 세이버', 'single', 44, 2.18, 6, [{to:'dukemon_cm',reqLv:54}], '바이러스종 로얄 나이츠.');
        addSp('dukemon_cm', '듀크몬 크림슨모드', 5, 'vaccine', 'knight', '#ef4444', '#f8fafc', 535, 158, 128, 80, 48, '쿠오 바디스', 'aoe', 55, 2.16, 7, [], '진홍빛 갑옷과 10장의 빛의 날개.');

        addSp('renamon', '레나몬', 1, 'data', 'fox', '#facc15', '#f8fafc', 100, 64, 25, 13, 21, '다이아몬드 스톰', 'single', 18, 1.56, 3, [{to:'kyubimon',reqLv:10}], '민첩하고 냉철한 여우형.');
        addSp('kyubimon', '구미호몬', 2, 'data', 'fox', '#fbbf24', '#38bdf8', 162, 82, 39, 22, 27, '여우불', 'aoe', 28, 1.38, 4, [{to:'taomon',reqLv:22}], '9개의 꼬리에 푸른 불꽃을 두른 요수형.');
        addSp('taomon', '도사몬', 3, 'data', 'fox', '#fef08a', '#ef4444', 242, 108, 58, 35, 32, '범필섬', 'aoe', 34, 1.54, 5, [{to:'sakuyamon',reqLv:38}], '음양술에 통달한 도사.');
        addSp('sakuyamon', '사쿠야몬', 4, 'data', 'fox', '#facc15', '#a855f7', 355, 138, 84, 52, 41, '금강계 만다라', 'aoe', 45, 1.74, 6, [], '신의 의지를 대행하는 황금빛 궁극체.');

        addSp('terriermon', '테리어몬', 1, 'vaccine', 'rabbit', '#f8fafc', '#22c55e', 105, 58, 24, 14, 18, '블레이징 파이어', 'single', 18, 1.55, 2, [{to:'gargomon',reqLv:10}], '모만타이를 외치는 쾌활한 수형.');
        addSp('gargomon', '가고몬', 2, 'vaccine', 'rabbit', '#4ade80', '#1d4ed8', 172, 68, 39, 24, 22, '개틀링 암', 'aoe', 28, 1.38, 3, [{to:'rapidmon',reqLv:22}], '강력한 화력의 사냥꾼형.');
        addSp('rapidmon', '래피드몬', 3, 'vaccine', 'rabbit', '#22c55e', '#f8fafc', 252, 92, 60, 36, 34, '골든 트라이앵글', 'single', 34, 2.0, 4, [{to:'saintgargomon',reqLv:38}], '광속의 기동력을 지닌 사이보그형.');
        addSp('saintgargomon', '세인트갈고몬', 4, 'vaccine', 'machine', '#16a34a', '#94a3b8', 400, 118, 88, 62, 29, '버스트 샷', 'aoe', 46, 1.78, 5, [], '거대한 병기 갑옷의 최강 화력 궁극체.');

        addSp('impmon', '임프몬', 1, 'virus', 'demon', '#6d28d9', '#f43f5e', 100, 62, 25, 13, 19, '나이트 오브 파이어', 'single', 18, 1.6, 2, [{to:'wizardmon',reqLv:10}], '짓궂은 장난을 좋아하는 소악마형.');
        addSp('wizardmon', '위자몬', 2, 'data', 'demon', '#1e40af', '#fbbf24', 160, 90, 39, 22, 24, '썬더 클라우드', 'aoe', 28, 1.38, 3, [{to:'baalmon',reqLv:22}], '위첼니에서 건너온 마인형.');
        addSp('baalmon', '바알몬', 3, 'free', 'demon', '#334155', '#f59e0b', 252, 102, 62, 35, 31, '길티시', 'single', 34, 2.0, 4, [{to:'beelzemon',reqLv:38}], '고독한 마인형 완전체.');
        addSp('beelzemon', '베르제브몬', 4, 'virus', 'demon', '#18181b', '#a855f7', 370, 126, 94, 50, 42, '더블 임팩트', 'single', 44, 2.2, 6, [{to:'beelzemon_bm',reqLv:54}], '7대 마왕 중 폭식을 관장하는 건맨.');
        addSp('beelzemon_bm', '베르제브몬 블래스트모드', 5, 'virus', 'demon', '#0f172a', '#22c55e', 525, 158, 130, 74, 50, '카오스 플레어', 'aoe', 55, 2.16, 7, [], '칠흑의 날개와 블래스터를 각성한 초궁극체.');

        // 6. 프론티어 (하이브리드체 & 스사노오몬) (7)
        addSp('agnimon', '아그니몬', 2, 'free', 'knight', '#ef4444', '#facc15', 172, 72, 42, 24, 25, '살라맨더 브레이크', 'single', 24, 1.78, 3, [{to:'vritramon',reqLv:22}], '불의 휴먼 스피릿이 깃든 투사.');
        addSp('vritramon', '브리트라몬', 3, 'free', 'dragon', '#dc2626', '#fbbf24', 265, 92, 64, 38, 28, '코로나 블래스터', 'aoe', 34, 1.58, 4, [{to:'kaisergreymon',reqLv:38}], '불의 비스트 스피릿이 각성한 마룡.');
        addSp('kaisergreymon', '카이젤그레이몬', 4, 'free', 'knight', '#b91c1c', '#facc15', 390, 125, 92, 58, 36, '염룡격', 'aoe', 45, 1.78, 6, [], '염룡의 힘을 품은 초월 형태. 매그너가루몬과 조그레스 가능.');
        addSp('wolfmon', '볼프몬', 2, 'free', 'wolf', '#38bdf8', '#f8fafc', 166, 72, 41, 23, 27, '리히트 지거', 'single', 24, 1.78, 3, [{to:'garmmon',reqLv:22}], '빛의 휴먼 스피릿이 깃든 투사.');
        addSp('garmmon', '가름몬', 3, 'free', 'wolf', '#0284c7', '#e2e8f0', 255, 92, 63, 35, 35, '스피드 스타', 'single', 34, 2.02, 4, [{to:'magnagarurumon',reqLv:38}], '빛의 비스트 스피릿이 각성한 은랑.');
        addSp('magnagarurumon', '매그너가루몬', 4, 'free', 'machine', '#2563eb', '#facc15', 375, 125, 90, 54, 43, '머신건 디스트로이', 'aoe', 45, 1.78, 6, [], '광속의 화력을 지닌 초월 형태. 카이젤그레이몬과 조그레스 가능.');
        addSp('susanoomon', '스사노오몬', 5, 'vaccine', 'knight', '#f8fafc', '#f59e0b', 560, 168, 134, 84, 49, '천우우참', 'aoe', 56, 2.22, 7, [], '십투사의 모든 힘이 융합된 파괴와 재생의 신.');

        // 7. 세이버즈 & 고스트 게임 (14)
        addSp('agumon_s', '아구몬(S)', 1, 'vaccine', 'dino', '#f97316', '#ef4444', 114, 52, 26, 15, 16, '베이비 버너', 'single', 18, 1.6, 3, [{to:'geogreymon',reqLv:10}], '붉은 띠를 두른 열혈 아구몬.');
        addSp('geogreymon', '지오그레이몬', 2, 'vaccine', 'dino', '#ea580c', '#dc2626', 182, 66, 41, 25, 20, '메가 버스트', 'single', 24, 1.75, 4, [{to:'rizegreymon',reqLv:22}], '공격적으로 진화한 그레이몬 아종.');
        addSp('rizegreymon', '라이즈그레이몬', 3, 'vaccine', 'dino', '#dc2626', '#facc15', 268, 88, 63, 38, 27, '트라이던트 리볼버', 'aoe', 34, 1.56, 5, [{to:'shinegreymon',reqLv:38}], '거대한 리볼버를 장착한 완전체.');
        addSp('shinegreymon', '샤인그레이몬', 4, 'vaccine', 'knight', '#f8fafc', '#ef4444', 385, 122, 91, 56, 36, '글로리어스 버스트', 'aoe', 45, 1.78, 6, [{to:'shinegreymon_bm',reqLv:54}], '태양 에너지를 두른 광룡형 성기사.');
        addSp('shinegreymon_bm', '샤인그레이몬 버스트모드', 5, 'vaccine', 'knight', '#ef4444', '#fde047', 535, 160, 132, 78, 48, '파이널 샤이닝 버스트', 'aoe', 56, 2.18, 7, [], '태양의 불꽃 날개를 펼친 초궁극체.');

        addSp('gaomon', '가오몬', 1, 'data', 'wolf', '#2563eb', '#ef4444', 106, 54, 25, 14, 19, '더블 백핸드', 'single', 18, 1.58, 3, [{to:'gaogamon',reqLv:10}], '권투 글러브를 낀 민첩한 수형.');
        addSp('gaogamon', '가오가몬', 2, 'data', 'wolf', '#1d4ed8', '#f8fafc', 170, 68, 40, 23, 26, '대시 더블 클로', 'single', 24, 1.76, 4, [{to:'machgaogamon',reqLv:22}], '강인한 앞발의 푸른 늑대.');
        addSp('machgaogamon', '마하가오가몬', 3, 'data', 'wolf', '#1e40af', '#cbd5e1', 252, 88, 62, 34, 34, '위닝 너클', 'single', 34, 2.0, 5, [{to:'miragegaogamon',reqLv:38}], '로켓 엔진으로 초고속 연타를 날린다.');
        addSp('miragegaogamon', '미라쥬가오가몬', 4, 'data', 'knight', '#38bdf8', '#facc15', 370, 122, 89, 54, 43, '풀 문 블래스터', 'aoe', 45, 1.76, 6, [], '크롬디지조이드 갑옷의 월광 기사.');

        addSp('gammamon', '감마몬', 1, 'virus', 'dino', '#f8fafc', '#ef4444', 110, 58, 26, 15, 18, '혼 어택', 'single', 18, 1.6, 3, [{to:'betelgammamon',reqLv:10},{to:'gulusgammamon',reqLv:12}], '별의 잠재력을 지닌 백색 소룡.');
        addSp('betelgammamon', '베텔감마몬', 2, 'virus', 'dragon', '#ef4444', '#f8fafc', 176, 72, 41, 24, 24, '솔 샷', 'single', 24, 1.76, 4, [{to:'canoweissmon',reqLv:22}], '붉은 불꽃을 두른 열정의 성숙기.');
        addSp('canoweissmon', '카노바이스몬', 3, 'vaccine', 'dragon', '#f8fafc', '#facc15', 268, 95, 64, 38, 32, '메테오 룩스', 'aoe', 34, 1.58, 5, [{to:'siriusmon',reqLv:38}], '별빛을 휘감은 백은의 천룡.');
        addSp('siriusmon', '시리우스몬', 4, 'vaccine', 'knight', '#f8fafc', '#38bdf8', 385, 128, 92, 58, 41, '포톤 블래스터', 'aoe', 45, 1.78, 6, [], '가장 밝은 별의 광룡형 기사.');
        addSp('gulusgammamon', '굴루스감마몬', 2, 'virus', 'dragon', '#18181b', '#a855f7', 180, 76, 45, 25, 26, '데드 엔드 스큐어', 'single', 25, 1.85, 4, [{to:'regulusmon',reqLv:24}], '칠흑의 어둠이 각성한 감마몬.');
        addSp('regulusmon', '레굴루스몬', 3, 'virus', 'dragon', '#0f172a', '#ef4444', 280, 98, 68, 40, 33, '칼립소', 'aoe', 36, 1.65, 5, [], '파괴의 화신이라 불리는 암흑룡.');

        // 8. 로얄 나이츠 & 학몬 / 도루몬 라인 (16)
        addSp('dorumon', '도루몬', 1, 'data', 'dragon', '#7c3aed', '#f8fafc', 110, 56, 25, 15, 17, '메탈 캐논', 'single', 18, 1.58, 3, [{to:'dorugamon',reqLv:10}], '구식 인터페이스의 프로토타입.');
        addSp('dorugamon', '도루가몬', 2, 'data', 'dragon', '#6d28d9', '#94a3b8', 178, 70, 40, 26, 22, '파워 메탈', 'single', 24, 1.75, 4, [{to:'dorugreymon',reqLv:22}], '야생의 본능이 깨어난 수룡형.');
        addSp('dorugreymon', '도루그레몬', 3, 'data', 'dragon', '#991b1b', '#f8fafc', 272, 92, 63, 40, 28, '메탈 메테오', 'aoe', 34, 1.56, 5, [{to:'alphamon',reqLv:38}], '최강의 파괴력을 숨긴 붉은 마룡.');
        addSp('alphamon', '알파몬', 4, 'vaccine', 'knight', '#18181b', '#facc15', 395, 132, 92, 62, 40, '디지털라이즈 오브 소울', 'aoe', 46, 1.78, 6, [{to:'alphamon_ouryuken',reqLv:56}], '공백의 자리에 앉는 로얄 나이츠.');
        addSp('alphamon_ouryuken', '알파몬 왕룡검', 5, 'vaccine', 'knight', '#0f172a', '#fde047', 550, 165, 132, 84, 50, '궁극전인 왕룡검', 'aoe', 56, 2.2, 7, [], '시공간을 베어내는 최강의 성기사.');

        addSp('hackmon', '학몬', 1, 'data', 'dragon', '#f8fafc', '#ef4444', 108, 56, 26, 15, 18, '베이비 플레임', 'single', 18, 1.58, 3, [{to:'baohackmon',reqLv:10}], '로얄 나이츠를 목표로 수련하는 소룡.');
        addSp('baohackmon', '바오학몬', 2, 'data', 'dragon', '#e2e8f0', '#dc2626', 176, 72, 41, 25, 24, '피프 크로스', 'single', 24, 1.76, 4, [{to:'saviorhackmon',reqLv:22}], '검날을 얻은 성숙기.');
        addSp('saviorhackmon', '세이비어학몬', 3, 'data', 'dragon', '#cbd5e1', '#b91c1c', 268, 92, 64, 38, 32, '트라이던트 세이버', 'aoe', 34, 1.56, 5, [{to:'jesmon',reqLv:38}], '수많은 전장을 누빈 완전체.');
        addSp('jesmon', '제스몬', 4, 'data', 'knight', '#f8fafc', '#ef4444', 390, 128, 94, 58, 42, '철권성배', 'single', 45, 2.22, 6, [{to:'jesmon_gx',reqLv:56}], '13번째 로얄 나이츠.');
        addSp('jesmon_gx', '제스몬 GX', 5, 'data', 'knight', '#f8fafc', '#facc15', 555, 165, 134, 84, 51, '나이츠 인트루더', 'aoe', 56, 2.22, 7, [], '모든 로얄 나이츠의 의지를 담은 초궁극체.');

        addSp('lordknightmon', '로드나이트몬', 4, 'virus', 'knight', '#ec4899', '#f8fafc', 365, 128, 88, 54, 42, '스파이럴 매스커레이드', 'aoe', 45, 1.76, 6, [], '아름다움을 추구하는 로얄 나이츠.');
        addSp('dynasmon', '다이나스몬', 4, 'data', 'dragon', '#e2e8f0', '#a855f7', 390, 122, 92, 58, 37, '드래곤즈 로어', 'aoe', 46, 1.78, 6, [], '비룡의 힘을 지닌 로얄 나이츠.');
        addSp('sleipmon', '슬레이프몬', 4, 'vaccine', 'knight', '#dc2626', '#f8fafc', 405, 125, 86, 66, 40, '비프로스트', 'aoe', 45, 1.74, 6, [], '절대 방어와 화살의 로얄 나이츠.');
        addSp('duftmon', '두프트몬', 4, 'data', 'knight', '#b91c1c', '#facc15', 370, 132, 90, 56, 43, '아우스슈테르벤', 'aoe', 45, 1.76, 6, [], '로얄 나이츠 최고의 전략가.');
        addSp('craniamon', '크레니엄몬', 4, 'vaccine', 'knight', '#312e81', '#a855f7', 425, 120, 86, 70, 32, '엔드 왈츠', 'aoe', 46, 1.74, 6, [], '최강 방패 아발론의 수호자.');
        addSp('gankoomon', '간쿠몬', 4, 'data', 'knight', '#ea580c', '#1e293b', 405, 122, 94, 60, 36, '지신! 신명! 화사! 친부!', 'aoe', 46, 1.8, 6, [], '제스몬의 스승인 호걸 로얄 나이츠.');

        // 9. 어둠 / 7대 마왕 / 블랙 / 디아블로몬 / 밀레니엄몬 (22)
        addSp('picodevimon', '피코데블몬', 1, 'virus', 'demon', '#312e81', '#ef4444', 98, 60, 24, 13, 19, '피코 다트', 'single', 18, 1.58, 2, [{to:'devimon',reqLv:10}], '장난을 좋아하는 소악마형.');
        addSp('devimon', '데블몬', 2, 'virus', 'demon', '#1e1b4b', '#dc2626', 168, 76, 41, 22, 24, '데스 클로', 'single', 24, 1.76, 3, [{to:'vamdemon',reqLv:22},{to:'ladydevimon',reqLv:22}], '타락한 천사형 디지몬.');
        addSp('vamdemon', '묘티스몬', 3, 'virus', 'demon', '#4c1d95', '#e11d48', 258, 102, 62, 35, 30, '나이트 레이드', 'aoe', 34, 1.56, 4, [{to:'venomvamdemon',reqLv:38}], '언데드 귀족 완전체.');
        addSp('venomvamdemon', '베놈묘티스몬', 4, 'virus', 'demon', '#7f1d1d', '#f59e0b', 400, 118, 90, 54, 31, '베놈 인퓨즈', 'aoe', 46, 1.76, 6, [], '파괴 본능만 남은 거대 마수.');

        addSp('lucemon', '루체몬', 1, 'vaccine', 'angel', '#fef08a', '#38bdf8', 130, 80, 32, 20, 22, '그랜드 크로스', 'aoe', 26, 1.52, 4, [{to:'lucemon_fm',reqLv:24}], '완전체급 힘을 지닌 전설의 천사.');
        addSp('lucemon_fm', '루체몬 폴다운 모드', 3, 'virus', 'demon', '#4c1d95', '#facc15', 315, 128, 78, 48, 37, '데드 오어 얼라이브', 'aoe', 40, 1.72, 5, [{to:'lucemon_sm',reqLv:48}], '7대 마왕의 수장.');
        addSp('lucemon_sm', '루체몬 사탄 모드', 5, 'virus', 'dragon', '#3b0764', '#ef4444', 565, 170, 134, 84, 47, '퍼거토리얼 플레임', 'aoe', 56, 2.22, 7, [], '묵시록의 붉은 용.');

        addSp('barbamon', '바르바몬', 4, 'virus', 'demon', '#451a03', '#f59e0b', 375, 140, 90, 56, 35, '판데모니움 로스트', 'aoe', 46, 1.78, 6, [], '7대 마왕 중 탐욕의 마왕.');
        addSp('leviamon', '리바이어몬', 4, 'virus', 'sea', '#991b1b', '#facc15', 425, 120, 94, 62, 30, '로스트룸', 'aoe', 46, 1.78, 6, [], '7대 마왕 중 질투의 거대 마수.');
        addSp('belphemon_rm', '벨페몬 레이지모드', 5, 'virus', 'demon', '#450a0a', '#f97316', 545, 155, 134, 76, 45, '기프트 오브 다크니스', 'aoe', 56, 2.18, 7, [], '7대 마왕 중 나태의 분노가 폭발한 초궁극체.');

        addSp('keramon', '케라몬', 1, 'free', 'demon', '#312e81', '#00e5ff', 102, 60, 25, 13, 20, '크레이지 기글', 'single', 18, 1.58, 2, [{to:'infermon',reqLv:16}], '네트워크를 갉아먹는 미확인종.');
        addSp('infermon', '인페르몬', 3, 'free', 'demon', '#1e1b4b', '#f43f5e', 255, 95, 64, 34, 34, '헬즈 그레네이드', 'aoe', 34, 1.58, 4, [{to:'diaboromon',reqLv:36}], '네트워크를 초고속으로 이동하는 괴물.');
        addSp('diaboromon', '디아블로몬', 4, 'free', 'demon', '#1e1b4b', '#38bdf8', 385, 130, 94, 54, 44, '카타스트로피 캐논', 'aoe', 46, 1.8, 6, [{to:'armageddemon',reqLv:56}], '데이터를 무한 복제하는 최악의 바이러스.');
        addSp('armageddemon', '아마게몬', 5, 'free', 'demon', '#0f172a', '#ef4444', 565, 165, 134, 82, 46, '데스티니 디스트로이어', 'aoe', 56, 2.22, 7, [], '수많은 디아블로몬이 융합한 종말의 괴수.');

        addSp('blackagumon', '블랙아구몬', 1, 'virus', 'dino', '#1e293b', '#f97316', 112, 52, 26, 14, 16, '블랙 플레임', 'single', 18, 1.58, 3, [{to:'blackgreymon',reqLv:10}], '야성적인 바이러스종 아구몬.');
        addSp('blackgreymon', '블랙그레이몬', 2, 'virus', 'dino', '#0f172a', '#38bdf8', 180, 66, 41, 24, 20, '메가 플레임(흑)', 'single', 24, 1.75, 4, [{to:'blackwargreymon',reqLv:30}], '칠흑의 그레이몬.');
        addSp('blackwargreymon', '블랙워그레이몬', 4, 'virus', 'knight', '#0f172a', '#facc15', 385, 118, 92, 56, 36, '다크 가이아 포스', 'aoe', 45, 1.78, 6, [{to:'omegamon_zwart',reqLv:54}], '칠흑의 용전사.');
        addSp('omegamon_zwart', '오메가몬 즈워트', 5, 'virus', 'knight', '#0f172a', '#38bdf8', 540, 158, 128, 82, 47, '가루루 캐논(흑)', 'aoe', 55, 2.16, 7, [{to:'omegamon_zwart_d',reqLv:68}], '블랙 디지트론으로 강화된 칠흑의 성기사.');
        addSp('omegamon_zwart_d', '오메가몬 즈워트 D', 5, 'virus', 'knight', '#18181b', '#ef4444', 555, 162, 136, 78, 50, '디피트 슬래시', 'aoe', 56, 2.22, 7, [], '바이러스에 침식되어 광기에 빠진 즈워트.');

        addSp('millenniummon', '밀레니엄몬', 4, 'virus', 'machine', '#3b0764', '#22c55e', 415, 132, 94, 62, 35, '타임 언리미티드', 'aoe', 46, 1.8, 6, [{to:'zeedmillenniummon',reqLv:56}], '시공을 압축하는 마왕.');
        addSp('zeedmillenniummon', '지드밀레니엄몬', 5, 'virus', 'dragon', '#09090b', '#a855f7', 585, 175, 138, 86, 49, '타임 디스트로이어', 'aoe', 58, 2.26, 7, [], '모든 시공을 허무로 되돌리는 최흉의 사신.');
        addSp('apocalymon', '아포카리몬', 5, 'free', 'demon', '#312e81', '#ef4444', 570, 170, 134, 84, 46, '그랑 데스 빅뱅', 'aoe', 58, 2.22, 7, [], '진화에서 도태된 원념의 집합체.');

        // 10. 올림푸스 12신 (태양/달 & 그레이스노바몬) (7)
        addSp('coronamon', '코로나몬', 1, 'vaccine', 'wolf', '#f97316', '#fef08a', 110, 56, 26, 15, 18, '코로나 플레임', 'single', 18, 1.58, 3, [{to:'firamon',reqLv:10}], '태양의 힘을 품은 사자형.');
        addSp('firamon', '피라몬', 2, 'vaccine', 'wolf', '#ea580c', '#facc15', 178, 70, 41, 24, 24, '플레임 다이브', 'single', 24, 1.76, 4, [{to:'apollomon',reqLv:32}], '불타는 갈기의 태양 사자.');
        addSp('apollomon', '아폴로몬', 4, 'vaccine', 'knight', '#f97316', '#fef08a', 390, 128, 94, 56, 38, '솔 블래스터', 'aoe', 45, 1.78, 6, [], '올림푸스 12신 태양의 신인형. 디아나몬과 조그레스 가능.');
        addSp('lunamon', '루나몬', 1, 'data', 'rabbit', '#a855f7', '#e0e7ff', 104, 64, 23, 15, 19, '루나 클로', 'single', 18, 1.56, 3, [{to:'lekismon',reqLv:10}], '달의 힘을 품은 토끼형.');
        addSp('lekismon', '레키스몬', 2, 'data', 'rabbit', '#7c3aed', '#38bdf8', 168, 82, 39, 23, 27, '문 나이트 킥', 'single', 24, 1.76, 4, [{to:'dianamon',reqLv:32}], '달빛을 타고 도약하는 성숙기.');
        addSp('dianamon', '디아나몬', 4, 'data', 'angel', '#6366f1', '#38bdf8', 370, 142, 88, 56, 41, '크레센트 후켄', 'aoe', 45, 1.76, 6, [], '올림푸스 12신 달의 신인형. 아폴로몬과 조그레스 가능.');
        addSp('gracenovamon', '그레이스노바몬', 5, 'vaccine', 'knight', '#312e81', '#ffd54f', 575, 175, 136, 86, 50, '칼리온 디스트로이어', 'aoe', 58, 2.26, 7, [], '아폴로몬과 디아나몬이 조그레스한 은하급 초궁극체.');

        // 주요 인기 디지몬 전용 2번 스킬 오버라이드
        const CUSTOM_SKILL2 = {
            agumon:            { name: '스피트 파이어', type: 'aoe', sp: 24, mult: 1.34 },
            greymon:           { name: '그레이트 혼', type: 'pierce', sp: 26, mult: 1.78 },
            metalgreymon:      { name: '트라이던트 암', type: 'pierce', sp: 30, mult: 1.92 },
            wargreymon:        { name: '브레이브 토네이도', type: 'pierce', sp: 38, mult: 2.08 },
            omegamon:          { name: '가루루 캐논', type: 'pierce', sp: 46, mult: 2.32 },
            omegamon_mm:       { name: '가루루 캐논(자비)', type: 'heal', sp: 44, mult: 0.48 },
            gabumon:           { name: '리틀 혼', type: 'pierce', sp: 20, mult: 1.62 },
            garurumon:         { name: '슬램밍 어택', type: 'aoe', sp: 28, mult: 1.38 },
            metalgarurumon:    { name: '그레이스 크로스 프리저', type: 'pierce', sp: 38, mult: 2.08 },
            plotmon:           { name: '홀리 링', type: 'heal', sp: 22, mult: 0.34 },
            gatomon:           { name: '캣츠 아이', type: 'aoe', sp: 26, mult: 1.4 },
            angewomon:         { name: '헤븐즈 참', type: 'aoe', sp: 34, mult: 1.56 },
            ophanimon:         { name: '세피로트 크리스탈', type: 'heal', sp: 40, mult: 0.46 },
            ladydevimon:       { name: '포이즌 드레인', type: 'drain', sp: 30, mult: 1.85 },
            lilithmon:         { name: '나자르 네일', type: 'drain', sp: 38, mult: 2.05 },
            mastemon:          { name: '다크 디자이어', type: 'drain', sp: 46, mult: 2.35 },
            patamon:           { name: '바디 슬램', type: 'aoe', sp: 24, mult: 1.32 },
            angemon:           { name: '홀리 로드', type: 'heal', sp: 28, mult: 0.38 },
            holyangemon:       { name: '헤븐즈 게이트', type: 'aoe', sp: 36, mult: 1.58 },
            seraphimon:        { name: '테스타먼트', type: 'heal', sp: 42, mult: 0.48 },
            veemon:            { name: '브이몬 펀치', type: 'aoe', sp: 24, mult: 1.35 },
            imperialdramon:    { name: '기가 데스', type: 'aoe', sp: 44, mult: 1.78 },
            imperialdramon_pm: { name: '기가 데스(성광)', type: 'pierce', sp: 48, mult: 2.34 },
            guilmon:           { name: '록 브레이커', type: 'aoe', sp: 24, mult: 1.36 },
            dukemon:           { name: '파이널 엘리시온', type: 'aoe', sp: 44, mult: 1.78 },
            dukemon_cm:        { name: '인빈시블 소드', type: 'pierce', sp: 48, mult: 2.32 },
            beelzemon:         { name: '다크니스 클로', type: 'drain', sp: 38, mult: 2.05 },
            alphamon:          { name: '성검 그레이드알파', type: 'pierce', sp: 40, mult: 2.12 },
            alphamon_ouryuken: { name: '디지털라이즈 오브 소울', type: 'pierce', sp: 48, mult: 2.36 },
            jesmon:            { name: '오스 제네릭스', type: 'aoe', sp: 44, mult: 1.8 },
            susanoomon:        { name: '팔뢰신', type: 'pierce', sp: 48, mult: 2.36 },
            gracenovamon:      { name: '멜트다운 버스트', type: 'pierce', sp: 50, mult: 2.38 }
        };
        Object.keys(CUSTOM_SKILL2).forEach(id => {
            if (SPECIES_DB[id]) SPECIES_DB[id].skill2 = CUSTOM_SKILL2[id];
        });

        const ALL_SPECIES_IDS = Object.keys(SPECIES_DB);
        const STARTER_CANDIDATES = ALL_SPECIES_IDS.filter(id => SPECIES_DB[id].stage === 1 || ['agnimon','wolfmon','gatomon'].includes(id));

        const JOGRESS_RECIPES = [
            { id: 'j_mastemon', a: 'angewomon', b: 'ladydevimon', result: 'mastemon', reqLv: 35, desc: '엔젤우몬 + 레이디데블몬 → 빛과 어둠의 대천사 마스테몬!' },
            { id: 'j_omegamon', a: 'wargreymon', b: 'metalgarurumon', result: 'omegamon', reqLv: 50, desc: '워그레이몬 + 메탈가루몬 → 성기사 오메가몬!' },
            { id: 'j_paildramon', a: 'exveemon', b: 'stingmon', result: 'paildramon', reqLv: 20, desc: '엑스브이몬 + 스팅몬 → 파일드라몬!' },
            { id: 'j_susanoomon', a: 'kaisergreymon', b: 'magnagarurumon', result: 'susanoomon', reqLv: 55, desc: '카이젤그레이몬 + 매그너가루몬 → 스사노오몬!' },
            { id: 'j_gracenovamon', a: 'apollomon', b: 'dianamon', result: 'gracenovamon', reqLv: 55, desc: '아폴로몬 + 디아나몬 → 은하급 초궁극체 그레이스노바몬!' }
        ];

        const BIOMES = [
            { name: '파일 섬', pool: ['agumon','gabumon','patamon','tentomon','piyomon','palmon','gomamon','plotmon'], bosses: ['devimon','greymon','garurumon'] },
            { name: '서버 대륙', pool: ['gatomon','angemon','kabuterimon','birdramon','togemon','ikkakumon','exveemon','stingmon'], bosses: ['vamdemon','metalgreymon','ladydevimon'] },
            { name: '어둠의 계곡', pool: ['picodevimon','impmon','keramon','blackagumon','gulusgammamon','wizardmon','devimon'], bosses: ['skullgreymon','infermon','ladydevimon','angewomon'] },
            { name: '디지털 해저드', pool: ['guilmon','renamon','terriermon','growlmon','kyubimon','gargomon','megalogrowlmon','taomon','rapidmon'], bosses: ['dukemon','sakuyamon','beelzemon','saintgargomon'] },
            { name: '다크 에어리어', pool: ['vamdemon','ladydevimon','baalmon','blackgreymon','regulusmon','lucemon_fm','venomvamdemon'], bosses: ['lilithmon','barbamon','leviamon','belphemon_rm','diaboromon'] },
            { name: '로얄 나이츠 성역', pool: ['dorugreymon','saviorhackmon','aeroveedramon','paildramon','canoweissmon','wargreymon','metalgarurumon'], bosses: ['alphamon','jesmon','ulforceveedramon','lordknightmon','dynasmon','sleipmon','duftmon','craniamon','gankoomon'] },
            { name: '올림푸스 신전', pool: ['coronamon','lunamon','firamon','lekismon','angewomon','holyangemon','agnimon','wolfmon','vritramon','garmmon'], bosses: ['apollomon','dianamon','ophanimon','seraphimon','kaisergreymon','magnagarurumon'] },
            { name: '창세와 종말', pool: ['blackwargreymon','millenniummon','imperialdramon','shinegreymon','miragegaogamon','siriusmon','magnamon'], bosses: ['mastemon','omegamon','susanoomon','gracenovamon','alphamon_ouryuken','jesmon_gx','armageddemon','apocalymon','zeedmillenniummon'] }
        ];

        function getSpecies(id) { return SPECIES_DB[id] || SPECIES_DB.agumon; }
        function getAttrMult(atkAttr, defAttr) {
            if (atkAttr === 'free' || defAttr === 'free') return { mult: 1.0, tag: '' };
            if ((atkAttr === 'vaccine' && defAttr === 'virus') || (atkAttr === 'virus' && defAttr === 'data') || (atkAttr === 'data' && defAttr === 'vaccine')) return { mult: 1.5, tag: 'WEAK' };
            if ((atkAttr === 'virus' && defAttr === 'vaccine') || (atkAttr === 'data' && defAttr === 'virus') || (atkAttr === 'vaccine' && defAttr === 'data')) return { mult: 0.7, tag: 'RESIST' };
            return { mult: 1.0, tag: '' };
        }
        function getExpToNext(lv) {
            const l = Math.max(1, Math.min(MAX_LV, Math.floor(Number(lv) || 1)));
            return Math.floor(24 + l * 15 + l * l * 1.6);
        }

        /* ==========================================================================
           2. SVG 일러스트 & 커스텀 이미지 자동 로드 (./images/{id}.png -> SVG Fallback)
           ========================================================================== */
        function getDigimonSVG(speciesId) {
            const d = getSpecies(speciesId);
            const c1 = d.c1, c2 = d.c2;
            const aura = d.stage >= 5
                ? `<circle cx="50" cy="50" r="46" fill="none" stroke="#ffd54f" stroke-width="2.5" stroke-dasharray="8 3" opacity="0.9"/><circle cx="50" cy="50" r="40" fill="none" stroke="#00e5ff" stroke-width="1.5" opacity="0.75"/>`
                : d.stage === 4
                ? `<circle cx="50" cy="50" r="44" fill="none" stroke="${c2}" stroke-width="2" stroke-dasharray="6 4" opacity="0.75"/>` : '';

            let body = '';
            if (d.motif === 'dino') {
                body = `<path d="M26 78 Q20 50 38 34 Q52 20 72 30 Q84 36 78 52 L66 56 L68 78 Z" fill="${c1}" stroke="#0f172a" stroke-width="2.5"/><path d="M40 28 L46 16 L54 26 L62 18 L66 28" fill="${c2}" stroke="#0f172a" stroke-width="2"/><circle cx="62" cy="38" r="3.5" fill="#fff"/><circle cx="63" cy="38" r="1.8" fill="#0f172a"/>`;
            } else if (d.motif === 'wolf' || d.motif === 'fox') {
                body = `<path d="M24 38 L34 14 L46 32 L56 32 L68 14 L76 38 L70 78 L30 78 Z" fill="${c1}" stroke="#0f172a" stroke-width="2.5"/><path d="M34 44 L50 58 L66 44 L50 72 Z" fill="${c2}"/><circle cx="41" cy="40" r="3" fill="#fff"/><circle cx="59" cy="40" r="3" fill="#fff"/>`;
            } else if (d.motif === 'angel') {
                body = `<path d="M10 40 Q26 18 44 44 L36 64 Q18 56 10 40 Z" fill="${c2}" stroke="#0f172a" stroke-width="2"/><path d="M90 40 Q74 18 56 44 L64 64 Q82 56 90 40 Z" fill="${c2}" stroke="#0f172a" stroke-width="2"/><circle cx="50" cy="34" r="13" fill="${c1}" stroke="#0f172a" stroke-width="2.5"/><path d="M36 48 L64 48 L68 80 L32 80 Z" fill="${c1}" stroke="${c2}" stroke-width="2.5"/><ellipse cx="50" cy="17" rx="12" ry="3.5" fill="none" stroke="#ffd54f" stroke-width="2.5"/>`;
            } else if (d.motif === 'demon') {
                body = `<path d="M10 34 L34 44 L24 62 Z M90 34 L66 44 L76 62 Z" fill="${c2}" stroke="#0f172a" stroke-width="2"/><path d="M34 26 L28 12 L42 22 M66 26 L72 12 L58 22" fill="${c2}"/><circle cx="50" cy="36" r="14" fill="${c1}" stroke="${c2}" stroke-width="2.5"/><path d="M42 35 L48 38 M58 35 L52 38" stroke="#ff4081" stroke-width="3" stroke-linecap="round"/><path d="M34 50 L66 50 L62 82 L38 82 Z" fill="${c1}" stroke="${c2}" stroke-width="2.5"/>`;
            } else if (d.motif === 'knight' || d.motif === 'machine') {
                body = `<path d="M34 22 L50 12 L66 22 L62 44 L38 44 Z" fill="${c1}" stroke="${c2}" stroke-width="2.5"/><path d="M40 32 h20" stroke="${c2}" stroke-width="4" stroke-linecap="round"/><path d="M26 48 L74 48 L68 82 L32 82 Z" fill="${c1}" stroke="${c2}" stroke-width="2.5"/><path d="M14 36 L26 48 L18 70 Z M86 36 L74 48 L82 70 Z" fill="${c2}" opacity="0.85"/>`;
            } else if (d.motif === 'bug') {
                body = `<path d="M50 12 L42 28 L58 28 Z" fill="${c2}" stroke="#0f172a" stroke-width="2"/><ellipse cx="50" cy="54" rx="24" ry="26" fill="${c1}" stroke="#0f172a" stroke-width="2.5"/><circle cx="42" cy="40" r="3.5" fill="#fef08a"/><circle cx="58" cy="40" r="3.5" fill="#fef08a"/>`;
            } else {
                body = `<path d="M10 46 L34 28 L34 62 Z M90 46 L66 28 L66 62 Z" fill="${c2}" stroke="#0f172a" stroke-width="2"/><path d="M34 24 L50 12 L66 24 L62 46 L38 46 Z" fill="${c1}" stroke="#0f172a" stroke-width="2.5"/><circle cx="43" cy="32" r="3" fill="#fef08a"/><circle cx="57" cy="32" r="3" fill="#fef08a"/><path d="M32 48 L68 48 L72 82 L28 82 Z" fill="${c1}" stroke="${c2}" stroke-width="2.5"/>`;
            }
            return `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-[0_3px_8px_rgba(0,0,0,0.75)]">${aura}${body}</svg>`;
        }

        function renderDigimonVisual(species, size) {
            const d = typeof species === 'string' ? getSpecies(species) : (species || getSpecies('agumon'));
            const sizeStyle = size ? `width:${size}px;height:${size}px;` : 'width:100%;height:100%;';
            return `<div class="relative flex items-center justify-center" style="${sizeStyle}">
                <img src="./images/${d.id}.png" alt="${d.name}" class="w-full h-full object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.75)]" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='block';" />
                <div class="w-full h-full" style="display:none;">${getDigimonSVG(d.id)}</div>
            </div>`;
        }

        /* ==========================================================================
           3. 상태 관리 (영구 메타 + 활성 런) & 자동 저장/복구
           ========================================================================== */
        let state = null;
        let activeTab = 'run';
        let prepSelected = ['agumon', 'plotmon'];
        let prepMode = 'classic';
        const ui = { selectedRunMonUid: null };
        let dexFilterTier = 0;
        let dexFilterAttr = 'all';

        let _uidSeq = 0;
        function makeUid() {
            _uidSeq += 1;
            return 'rm_' + Date.now().toString(36) + '_' + _uidSeq + '_' + Math.random().toString(36).slice(2, 7);
        }

        function repairRunPartyUids() {
            if (!state || !state.run || !Array.isArray(state.run.party)) return;
            const seen = new Set();
            let changed = false;
            state.run.party.forEach(m => {
                if (!m) return;
                if (typeof m.uid !== 'string' || !m.uid || seen.has(m.uid)) {
                    m.uid = makeUid();
                    changed = true;
                }
                seen.add(m.uid);
            });
            if (changed) saveGame();
        }

        function ensureSelectedRunMon() {
            if (!state || !state.run || !state.run.party.length) {
                ui.selectedRunMonUid = null;
                return null;
            }
            repairRunPartyUids();
            const found = state.run.party.find(m => m.uid === ui.selectedRunMonUid);
            if (found) return found;
            ui.selectedRunMonUid = state.run.party[0].uid;
            return state.run.party[0];
        }

        function createDefaultState() {
            return {
                meta: {
                    bit: 300,
                    tickets: 3,
                    bestWave: 0,
                    unlockedStarters: [...DEFAULT_STARTERS],
                    dexOwned: [...DEFAULT_STARTERS],
                    starterTalent: {}, // speciesId -> permanent bonus
                    train: { hp: 0, atk: 0, def: 0, spd: 0, cost: 0 },
                    autoAdvance: false
                },
                run: null
            };
        }

        function saveGame() {
            try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { console.error(e); }
        }

        function loadGame() {
            state = createDefaultState();
            try {
                const raw = localStorage.getItem(SAVE_KEY);
                if (!raw) return;
                const parsed = JSON.parse(raw);
                if (!parsed || typeof parsed !== 'object') return;
                if (parsed.meta) {
                    state.meta = Object.assign(state.meta, parsed.meta);
                    state.meta.train = Object.assign({ hp: 0, atk: 0, def: 0, spd: 0, cost: 0 }, parsed.meta.train || {});
                    state.meta.unlockedStarters = Array.isArray(parsed.meta.unlockedStarters) ? parsed.meta.unlockedStarters.filter(id => !!SPECIES_DB[id]) : [...DEFAULT_STARTERS];
                    if (state.meta.unlockedStarters.length === 0) state.meta.unlockedStarters = [...DEFAULT_STARTERS];
                    state.meta.dexOwned = Array.isArray(parsed.meta.dexOwned) ? parsed.meta.dexOwned.filter(id => !!SPECIES_DB[id]) : [...DEFAULT_STARTERS];
                }
                if (parsed.run && Array.isArray(parsed.run.party) && parsed.run.party.length > 0) {
                    parsed.run.party = parsed.run.party.filter(m => m && SPECIES_DB[m.speciesId]);
                    if (parsed.run.party.length > 0) {
                        parsed.run.bag = Object.assign({ heal_disc: 2, full_heal: 0, revive_disc: 1, exp_chip: 1, evo_core: 0, atk_boost: 0, def_boost: 0, spd_boost: 0 }, parsed.run.bag || {});
                        state.run = parsed.run;
                        repairRunPartyUids();
                    }
                }
            } catch (e) {
                console.warn('Save recovery:', e);
                state = createDefaultState();
                saveGame();
            }
        }

        function getMaxCost() { return 10 + (state.meta.train.cost || 0); }

        function calcRunMemberStats(m) {
            const sp = getSpecies(m.speciesId);
            const lv = Math.max(1, Math.min(MAX_LV, Math.floor(m.lv || 1)));
            const lvMult = 1 + (lv - 1) * 0.14;
            const permTalent = (state.meta.starterTalent[m.speciesId] || 0) + (m.talent || 0);
            const tMult = 1 + Math.min(100, permTalent) * 0.01;
            const tr = state.meta.train;
            const rb = state.run ? state.run.buffs : { atkPct: 0, defPct: 0, spdPct: 0 };

            const maxHp = Math.floor((sp.hp * lvMult + tr.hp * 18) * tMult);
            const maxSp = Math.floor(sp.sp + (lv - 1) * 2.5);
            const atk = Math.floor((sp.atk * lvMult + tr.atk * 4) * tMult * (1 + (rb.atkPct || 0) / 100));
            const def = Math.floor((sp.def * lvMult + tr.def * 3) * tMult * (1 + (rb.defPct || 0) / 100));
            const spd = Math.floor((sp.spd * (1 + (lv - 1) * 0.05) + tr.spd * 2) * (1 + (rb.spdPct || 0) / 100));
            const crit = Math.min(50, 6 + Math.floor(permTalent * 0.2));
            return { maxHp, maxSp, atk, def, spd, crit };
        }

        function createRunMember(speciesId, lv) {
            const sp = getSpecies(speciesId);
            const m = {
                uid: makeUid(),
                speciesId: sp.id,
                lv: Math.max(1, Math.min(MAX_LV, lv || 1)),
                exp: 0,
                talent: state.meta.starterTalent[sp.id] || 0,
                hp: 100, sp: 50
            };
            const st = calcRunMemberStats(m);
            m.hp = st.maxHp;
            m.sp = st.maxSp;
            return m;
        }

        /* ==========================================================================
           4. 런 시작 & 웨이브 전투 엔진 (2스킬 전술 전투 + 포획 + 보상 드래프트)
           ========================================================================== */
        let battleTimers = [];
        function getDelay(ms) { return ms; }
        function scheduleBattle(fn, ms) {
            const id = setTimeout(() => {
                battleTimers = battleTimers.filter(t => t !== id);
                fn();
            }, getDelay(ms));
            battleTimers.push(id);
            return id;
        }
        function clearAllBattleTimers() {
            battleTimers.forEach(id => clearTimeout(id));
            battleTimers = [];
        }

        let battle = {
            active: false, busy: false, enemies: [], queue: [], currentUnit: null, selectedEnemyIdx: 0,
            swapTargetSlot: null, swapForced: false
        };
        let draftState = { active: false, cards: [], rerollCost: 50, claimed: false, claimedName: '', subTab: 'reward', selectedItemId: null };

        const RUN_ITEMS = {
            heal_disc:   { id: 'heal_disc',   icon: '💚', name: '회복 디스크',       target: 'single', desc: '선택한 디지몬의 HP/SP를 50% 회복합니다.' },
            full_heal:   { id: 'full_heal',   icon: '💖', name: '전체 회복 디스크',   target: 'all',    desc: '생존한 모든 파티원의 HP/SP를 100% 회복합니다.' },
            revive_disc: { id: 'revive_disc', icon: '✨', name: '부활 디스크',       target: 'dead',   desc: '쓰러진 디지몬을 70% HP로 부활시킵니다.' },
            exp_chip:    { id: 'exp_chip',    icon: '🧿', name: 'EXP 부스터 칩',     target: 'single', desc: '선택한 디지몬의 레벨이 +2 상승합니다.' },
            evo_core:    { id: 'evo_core',    icon: '🧬', name: '진화 코어',         target: 'single', desc: '선택한 디지몬의 레벨 +5 & HP/SP 완전 회복!' },
            atk_boost:   { id: 'atk_boost',   icon: '⚔️', name: '공격 강화 칩',      target: 'single', desc: '선택한 디지몬의 이번 런 재능 +6 (ATK/스탯↑)' },
            def_boost:   { id: 'def_boost',   icon: '🛡️', name: '방어 강화 칩',      target: 'single', desc: '선택한 디지몬의 이번 런 재능 +6 & HP 30% 회복' },
            spd_boost:   { id: 'spd_boost',   icon: '⚡', name: '스피드 강화 칩',    target: 'single', desc: '선택한 디지몬의 이번 런 재능 +6 & SP 100% 회복' }
        };

        function startNewRun() {
            if (prepSelected.length === 0) { showToast('최소 1마리의 스타터를 선택하세요!'); return; }
            const usedCost = prepSelected.reduce((s, id) => s + getSpecies(id).cost, 0);
            if (usedCost > getMaxCost()) { showToast('코스트 한도를 초과했습니다!'); return; }

            const party = prepSelected.map(id => createRunMember(id, 5));
            state.run = {
                mode: prepMode,
                wave: 1,
                runBit: 100,
                earnedMetaBit: 0,
                earnedTickets: 0,
                party, // index 0..2 active, 3..5 bench
                bag: { heal_disc: 2, full_heal: 0, revive_disc: 1, exp_chip: 1, evo_core: 0, atk_boost: 0, def_boost: 0, spd_boost: 0 },
                buffs: { expPct: 0, atkPct: 0, defPct: 0, spdPct: 0, scanBonus: 0, jogressDiscount: 0 }
            };
            ui.selectedRunMonUid = party[0].uid;
            saveGame();
            startWaveBattle();
        }

        function getCurrentBiome(wave) {
            const idx = Math.floor((wave - 1) / 10) % BIOMES.length;
            return BIOMES[idx];
        }

        function startWaveBattle() {
            if (!state.run) return;
            clearAllBattleTimers();
            draftState.active = false;
            document.getElementById('draft-modal').classList.add('hidden');
            document.getElementById('run-end-overlay').classList.add('hidden');
            document.getElementById('combat-swap-modal').classList.add('hidden');
            const w = state.run.wave;
            const biome = getCurrentBiome(w);
            const isBoss = w % 10 === 0;
            const isFinalBoss = state.run.mode === 'classic' && w === 100;

            let enemyIds = [];
            if (isFinalBoss) {
                enemyIds = ['omegamon_zwart_d', 'zeedmillenniummon', 'apocalymon'];
            } else if (isBoss) {
                const bId = biome.bosses[Math.floor(Math.random() * biome.bosses.length)];
                const m1 = biome.pool[Math.floor(Math.random() * biome.pool.length)];
                enemyIds = w >= 20 ? [m1, bId, m1] : [bId, m1];
            } else {
                const count = w <= 2 ? 2 : 3;
                for (let i = 0; i < count; i++) {
                    enemyIds.push(biome.pool[Math.floor(Math.random() * biome.pool.length)]);
                }
            }

            const enemyLv = Math.min(MAX_LV, Math.floor(3 + w * 0.95));
            battle.enemies = enemyIds.map((sid, idx) => {
                const sp = getSpecies(sid);
                const lvScale = 1 + (enemyLv - 1) * 0.125;
                const bossMult = (isBoss && idx === Math.floor(enemyIds.length / 2)) ? 1.55 : 1.0;
                const maxHp = Math.floor(sp.hp * lvScale * bossMult * 0.78);
                return {
                    side: 'enemy', idx, uid: 'e_' + idx, speciesId: sp.id, name: sp.name, attr: sp.attr,
                    lv: enemyLv, maxHp, hp: maxHp, maxSp: sp.sp, sp: sp.sp,
                    atk: Math.floor(sp.atk * lvScale * (bossMult > 1 ? 1.15 : 0.88)),
                    def: Math.floor(sp.def * lvScale * 0.8),
                    spd: Math.floor(sp.spd * (1 + (enemyLv - 1) * 0.04)),
                    isBoss: bossMult > 1, guard: false, alive: true
                };
            });
            // 전체 파티(출격+벤치) 스탯 동기화: 체력(HP)은 유지하고 SP는 전투 시작마다 100% 회복
            state.run.party.forEach(m => {
                const st = calcRunMemberStats(m);
                m.hp = Math.min(st.maxHp, Math.max(0, m.hp));
                m.sp = st.maxSp;
            });

            battle.active = true;
            battle.busy = true;
            battle.currentUnit = null;
            battle.selectedEnemyIdx = getRightmostAliveEnemyIdx();
            saveGame();

            document.getElementById('view-run-prep').classList.add('hidden');
            document.getElementById('view-combat').classList.remove('hidden');
            document.getElementById('view-combat').classList.add('flex');
            document.getElementById('arena-boss-tag').textContent = isFinalBoss ? '🔥 FINAL BOSS' : isBoss ? '⚠️ BOSS WAVE' : 'VS';
            document.getElementById('arena-boss-tag').className = isBoss ? 'text-[10px] font-cyber font-black text-rose-400 animate-pulse' : 'text-[10px] font-cyber font-black text-cyan-400/80';

            buildTurnQueue();
            setBattleLog(`Wave ${w} [${biome.name}] ${isBoss ? '보스전 시작!' : '전투 시작!'}`);
            renderCombatUI();
            scheduleBattle(nextTurn, 320);
        }

        function getActiveAllies() {
            if (!state.run) return [];
            return state.run.party.slice(0, 3).map((m, idx) => {
                const st = calcRunMemberStats(m);
                const sp = getSpecies(m.speciesId);
                return {
                    side: 'ally', idx, ref: m, uid: m.uid, speciesId: m.speciesId, name: sp.name, attr: sp.attr,
                    lv: m.lv, maxHp: st.maxHp, hp: m.hp, maxSp: st.maxSp, sp: m.sp,
                    atk: st.atk, def: st.def, spd: st.spd, crit: st.crit, guard: !!m._guard, alive: m.hp > 0
                };
            });
        }

        function buildTurnQueue() {
            const units = [...getActiveAllies(), ...battle.enemies].filter(u => u.alive);
            units.sort((a, b) => (b.spd + Math.random() * 2) - (a.spd + Math.random() * 2));
            battle.queue = units.map(u => u.uid);
        }

        function findUnitByUid(uid) {
            const a = getActiveAllies().find(x => x.uid === uid);
            if (a) return a;
            return battle.enemies.find(x => x.uid === uid) || null;
        }

        function getRightmostAliveEnemyIdx() {
            for (let i = battle.enemies.length - 1; i >= 0; i--) {
                if (battle.enemies[i] && battle.enemies[i].alive) return i;
            }
            return 0;
        }

        function ensureValidEnemyTarget() {
            if (!battle.enemies || battle.enemies.length === 0) {
                battle.selectedEnemyIdx = 0;
                return null;
            }
            const cur = battle.enemies[battle.selectedEnemyIdx];
            if (cur && cur.alive) return cur;
            const rightIdx = getRightmostAliveEnemyIdx();
            battle.selectedEnemyIdx = rightIdx;
            const next = battle.enemies[rightIdx];
            return next && next.alive ? next : null;
        }

        function nextTurn() {
            if (!battle.active || !state.run) return;
            const allies = getActiveAllies();
            if (battle.enemies.every(e => !e.alive)) { handleWaveVictory(); return; }

            // 출격 슬롯(0~2) 중 1마리라도 쓰러졌고, 벤치(3~5)에 살아있는 디지몬이 있으면 즉시 교체/투입!
            const deadActiveIdx = state.run.party.slice(0, 3).findIndex(m => m.hp <= 0);
            const aliveBenchIndices = [];
            for (let i = 3; i < state.run.party.length; i++) {
                if (state.run.party[i] && state.run.party[i].hp > 0) aliveBenchIndices.push(i);
            }

            if (deadActiveIdx >= 0 && aliveBenchIndices.length > 0) {
                // 살아있는 벤치 멤버가 1마리뿐이면 지체 없이 자동 투입
                if (aliveBenchIndices.length === 1) {
                    const benchIdx = aliveBenchIndices[0];
                    const fallenName = getSpecies(state.run.party[deadActiveIdx].speciesId).name;
                    const tmp = state.run.party[deadActiveIdx];
                    state.run.party[deadActiveIdx] = state.run.party[benchIdx];
                    state.run.party[benchIdx] = tmp;
                    const newName = getSpecies(state.run.party[deadActiveIdx].speciesId).name;
                    saveGame();
                    showToast(`🔄 ${fallenName} 전투불능! ${newName} 긴급 투입!`);
                    setBattleLog(`<span class="text-emerald-300 font-bold">🔄 ${newName}</span>이(가) 빈 자리에 긴급 투입되었습니다!`);
                    buildTurnQueue();
                    renderCombatUI();
                    scheduleBattle(nextTurn, 380);
                    return;
                } else {
                    // 수동 모드 + 벤치 생존자 2마리 이상 -> 플레이어가 직접 교체할 디지몬 선택
                    battle.busy = true;
                    openCombatSwapModal(deadActiveIdx, true);
                    return;
                }
            }

            if (allies.every(a => !a.alive)) {
                handleRunDefeat();
                return;
            }

            while (battle.queue.length > 0) {
                const u = findUnitByUid(battle.queue[0]);
                if (u && u.alive) break;
                battle.queue.shift();
            }
            if (battle.queue.length === 0) buildTurnQueue();
            const uid = battle.queue.shift();
            const unit = findUnitByUid(uid);
            if (!unit || !unit.alive) { scheduleBattle(nextTurn, 100); return; }

            battle.currentUnit = unit;
            if (unit.side === 'ally') unit.ref._guard = false;
            else unit.guard = false;

            const lockedTarget = ensureValidEnemyTarget();
            // 버튼 활성화 상태가 즉시 반영되도록 renderCombatUI() 전에 busy 상태를 확정
            battle.busy = (unit.side === 'enemy');

            renderCombatUI();

            if (unit.side === 'enemy') {
                scheduleBattle(runEnemyAI, 340);
            } else {
                const targetHint = lockedTarget ? ` <span class="text-[#ffd54f]">(🎯 ${lockedTarget.name})</span>` : '';
                setBattleLog(`<span class="text-[#00e5ff] font-bold">${unit.name}</span>의 턴${targetHint} · 바로 행동하세요.`);
            }
        }

        function runEnemyAI() {
            if (!battle.active || !battle.currentUnit || battle.currentUnit.side !== 'enemy') return;
            const u = battle.currentUnit;
            const sp = getSpecies(u.speciesId);
            const canS1 = u.sp >= sp.skill.sp;
            const canS2 = sp.skill2 && u.sp >= sp.skill2.sp;
            if ((canS1 || canS2) && Math.random() < 0.45) {
                if (canS1 && canS2) executeAction(u, Math.random() < 0.5 ? 'skill1' : 'skill2');
                else executeAction(u, canS1 ? 'skill1' : 'skill2');
            } else {
                executeAction(u, 'attack');
            }
        }

        function playerAction(type) {
            if (!battle.active || battle.busy || !battle.currentUnit || battle.currentUnit.side !== 'ally') return;
            const u = battle.currentUnit;
            const sp = getSpecies(u.speciesId);
            if (type === 'skill1' && u.sp < sp.skill.sp) { showToast('SP가 부족합니다!'); return; }
            if (type === 'skill2' && (!sp.skill2 || u.sp < sp.skill2.sp)) { showToast('SP가 부족합니다!'); return; }
            ensureValidEnemyTarget();
            battle.busy = true;
            executeAction(u, type);
        }

        function getCaptureChance(enemy) {
            if (!enemy || !enemy.alive) return 0;
            const hpRatio = enemy.hp / enemy.maxHp;
            const base = enemy.isBoss ? 15 : 35;
            const bonus = (state.run && state.run.buffs.scanBonus) || 0;
            return Math.min(95, Math.floor(base + (1 - hpRatio) * 55 + bonus));
        }

        function executeAction(actor, type) {
            const sp = getSpecies(actor.speciesId);
            const actorElId = `${actor.side}-card-${actor.idx}`;
            const isSkill = type === 'skill1' || type === 'skill2';
            const usedSkill = type === 'skill2' ? (sp.skill2 || sp.skill) : sp.skill;

            if (type === 'capture' && actor.side === 'ally') {
                const target = ensureValidEnemyTarget();
                if (!target || !target.alive) { battle.busy = false; renderCombatUI(); return; }
                const chance = getCaptureChance(target);
                const roll = Math.random() * 100;
                triggerAnim(actorElId, 'anim-dash-up');

                scheduleBattle(() => {
                    if (roll < chance) {
                        target.hp = 0;
                        target.alive = false;
                        ensureValidEnemyTarget();
                        // 영구 해금 + 도감 등록
                        if (!state.meta.dexOwned.includes(target.speciesId)) state.meta.dexOwned.push(target.speciesId);
                        if (!state.meta.unlockedStarters.includes(target.speciesId) && STARTER_CANDIDATES.includes(target.speciesId)) {
                            state.meta.unlockedStarters.push(target.speciesId);
                        }
                        state.meta.starterTalent[target.speciesId] = Math.min(100, (state.meta.starterTalent[target.speciesId] || 0) + 3);

                        // 현재 런 파티에 합류 (최대 6마리)
                        if (state.run.party.length < 6) {
                            const rec = createRunMember(target.speciesId, target.lv);
                            state.run.party.push(rec);
                            spawnFloat(`enemy-card-${target.idx}`, '📡 영입 성공!', 'text-[#00e5ff] text-sm');
                            setBattleLog(`<span class="text-[#00e5ff] font-black">📡 ${target.name} 포획 성공!</span> 파티에 합류했습니다!`);
                        } else {
                            state.run.runBit += 80;
                            spawnFloat(`enemy-card-${target.idx}`, '📡 데이터 흡수 +🪙80', 'text-[#ffd54f]');
                            setBattleLog(`파티가 가득 차 <span class="text-[#ffd54f] font-bold">${target.name}</span>의 데이터를 흡수했습니다 (+🪙80, 도감/재능 등록)`);
                        }
                        saveGame();
                    } else {
                        spawnFloat(`enemy-card-${target.idx}`, `포획 실패 (${chance}%)`, 'text-slate-400');
                        setBattleLog(`${target.name} 스캔/포획에 실패했습니다! HP를 더 낮춰보세요.`);
                    }
                    renderCombatUI();
                    scheduleBattle(nextTurn, 480);
                }, 180);
                return;
            }

            if (type === 'guard') {
                if (actor.side === 'ally') {
                    actor.ref._guard = true;
                    actor.ref.sp = Math.min(actor.maxSp, actor.ref.sp + 28);
                } else {
                    actor.guard = true;
                    actor.sp = Math.min(actor.maxSp, actor.sp + 28);
                }
                spawnFloat(actorElId, '🛡️ 방어 · SP+28', 'text-sky-300');
                setBattleLog(`<span class="text-sky-300 font-bold">${actor.name}</span>의 방어 태세! (피해 50%↓, SP +28)`);
                renderCombatUI();
                scheduleBattle(nextTurn, 420);
                return;
            }

            if (isSkill && usedSkill.type === 'heal') {
                if (actor.side === 'ally') actor.ref.sp = Math.max(0, actor.ref.sp - usedSkill.sp);
                else actor.sp = Math.max(0, actor.sp - usedSkill.sp);
                const team = actor.side === 'ally' ? getActiveAllies() : battle.enemies;
                team.forEach(m => {
                    if (!m.alive) return;
                    const amt = Math.floor(m.maxHp * usedSkill.mult);
                    if (m.side === 'ally') m.ref.hp = Math.min(m.maxHp, m.ref.hp + amt);
                    else m.hp = Math.min(m.maxHp, m.hp + amt);
                    triggerAnim(`${m.side}-card-${m.idx}`, 'anim-heal');
                    spawnFloat(`${m.side}-card-${m.idx}`, `+${amt}`, 'text-emerald-400');
                });
                setBattleLog(`<span class="text-emerald-300 font-bold">${actor.name}</span>의 ${usedSkill.name}! 아군 체력 회복!`);
                renderCombatUI();
                scheduleBattle(nextTurn, 480);
                return;
            }

            if (actor.side === 'ally') {
                actor.ref.sp = isSkill ? Math.max(0, actor.ref.sp - usedSkill.sp) : Math.min(actor.maxSp, actor.ref.sp + 14);
            } else {
                actor.sp = isSkill ? Math.max(0, actor.sp - usedSkill.sp) : Math.min(actor.maxSp, actor.sp + 14);
            }

            const oppTeam = actor.side === 'ally' ? battle.enemies : getActiveAllies();
            const aliveOpps = oppTeam.filter(o => o.alive);
            if (aliveOpps.length === 0) { scheduleBattle(nextTurn, 100); return; }

            let targets = [];
            if (isSkill && usedSkill.type === 'aoe') targets = aliveOpps;
            else if (actor.side === 'ally') {
                const picked = ensureValidEnemyTarget();
                targets = [picked && picked.alive ? picked : aliveOpps[aliveOpps.length - 1]];
            } else {
                targets = [aliveOpps[Math.floor(Math.random() * aliveOpps.length)]];
            }

            triggerAnim(actorElId, actor.side === 'ally' ? 'anim-dash-up' : 'anim-dash-down');

            scheduleBattle(() => {
                if (!battle.active) return;
                const mult = isSkill ? usedSkill.mult : 1.0;
                const defFactor = (isSkill && usedSkill.type === 'pierce') ? 0.15 : 0.5;
                let totalDmg = 0;

                targets.forEach(t => {
                    const attrMod = getAttrMult(actor.attr, t.attr);
                    const baseDmg = Math.max(2, actor.atk * mult - t.def * defFactor);
                    const isCrit = Math.random() * 100 < (actor.crit || 6);
                    let dmg = Math.max(1, Math.floor(baseDmg * attrMod.mult * (0.92 + Math.random() * 0.16) * (isCrit ? 1.5 : 1.0)));
                    if (t.guard) dmg = Math.max(1, Math.floor(dmg * 0.5));

                    if (t.side === 'ally') t.ref.hp = Math.max(0, t.ref.hp - dmg);
                    else { t.hp = Math.max(0, t.hp - dmg); if (t.hp <= 0) t.alive = false; }
                    totalDmg += dmg;

                    const tElId = `${t.side}-card-${t.idx}`;
                    triggerAnim(tElId, 'anim-hit');
                    const prefix = isCrit ? 'CRIT! ' : (isSkill && usedSkill.type === 'pierce') ? '관통! ' : '';
                    const tagTxt = attrMod.tag === 'WEAK' ? `${prefix}WEAK! -${dmg}` : attrMod.tag === 'RESIST' ? `${prefix}RESIST -${dmg}` : `${prefix}-${dmg}`;
                    const colorCls = isCrit ? 'text-[#ffd54f] text-sm' : attrMod.tag === 'WEAK' ? 'text-amber-300 text-sm' : 'text-rose-400 text-xs';
                    spawnFloat(tElId, tagTxt, colorCls);
                });

                let drainTxt = '';
                if (isSkill && usedSkill.type === 'drain' && totalDmg > 0) {
                    const healAmt = Math.max(1, Math.floor(totalDmg * 0.45));
                    if (actor.side === 'ally') actor.ref.hp = Math.min(actor.maxHp, actor.ref.hp + healAmt);
                    else actor.hp = Math.min(actor.maxHp, actor.hp + healAmt);
                    triggerAnim(actorElId, 'anim-heal');
                    spawnFloat(actorElId, `+${healAmt}`, 'text-emerald-400');
                    drainTxt = ` <span class="text-emerald-300">(HP +${healAmt} 흡수)</span>`;
                }

                setBattleLog(isSkill
                    ? `<span class="${type === 'skill2' ? 'text-amber-300' : 'text-[#00e5ff]'} font-bold">${actor.name}</span>의 ${type === 'skill2' ? '🔥' : '✨'}${usedSkill.name}! 총 ${totalDmg} 피해!${drainTxt}`
                    : `${actor.name}의 공격! ${targets[0].name}에게 ${totalDmg} 피해!`);
                ensureValidEnemyTarget();
                renderCombatUI();
                scheduleBattle(nextTurn, 440);
            }, 170);
        }

        function handleWaveVictory() {
            clearAllBattleTimers();
            battle.active = false;
            battle.busy = false;

            const w = state.run.wave;
            const isBoss = w % 10 === 0;
            const runBitGain = Math.floor(45 + w * 14 * (isBoss ? 2.2 : 1));
            const metaBitGain = Math.floor(20 + w * 8 * (isBoss ? 2.5 : 1));
            const ticketGain = isBoss ? (w >= 50 ? 2 : 1) : 0;

            state.run.runBit += runBitGain;
            state.run.earnedMetaBit += metaBitGain;
            state.run.earnedTickets += ticketGain;
            state.meta.bit += metaBitGain;
            state.meta.tickets += ticketGain;
            if (w > state.meta.bestWave) state.meta.bestWave = w;

            // 파티 전체 경험치 분배 (EXP 부적 적용)
            const expBase = Math.floor((36 + w * 18) * (isBoss ? 1.8 : 1) * (1 + (state.run.buffs.expPct || 0) / 100));
            state.run.party.forEach(m => {
                if (m.lv >= MAX_LV) return;
                m.exp = (m.exp || 0) + expBase;
                while (m.lv < MAX_LV && m.exp >= getExpToNext(m.lv)) {
                    m.exp -= getExpToNext(m.lv);
                    m.lv++;
                    const st = calcRunMemberStats(m);
                    if (m.hp > 0) m.hp = Math.min(st.maxHp, m.hp + Math.floor(st.maxHp * 0.2));
                }
            });

            saveGame();
            renderHeader();

            // 클래식 100웨이브 클리어
            if (state.run.mode === 'classic' && w >= 100) {
                state.meta.tickets += 5;
                state.meta.bit += 3000;
                saveGame();
                document.getElementById('run-end-title').textContent = '🏆 CLASSIC CLEAR!';
                document.getElementById('run-end-title').className = 'text-2xl font-black font-cyber text-[#ffd54f] mb-1';
                document.getElementById('run-end-summary').innerHTML = `100웨이브 최종 보스를 격파했습니다!<br>총 획득 메타 Bit: 🪙${state.run.earnedMetaBit + 3000} · 디지타마 티켓: 🎟️${state.run.earnedTickets + 5}`;
                document.getElementById('run-end-overlay').classList.remove('hidden');
                return;
            }

            openRewardDraft(w, isBoss, runBitGain, metaBitGain, ticketGain);
        }

        function handleRunDefeat() {
            clearAllBattleTimers();
            battle.active = false;
            battle.busy = false;
            saveGame();
            document.getElementById('run-end-title').textContent = '💀 RUN OVER';
            document.getElementById('run-end-title').className = 'text-2xl font-black font-cyber text-rose-400 mb-1';
            document.getElementById('run-end-summary').innerHTML = `도달 웨이브: <span class="text-[#00e5ff] font-black">Wave ${state.run.wave}</span><br>획득한 메타 Bit(🪙${state.run.earnedMetaBit})와 티켓(🎟️${state.run.earnedTickets}),<br>포획한 도감 데이터는 영구 보존됩니다.`;
            document.getElementById('run-end-overlay').classList.remove('hidden');
        }

        function finishAndExitRun() {
            clearAllBattleTimers();
            document.getElementById('combat-swap-modal').classList.add('hidden');
            state.run = null;
            saveGame();
            document.getElementById('view-combat').classList.add('hidden');
            document.getElementById('view-combat').classList.remove('flex');
            document.getElementById('view-run-prep').classList.remove('hidden');
            renderAll();
        }

        function openCombatSwapModal(forceSlotIdx, isForced) {
            if (!battle.active || !state.run) return;
            const aliveBench = [];
            for (let i = 3; i < state.run.party.length; i++) {
                if (state.run.party[i] && state.run.party[i].hp > 0) aliveBench.push({ idx: i, mon: state.run.party[i] });
            }
            if (aliveBench.length === 0) {
                showToast('교체 투입할 수 있는 생존 벤치 디지몬이 없습니다!');
                return;
            }

            let targetSlot = forceSlotIdx;
            if (targetSlot === null || targetSlot === undefined) {
                // 수동 교체: 현재 행동 중인 아군 턴일 때만 가능
                if (battle.busy || !battle.currentUnit || battle.currentUnit.side !== 'ally') {
                    showToast('내 턴일 때만 파티 교체가 가능합니다!');
                    return;
                }
                targetSlot = battle.currentUnit.idx;
            }

            battle.swapTargetSlot = targetSlot;
            battle.swapForced = !!isForced;

            const outMon = state.run.party[targetSlot];
            const outName = outMon ? getSpecies(outMon.speciesId).name : `슬롯 ${targetSlot + 1}`;

            document.getElementById('swap-modal-title').textContent = isForced
                ? `⚠️ ${outName} 전투불능! 긴급 교체`
                : `🔄 ${outName} ↔ 벤치 교체`;
            document.getElementById('swap-modal-desc').textContent = isForced
                ? '빈 출격 자리에 투입할 벤치 디지몬을 선택하세요. (턴 소모 없음)'
                : `${outName}을(를) 벤치로 내리고 투입할 디지몬을 선택하세요. (이번 턴 소모)`;
            document.getElementById('swap-modal-close').classList.toggle('hidden', !!isForced);

            document.getElementById('swap-modal-list').innerHTML = aliveBench.map(({ idx, mon }) => {
                const sp = getSpecies(mon.speciesId);
                const st = calcRunMemberStats(mon);
                const a = ATTR_INFO[sp.attr];
                const hpPct = Math.max(0, Math.min(100, Math.floor((mon.hp / st.maxHp) * 100)));
                return `<button onclick="confirmCombatSwap(${idx})" class="cyber-btn w-full flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950 border border-emerald-500/40 hover:border-cyan-400 text-left">
                    <div class="w-11 h-11 shrink-0">${renderDigimonVisual(mon.speciesId)}</div>
                    <div class="min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-1">
                            <span class="text-xs font-black text-white truncate">${a.icon} ${sp.name}</span>
                            <span class="text-[10px] font-bold text-[#ffd54f] shrink-0">Lv.${mon.lv}</span>
                        </div>
                        <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1"><div class="h-full bg-emerald-500" style="width:${hpPct}%"></div></div>
                        <div class="text-[9px] text-slate-300 mt-0.5">HP ${mon.hp}/${st.maxHp} · SP ${mon.sp}/${st.maxSp} · ATK ${st.atk}</div>
                    </div>
                    <span class="px-2 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-black shrink-0">투입</span>
                </button>`;
            }).join('');

            document.getElementById('combat-swap-modal').classList.remove('hidden');
        }

        function closeCombatSwapModal() {
            if (battle.swapForced) return;
            document.getElementById('combat-swap-modal').classList.add('hidden');
            battle.swapTargetSlot = null;
        }

        function confirmCombatSwap(benchIdx) {
            if (!state.run || battle.swapTargetSlot === null) return;
            const activeIdx = battle.swapTargetSlot;
            const isForced = battle.swapForced;
            const outName = getSpecies(state.run.party[activeIdx].speciesId).name;
            const tmp = state.run.party[activeIdx];
            state.run.party[activeIdx] = state.run.party[benchIdx];
            state.run.party[benchIdx] = tmp;

            const inMon = state.run.party[activeIdx];
            const inName = getSpecies(inMon.speciesId).name;

            document.getElementById('combat-swap-modal').classList.add('hidden');
            battle.swapTargetSlot = null;
            battle.swapForced = false;
            battle.busy = true;

            saveGame();
            buildTurnQueue();
            renderCombatUI();
            triggerAnim(`ally-card-${activeIdx}`, 'anim-heal');
            spawnFloat(`ally-card-${activeIdx}`, '🔄 교체 투입!', 'text-emerald-300 text-xs');
            setBattleLog(isForced
                ? `<span class="text-emerald-300 font-bold">🔄 ${inName}</span>이(가) ${outName} 대신 긴급 투입되었습니다!`
                : `<span class="text-emerald-300 font-bold">🔄 ${outName} ⇄ ${inName}</span> 파티 교체 완료!`);
            scheduleBattle(nextTurn, 420);
        }

        function confirmAbandonRun() {
            showModal('⚠️ 런 포기', '현재 진행 중인 런을 종료하고 스타터 선택 화면으로 돌아가시겠습니까? (획득한 메타 Bit와 도감은 유지됩니다)', finishAndExitRun, false);
        }

        /* ==========================================================================
           5. 웨이브 후 3택 1 보상 드래프트 & 전투 종료 정비 (Intermission)
           ========================================================================== */
        const DRAFT_POOL = [
            { id: 'bag_heal2', rarity: '일반', color: 'border-emerald-400/60 text-emerald-300', icon: '💚', name: '회복 디스크 x2 (가방)', desc: '런 가방에 회복 디스크 2개를 추가합니다.', apply: () => { state.run.bag.heal_disc = (state.run.bag.heal_disc || 0) + 2; } },
            { id: 'bag_full', rarity: '레어', color: 'border-emerald-400 text-emerald-200', icon: '💖', name: '전체 회복 디스크 x1 (가방)', desc: '런 가방에 파티 전원 100% 회복 디스크를 추가합니다.', apply: () => { state.run.bag.full_heal = (state.run.bag.full_heal || 0) + 1; } },
            { id: 'bag_revive', rarity: '레어', color: 'border-amber-400/60 text-amber-300', icon: '✨', name: '부활 디스크 x1 (가방)', desc: '런 가방에 부활 디스크 1개를 추가합니다.', apply: () => { state.run.bag.revive_disc = (state.run.bag.revive_disc || 0) + 1; } },
            { id: 'bag_exp', rarity: '레어', color: 'border-sky-400/60 text-sky-300', icon: '🧿', name: 'EXP 부스터 칩 x2 (가방)', desc: '선택한 디지몬 Lv+2 아이템 2개를 가방에 추가합니다.', apply: () => { state.run.bag.exp_chip = (state.run.bag.exp_chip || 0) + 2; } },
            { id: 'bag_evo_core', rarity: '에픽', color: 'border-amber-400 text-[#ffd54f]', icon: '🧬', name: '진화 코어 x1 (가방)', desc: '원하는 디지몬 Lv+5 & 완치! 진화 조건을 단숨에 돌파하세요.', apply: () => { state.run.bag.evo_core = (state.run.bag.evo_core || 0) + 1; } },
            { id: 'exp_charm', rarity: '레어', color: 'border-sky-400/60 text-sky-300', icon: '📈', name: '경험치 부적 (+25%)', desc: '이번 런 동안 획득 EXP가 영구 +25% 증가합니다.', apply: () => { state.run.buffs.expPct += 25; } },
            { id: 'atk_chip', rarity: '레어', color: 'border-rose-400/60 text-rose-300', icon: '⚔️', name: '공격 칩셋 (+12%)', desc: '이번 런 동안 파티 전체 ATK +12% & 공격 강화 칩 +1.', apply: () => { state.run.buffs.atkPct += 12; state.run.bag.atk_boost = (state.run.bag.atk_boost || 0) + 1; } },
            { id: 'def_chip', rarity: '일반', color: 'border-cyan-400/60 text-cyan-300', icon: '🛡️', name: '방어 칩셋 (+12%)', desc: '이번 런 동안 파티 전체 DEF +12% & 방어 강화 칩 +1.', apply: () => { state.run.buffs.defPct += 12; state.run.bag.def_boost = (state.run.bag.def_boost || 0) + 1; } },
            { id: 'spd_chip', rarity: '일반', color: 'border-purple-400/60 text-purple-300', icon: '⚡', name: '스피드 칩셋 (+10%)', desc: '이번 런 동안 파티 전체 SPD +10% & 스피드 강화 칩 +1.', apply: () => { state.run.buffs.spdPct += 10; state.run.bag.spd_boost = (state.run.bag.spd_boost || 0) + 1; } },
            { id: 'scanner', rarity: '에픽', color: 'border-purple-400 text-[#b388ff]', icon: '📡', name: '디지털 스캐너 (+15%)', desc: '이번 런 동안 적 포획/스캔 성공률 +15%.', apply: () => { state.run.buffs.scanBonus += 15; } },
            { id: 'jogress_data', rarity: '전설', color: 'border-[#ffd54f] text-[#ffd54f]', icon: '💠', name: '조그레스 데이터', desc: '조그레스 진화 필요 레벨 -5 & 파티 전체 ATK +15%!', apply: () => { state.run.buffs.jogressDiscount += 5; state.run.buffs.atkPct += 15; } },
            { id: 'ticket_drop', rarity: '전설', color: 'border-[#b388ff] text-[#b388ff]', icon: '🎟️', name: '디지타마 티켓 +1', desc: '디지랩에서 영구 스타터를 뽑는 티켓 1장을 즉시 획득합니다.', apply: () => { state.meta.tickets += 1; state.run.earnedTickets += 1; } },
            { id: 'bit_pouch', rarity: '일반', color: 'border-amber-400/50 text-amber-200', icon: '🪙', name: '메타 Bit 주머니 (+180)', desc: '영구 메타 Bit 180을 즉시 획득합니다.', apply: () => { state.meta.bit += 180; state.run.earnedMetaBit += 180; } }
        ];

        function hasAnyEvolutionOrJogress() {
            if (!state.run) return false;
            if (getAvailableJogresses().length > 0) return true;
            return state.run.party.some(m => getSpecies(m.speciesId).evos.some(e => m.lv >= e.reqLv));
        }

        function getTotalBagCount() {
            if (!state.run || !state.run.bag) return 0;
            return Object.values(state.run.bag).reduce((s, n) => s + (Number(n) || 0), 0);
        }

        function rollDraftCards() {
            const shuffled = [...DRAFT_POOL].sort(() => Math.random() - 0.5);
            return shuffled.slice(0, 3);
        }

        function openRewardDraft(wave, isBoss, rBit, mBit, tickets) {
            draftState = {
                active: true,
                cards: rollDraftCards(),
                rerollCost: 40 + wave * 5,
                claimed: false,
                claimedName: '',
                subTab: 'reward',
                selectedItemId: null
            };
            document.getElementById('draft-title').textContent = `WAVE ${wave} CLEAR!${isBoss ? ' (BOSS)' : ''}`;
            document.getElementById('draft-subtitle').textContent = `획득: 런 🪙+${rBit} · 메타 🪙+${mBit}${tickets ? ` · 🎟️+${tickets}` : ''}`;
            renderDraftModal();
            document.getElementById('draft-modal').classList.remove('hidden');
        }

        function switchIntermissionTab(tab) {
            draftState.subTab = tab;
            renderDraftModal();
        }

        function renderDraftModal() {
            if (!state.run) return;
            document.getElementById('draft-run-bit').textContent = state.run.runBit.toLocaleString();
            document.getElementById('intermission-bag-cnt').textContent = getTotalBagCount();

            const hasEvo = hasAnyEvolutionOrJogress();
            document.getElementById('intermission-evo-badge').classList.toggle('hidden', !hasEvo);

            // 서브탭 스타일 및 패널 전환
            ['reward', 'party', 'bag'].forEach(t => {
                const btn = document.getElementById('itab-' + t);
                const pane = document.getElementById('intermission-pane-' + t);
                const isAct = draftState.subTab === t;
                btn.className = isAct
                    ? 'cyber-btn relative py-1.5 px-1 rounded-xl border border-cyan-400 bg-cyan-500/20 text-[#00e5ff] text-[11px] font-black flex items-center justify-center gap-1'
                    : 'cyber-btn relative py-1.5 px-1 rounded-xl border border-slate-700 bg-slate-900 text-slate-400 text-[11px] font-bold flex items-center justify-center gap-1';
                pane.classList.toggle('hidden', !isAct);
            });

            // 자동출격 토글 & 다음 웨이브 버튼
            const autoOn = !!state.meta.autoAdvance;
            document.getElementById('auto-advance-dot').textContent = autoOn ? '☑️' : '⬜';
            document.getElementById('btn-auto-advance').className = autoOn
                ? 'cyber-btn px-2.5 py-2 rounded-xl border border-cyan-400/70 bg-cyan-500/20 text-cyan-200 text-[10px] font-bold shrink-0 flex items-center gap-1'
                : 'cyber-btn px-2.5 py-2 rounded-xl border border-slate-700 bg-slate-900 text-slate-400 text-[10px] font-bold shrink-0 flex items-center gap-1';
            document.getElementById('btn-next-wave').textContent = `▶ Wave ${state.run.wave + 1} 출격`;

            if (draftState.subTab === 'reward') renderIntermissionReward(hasEvo);
            else if (draftState.subTab === 'party') renderIntermissionParty();
            else if (draftState.subTab === 'bag') renderIntermissionBag();
        }

        function renderIntermissionReward(hasEvo) {
            const claimedBanner = document.getElementById('draft-claimed-banner');
            const cardsEl = document.getElementById('draft-cards');
            const rerollBtn = document.getElementById('btn-draft-reroll');

            if (draftState.claimed) {
                claimedBanner.classList.remove('hidden');
                document.getElementById('draft-claimed-desc').textContent = `[${draftState.claimedName}] 수령 완료 · 파티 정비 후 출격하세요.`;
                cardsEl.innerHTML = '';
                rerollBtn.classList.add('hidden');
            } else {
                claimedBanner.classList.add('hidden');
                rerollBtn.classList.remove('hidden');
                document.getElementById('draft-reroll-cost').textContent = draftState.rerollCost;
                rerollBtn.disabled = state.run.runBit < draftState.rerollCost;
                cardsEl.innerHTML = draftState.cards.map((c, idx) => `
                    <button onclick="pickDraftCard(${idx})" class="cyber-btn w-full text-left p-2.5 rounded-xl bg-slate-950/90 border ${c.color} hover:bg-slate-800/90 flex items-center gap-2.5">
                        <div class="text-2xl shrink-0">${c.icon}</div>
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-1.5">
                                <span class="text-[9px] font-black px-1.5 py-0.5 rounded bg-slate-800">${c.rarity}</span>
                                <span class="text-xs font-black text-white truncate">${c.name}</span>
                            </div>
                            <div class="text-[10px] text-slate-300 mt-0.5">${c.desc}</div>
                        </div>
                    </button>
                `).join('');
            }

            // 파티 상태 요약 스트립
            document.getElementById('intermission-evo-hint').classList.toggle('hidden', !hasEvo);
            document.getElementById('intermission-party-strip').innerHTML = state.run.party.map((m, i) => {
                const sp = getSpecies(m.speciesId);
                const st = calcRunMemberStats(m);
                const canEvo = sp.evos.some(e => m.lv >= e.reqLv);
                const hpPct = Math.max(0, Math.min(100, Math.floor((m.hp / st.maxHp) * 100)));
                return `<div data-uid="${m.uid}" onclick="selectRunMon(this.dataset.uid, true)" class="relative rounded-lg p-1.5 bg-slate-900 border ${canEvo ? 'border-amber-400' : 'border-slate-800'} cursor-pointer">
                    ${canEvo ? '<span class="absolute -top-1 -right-1 px-1 rounded bg-amber-400 text-slate-950 text-[8px] font-black">EVO</span>' : ''}
                    <div class="flex items-center gap-1">
                        <div class="w-7 h-7 shrink-0">${renderDigimonVisual(m.speciesId)}</div>
                        <div class="min-w-0 flex-1">
                            <div class="text-[9px] font-bold text-white truncate">${sp.name}</div>
                            <div class="text-[8px] text-[#ffd54f]">Lv.${m.lv} ${i < 3 ? '출격' : '벤치'}</div>
                        </div>
                    </div>
                    <div class="w-full h-1 bg-slate-800 rounded-full overflow-hidden mt-1"><div class="h-full ${hpPct < 35 ? 'bg-rose-500' : 'bg-emerald-500'}" style="width:${hpPct}%"></div></div>
                </div>`;
            }).join('');
        }

        function renderIntermissionParty() {
            const jogs = getAvailableJogresses();
            document.getElementById('intermission-jogress-area').innerHTML = jogs.map(j => `
                <button onclick="executeJogress('${j.recipe.id}')" class="cyber-btn jogress-glow rounded-xl p-2.5 text-left flex items-center justify-between gap-2 animate-pulse">
                    <div>
                        <div class="text-xs font-black text-[#ffd54f]">✨ 조그레스 진화: ${getSpecies(j.recipe.result).name}!</div>
                        <div class="text-[10px] text-purple-100 mt-0.5">${j.recipe.desc}</div>
                    </div>
                    <span class="px-2.5 py-1.5 rounded-lg bg-[#ffd54f] text-slate-950 font-black text-[10px] shrink-0">융합</span>
                </button>
            `).join('');

            const m = ensureSelectedRunMon();

            document.getElementById('intermission-party-grid').innerHTML = [0, 1, 2, 3, 4, 5].map(i => {
                const mon = state.run.party[i];
                if (!mon) return `<div class="rounded-xl p-1.5 bg-slate-950/60 border border-dashed border-slate-800 flex items-center justify-center text-[9px] text-slate-500 h-20">${i < 3 ? '출격 빈칸' : '벤치 빈칸'}</div>`;
                const sp = getSpecies(mon.speciesId);
                const st = calcRunMemberStats(mon);
                const isSel = mon.uid === ui.selectedRunMonUid;
                const canEvo = sp.evos.some(e => mon.lv >= e.reqLv);
                return `<div data-uid="${mon.uid}" onclick="selectRunMon(this.dataset.uid)" class="relative rounded-xl p-1.5 bg-slate-900 border ${isSel ? 'border-[#00e5ff] ring-2 ring-[#00e5ff]/80 bg-cyan-950/40' : 'border-slate-700'} ${sp.stage >= 5 ? 'ultra-frame' : ''} flex flex-col items-center cursor-pointer transition-colors">
                    <span class="absolute top-1 left-1 text-[8px] px-1 rounded ${i < 3 ? 'bg-emerald-950 text-emerald-300' : 'bg-slate-800 text-slate-400'}">${i < 3 ? '출격' : '벤치'}</span>
                    ${canEvo ? '<span class="absolute top-1 right-1 text-[8px] px-1 rounded bg-amber-400 text-slate-950 font-black">EVO</span>' : ''}
                    <div class="w-9 h-9 mt-2">${renderDigimonVisual(mon.speciesId)}</div>
                    <div class="text-[9px] font-bold text-white truncate w-full text-center">${sp.name}</div>
                    <div class="text-[8px] text-[#ffd54f]">Lv.${mon.lv} · ${mon.hp}/${st.maxHp}</div>
                </div>`;
            }).join('');

            const detail = document.getElementById('intermission-member-detail');
            if (!m) { detail.innerHTML = ''; return; }
            const sp = getSpecies(m.speciesId);
            const st = calcRunMemberStats(m);
            const sb = STAGE_BADGE[sp.stage];
            const a = ATTR_INFO[sp.attr];
            const nextExp = getExpToNext(m.lv);
            const expPct = m.lv >= MAX_LV ? 100 : Math.min(100, Math.floor(((m.exp || 0) / nextExp) * 100));
            const curIdx = state.run.party.findIndex(x => x.uid === m.uid);

            const evoBtns = sp.evos.length
                ? sp.evos.map(ev => {
                    const t = getSpecies(ev.to);
                    const ok = m.lv >= ev.reqLv;
                    return `<button data-uid="${m.uid}" data-to="${ev.to}" onclick="evolveRunMember(this.dataset.uid, this.dataset.to)" ${ok ? '' : 'disabled'} class="cyber-btn w-full flex items-center justify-between px-2.5 py-2 rounded-xl border ${ok ? 'bg-purple-600/40 border-purple-400 text-white' : 'bg-slate-900 border-slate-800 text-slate-500'} text-xs">
                        <span class="font-bold">✨ ${t.name} 진화</span>
                        <span class="text-[10px]">Lv.${ev.reqLv} 필요</span>
                    </button>`;
                }).join('')
                : `<div class="text-[10px] text-slate-500">일반 진화 최종 단계 (조그레스 조건 확인)</div>`;

            // 빠른 아이템 사용 버튼
            const quickItems = ['heal_disc', 'revive_disc', 'exp_chip', 'evo_core']
                .filter(id => (state.run.bag[id] || 0) > 0)
                .map(id => {
                    const it = RUN_ITEMS[id];
                    return `<button data-item="${id}" data-uid="${m.uid}" onclick="useRunItem(this.dataset.item, this.dataset.uid)" class="cyber-btn px-2 py-1.5 rounded-lg bg-slate-800 border border-cyan-500/40 text-[10px] font-bold text-cyan-100">${it.icon} ${it.name} (${state.run.bag[id]})</button>`;
                }).join('');

            const posBtn = state.run.party.length > 1
                ? (curIdx < 3
                    ? `<button data-uid="${m.uid}" onclick="toggleActiveBench(this.dataset.uid)" class="cyber-btn px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-600 text-[10px] font-bold text-slate-200 shrink-0">⬇ 벤치로</button>`
                    : `<div class="flex gap-1 shrink-0">${[0,1,2].map(sIdx => `<button data-uid="${m.uid}" onclick="swapToSlot(this.dataset.uid, ${sIdx})" class="cyber-btn px-1.5 py-1 rounded-lg bg-emerald-700/80 border border-emerald-400/50 text-[9px] font-black text-white">출격${sIdx+1}</button>`).join('')}</div>`)
                : '';

            detail.innerHTML = `
                <div class="flex items-center justify-between gap-2 mb-2">
                    <div class="flex items-center gap-2.5 min-w-0 flex-1">
                        <div class="w-12 h-12 rounded-xl bg-slate-900 border border-cyan-500/30 p-1 shrink-0">${renderDigimonVisual(m.speciesId)}</div>
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-1">
                                <span class="text-[8px] font-bold px-1.5 py-0.5 rounded border ${sb.cls}">${sb.label}</span>
                                <span class="text-[9px] ${a.color} font-bold">${a.icon}${a.name}</span>
                            </div>
                            <div class="text-xs font-black text-white mt-0.5 truncate">${sp.name} <span class="text-[#ffd54f]">Lv.${m.lv}</span></div>
                            <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1"><div class="h-full bg-cyan-400" style="width:${expPct}%"></div></div>
                        </div>
                    </div>
                    ${posBtn}
                </div>
                <div class="grid grid-cols-5 gap-1 text-center bg-slate-900 rounded-lg p-1.5 mb-2 text-[9px]">
                    <div><div class="text-slate-400">HP</div><div class="font-bold text-emerald-400">${m.hp}/${st.maxHp}</div></div>
                    <div><div class="text-slate-400">SP</div><div class="font-bold text-sky-400">${m.sp}/${st.maxSp}</div></div>
                    <div><div class="text-slate-400">ATK</div><div class="font-bold text-orange-400">${st.atk}</div></div>
                    <div><div class="text-slate-400">DEF</div><div class="font-bold text-cyan-300">${st.def}</div></div>
                    <div><div class="text-slate-400">SPD</div><div class="font-bold text-purple-300">${st.spd}</div></div>
                </div>
                <div class="flex flex-col gap-1.5 mb-2">${evoBtns}</div>
                ${quickItems ? `<div class="pt-2 border-t border-slate-800"><div class="text-[9px] text-cyan-300 font-bold mb-1">🎒 빠른 아이템 사용</div><div class="flex flex-wrap gap-1">${quickItems}</div></div>` : ''}
            `;
        }

        function renderIntermissionBag() {
            const bag = state.run.bag || {};
            const ownedKeys = Object.keys(RUN_ITEMS).filter(k => (bag[k] || 0) > 0);
            const listEl = document.getElementById('intermission-bag-list');

            if (ownedKeys.length === 0) {
                listEl.innerHTML = `<div class="col-span-2 text-center py-4 text-xs text-slate-500">런 가방에 보유 중인 아이템이 없습니다.</div>`;
                document.getElementById('intermission-bag-target-title').textContent = '보상 드래프트에서 아이템을 획득하세요.';
                document.getElementById('intermission-bag-targets').innerHTML = '';
                return;
            }
            if (!draftState.selectedItemId || !bag[draftState.selectedItemId]) draftState.selectedItemId = ownedKeys[0];

            listEl.innerHTML = ownedKeys.map(id => {
                const it = RUN_ITEMS[id];
                const isSel = draftState.selectedItemId === id;
                return `<button onclick="selectBagItem('${id}')" class="cyber-btn text-left p-2 rounded-xl border ${isSel ? 'bg-cyan-500/20 border-cyan-400' : 'bg-slate-950 border-slate-800'}">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-black text-white">${it.icon} ${it.name}</span>
                        <span class="text-[10px] font-black text-[#ffd54f]">x${bag[id]}</span>
                    </div>
                    <div class="text-[9px] text-slate-400 mt-0.5 leading-tight">${it.desc}</div>
                </button>`;
            }).join('');

            const selItem = RUN_ITEMS[draftState.selectedItemId];
            const titleEl = document.getElementById('intermission-bag-target-title');
            const targetsEl = document.getElementById('intermission-bag-targets');

            if (selItem.target === 'all') {
                titleEl.textContent = `${selItem.icon} ${selItem.name} — 파티 전체에 즉시 적용`;
                targetsEl.innerHTML = `<button onclick="useRunItem('${selItem.id}', null)" class="cyber-btn col-span-2 py-2.5 rounded-xl bg-emerald-600 text-white font-black text-xs">✨ 파티 전원에게 사용하기</button>`;
            } else {
                titleEl.textContent = `${selItem.icon} ${selItem.name} — 사용할 디지몬 선택`;
                targetsEl.innerHTML = state.run.party.map(m => {
                    const sp = getSpecies(m.speciesId);
                    const st = calcRunMemberStats(m);
                    const isSel = m.uid === ui.selectedRunMonUid;
                    return `<button data-item="${selItem.id}" data-uid="${m.uid}" onclick="useRunItem(this.dataset.item, this.dataset.uid)" class="cyber-btn flex items-center gap-2 p-2 rounded-xl bg-slate-900 border ${isSel ? 'border-cyan-400 ring-1 ring-cyan-400/60' : 'border-slate-700 hover:border-cyan-400'} text-left">
                        <div class="w-8 h-8 shrink-0">${renderDigimonVisual(m.speciesId)}</div>
                        <div class="min-w-0 flex-1">
                            <div class="text-[10px] font-bold text-white truncate">${sp.name}</div>
                            <div class="text-[9px] text-emerald-300">Lv.${m.lv} · HP ${m.hp}/${st.maxHp}</div>
                        </div>
                    </button>`;
                }).join('');
            }
        }

        function useRunItem(itemId, uid) {
            if (!state.run || !state.run.bag || (state.run.bag[itemId] || 0) <= 0) return;
            const it = RUN_ITEMS[itemId];
            if (!it) return;

            if (itemId === 'full_heal') {
                state.run.bag[itemId] -= 1;
                state.run.party.forEach(m => {
                    const st = calcRunMemberStats(m);
                    if (m.hp > 0) { m.hp = st.maxHp; m.sp = st.maxSp; }
                });
                saveGame();
                showToast('💖 파티 전원 HP/SP 100% 회복 완료!');
                renderDraftModal();
                return;
            }

            const m = state.run.party.find(x => x.uid === uid);
            if (!m) return;
            ui.selectedRunMonUid = m.uid;
            const st = calcRunMemberStats(m);
            const sp = getSpecies(m.speciesId);

            if (itemId === 'revive_disc') {
                if (m.hp > 0) { showToast('이미 생존해 있는 디지몬입니다!'); return; }
                m.hp = Math.floor(st.maxHp * 0.7);
                m.sp = Math.floor(st.maxSp * 0.5);
            } else if (itemId === 'heal_disc') {
                if (m.hp <= 0) { showToast('쓰러진 디지몬에게는 부활 디스크를 사용하세요!'); return; }
                if (m.hp >= st.maxHp && m.sp >= st.maxSp) { showToast('이미 HP와 SP가 가득합니다!'); return; }
                m.hp = Math.min(st.maxHp, m.hp + Math.floor(st.maxHp * 0.5));
                m.sp = Math.min(st.maxSp, m.sp + Math.floor(st.maxSp * 0.5));
            } else if (itemId === 'exp_chip') {
                if (m.lv >= MAX_LV) { showToast('이미 최대 레벨(Lv.100)입니다!'); return; }
                m.lv = Math.min(MAX_LV, m.lv + 2);
            } else if (itemId === 'evo_core') {
                m.lv = Math.min(MAX_LV, m.lv + 5);
                const newSt = calcRunMemberStats(m);
                m.hp = newSt.maxHp;
                m.sp = newSt.maxSp;
            } else if (itemId === 'atk_boost' || itemId === 'def_boost' || itemId === 'spd_boost') {
                m.talent = Math.min(100, (m.talent || 0) + 6);
                const newSt = calcRunMemberStats(m);
                if (itemId === 'def_boost' && m.hp > 0) m.hp = Math.min(newSt.maxHp, m.hp + Math.floor(newSt.maxHp * 0.3));
                if (itemId === 'spd_boost') m.sp = newSt.maxSp;
            }

            state.run.bag[itemId] -= 1;
            saveGame();
            showToast(`${it.icon} ${sp.name}에게 [${it.name}] 사용 완료!`);
            if (draftState.active) renderDraftModal();
            else renderAll();
        }

        function rerollDraft() {
            if (!draftState.active || draftState.claimed || state.run.runBit < draftState.rerollCost) return;
            state.run.runBit -= draftState.rerollCost;
            draftState.rerollCost = Math.floor(draftState.rerollCost * 1.6);
            draftState.cards = rollDraftCards();
            saveGame();
            renderDraftModal();
        }

        function pickDraftCard(idx) {
            if (draftState.claimed) return;
            const card = draftState.cards[idx];
            if (!card) return;
            card.apply();
            draftState.claimed = true;
            draftState.claimedName = card.name;
            saveGame();
            renderHeader();
            renderDraftModal();

            // 자동출격 옵션이 켜져 있을 때: 진화/조그레스 가능 디지몬이 있으면 일시정지!
            if (state.meta.autoAdvance) {
                if (hasAnyEvolutionOrJogress()) {
                    showToast('⚡ 진화 가능한 디지몬이 있어 자동출격을 일시정지했습니다!');
                } else {
                    setTimeout(() => { if (draftState.active) proceedToNextWave(true); }, 350);
                }
            }
        }

        function toggleAutoAdvance() {
            state.meta.autoAdvance = !state.meta.autoAdvance;
            saveGame();
            renderDraftModal();
        }

        function proceedToNextWave(force) {
            if (!draftState.active || !state.run) return;
            if (!draftState.claimed && !force) {
                showModal('🎁 보상 미수령', '아직 이번 웨이브 보상을 선택하지 않았습니다. 보상을 건너뛰고 다음 웨이브로 출격할까요?', () => proceedToNextWave(true), false);
                return;
            }
            draftState.active = false;
            document.getElementById('draft-modal').classList.add('hidden');
            state.run.wave += 1;
            saveGame();
            renderHeader();
            startWaveBattle();
        }

        /* ==========================================================================
           6. 파티 관리, 진화 & 조그레스 진화 (마스테몬 등)
           ========================================================================== */
        function getAvailableJogresses() {
            if (!state.run) return [];
            const discount = state.run.buffs.jogressDiscount || 0;
            const avail = [];
            JOGRESS_RECIPES.forEach(r => {
                const reqLv = Math.max(1, r.reqLv - discount);
                const idxA = state.run.party.findIndex(m => m.speciesId === r.a && m.lv >= reqLv);
                const idxB = state.run.party.findIndex((m, i) => i !== idxA && m.speciesId === r.b && m.lv >= reqLv);
                if (idxA >= 0 && idxB >= 0) avail.push({ recipe: r, idxA, idxB, reqLv });
            });
            return avail;
        }

        function executeJogress(recipeId) {
            const found = getAvailableJogresses().find(x => x.recipe.id === recipeId);
            if (!found) return;
            const { recipe, idxA, idxB } = found;
            const mA = state.run.party[idxA];
            const mB = state.run.party[idxB];
            const newLv = Math.max(mA.lv, mB.lv);
            const newTalent = Math.min(100, Math.max(mA.talent || 0, mB.talent || 0) + 15);

            // idxA를 결과체로 교체하고 idxB 제거
            mA.speciesId = recipe.result;
            mA.lv = newLv;
            mA.talent = newTalent;
            const st = calcRunMemberStats(mA);
            mA.hp = st.maxHp;
            mA.sp = st.maxSp;

            state.run.party.splice(idxB, 1);
            if (!state.meta.dexOwned.includes(recipe.result)) state.meta.dexOwned.push(recipe.result);
            ui.selectedRunMonUid = mA.uid;
            saveGame();
            showToast(`✨ 조그레스 진화 성공! [${getSpecies(recipe.result).name}] 강림!`);
            if (draftState.active) renderDraftModal();
            renderAll();
        }

        function evolveRunMember(uid, targetId) {
            if (!state.run) return;
            const m = state.run.party.find(x => x.uid === uid);
            if (!m || !SPECIES_DB[targetId]) return;
            const sp = getSpecies(m.speciesId);
            const rule = sp.evos.find(e => e.to === targetId);
            if (!rule || m.lv < rule.reqLv) return;

            m.speciesId = targetId;
            const st = calcRunMemberStats(m);
            if (m.hp > 0) m.hp = st.maxHp;
            m.sp = st.maxSp;
            ui.selectedRunMonUid = m.uid;
            if (!state.meta.dexOwned.includes(targetId)) state.meta.dexOwned.push(targetId);
            saveGame();
            showToast(`🧬 진화 완료! [${getSpecies(targetId).name}]!`);
            if (draftState.active) renderDraftModal();
            renderAll();
        }

        function selectRunMon(uid, openIntermissionParty) {
            if (!state.run || !uid) return;
            const exists = state.run.party.some(m => m.uid === uid);
            if (!exists) return;
            ui.selectedRunMonUid = uid;
            if (openIntermissionParty && draftState.active) {
                draftState.subTab = 'party';
                renderDraftModal();
                return;
            }
            if (draftState.active) renderDraftModal();
            if (activeTab === 'party') renderPartyTab();
        }

        function toggleActiveBench(uid) {
            if (!state.run || state.run.party.length <= 1) return;
            const idx = state.run.party.findIndex(m => m.uid === uid);
            if (idx < 0) return;
            let targetIdx = idx < 3 ? Math.min(state.run.party.length - 1, 3) : 0;
            if (idx < 3 && state.run.party.length <= 3) {
                targetIdx = (idx + 1) % state.run.party.length;
            }
            if (targetIdx === idx) return;
            const tmp = state.run.party[idx];
            state.run.party[idx] = state.run.party[targetIdx];
            state.run.party[targetIdx] = tmp;
            ui.selectedRunMonUid = uid;
            saveGame();
            if (draftState.active) renderDraftModal();
            if (activeTab === 'party') renderPartyTab();
            if (activeTab === 'run' && battle.active) renderCombatUI();
        }

        function swapToSlot(uid, targetIdx) {
            if (!state.run || targetIdx < 0 || targetIdx >= state.run.party.length) return;
            const idx = state.run.party.findIndex(m => m.uid === uid);
            if (idx < 0 || idx === targetIdx) return;
            const tmp = state.run.party[idx];
            state.run.party[idx] = state.run.party[targetIdx];
            state.run.party[targetIdx] = tmp;
            ui.selectedRunMonUid = uid;
            saveGame();
            showToast(`🔄 ${getSpecies(tmp.speciesId).name} → 출격 ${targetIdx + 1}번 슬롯 배치!`);
            if (draftState.active) renderDraftModal();
            if (activeTab === 'party') renderPartyTab();
            if (activeTab === 'run' && battle.active) renderCombatUI();
        }

        /* ==========================================================================
           7. 디지랩: 디지타마 가챠 & 꾹 눌러서 영구 특훈 (Press-and-Hold)
           ========================================================================== */
        function hatchGacha(tier) {
            const costs = { common: 1, rare: 3, legend: 5 };
            const cost = costs[tier] || 1;
            if (state.meta.tickets < cost) { showToast(`디지타마 티켓이 부족합니다! (🎟️ ${cost}장 필요)`); return; }
            state.meta.tickets -= cost;

            let pool = STARTER_CANDIDATES;
            let talentAdd = 3;
            if (tier === 'rare') {
                pool = ALL_SPECIES_IDS.filter(id => SPECIES_DB[id].stage === 1 || SPECIES_DB[id].stage === 2);
                talentAdd = 6;
            } else if (tier === 'legend') {
                pool = ALL_SPECIES_IDS.filter(id => SPECIES_DB[id].stage >= 3);
                talentAdd = 12;
            }
            const pick = pool[Math.floor(Math.random() * pool.length)];
            const isNew = !state.meta.unlockedStarters.includes(pick);
            if (isNew) state.meta.unlockedStarters.push(pick);
            if (!state.meta.dexOwned.includes(pick)) state.meta.dexOwned.push(pick);
            state.meta.starterTalent[pick] = Math.min(100, (state.meta.starterTalent[pick] || 0) + talentAdd);

            saveGame();
            showToast(`🥚 [${getSpecies(pick).name}] ${isNew ? '신규 스타터 해금!' : `영구 재능 +${talentAdd}!`}`);
            renderAll();
        }

        const META_TRAINS = [
            { key: 'hp',   name: '영구 HP 강화',   desc: '모든 런 아군 기본 HP +18', baseCost: 80, step: 55 },
            { key: 'atk',  name: '영구 ATK 강화',  desc: '모든 런 아군 기본 ATK +4', baseCost: 80, step: 55 },
            { key: 'def',  name: '영구 DEF 강화',  desc: '모든 런 아군 기본 DEF +3', baseCost: 80, step: 55 },
            { key: 'spd',  name: '영구 SPD 강화',  desc: '모든 런 아군 기본 SPD +2', baseCost: 90, step: 65 },
            { key: 'cost', name: '스타터 코스트 확장', desc: '런 준비 최대 코스트 +1 (최대 +10)', baseCost: 250, step: 200, max: 10 }
        ];

        function getMetaTrainCost(key) {
            const cfg = META_TRAINS.find(x => x.key === key);
            const lv = state.meta.train[key] || 0;
            return cfg.baseCost + lv * cfg.step;
        }

        let holdTrain = { active: false, key: null, timerId: null, ticks: 0 };
        function getHoldInterval(ticks) { return ticks <= 5 ? 130 : ticks <= 15 ? 75 : 40; }

        function updateMetaTrainInPlace() {
            renderHeader();
            META_TRAINS.forEach(t => {
                const lv = state.meta.train[t.key] || 0;
                const cost = getMetaTrainCost(t.key);
                const lvEl = document.getElementById(`mt-lv-${t.key}`);
                const costEl = document.getElementById(`mt-cost-${t.key}`);
                if (lvEl) lvEl.textContent = `Lv.${lv}${t.max ? '/' + t.max : ''}`;
                if (costEl) costEl.textContent = (t.max && lv >= t.max) ? 'MAX' : `🪙${cost}`;
            });
            const badge = document.getElementById('meta-train-combo');
            if (badge) {
                if (holdTrain.active && holdTrain.ticks >= 2) {
                    badge.textContent = `🔥 연속 특훈 x${holdTrain.ticks}`;
                    badge.classList.remove('hidden');
                } else badge.classList.add('hidden');
            }
        }

        function performMetaTrainTick(key) {
            const cfg = META_TRAINS.find(x => x.key === key);
            const lv = state.meta.train[key] || 0;
            if (cfg.max && lv >= cfg.max) { stopHoldTrain('최대 레벨에 도달했습니다!'); return false; }
            const cost = getMetaTrainCost(key);
            if (state.meta.bit < cost) { stopHoldTrain(`메타 Bit가 부족합니다! (🪙${cost} 필요)`); return false; }

            state.meta.bit -= cost;
            state.meta.train[key] = lv + 1;
            holdTrain.ticks++;
            if (holdTrain.ticks % 10 === 0) saveGame();
            updateMetaTrainInPlace();
            return true;
        }

        function startHoldTrain(ev, key) {
            if (ev) { if (ev.button !== undefined && ev.button !== 0) return; ev.preventDefault(); }
            stopHoldTrain();
            holdTrain = { active: true, key, timerId: null, ticks: 0 };
            const btn = document.getElementById(`btn-mt-${key}`);
            if (btn) btn.classList.add('train-btn-holding');
            if (!performMetaTrainTick(key)) return;

            holdTrain.timerId = setTimeout(function loop() {
                if (!holdTrain.active || activeTab !== 'lab') { stopHoldTrain(); return; }
                if (performMetaTrainTick(holdTrain.key)) {
                    holdTrain.timerId = setTimeout(loop, getHoldInterval(holdTrain.ticks));
                }
            }, 320);
        }

        function stopHoldTrain(reasonMsg) {
            if (holdTrain.timerId) { clearTimeout(holdTrain.timerId); holdTrain.timerId = null; }
            const wasActive = holdTrain.active;
            const prevKey = holdTrain.key;
            const ticks = holdTrain.ticks;
            holdTrain = { active: false, key: null, timerId: null, ticks: 0 };
            if (prevKey) {
                const btn = document.getElementById(`btn-mt-${prevKey}`);
                if (btn) btn.classList.remove('train-btn-holding');
            }
            updateMetaTrainInPlace();
            if (wasActive) {
                saveGame();
                if (reasonMsg) showToast(reasonMsg);
                else if (ticks >= 2) showToast(`🔥 영구 특훈 연속 x${ticks} 완료!`);
            }
        }
        window.addEventListener('pointerup', () => { if (holdTrain.active) stopHoldTrain(); });
        window.addEventListener('pointercancel', () => { if (holdTrain.active) stopHoldTrain(); });
        window.addEventListener('blur', () => { if (holdTrain.active) stopHoldTrain(); });

        /* ==========================================================================
           8. UI 렌더링
           ========================================================================== */
        function switchTab(tab) {
            if (holdTrain.active) stopHoldTrain();
            activeTab = tab;
            ['run', 'party', 'lab', 'dex'].forEach(t => {
                const sec = document.getElementById('tab-' + t);
                const nav = document.getElementById('nav-' + t);
                if (t === tab) {
                    sec.classList.remove('hidden'); sec.classList.add('flex');
                    nav.className = 'relative flex flex-col items-center justify-center py-1.5 rounded-xl text-[#00e5ff] bg-cyan-500/15';
                } else {
                    sec.classList.add('hidden'); sec.classList.remove('flex');
                    nav.className = 'relative flex flex-col items-center justify-center py-1.5 rounded-xl text-slate-400';
                }
            });
            renderAll();
        }

        function renderHeader() {
            document.getElementById('ui-meta-bit').textContent = state.meta.bit.toLocaleString();
            document.getElementById('ui-tickets').textContent = state.meta.tickets.toLocaleString();
            document.getElementById('ui-best-wave').textContent = 'W' + state.meta.bestWave;
            document.getElementById('badge-lab').classList.toggle('hidden', state.meta.tickets < 1);
            const hasJog = getAvailableJogresses().length > 0;
            document.getElementById('badge-jogress').classList.toggle('hidden', !hasJog);
            document.getElementById('badge-jogress-dot').classList.toggle('hidden', !hasJog);
        }

        function renderRunPrep() {
            const maxCost = getMaxCost();
            const usedCost = prepSelected.reduce((s, id) => s + getSpecies(id).cost, 0);
            document.getElementById('prep-cost-used').textContent = usedCost;
            document.getElementById('prep-cost-max').textContent = maxCost;
            document.getElementById('prep-unlocked-cnt').textContent = state.meta.unlockedStarters.length;

            document.getElementById('btn-mode-classic').className = prepMode === 'classic'
                ? 'cyber-btn py-2 px-2 rounded-xl border border-cyan-400 bg-cyan-500/20 text-[#00e5ff] text-xs font-black'
                : 'cyber-btn py-2 px-2 rounded-xl border border-slate-700 bg-slate-900 text-slate-400 text-xs font-bold';
            document.getElementById('btn-mode-endless').className = prepMode === 'endless'
                ? 'cyber-btn py-2 px-2 rounded-xl border border-purple-400 bg-purple-500/20 text-[#b388ff] text-xs font-black'
                : 'cyber-btn py-2 px-2 rounded-xl border border-slate-700 bg-slate-900 text-slate-400 text-xs font-bold';

            document.getElementById('prep-selected-slots').innerHTML = [0, 1, 2].map(i => {
                const sid = prepSelected[i];
                if (!sid) return `<div class="rounded-xl p-2 bg-slate-950/70 border border-dashed border-slate-700 flex items-center justify-center text-[10px] text-slate-500 h-20">빈 슬롯</div>`;
                const d = getSpecies(sid);
                return `<div onclick="togglePrepStarter('${sid}')" class="rounded-xl p-1.5 bg-slate-900 border border-cyan-400/70 flex flex-col items-center cursor-pointer">
                    <div class="w-10 h-10">${renderDigimonVisual(sid)}</div>
                    <div class="text-[10px] font-bold text-white truncate w-full text-center">${d.name}</div>
                    <div class="text-[9px] text-[#ffd54f] font-bold">Cost ${d.cost}</div>
                </div>`;
            }).join('');

            document.getElementById('prep-starter-grid').innerHTML = state.meta.unlockedStarters.map(sid => {
                const d = getSpecies(sid);
                const isSel = prepSelected.includes(sid);
                const a = ATTR_INFO[d.attr];
                const tal = state.meta.starterTalent[sid] || 0;
                return `<div onclick="togglePrepStarter('${sid}')" class="relative rounded-xl p-1.5 bg-slate-900/90 border ${isSel ? 'border-[#00e5ff] ring-1 ring-[#00e5ff]/60' : 'border-slate-800'} flex flex-col items-center cursor-pointer">
                    <span class="absolute top-1 left-1 text-[8px] font-black px-1 rounded bg-slate-950 text-[#ffd54f]">C${d.cost}</span>
                    ${tal > 0 ? `<span class="absolute top-1 right-1 text-[8px] font-bold text-cyan-300">+${tal}</span>` : ''}
                    <div class="w-10 h-10 mt-1">${renderDigimonVisual(sid)}</div>
                    <div class="text-[10px] font-bold text-white truncate w-full text-center">${a.icon}${d.name}</div>
                </div>`;
            }).join('');
        }

        function renderCombatUI() {
            if (!state.run) return;
            const w = state.run.wave;
            const biome = getCurrentBiome(w);
            document.getElementById('combat-wave-badge').textContent = state.run.mode === 'classic' ? `W${w}/100` : `W${w} ∞`;
            document.getElementById('combat-biome-name').textContent = biome.name;
            document.getElementById('combat-run-bit').textContent = `🪙${state.run.runBit}`;

            const b = state.run.buffs;
            const buffTags = [];
            if (b.atkPct) buffTags.push(`⚔️ATK+${b.atkPct}%`);
            if (b.defPct) buffTags.push(`🛡️DEF+${b.defPct}%`);
            if (b.spdPct) buffTags.push(`⚡SPD+${b.spdPct}%`);
            if (b.expPct) buffTags.push(`🧿EXP+${b.expPct}%`);
            if (b.scanBonus) buffTags.push(`📡포획+${b.scanBonus}%`);
            if (b.jogressDiscount) buffTags.push(`💠조그레스-${b.jogressDiscount}Lv`);
            document.getElementById('combat-buff-bar').innerHTML = buffTags.length
                ? buffTags.map(t => `<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 shrink-0">${t}</span>`).join('')
                : `<span class="text-slate-500">적용 중인 런 버프 없음 (웨이브 클리어 시 획득)</span>`;

            const nextUnits = [battle.currentUnit, ...battle.queue.map(findUnitByUid)].filter(u => u && u.alive).slice(0, 6);
            document.getElementById('turn-timeline').innerHTML = nextUnits.map((u, i) => `
                <span class="px-1.5 py-0.5 rounded text-[9px] font-bold truncate max-w-[56px] ${i === 0 ? 'ring-1 ring-[#ffd54f] ' : ''}${u.side === 'ally' ? 'bg-cyan-500/25 text-cyan-200' : 'bg-rose-500/25 text-rose-200'}">${u.name}</span>
            `).join('');

            const curAlly = battle.currentUnit && battle.currentUnit.side === 'ally' ? battle.currentUnit : null;
            const lockedTarget = ensureValidEnemyTarget();

            document.getElementById('enemy-row').innerHTML = battle.enemies.map((e, idx) => {
                const isTarget = idx === battle.selectedEnemyIdx && e.alive;
                const a = ATTR_INFO[e.attr];
                const rel = curAlly && e.alive ? getAttrMult(curAlly.attr, e.attr) : { tag: '' };
                return `<div id="enemy-card-${idx}" onclick="selectEnemyTarget(${idx})" class="relative rounded-xl p-1.5 bg-slate-900/90 border ${isTarget ? 'border-[#ffd54f] ring-1 ring-[#ffd54f]/60' : 'border-slate-800'} ${!e.alive ? 'opacity-25 grayscale' : 'cursor-pointer'} flex flex-col items-center">
                    ${isTarget ? `<span class="absolute -top-1.5 left-1 text-[8px] font-black px-1 rounded bg-[#ffd54f] text-slate-950">🎯</span>` : ''}
                    ${rel.tag ? `<span class="absolute -top-1.5 right-1 text-[8px] font-black px-1 rounded ${rel.tag === 'WEAK' ? 'bg-amber-400 text-slate-950' : 'bg-slate-700 text-slate-300'}">${rel.tag}</span>` : ''}
                    <div class="w-12 h-12">${renderDigimonVisual(e.speciesId)}</div>
                    <div class="text-[10px] font-bold text-white truncate w-full text-center">${a.icon}${e.name}</div>
                    <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1"><div class="h-full bg-rose-500 transition-all duration-200" style="width:${Math.max(0, (e.hp / e.maxHp) * 100)}%"></div></div>
                    <div class="text-[9px] text-rose-300 mt-0.5">Lv.${e.lv} · ${e.hp}/${e.maxHp}</div>
                </div>`;
            }).join('');

            const allies = getActiveAllies();
            document.getElementById('ally-row').innerHTML = allies.map((aUnit, idx) => {
                const isTurn = battle.currentUnit && battle.currentUnit.uid === aUnit.uid;
                const a = ATTR_INFO[aUnit.attr];
                return `<div id="ally-card-${idx}" class="relative rounded-xl p-1.5 bg-slate-900/90 border ${isTurn ? 'border-[#00e5ff] ring-1 ring-[#00e5ff]/60' : 'border-slate-800'} ${!aUnit.alive ? 'opacity-30 grayscale' : ''} flex flex-col items-center">
                    <div class="w-12 h-12">${renderDigimonVisual(aUnit.speciesId)}</div>
                    <div class="text-[10px] font-bold text-cyan-200 truncate w-full text-center">${a.icon}${aUnit.name}</div>
                    <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1"><div class="h-full bg-emerald-500 transition-all duration-200" style="width:${Math.max(0, (aUnit.hp / aUnit.maxHp) * 100)}%"></div></div>
                    <div class="w-full h-1 bg-slate-800 rounded-full overflow-hidden mt-0.5"><div class="h-full bg-sky-400 transition-all duration-200" style="width:${Math.max(0, (aUnit.sp / aUnit.maxSp) * 100)}%"></div></div>
                    <div class="text-[9px] text-emerald-300 mt-0.5">Lv.${aUnit.lv} · ${aUnit.hp}/${aUnit.maxHp}</div>
                </div>`;
            }).join('');

            // 벤치 대기열 미니 바 (슬롯 4~6)
            const benchList = state.run.party.slice(3, 6);
            const aliveBenchCnt = benchList.filter(m => m && m.hp > 0).length;
            const benchBar = document.getElementById('combat-bench-bar');
            if (benchBar) {
                const slotsHtml = [0, 1, 2].map(i => {
                    const bm = benchList[i];
                    if (!bm) return `<div class="flex-1 rounded-lg px-1.5 py-1 bg-slate-950/60 border border-dashed border-slate-800 text-[9px] text-slate-600 text-center">빈 벤치</div>`;
                    const bsp = getSpecies(bm.speciesId);
                    const bst = calcRunMemberStats(bm);
                    const bpct = Math.max(0, Math.min(100, Math.floor((bm.hp / bst.maxHp) * 100)));
                    return `<div onclick="openCombatSwapModal(null)" class="flex-1 flex items-center gap-1 rounded-lg px-1.5 py-1 bg-slate-900 border ${bm.hp > 0 ? 'border-emerald-500/35 cursor-pointer' : 'border-slate-800 opacity-35 grayscale'} min-w-0">
                        <div class="w-5 h-5 shrink-0">${renderDigimonVisual(bm.speciesId)}</div>
                        <div class="min-w-0 flex-1">
                            <div class="text-[8px] font-bold text-slate-200 truncate">${bsp.name}</div>
                            <div class="w-full h-1 bg-slate-800 rounded-full overflow-hidden"><div class="h-full bg-emerald-400" style="width:${bpct}%"></div></div>
                        </div>
                    </div>`;
                }).join('');
                benchBar.innerHTML = `<span class="text-[9px] font-black text-emerald-300 shrink-0">벤치(${benchList.length}/3)</span><div class="flex-1 grid grid-cols-3 gap-1 min-w-0">${slotsHtml}</div>`;
            }

            const canAct = battle.active && !battle.busy && !!curAlly;
            ['btn-act-attack', 'btn-act-skill1', 'btn-act-skill2', 'btn-act-capture', 'btn-act-guard'].forEach(id => {
                document.getElementById(id).disabled = !canAct;
            });
            const swapBtn = document.getElementById('btn-act-swap');
            if (swapBtn) {
                swapBtn.disabled = !canAct || aliveBenchCnt === 0;
                document.getElementById('btn-swap-count').textContent = aliveBenchCnt > 0 ? `대기 ${aliveBenchCnt}` : '없음';
            }
            if (curAlly) {
                const sp = getSpecies(curAlly.speciesId);
                const s1 = sp.skill;
                const s2 = sp.skill2 || sp.skill;
                document.getElementById('btn-skill1-name').textContent = s1.name;
                document.getElementById('btn-skill1-meta').textContent = `[${SKILL_TYPE_LABEL[s1.type] || '단일'}] SP ${s1.sp}`;
                if (curAlly.sp < s1.sp) document.getElementById('btn-act-skill1').disabled = true;

                document.getElementById('btn-skill2-name').textContent = s2.name;
                document.getElementById('btn-skill2-meta').textContent = `[${SKILL_TYPE_LABEL[s2.type] || '단일'}] SP ${s2.sp}`;
                if (curAlly.sp < s2.sp) document.getElementById('btn-act-skill2').disabled = true;
            }
            document.getElementById('btn-capture-rate').textContent = lockedTarget && lockedTarget.alive ? `${getCaptureChance(lockedTarget)}%` : '-';
        }

        function renderPartyTab() {
            const noRun = document.getElementById('party-no-run');
            const content = document.getElementById('party-run-content');
            if (!state.run) {
                noRun.classList.remove('hidden');
                content.classList.add('hidden');
                content.classList.remove('flex');
                return;
            }
            noRun.classList.add('hidden');
            content.classList.remove('hidden');
            content.classList.add('flex');

            // 조그레스 진화 배너
            const jogs = getAvailableJogresses();
            document.getElementById('jogress-banner-area').innerHTML = jogs.map(j => `
                <button onclick="executeJogress('${j.recipe.id}')" class="cyber-btn jogress-glow rounded-2xl p-3 text-left flex items-center justify-between gap-2 animate-pulse">
                    <div>
                        <div class="text-xs font-black text-[#ffd54f]">✨ 조그레스 진화: ${getSpecies(j.recipe.result).name}!</div>
                        <div class="text-[10px] text-purple-100 mt-0.5">${j.recipe.desc}</div>
                    </div>
                    <span class="px-2.5 py-1.5 rounded-lg bg-[#ffd54f] text-slate-950 font-black text-[10px] shrink-0">융합</span>
                </button>
            `).join('');

            const m = ensureSelectedRunMon();

            const renderSlot = (i) => {
                const mon = state.run.party[i];
                if (!mon) return `<div class="rounded-xl p-2 bg-slate-950/60 border border-dashed border-slate-700 flex items-center justify-center text-[10px] text-slate-500 h-20">빈 슬롯</div>`;
                const sp = getSpecies(mon.speciesId);
                const st = calcRunMemberStats(mon);
                const isSel = mon.uid === ui.selectedRunMonUid;
                const canEvo = sp.evos.some(e => mon.lv >= e.reqLv);
                return `<div data-uid="${mon.uid}" onclick="selectRunMon(this.dataset.uid)" class="relative rounded-xl p-1.5 bg-slate-900 border ${isSel ? 'border-[#00e5ff] ring-2 ring-[#00e5ff]/80 bg-cyan-950/40' : 'border-slate-700'} ${sp.stage >= 5 ? 'ultra-frame' : ''} flex flex-col items-center cursor-pointer transition-colors">
                    ${canEvo ? '<span class="absolute top-1 right-1 text-[8px] px-1 rounded bg-amber-400 text-slate-950 font-black">EVO</span>' : ''}
                    <div class="w-10 h-10">${renderDigimonVisual(mon.speciesId)}</div>
                    <div class="text-[10px] font-bold text-white truncate w-full text-center">${sp.name}</div>
                    <div class="text-[9px] text-[#ffd54f] font-bold">Lv.${mon.lv} · ${mon.hp}/${st.maxHp}</div>
                </div>`;
            };

            document.getElementById('run-active-grid').innerHTML = [0, 1, 2].map(renderSlot).join('');
            document.getElementById('run-bench-grid').innerHTML = [3, 4, 5].map(renderSlot).join('');

            const detail = document.getElementById('run-member-detail');
            if (!m) { detail.innerHTML = ''; return; }
            const sp = getSpecies(m.speciesId);
            const st = calcRunMemberStats(m);
            const sb = STAGE_BADGE[sp.stage];
            const a = ATTR_INFO[sp.attr];
            const curIdx = state.run.party.findIndex(x => x.uid === m.uid);

            const evoBtns = sp.evos.length
                ? sp.evos.map(ev => {
                    const t = getSpecies(ev.to);
                    const ok = m.lv >= ev.reqLv;
                    return `<button data-uid="${m.uid}" data-to="${ev.to}" onclick="evolveRunMember(this.dataset.uid, this.dataset.to)" ${ok ? '' : 'disabled'} class="cyber-btn w-full flex items-center justify-between px-3 py-2 rounded-xl border ${ok ? 'bg-purple-600/35 border-purple-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-500'} text-xs">
                        <span class="font-bold">✨ ${t.name} 진화</span>
                        <span class="text-[10px]">Lv.${ev.reqLv} 필요</span>
                    </button>`;
                }).join('')
                : `<div class="text-[10px] text-slate-500">일반 진화 최종 단계입니다. (조그레스 조건을 확인하세요)</div>`;

            const posBtn = state.run.party.length > 1
                ? (curIdx < 3
                    ? `<button data-uid="${m.uid}" onclick="toggleActiveBench(this.dataset.uid)" class="cyber-btn px-2.5 py-1.5 rounded-xl bg-slate-800 border border-slate-600 text-[10px] font-bold text-slate-200 shrink-0">⬇ 벤치로</button>`
                    : `<div class="flex gap-1 shrink-0">${[0,1,2].map(sIdx => `<button data-uid="${m.uid}" onclick="swapToSlot(this.dataset.uid, ${sIdx})" class="cyber-btn px-2 py-1.5 rounded-lg bg-emerald-700/80 border border-emerald-400/50 text-[9px] font-black text-white">출격${sIdx+1}</button>`).join('')}</div>`)
                : '';

            detail.innerHTML = `
                <div class="flex items-center justify-between gap-2 mb-2.5">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                        <div class="w-14 h-14 rounded-xl bg-slate-950 border border-cyan-500/30 ${sp.stage >= 5 ? 'ultra-frame' : ''} p-1 shrink-0">${renderDigimonVisual(m.speciesId)}</div>
                        <div class="min-w-0">
                            <div class="flex items-center gap-1">
                                <span class="text-[9px] font-bold px-1.5 py-0.5 rounded border ${sb.cls}">${sb.label}</span>
                                <span class="text-[10px] ${a.color} font-bold">${a.icon}${a.name}</span>
                            </div>
                            <div class="text-sm font-black text-white mt-0.5 truncate">${sp.name} <span class="text-[#ffd54f] text-xs">Lv.${m.lv}</span></div>
                            <div class="text-[10px] text-cyan-300 truncate">✨ ${sp.skill.name} (${SKILL_TYPE_LABEL[sp.skill.type]}·SP ${sp.skill.sp})</div>
                            <div class="text-[10px] text-amber-300 truncate">🔥 ${sp.skill2.name} (${SKILL_TYPE_LABEL[sp.skill2.type]}·SP ${sp.skill2.sp})</div>
                        </div>
                    </div>
                    ${posBtn}
                </div>
                <div class="grid grid-cols-5 gap-1 text-center bg-slate-950/80 rounded-xl p-2 mb-2.5 text-[10px]">
                    <div><div class="text-slate-400">HP</div><div class="font-bold text-emerald-400">${m.hp}/${st.maxHp}</div></div>
                    <div><div class="text-slate-400">SP</div><div class="font-bold text-sky-400">${m.sp}/${st.maxSp}</div></div>
                    <div><div class="text-slate-400">ATK</div><div class="font-bold text-orange-400">${st.atk}</div></div>
                    <div><div class="text-slate-400">DEF</div><div class="font-bold text-cyan-300">${st.def}</div></div>
                    <div><div class="text-slate-400">SPD</div><div class="font-bold text-purple-300">${st.spd}</div></div>
                </div>
                <div class="text-[10px] font-bold text-[#b388ff] mb-1.5">🧬 진화 분기</div>
                <div class="flex flex-col gap-1.5">${evoBtns}</div>
            `;
        }

        function renderLabTab() {
            document.getElementById('lab-tickets-cnt').textContent = state.meta.tickets;
            document.getElementById('meta-train-list').innerHTML = META_TRAINS.map(t => {
                const lv = state.meta.train[t.key] || 0;
                const cost = getMetaTrainCost(t.key);
                const isMax = t.max && lv >= t.max;
                return `<div class="flex items-center justify-between bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 gap-2">
                    <div class="min-w-0">
                        <div class="text-xs font-bold text-white">${t.name} <span id="mt-lv-${t.key}" class="text-[#00e5ff]">Lv.${lv}${t.max ? '/' + t.max : ''}</span></div>
                        <div class="text-[10px] text-slate-400">${t.desc}</div>
                    </div>
                    <button id="btn-mt-${t.key}" onpointerdown="startHoldTrain(event, '${t.key}')" onpointerup="stopHoldTrain()" onpointercancel="stopHoldTrain()" onpointerleave="stopHoldTrain()" oncontextmenu="return false;" class="cyber-btn train-hold-btn px-3 py-2 rounded-xl bg-slate-800 border border-cyan-500/40 text-[#ffd54f] font-black text-xs shrink-0">
                        <span id="mt-cost-${t.key}">${isMax ? 'MAX' : `🪙${cost}`}</span>
                    </button>
                </div>`;
            }).join('');
        }

        function renderDexTab() {
            const total = ALL_SPECIES_IDS.length;
            const owned = state.meta.dexOwned.length;
            document.getElementById('dex-progress-text').textContent = `${owned} / ${total}`;
            document.getElementById('dex-progress-bar').style.width = `${Math.floor((owned / total) * 100)}%`;

            const tiers = [{ v: 0, l: '전체' }, { v: 1, l: '성장기' }, { v: 2, l: '성숙기' }, { v: 3, l: '완전체' }, { v: 4, l: '궁극체' }, { v: 5, l: '초궁극체' }];
            document.getElementById('dex-tier-filters').innerHTML = tiers.map(t => `<button onclick="setDexTier(${t.v})" class="px-2 py-1 rounded-lg text-[10px] font-bold shrink-0 border ${dexFilterTier === t.v ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-400'}">${t.l}</button>`).join('');

            const attrs = [{ v: 'all', l: '전체' }, { v: 'vaccine', l: '🛡️백신' }, { v: 'virus', l: '☣️바이러스' }, { v: 'data', l: '💾데이터' }, { v: 'free', l: '✦프리' }];
            document.getElementById('dex-attr-filters').innerHTML = attrs.map(a => `<button onclick="setDexAttr('${a.v}')" class="px-2 py-1 rounded-lg text-[10px] font-bold shrink-0 border ${dexFilterAttr === a.v ? 'bg-purple-500/25 border-purple-400 text-purple-200' : 'bg-slate-900 border-slate-700 text-slate-400'}">${a.l}</button>`).join('');

            const filtered = ALL_SPECIES_IDS.filter(sid => {
                const d = SPECIES_DB[sid];
                if (dexFilterTier !== 0 && d.stage !== dexFilterTier) return false;
                if (dexFilterAttr !== 'all' && d.attr !== dexFilterAttr) return false;
                return true;
            });

            document.getElementById('dex-grid').innerHTML = filtered.map(sid => {
                const d = SPECIES_DB[sid];
                const isOwned = state.meta.dexOwned.includes(sid);
                const sb = STAGE_BADGE[d.stage];
                const a = ATTR_INFO[d.attr];
                return `<div onclick="openDexDetail('${sid}')" class="rounded-xl p-2 bg-slate-900/90 border ${isOwned ? 'border-cyan-500/40' : 'border-slate-800'} ${isOwned && d.stage >= 5 ? 'ultra-frame' : ''} flex flex-col items-center text-center cursor-pointer">
                    <div class="w-12 h-12 ${isOwned ? '' : 'opacity-25 brightness-0'}">${renderDigimonVisual(sid)}</div>
                    <div class="text-[10px] font-bold ${isOwned ? 'text-white' : 'text-slate-500'} truncate w-full mt-0.5">${isOwned ? d.name : '???'}</div>
                    <div class="flex items-center gap-0.5 mt-0.5">
                        <span class="text-[8px] px-1 rounded border ${sb.cls}">${sb.label}</span>
                        <span class="text-[9px]">${a.icon}</span>
                    </div>
                </div>`;
            }).join('');
        }

        function openDexDetail(sid) {
            const d = getSpecies(sid);
            const sb = STAGE_BADGE[d.stage];
            const a = ATTR_INFO[d.attr];
            const evos = d.evos.length ? d.evos.map(e => `${getSpecies(e.to).name}(Lv.${e.reqLv})`).join(', ') : '없음';
            const jogs = JOGRESS_RECIPES.filter(r => r.a === sid || r.b === sid || r.result === sid).map(r => r.desc).join('<br>');
            const html = `
                <div class="flex items-center gap-3 mb-2.5">
                    <div class="w-16 h-16 rounded-xl bg-slate-950 border border-cyan-500/40 p-1 shrink-0">${renderDigimonVisual(sid)}</div>
                    <div>
                        <span class="text-[9px] font-bold px-1.5 py-0.5 rounded border ${sb.cls}">${sb.label}</span>
                        <span class="text-[10px] ${a.color} font-bold ml-1">${a.icon}${a.name}</span>
                        <div class="text-sm font-black text-white mt-0.5">${d.name}</div>
                        <div class="text-[10px] text-[#ffd54f]">스타터 코스트: ${d.cost}</div>
                    </div>
                </div>
                <p class="text-[11px] text-slate-300 bg-slate-950/70 p-2 rounded-lg border border-slate-800 mb-2">${d.lore}</p>
                <div class="text-[11px] space-y-1 text-slate-300">
                    <div><span class="text-slate-400">스킬 1:</span> <span class="text-[#00e5ff] font-bold">${d.skill.name}</span> (${SKILL_TYPE_LABEL[d.skill.type]} · SP ${d.skill.sp})</div>
                    <div><span class="text-slate-400">스킬 2:</span> <span class="text-amber-300 font-bold">${d.skill2.name}</span> (${SKILL_TYPE_LABEL[d.skill2.type]} · SP ${d.skill2.sp})</div>
                    <div><span class="text-slate-400">진화 분기:</span> <span class="text-[#ffd54f] font-bold">${evos}</span></div>
                    ${jogs ? `<div class="text-[#b388ff] font-bold pt-1">✨ 조그레스: ${jogs}</div>` : ''}
                </div>
            `;
            showModal('📖 도감 상세', html, null, true);
        }

        function openImageListModal() {
            const lines = ALL_SPECIES_IDS.map(id => `${SPECIES_DB[id].name} : images/${id}.png`);
            const rowsHtml = ALL_SPECIES_IDS.map((id, i) => `<div class="flex items-center justify-between py-1 px-2 rounded bg-slate-950/70 border border-slate-800 text-[10px]"><span class="text-slate-200 font-bold truncate mr-2">${i + 1}. ${SPECIES_DB[id].name}</span><code class="text-[#00e5ff] font-mono shrink-0">images/${id}.png</code></div>`).join('');
            const html = `
                <p class="text-[11px] text-slate-300 mb-2"><code class="text-[#ffd54f]">images/</code> 폴더에 아래 파일명으로 PNG 이미지를 넣으면 자동 적용됩니다.</p>
                <button onclick="copyImageList()" class="cyber-btn w-full py-2 mb-2.5 rounded-xl bg-cyan-600 text-white font-black text-xs">📋 전체 ${ALL_SPECIES_IDS.length}종 파일명 복사</button>
                <textarea id="hidden-img-copy" class="sr-only" readonly>${lines.join('\n')}</textarea>
                <div class="space-y-1 max-h-60 overflow-y-auto pr-0.5">${rowsHtml}</div>
            `;
            showModal(`🖼️ 커스텀 이미지 ID 목록 (${ALL_SPECIES_IDS.length}종)`, html, null, true);
        }

        function copyImageList() {
            const ta = document.getElementById('hidden-img-copy');
            if (!ta) return;
            ta.classList.remove('sr-only'); ta.select(); ta.setSelectionRange(0, 99999);
            try { document.execCommand('copy'); showToast('📋 이미지 파일명 목록이 복사되었습니다!'); } catch (e) {}
            ta.classList.add('sr-only');
        }

        /* ==========================================================================
           9. 유틸리티 & 전역 바인딩
           ========================================================================== */
        function setBattleLog(html) { const el = document.getElementById('battle-log'); if (el) el.innerHTML = html; }
        function triggerAnim(elId, cls) {
            const el = document.getElementById(elId);
            if (!el) return;
            el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
            el.addEventListener('animationend', () => el.classList.remove(cls), { once: true });
        }
        function spawnFloat(elId, text, colorCls) {
            const el = document.getElementById(elId);
            if (!el) return;
            const d = document.createElement('div');
            d.className = `dmg-float ${colorCls}`;
            d.textContent = text;
            el.appendChild(d);
            d.addEventListener('animationend', () => d.remove());
        }
        function showToast(msg) {
            const c = document.getElementById('toast-container');
            if (!c) return;
            const el = document.createElement('div');
            el.className = 'toast-item bg-slate-900/95 border border-cyan-400/60 text-cyan-100 text-xs font-bold px-3.5 py-2 rounded-full shadow-lg';
            el.textContent = msg;
            c.appendChild(el);
            el.addEventListener('animationend', () => el.remove());
        }
        let modalCb = null;
        function showModal(title, bodyHtml, onConfirm, infoOnly) {
            document.getElementById('modal-title').textContent = title;
            document.getElementById('modal-body').innerHTML = bodyHtml;
            const btn = document.getElementById('modal-confirm-btn');
            modalCb = onConfirm || null;
            btn.classList.toggle('hidden', !!infoOnly || !onConfirm);
            btn.onclick = () => { if (modalCb) modalCb(); closeModal(); };
            document.getElementById('custom-modal').classList.remove('hidden');
        }
        function closeModal() { document.getElementById('custom-modal').classList.add('hidden'); }
        function openResetModal() {
            showModal('⚠️ 데이터 초기화', '모든 메타 진행도, 해금된 스타터, 도감 데이터가 삭제됩니다. 초기화할까요?', () => {
                clearAllBattleTimers();
                localStorage.removeItem(SAVE_KEY);
                state = createDefaultState();
                saveGame();
                finishAndExitRun();
                showToast('데이터가 초기화되었습니다.');
            }, false);
        }

        function renderAll() {
            renderHeader();
            if (activeTab === 'run') {
                if (state.run) {
                    document.getElementById('view-run-prep').classList.add('hidden');
                    document.getElementById('view-combat').classList.remove('hidden');
                    document.getElementById('view-combat').classList.add('flex');
                    renderCombatUI();
                } else {
                    document.getElementById('view-combat').classList.add('hidden');
                    document.getElementById('view-combat').classList.remove('flex');
                    document.getElementById('view-run-prep').classList.remove('hidden');
                    renderRunPrep();
                }
            }
            if (activeTab === 'party') renderPartyTab();
            if (activeTab === 'lab') renderLabTab();
            if (activeTab === 'dex') renderDexTab();
        }

        window.switchTab = switchTab;
        window.setRunMode = (m) => { prepMode = m; renderRunPrep(); };
        window.togglePrepStarter = (sid) => {
            const idx = prepSelected.indexOf(sid);
            if (idx >= 0) prepSelected.splice(idx, 1);
            else {
                if (prepSelected.length >= 3) { showToast('최대 3마리까지 선택 가능합니다.'); return; }
                const used = prepSelected.reduce((s, id) => s + getSpecies(id).cost, 0);
                if (used + getSpecies(sid).cost > getMaxCost()) { showToast('코스트가 부족합니다!'); return; }
                prepSelected.push(sid);
            }
            renderRunPrep();
        };
        window.startNewRun = startNewRun;
        window.selectEnemyTarget = (idx) => { if (battle.enemies[idx] && battle.enemies[idx].alive) { battle.selectedEnemyIdx = idx; renderCombatUI(); } };
        window.playerAction = playerAction;
        window.confirmAbandonRun = confirmAbandonRun;
        window.finishAndExitRun = finishAndExitRun;
        window.rerollDraft = rerollDraft;
        window.pickDraftCard = pickDraftCard;
        window.switchIntermissionTab = switchIntermissionTab;
        window.proceedToNextWave = proceedToNextWave;
        window.toggleAutoAdvance = toggleAutoAdvance;
        window.selectBagItem = (id) => { draftState.selectedItemId = id; renderIntermissionBag(); };
        window.useRunItem = useRunItem;
        window.executeJogress = executeJogress;
        window.evolveRunMember = evolveRunMember;
        window.selectRunMon = selectRunMon;
        window.toggleActiveBench = toggleActiveBench;
        window.swapToSlot = swapToSlot;
        window.openCombatSwapModal = openCombatSwapModal;
        window.closeCombatSwapModal = closeCombatSwapModal;
        window.confirmCombatSwap = confirmCombatSwap;
        window.hatchGacha = hatchGacha;
        window.startHoldTrain = startHoldTrain;
        window.stopHoldTrain = stopHoldTrain;
        window.setDexTier = (v) => { dexFilterTier = v; renderDexTab(); };
        window.setDexAttr = (v) => { dexFilterAttr = v; renderDexTab(); };
        window.openDexDetail = openDexDetail;
        window.openImageListModal = openImageListModal;
        window.copyImageList = copyImageList;
        window.closeModal = closeModal;
        window.openResetModal = openResetModal;

        function init() {
            if (window.__digirogueInited) return;
            window.__digirogueInited = true;
            try {
                loadGame();
                if (state.run) startWaveBattle();
                else renderAll();
            } catch (err) {
                console.error('Init recovery:', err);
                state = createDefaultState();
                saveGame();
                renderAll();
            }
        }
        if (document.readyState === 'loading') {
            window.addEventListener('DOMContentLoaded', init);
        } else {
            init();
        }
        window.addEventListener('load', init);
    })();
    </script>

    <!-- PWA 서비스 워커 등록 -->
    <script>
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', function () {
                navigator.serviceWorker.register('./sw.js').catch(function () {});
            });
        }
    </script>
</body>
</html>
