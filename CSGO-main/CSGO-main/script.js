// ============================================================
// A3‑ULTRA — FULL MERGED SCRIPT.JS (PART 1 / 5)
// ============================================================

// ------------------------------------------------------------
// GLOBAL STATE
// ------------------------------------------------------------
window.STATE = {
    users: {},
    currentUser: null,
    lastUser: null,
    ownerAuthenticated: false,
    flags: {
        godMode: false,
        luckMode: false
    },
    clicker: {
        clicks: 0,
        lastClickTimes: []
    },
    blackjack: {
        deck: [],
        player: [],
        dealer: [],
        active: false,
        bet: 100
    }
};


// ------------------------------------------------------------
// DOM REFERENCES
// ------------------------------------------------------------

// Login
const loginContainer = document.getElementById("loginContainer");
const loginUsername = document.getElementById("loginUsername");
const loginPassword = document.getElementById("loginPassword");
const loginBtn = document.getElementById("loginBtn");
const loginError = document.getElementById("loginError");

// Game area
const gameArea = document.getElementById("gameArea");

// HUD
const hudUsername = document.getElementById("hudUsername");
const moneyDisplay = document.getElementById("moneyDisplay");
const caseCountDisplay = document.getElementById("caseCountDisplay");
const clickCountDisplay = document.getElementById("clickCountDisplay");
const cpsDisplay = document.getElementById("cpsDisplay");
const xpFill = document.getElementById("xpFill");
const xpText = document.getElementById("xpText");

// Clicker
const bigClickBtn = document.getElementById("bigClickBtn");
const dailyBonusBtn = document.getElementById("dailyBonusBtn");
const dailyBonusStatus = document.getElementById("dailyBonusStatus");

// Cases
const casePriceValue = document.getElementById("casePriceValue");
const open10PriceValue = document.getElementById("open10Price");
const openCaseBtn = document.getElementById("openCaseBtn");
const open10CasesBtn = document.getElementById("open10CasesBtn");
const caseResult = document.getElementById("caseResult");
const caseSelectGrid = document.getElementById("caseSelectGrid");
const selectedCaseArt = document.getElementById("selectedCaseArt");
const selectedCaseName = document.getElementById("selectedCaseName");
const selectedCaseDescription = document.getElementById("selectedCaseDescription");
const selectedCaseEyebrow = document.getElementById("selectedCaseEyebrow");
const selectedCaseTag = document.getElementById("selectedCaseTag");
const caseContentsBtn = document.getElementById("caseContentsBtn");
const caseContentsModal = document.getElementById("caseContentsModal");
const caseContentsTitle = document.getElementById("caseContentsTitle");
const caseContentsSummary = document.getElementById("caseContentsSummary");
const caseContentsList = document.getElementById("caseContentsList");
const closeCaseContentsBtn = document.getElementById("closeCaseContentsBtn");
const casePreviewStrip = document.getElementById("casePreviewStrip");
const casePreviewCaseName = document.getElementById("casePreviewCaseName");
const rollViewport = document.getElementById("rollViewport");
const rollStrip = document.getElementById("rollStrip");
const caseSpinModal = document.getElementById("caseSpinModal");
const caseSpinTitle = document.getElementById("caseSpinTitle");
const caseSpinSubtitle = document.getElementById("caseSpinSubtitle");
const skipRollBtn = document.getElementById("skipRollBtn");
const rebirthBtn = document.getElementById("rebirthBtn");
const rebirthModal = document.getElementById("rebirthModal");
const rebirthConfirmBtn = document.getElementById("rebirthConfirmBtn");
const rebirthCancelBtn = document.getElementById("rebirthCancelBtn");
const rebirthProgressLabel = document.getElementById("rebirthProgressLabel");
const rebirthProgressFill = document.getElementById("rebirthProgressFill");
const rebirthCount = document.getElementById("rebirthCount");
const inventoryCapacity = document.getElementById("inventoryCapacity");
const upgradeNotice = document.getElementById("upgradeNotice");
let caseRollBusy = false;
const CASE_ROLL_DURATION_MS = 7200;
let caseRollTimer = null;
let pendingCaseRollFinish = null;
let caseRollTargetX = 0;
let caseRollWinnerCard = null;
let caseRollStrips = [];
let caseRollTargets = [];
let caseRollWinnerCards = [];

// Inventory
const inventoryGrid = document.getElementById("inventoryGrid");
const inventorySearch = document.getElementById("inventorySearch");
const inventorySort = document.getElementById("inventorySort");
const inventoryNotice = document.getElementById("inventoryNotice");
const selectVisibleInventory = document.getElementById("selectVisibleInventory");
const selectedInventoryCount = document.getElementById("selectedInventoryCount");
const sellSelectedBtn = document.getElementById("sellSelectedBtn");
const skinInspectModal = document.getElementById("skinInspectModal");
const skinInspectArt = document.getElementById("skinInspectArt");
const skinInspectName = document.getElementById("skinInspectName");
const skinInspectRarity = document.getElementById("skinInspectRarity");
const skinInspectWear = document.getElementById("skinInspectWear");
const skinInspectFloat = document.getElementById("skinInspectFloat");
const skinInspectValue = document.getElementById("skinInspectValue");
const skinInspectCase = document.getElementById("skinInspectCase");
const equipSkinBtn = document.getElementById("equipSkinBtn");
const inspectSellBtn = document.getElementById("inspectSellBtn");
const closeSkinInspectBtn = document.getElementById("closeSkinInspectBtn");
let selectedInventoryItemIds = new Set();
let inspectingItem = null;
let confirmingBulkSale = false;
let bulkSaleTimer = null;
let inventoryNoticeTimeout = null;
let inventorySortMode = "newest";

// Leaderboard
const leaderboardTable = document.getElementById("leaderboardTable");

// Settings
const themeSelect = document.getElementById("themeSelect");
const sfxToggle = document.getElementById("sfxToggle");
const streamerModeToggle = document.getElementById("streamerModeToggle");

// Owner / Admin
const openOwnerPanelBtn = document.getElementById("openOwnerPanelBtn");
const ownerLoginModal = document.getElementById("ownerLoginModal");
const ownerPanelModal = document.getElementById("ownerPanelModal");
const ownerUserInput = document.getElementById("ownerUserInput");
const ownerPassInput = document.getElementById("ownerPassInput");
const ownerLoginBtn = document.getElementById("ownerLoginBtn");
const ownerLoginCancelBtn = document.getElementById("ownerLoginCancelBtn");
const ownerLoginError = document.getElementById("ownerLoginError");
const ownerPanelCloseBtn = document.getElementById("ownerPanelCloseBtn");

const ownerTabs = document.querySelectorAll(".admin-tab");
const ownerTabContents = document.querySelectorAll(".admin-tab-content");

// Owner buttons
const opInfiniteMoneyBtn = document.getElementById("opInfiniteMoneyBtn");
const opInfiniteXpBtn = document.getElementById("opInfiniteXpBtn");
const opMaxLevelBtn = document.getElementById("opMaxLevelBtn");
const opGodModeBtn = document.getElementById("opGodModeBtn");
const opLuckModeBtn = document.getElementById("opLuckModeBtn");

const spawnItemBtn = document.getElementById("spawnItemBtn");
const spawnHyperBtn = document.getElementById("spawnHyperBtn");
const spawnContrabandBtn = document.getElementById("spawnContrabandBtn");
const spawnKnifeBtn = document.getElementById("spawnKnifeBtn");
const invItemIdInput = document.getElementById("invItemIdInput");
const invDuplicateBtn = document.getElementById("invDuplicateBtn");
const invDeleteBtn = document.getElementById("invDeleteBtn");

const trollFakePullBtn = document.getElementById("trollFakePullBtn");
const trollFakeBalanceBtn = document.getElementById("trollFakeBalanceBtn");
const trollGhostInventoryBtn = document.getElementById("trollGhostInventoryBtn");
const trollScreenShakeBtn = document.getElementById("trollScreenShakeBtn");
const trollFlashbangBtn = document.getElementById("trollFlashbangBtn");
const trollInvertControlsBtn = document.getElementById("trollInvertControlsBtn");
const trollForceCaseBtn = document.getElementById("trollForceCaseBtn");
const trollForceMysteryBtn = document.getElementById("trollForceMysteryBtn");
const trollForceBadLuckBtn = document.getElementById("trollForceBadLuckBtn");
const trollForceGoodLuckBtn = document.getElementById("trollForceGoodLuckBtn");
const trollFakeBanBtn = document.getElementById("trollFakeBanBtn");

// Mystery Box
const openMysteryBtn = document.getElementById("openMysteryBtn");
const mysteryResult = document.getElementById("mysteryResult");

// Blackjack
const bjPlayerEl = document.getElementById("bjPlayer");
const bjDealerEl = document.getElementById("bjDealer");
const bjHitBtn = document.getElementById("bjHitBtn");
const bjStandBtn = document.getElementById("bjStandBtn");
const bjDealBtn = document.getElementById("bjDealBtn");
const bjBetSelect = document.getElementById("bjBetSelect");
const bjPlayerScore = document.getElementById("bjPlayerScore");
const bjDealerScore = document.getElementById("bjDealerScore");
const bjResult = document.getElementById("bjResult");
const bjCustomBetInput = document.getElementById("bjCustomBet");
const bjBetHint = document.getElementById("bjBetHint");

// Debug console
const debugConsole = document.getElementById("debugConsole");
const debugBody = document.getElementById("debugBody");

// Views
const views = document.querySelectorAll(".view");
const sideButtons = document.querySelectorAll(".side-btn");

// ============================================================
// DEBUG LOG
// ============================================================
function logDebug(msg) {
    if (!debugBody) return;
    const time = new Date().toLocaleTimeString();
    debugBody.textContent += `[${time}] ${msg}\n`;
    debugBody.scrollTop = debugBody.scrollHeight;
}

document.addEventListener("keydown", e => {
    if (e.key === "F2") {
        if (!debugConsole) return;
        debugConsole.style.display =
            debugConsole.style.display === "flex" ? "none" : "flex";
    }
});

// ============================================================
// STORAGE: LOAD / SAVE USERS + LAST USER
// ============================================================
let _saveUsersTimeout = null;

function saveAllUsers() {
    if (!STATE || !STATE.users) return;
    if (_saveUsersTimeout) return;

    _saveUsersTimeout = setTimeout(() => {
        _saveUsersTimeout = null;
        try {
            localStorage.setItem("A3_USERS", JSON.stringify(STATE.users));
            if (STATE.currentUser) {
                localStorage.setItem("A3_LAST_USER", STATE.currentUser.username);
            }
        } catch (e) {
            logDebug("Save error: " + e.message);
        }
    }, 200);
}

function loadAllUsers() {
    try {
        const raw = localStorage.getItem("A3_USERS");
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object") {
                STATE.users = parsed;
            }
        }
        const last = localStorage.getItem("A3_LAST_USER");
        if (last) STATE.lastUser = last;
    } catch (e) {
        logDebug("Load error: " + e.message);
    }
}

// ============================================================
// USER / LOGIN / AUTO-LOGIN
// ============================================================
function createDefaultUser(username, password) {
    return {
        username,
        password,
        money: 200,
        starterBonusClaimed: true,
        cases: 0,
        clicks: 0,
        cps: 0,
        xp: 0,
        xpClickProgress: 0,
        level: 1,
        xpToNext: 100,
        inventory: [],
        equippedSkinId: null,
        pendingCaseDrops: [],
        claimedCollections: [],
        dailyBonusDate: null,
        rebirths: 0,
        rebirthBonus: 0,
        upgrades: {
            clickPower: 1,
            autoClicker: 0,
            luckBoost: 0,
            caseDiscount: 0,
            xpBoost: 0,
            inventorySize: 0,
            rebirthBoost: 0
        },
        settings: {
            theme: "darkmatter",
            sfx: true,
            streamerMode: false
        },
        lastMysteryAt: null,
        upgradeVersion: 2
    };
}

function normalizeUserData(user) {
    if (!user.starterBonusClaimed) {
        user.money = Math.max(0, Number(user.money) || 0) + 200;
        user.starterBonusClaimed = true;
    }
    user.upgrades = {
        clickPower: 1,
        autoClicker: 0,
        luckBoost: 0,
        caseDiscount: 0,
        xpBoost: 0,
        inventorySize: 0,
        rebirthBoost: 0,
        ...(user.upgrades || {})
    };
    if ((user.upgradeVersion || 0) < 2) {
        user.upgrades.inventorySize = Math.max(0, Number(user.upgrades.inventorySize || 0) - 50);
        user.upgradeVersion = 2;
    }
    if (!Array.isArray(user.inventory)) user.inventory = [];
    user.equippedSkinId = user.equippedSkinId || null;
    user.inventory.forEach(item => {
        if (!item.id) item.id = "item_" + Math.random().toString(36).slice(2);
        item.value = Math.max(getItemSaleFloor(item), Math.floor(Number(item.value) || 0));
        if (!Number.isFinite(Number(item.float))) item.float = (Math.random()).toFixed(4);
    });
    if (user.equippedSkinId && !user.inventory.some(item => item.id === user.equippedSkinId)) user.equippedSkinId = null;
    if (!Array.isArray(user.pendingCaseDrops)) user.pendingCaseDrops = [];
    if (!Array.isArray(user.claimedCollections)) user.claimedCollections = [];
    if (typeof user.dailyBonusDate !== "string") user.dailyBonusDate = null;
    user.rebirths = Math.max(0, Number(user.rebirths || 0));
    user.rebirthBonus = Math.max(0, Number(user.rebirthBonus || user.rebirths * 0.25));
    user.settings = { theme: "darkmatter", sfx: true, streamerMode: false, ...(user.settings || {}) };
    user.money = Math.max(0, Number(user.money) || 0);
    user.cases = Math.max(0, Number(user.cases) || 0);
    user.clicks = Math.max(0, Number(user.clicks) || 0);
    user.cps = Math.max(0, Number(user.cps) || 0);
    user.xp = Math.max(0, Number(user.xp) || 0);
    user.xpClickProgress = Math.max(0, Math.min(4, Math.floor(Number(user.xpClickProgress) || 0)));
    user.level = Math.max(1, Number(user.level) || 1);
    user.xpToNext = Math.max(100, Number(user.xpToNext) || 100);
    return user;
}

function getInventoryCapacity(user = STATE.currentUser) {
    if (!user) return 50;
    const level = Math.min(50, Math.max(0, Number(user.upgrades?.inventorySize) || 0));
    return 50 + level * 10;
}

function canAddInventoryItems(count = 1, user = STATE.currentUser) {
    if (!user) return false;
    return (user.inventory || []).length + count <= getInventoryCapacity(user);
}

function getRebirthCost(user = STATE.currentUser) {
    return 25000 * ((user?.rebirths || 0) + 1);
}

function getRebirthReward(user = STATE.currentUser) {
    return 0.25 + (Number(user?.upgrades?.rebirthBoost) || 0) * 0.05;
}

function getRebirthMultiplier(user = STATE.currentUser) {
    return 1 + (Number(user?.rebirthBonus) || 0);
}

function updateRebirthUI() {
    const user = STATE.currentUser;
    if (!user) return;
    const cost = getRebirthCost(user);
    const money = Number(user.money) || 0;
    const ready = money >= cost;
    const progress = Math.min(100, (money / cost) * 100);
    const moneyText = `$${money.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
    const costText = `$${cost.toLocaleString()}`;
    const rewardText = `+${Math.round(getRebirthReward(user) * 100)}%`;
    if (rebirthProgressLabel) rebirthProgressLabel.textContent = `${moneyText} / ${costText}`;
    if (rebirthProgressFill) rebirthProgressFill.style.width = `${progress}%`;
    if (rebirthCount) rebirthCount.textContent = `R${user.rebirths || 0}`;
    if (rebirthBtn) {
        rebirthBtn.classList.toggle("is-ready", ready);
        rebirthBtn.title = ready ? `Ready to rebirth for ${rewardText} permanent earnings.` : `${costText} needed to rebirth.`;
    }
    const gain = document.getElementById("rebirthGainText");
    const requirement = document.getElementById("rebirthRequirementText");
    const available = document.getElementById("rebirthAvailableText");
    if (gain) gain.textContent = rewardText;
    if (requirement) requirement.textContent = costText;
    if (available) {
        const remainingText = `$${Math.ceil(cost - money).toLocaleString()}`;
        available.textContent = ready ? `Current wallet: ${moneyText} · Ready` : `Current wallet: ${moneyText} · ${remainingText} more needed`;
    }
    if (rebirthConfirmBtn) {
        rebirthConfirmBtn.disabled = !ready;
        rebirthConfirmBtn.textContent = ready ? `Rebirth · ${costText}` : `Need ${costText}`;
    }
}

function performRebirth() {
    const user = STATE.currentUser;
    if (!user || user.money < getRebirthCost(user)) return;
    const nextBonus = getRebirthReward(user);
    const preservedRebirthBoost = Number(user.upgrades.rebirthBoost) || 0;
    const storageLevelsToKeep = Math.max(0, Math.ceil(((user.inventory || []).length - 50) / 10));
    user.rebirths = (user.rebirths || 0) + 1;
    user.rebirthBonus = (Number(user.rebirthBonus) || 0) + nextBonus;
    user.money = 0;
    user.cases = 0;
    user.clicks = 0;
    user.cps = 0;
    user.xp = 0;
    user.xpClickProgress = 0;
    user.level = 1;
    user.xpToNext = 100;
    user.upgrades = {
        clickPower: 1,
        autoClicker: 0,
        luckBoost: 0,
        caseDiscount: 0,
        xpBoost: 0,
        inventorySize: storageLevelsToKeep,
        rebirthBoost: preservedRebirthBoost
    };
    STATE.clicker.lastClickTimes = [];
    STATE.clicker.clicks = 0;
    STATE.blackjack.active = false;
    updateMoney(0);
    updateCases(0);
    updateClickerDisplay();
    updateXP(0);
    updateCasePriceUI();
    updateUpgradeCards();
    updateRebirthUI();
    renderInventory();
    saveAllUsers();
    if (rebirthModal) rebirthModal.classList.add("hidden");
    logDebug(`Rebirth complete: ${user.rebirths} rebirths, +${Math.round(nextBonus * 100)}% permanent earnings.`);
}

if (rebirthBtn) rebirthBtn.addEventListener("click", () => {
    updateRebirthUI();
    rebirthModal?.classList.remove("hidden");
});
if (rebirthCancelBtn) rebirthCancelBtn.addEventListener("click", () => rebirthModal?.classList.add("hidden"));
if (rebirthConfirmBtn) rebirthConfirmBtn.addEventListener("click", performRebirth);
if (rebirthModal) {
    rebirthModal.addEventListener("click", event => {
        if (event.target === rebirthModal) rebirthModal.classList.add("hidden");
    });
}
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && rebirthModal && !rebirthModal.classList.contains("hidden")) rebirthModal.classList.add("hidden");
});

function setCurrentUser(user) {
    normalizeUserData(user);
    STATE.ownerAuthenticated = false;
    selectedInventoryItemIds.clear();
    confirmingBulkSale = false;
    STATE.currentUser = user;
    if (hudUsername) hudUsername.textContent = user.username;
    initializeUI();
    saveAllUsers();
}

function handleLogin() {
    const user = (loginUsername?.value || "").trim();
    const pass = (loginPassword?.value || "").trim();

    if (!user || !pass) {
        if (loginError) {
            loginError.textContent = "Enter username and password.";
            loginError.style.display = "block";
        }
        return;
    }

    if (!STATE.users[user]) {
        STATE.users[user] = createDefaultUser(user, pass);
        logDebug("Created new user: " + user);
    } else {
        if (STATE.users[user].password !== pass) {
            if (loginError) {
                loginError.textContent = "Incorrect password.";
                loginError.style.display = "block";
            }
            return;
        }
    }

    if (loginError) loginError.style.display = "none";
    setCurrentUser(STATE.users[user]);

    if (loginContainer) loginContainer.style.display = "none";
    if (gameArea) gameArea.style.display = "flex";

    logDebug("User logged in: " + user);
}

if (loginBtn) loginBtn.addEventListener("click", handleLogin);
if (loginPassword) {
    loginPassword.addEventListener("keydown", e => {
        if (e.key === "Enter") handleLogin();
    });
}
if (loginUsername) {
    loginUsername.addEventListener("keydown", e => {
        if (e.key === "Enter") handleLogin();
    });
}

// Auto-login last user if exists
function tryAutoLogin() {
    if (!STATE.lastUser) return;
    const u = STATE.users[STATE.lastUser];
    if (!u) return;

    setCurrentUser(u);
    if (loginContainer) loginContainer.style.display = "none";
    if (gameArea) gameArea.style.display = "flex";
    logDebug("Auto-logged in as: " + u.username);
}

// ============================================================
// VIEW SWITCHING
// ============================================================
function showView(id) {
    views.forEach(v => v.classList.remove("active"));
    const target = document.getElementById(id);
    if (target) target.classList.add("active");
    sideButtons.forEach(btn => btn.classList.toggle("active", btn.getAttribute("data-view-target") === id));
}

sideButtons.forEach(btn => {
    const target = btn.getAttribute("data-view-target");
    if (!target) return;
    btn.addEventListener("click", () => {
        showView(target);
    });
});

document.querySelectorAll(".quick-card[data-view-target]").forEach(btn => {
    btn.addEventListener("click", () => showView(btn.getAttribute("data-view-target")));
});

// ============================================================
// BASIC UI HELPERS (HEADERS ONLY, IMPLEMENTED IN LATER PARTS)
// ============================================================
function updateMoney(delta) {}
function updateCases(delta) {}
function updateClickerDisplay() {}
function updateXP(amount) {}
function renderInventory() {}
function renderLeaderboard() {}
function updateCasePriceUI() {}
function applyTheme(themeKey) {}
function loadUserSettings() {}

// ============================================================
// INITIALIZE UI AFTER LOGIN
// ============================================================
function initializeUI() {
    if (!STATE.currentUser) return;

    // Money / cases / clicks / cps / xp
    updateMoney(0);
    updateCases(0);
    updateClickerDisplay();
    updateXP(0);
    bjSyncControls();
    updateRebirthUI();

    // Inventory
    renderInventory();

    // Leaderboard
    renderLeaderboard();

    // Case price
    updateCasePriceUI();
    updateUpgradeCards();
    updateCollectionSummary();
    updateDailyBonusUI();
    updateCaseChoiceControls();
    if (STATE.currentUser.pendingCaseDrops.length) {
        const pending = STATE.currentUser.pendingCaseDrops;
        revealCaseDrop(pending[pending.length - 1], pending.length, pending);
    }
    updateLoadoutDisplay();

    // Settings / theme
    loadUserSettings();

    // Owner button visibility
    if (openOwnerPanelBtn) {
        if (isOwnerUser(STATE.currentUser)) {
            openOwnerPanelBtn.style.display = "block";
        } else {
            openOwnerPanelBtn.style.display = "none";
        }
    }

    // Default view
    showView("clickerView");
}

// ============================================================
// BOOTSTRAP
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
    loadAllUsers();
    logDebug("A3‑ULTRA booting…");
    tryAutoLogin();
});
// ============================================================
// PART 2 / 5 — MONEY, XP, CLICKER, CASE SYSTEM BASE
// ============================================================

// ------------------------------------------------------------
// MONEY
// ------------------------------------------------------------
function updateMoney(delta) {
    if (!STATE.currentUser) return;

    STATE.currentUser.money = Math.max(0, Math.round((STATE.currentUser.money + delta) * 100) / 100);

    if (moneyDisplay)
        moneyDisplay.textContent = "$" + STATE.currentUser.money.toLocaleString(undefined, { maximumFractionDigits: 2 });

    updateUpgradeCards();
    updateCollectionSummary();
    updateRebirthUI();
    bjSyncControls();
    saveAllUsers();
}

// ------------------------------------------------------------
// CASES
// ------------------------------------------------------------
function updateCases(delta) {
    if (!STATE.currentUser) return;

    STATE.currentUser.cases += delta;
    if (STATE.currentUser.cases < 0) STATE.currentUser.cases = 0;

    if (caseCountDisplay)
        caseCountDisplay.textContent = STATE.currentUser.cases;

    saveAllUsers();
}

// ------------------------------------------------------------
// CLICKER DISPLAY
// ------------------------------------------------------------
function updateClickerDisplay() {
    if (!STATE.currentUser) return;

    if (clickCountDisplay)
        clickCountDisplay.textContent = STATE.currentUser.clicks;

    if (cpsDisplay) {
        const autoRate = Number(STATE.currentUser.upgrades?.autoClicker) || 0;
        cpsDisplay.textContent = (STATE.currentUser.cps + autoRate).toFixed(1);
    }
}

// ------------------------------------------------------------
// XP + LEVELING
// ------------------------------------------------------------
function updateXP(amount) {
    if (!STATE.currentUser) return;

    const user = STATE.currentUser;

    // XP boost upgrade
    const boost = 1 + Math.min(0.5, (Number(user.upgrades.xpBoost) || 0) * 0.05);
    const xpGain = Math.max(0, Number(amount) || 0) * boost;

    user.xp += xpGain;

    // Level up loop
    while (user.xp >= user.xpToNext) {
        user.xp -= user.xpToNext;
        user.level++;
        user.xpToNext = Math.floor(user.xpToNext * 1.35 + 25);
        logDebug(`Level up! Now level ${user.level}`);
    }

    // Update XP bar
    const pct = (user.xp / user.xpToNext) * 100;
    if (xpFill) xpFill.style.width = pct + "%";
    if (xpText) xpText.textContent = `Level ${user.level} • ${Math.floor(user.xp)} / ${user.xpToNext} XP · XP every 5 clicks`;
    updateCollectionSummary();

    saveAllUsers();
}

function awardClickXP(clickCount = 1) {
    const user = STATE.currentUser;
    if (!user) return;
    user.xpClickProgress = Math.max(0, Number(user.xpClickProgress) || 0) + Math.max(0, Math.floor(Number(clickCount) || 0));
    const earned = Math.floor(user.xpClickProgress / 5);
    user.xpClickProgress %= 5;
    if (earned > 0) updateXP(earned);
}

// ------------------------------------------------------------
// CLICKER SYSTEM
// ------------------------------------------------------------
if (bigClickBtn) {
    bigClickBtn.addEventListener("click", () => {
        if (!STATE.currentUser) return;

        const power = (STATE.currentUser.upgrades.clickPower || 1) * getRebirthMultiplier();

        updateMoney(power);
        showEarnedCredit(power);
        STATE.currentUser.clicks++;
        awardClickXP(1);
        STATE.clicker.clicks = STATE.currentUser.clicks;

        // CPS tracking
        const now = Date.now();
        STATE.clicker.lastClickTimes.push(now);
        STATE.clicker.lastClickTimes = STATE.clicker.lastClickTimes.filter(
            t => now - t < 1000
        );

        STATE.currentUser.cps = STATE.clicker.lastClickTimes.length;

        updateClickerDisplay();
    });
}

function showEarnedCredit(amount) {
    if (!bigClickBtn) return;
    const floating = document.createElement("span");
    floating.className = "earned-credit-float";
    floating.textContent = `+$${Number(amount).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
    bigClickBtn.appendChild(floating);
    setTimeout(() => floating.remove(), 1000);
}

if (dailyBonusBtn) {
    dailyBonusBtn.addEventListener("click", () => {
        const user = STATE.currentUser;
        if (!user || user.dailyBonusDate === getLocalDayKey()) return;
        user.dailyBonusDate = getLocalDayKey();
        updateMoney(150);
        updateDailyBonusUI();
    });
}

function getLocalDayKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function updateDailyBonusUI() {
    const user = STATE.currentUser;
    if (!user || !dailyBonusBtn) return;
    const claimed = user.dailyBonusDate === getLocalDayKey();
    dailyBonusBtn.disabled = claimed;
    dailyBonusBtn.innerHTML = claimed ? "Claimed today <span>✓</span>" : "Claim credits <span>↗</span>";
    if (dailyBonusStatus) dailyBonusStatus.textContent = claimed ? "Next stipend arrives tomorrow." : "One claim each day · +$150";
}

function tickAutoClicker() {
    const user = STATE.currentUser;
    if (!user) return;
    const now = Date.now();
    STATE.clicker.lastClickTimes = STATE.clicker.lastClickTimes.filter(time => now - time < 1000);
    user.cps = STATE.clicker.lastClickTimes.length;
    const rate = Number(user.upgrades.autoClicker) || 0;
    if (rate > 0) {
        const earned = rate * (user.upgrades.clickPower || 1) * getRebirthMultiplier(user);
        user.clicks += rate;
        STATE.clicker.clicks = user.clicks;
        updateMoney(earned);
        awardClickXP(rate);
    }
    updateClickerDisplay();
}

setInterval(tickAutoClicker, 1000);

// ------------------------------------------------------------
// CASE PRICE CALCULATION
// ------------------------------------------------------------
const CASE_TYPES = [
    { id: "standard", name: "Standard Supply", label: "FIELD ISSUE", eyebrow: "A3 SUPPLY DROP", description: "Classic armory crate. A solid first shot at a new skin.", basePrice: 100, valueMultiplier: 1, art: "assets/cases/case-standard.png", odds: { milspec: 0.60, restricted: 0.20, classified: 0.12, covert: 0.06, contraband: 0.015, knives: 0.005 } },
    { id: "ember", name: "Crimson Protocol", label: "OPERATION CASE", eyebrow: "OPERATION EMBER", description: "A hot crate with boosted chances at covert and rare drops.", basePrice: 650, valueMultiplier: 1.25, art: "assets/cases/case-ember.png", odds: { milspec: 0.36, restricted: 0.25, classified: 0.19, covert: 0.13, contraband: 0.045, knives: 0.025 } },
    { id: "star", name: "Star Reserve", label: "CHAMPION SERIES", eyebrow: "STAR RESERVE", description: "A premium collection with a real shot at top tier finishes.", basePrice: 2400, valueMultiplier: 1.7, art: "assets/cases/case-star.png", odds: { milspec: 0.20, restricted: 0.21, classified: 0.21, covert: 0.20, contraband: 0.09, knives: 0.09 } },
    { id: "spectrum", name: "Spectrum Vault", label: "ULTRA RARE", eyebrow: "SPECTRUM VAULT", description: "The expensive vault. High tier drops are much more common.", basePrice: 8000, valueMultiplier: 2.4, art: "assets/cases/case-spectrum.png", odds: { milspec: 0.10, restricted: 0.17, classified: 0.23, covert: 0.25, contraband: 0.13, knives: 0.12 } }
];
let selectedCaseId = "standard";

function getSelectedCase() {
    return CASE_TYPES.find(caseType => caseType.id === selectedCaseId) || CASE_TYPES[0];
}

function getCasePrice(caseType = getSelectedCase()) {
    if (!STATE.currentUser) return caseType.basePrice;

    const discount = Math.min(0.20, (Number(STATE.currentUser.upgrades.caseDiscount) || 0) * 0.02);
    const factor = 1 - discount;

    return Math.max(10, Math.floor(caseType.basePrice * factor));
}

function getCaseDropValue(chosen, caseType = getSelectedCase()) {
    const generatedValue = Math.round((Number(chosen?.base) || 0) * 4 * caseType.valueMultiplier);
    return Math.max(generatedValue, Math.floor(caseType.basePrice * 0.7));
}

function getItemSaleFloor(item) {
    const caseType = CASE_TYPES.find(entry => entry.id === item?.caseId) || CASE_TYPES[0];
    return caseType ? Math.floor(caseType.basePrice * 0.7) : 0;
}

function updateCasePriceUI() {
    if (casePriceValue)
        casePriceValue.textContent = "$" + getCasePrice().toLocaleString();
    if (open10PriceValue)
        open10PriceValue.textContent = "$" + (getCasePrice() * 10).toLocaleString();
    renderCaseSelection();
    updateCaseOddsUI();
}

function renderCaseSelection() {
    if (!caseSelectGrid) return;
    const selected = getSelectedCase();
    if (selectedCaseName) selectedCaseName.textContent = selected.name;
    if (selectedCaseDescription) selectedCaseDescription.textContent = selected.description;
    if (selectedCaseEyebrow) selectedCaseEyebrow.textContent = selected.eyebrow;
    if (selectedCaseTag) selectedCaseTag.textContent = selected.label;
    if (selectedCaseArt) {
        selectedCaseArt.src = selected.art;
        selectedCaseArt.alt = `${selected.name} crate`;
    }
    renderSelectedCasePreview(selected);
    caseSelectGrid.innerHTML = "";
    CASE_TYPES.forEach(caseType => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `case-select-card${caseType.id === selected.id ? " is-selected" : ""}`;
        button.dataset.caseId = caseType.id;
        button.setAttribute("aria-pressed", String(caseType.id === selected.id));
        button.disabled = caseRollBusy || (STATE.currentUser?.pendingCaseDrops || []).length > 0;
        const image = document.createElement("img");
        image.src = caseType.art;
        image.alt = "";
        image.loading = "lazy";
        const copy = document.createElement("span");
        copy.className = "case-select-copy";
        const title = document.createElement("strong");
        title.textContent = caseType.name;
        const stats = document.createElement("span");
        stats.className = "case-select-stats";
        const odds = getCaseOdds(caseType);
        const rareChance = odds.hyper ? 100 : ((Number(odds.covert) || 0) + (Number(odds.contraband) || 0) + (Number(odds.knives) || 0)) * 100;
        stats.innerHTML = `<b>$${getCasePrice(caseType).toLocaleString()}</b><i>${rareChance.toFixed(1)}% top drops</i>`;
        copy.append(title, stats);
        button.append(image, copy);
        button.addEventListener("click", () => {
            if (caseRollBusy || (STATE.currentUser?.pendingCaseDrops || []).length > 0) return;
            selectedCaseId = caseType.id;
            updateCasePriceUI();
            setCaseMessage(`${caseType.name} selected. Ready to roll.`);
        });
        caseSelectGrid.appendChild(button);
    });
}

function renderSelectedCasePreview(caseType = getSelectedCase()) {
    if (!casePreviewStrip) return;
    if (casePreviewCaseName) casePreviewCaseName.textContent = caseType.name;
    casePreviewStrip.innerHTML = "";
    const tiers = [
        ["milspec", "Mil-Spec"], ["restricted", "Restricted"], ["classified", "Classified"],
        ["covert", "Covert"], ["contraband", "Contraband"], ["knives", "Knife"]
    ];
    const odds = getCaseOdds(caseType);
    tiers.forEach(([rarity, label]) => {
        const pool = ITEM_POOLS[rarity] || [];
        const chance = Number(odds[rarity]) || 0;
        if (!pool.length || chance <= 0) return;
        const drop = pool[Math.floor(Math.random() * pool.length)];
        const card = document.createElement("article");
        card.className = `case-preview-card rarity-${rarity}`;
        card.style.setProperty("--preview-index", String(casePreviewStrip.children.length));
        const art = document.createElement("div");
        art.className = "case-preview-art";
        setWeaponArt(art, { ...drop, rarity });
        const name = document.createElement("strong");
        name.textContent = drop.name;
        const chanceLabel = document.createElement("span");
        chanceLabel.className = "case-preview-chance";
        chanceLabel.textContent = `${label} · ${(chance * 100).toFixed(2)}% tier chance`;
        const value = document.createElement("b");
        value.textContent = `Preview value $${getCaseDropValue(drop, caseType).toLocaleString()}`;
        card.append(art, name, chanceLabel, value);
        casePreviewStrip.appendChild(card);
    });
}

// ------------------------------------------------------------
// ITEM POOLS
// ------------------------------------------------------------
const WEAPON_CATALOG = [
    ["CZ75-Auto", "cz75-auto", "milspec", 8], ["Desert Eagle", "desert-eagle", "restricted", 24],
    ["Dual Berettas", "dual-berettas", "milspec", 7], ["Five-SeveN", "five-seven", "milspec", 9],
    ["Glock-18 | Candy Apple", "glock-18", "milspec", 10], ["P2000", "p2000", "milspec", 8],
    ["P250", "p250", "milspec", 9], ["R8 Revolver", "r8-revolver", "restricted", 28],
    ["Tec-9", "tec-9", "milspec", 10], ["USP-S", "usp-s", "milspec", 12],
    ["AK-47 | Redline", "ak47", "covert", 200], ["AUG", "aug", "restricted", 25],
    ["AWP | Fever Dream", "awp", "classified", 75], ["FAMAS", "famas", "milspec", 12],
    ["G3SG1", "g3sg1", "restricted", 30], ["Galil AR", "galil-ar", "milspec", 11],
    ["M4A1-S | Decimator", "m4a1s", "classified", 65], ["M4A4 | The Emperor", "m4a4", "covert", 220],
    ["SCAR-20", "scar-20", "restricted", 28], ["SG 553", "sg-553", "restricted", 24],
    ["SSG 08", "ssg-08", "milspec", 12], ["MAC-10", "mac-10", "restricted", 22],
    ["MP5-SD", "mp5-sd", "milspec", 10], ["MP7", "mp7", "milspec", 9],
    ["MP9 | Dart", "mp9", "milspec", 8], ["PP-Bizon", "pp-bizon", "milspec", 7],
    ["P90", "p90", "restricted", 25], ["UMP-45", "ump-45", "milspec", 10],
    ["MAG-7", "mag-7", "milspec", 9], ["Nova", "nova", "milspec", 8],
    ["Sawed-Off", "sawed-off", "milspec", 10], ["XM1014", "xm1014", "restricted", 25],
    ["M249", "m249", "restricted", 30], ["Negev", "negev", "restricted", 22],
    ["Bayonet", "bayonet", "knives", 1700], ["Bowie Knife", "bowie-knife", "knives", 1800],
    ["Butterfly Knife | Doppler", "butterfly-knife", "knives", 2200], ["Classic Knife", "classic-knife", "knives", 1500],
    ["Falchion Knife", "falchion-knife", "knives", 1600], ["Flip Knife", "flip-knife", "knives", 1700],
    ["Gut Knife", "gut-knife", "knives", 1400], ["Huntsman Knife", "huntsman-knife", "knives", 1800],
    ["Karambit | Fade", "karambit", "knives", 3000], ["Kukri Knife", "kukri-knife", "knives", 2000],
    ["M9 Bayonet", "m9-bayonet", "knives", 2500], ["Navaja Knife", "navaja-knife", "knives", 1200],
    ["Nomad Knife", "nomad-knife", "knives", 1900], ["Paracord Knife", "paracord-knife", "knives", 1800],
    ["Shadow Daggers", "shadow-daggers", "knives", 1500], ["Skeleton Knife", "skeleton-knife", "knives", 2100],
    ["Stiletto Knife", "stiletto-knife", "knives", 2000], ["Survival Knife", "survival-knife", "knives", 1700],
    ["Talon Knife", "talon-knife", "knives", 2400], ["Ursus Knife", "ursus-knife", "knives", 1800],
    ["Zeus x27", "zeus-x27", "restricted", 20]
].map(([name, weapon, rarity, base]) => ({ name, weapon, rarity, base }));

const ITEM_POOLS = {
    milspec: WEAPON_CATALOG.filter(item => item.rarity === "milspec"),
    restricted: WEAPON_CATALOG.filter(item => item.rarity === "restricted"),
    classified: WEAPON_CATALOG.filter(item => item.rarity === "classified"),
    covert: WEAPON_CATALOG.filter(item => item.rarity === "covert"),
    contraband: [
        { name: "M4A4 | Howl", base: 1000, weapon: "m4a4" },
        { name: "AWP | Dragon Lore", base: 1400, weapon: "awp" }
    ],
    knives: WEAPON_CATALOG.filter(item => item.rarity === "knives"),
    hyper: [
        { name: "HYPER Dragon", base: 5000, weapon: "awp" },
        { name: "HYPER Death Ray", base: 12000, weapon: "zeus-x27" },
        { name: "HYPER Tickler", base: 8000, weapon: "mp9" },
        { name: "HYPER Bubble Wand", base: 33000, weapon: "zeus-x27" },
        { name: "HYPER Logan's Laser", base: 78000, weapon: "zeus-x27" },
        { name: "MRO's 10 days OSS", base: 90000, weapon: "zeus-x27" },
        { name: "DEATH Step on a Lego", base: 19000, weapon: "ak47" },
        { name: "CURSED Sword", base: 19000, weapon: "karambit" },
    ]
};

function getCaseOdds(caseType = getSelectedCase()) {
    if (STATE.flags.luckMode) return { hyper: 1 };
    const luckLevel = Math.min(20, Math.max(0, Number(STATE.currentUser?.upgrades?.luckBoost) || 0));
    const bonus = luckLevel * 0.0025;
    const baseOdds = caseType.odds;
    return {
        milspec: Math.max(0, baseOdds.milspec - bonus),
        restricted: baseOdds.restricted + bonus * 0.20,
        classified: baseOdds.classified + bonus * 0.25,
        covert: baseOdds.covert + bonus * 0.30,
        contraband: baseOdds.contraband + bonus * 0.15,
        knives: baseOdds.knives + bonus * 0.10
    };
}

function chooseCaseRarity(caseType = getSelectedCase()) {
    let roll = Math.random();
    const odds = getCaseOdds(caseType);
    for (const [rarity, probability] of Object.entries(odds)) {
        roll -= probability;
        if (roll < 0) return rarity;
    }
    return Object.keys(odds).at(-1) || "milspec";
}

function updateCaseOddsUI() {
    const oddsList = document.querySelector(".odds-list");
    if (!oddsList) return;
    let hyperRow = oddsList.querySelector(".odds-row.rarity-hyper");
    if (!hyperRow) {
        hyperRow = document.createElement("div");
        hyperRow.className = "odds-row rarity-hyper";
        hyperRow.innerHTML = "<span>Ultra</span><strong>0.00%</strong>";
        oddsList.appendChild(hyperRow);
    }
    const odds = getCaseOdds();
    oddsList.querySelectorAll(".odds-row").forEach(row => {
        const rarity = [...row.classList].find(className => className.startsWith("rarity-"))?.slice(7);
        const chance = odds[rarity] || 0;
        row.hidden = chance <= 0;
        const value = row.querySelector("strong");
        if (value) value.textContent = `${(chance * 100).toFixed(2)}%`;
    });
    const note = document.querySelector(".odds-footnote");
    if (note) note.textContent = STATE.flags.luckMode
        ? "Owner luck mode is active: every case drops an Ultra item."
        : "Luck Boost moves a small share of Mil-Spec odds into rarer drops.";
}

const CASE_RARITY_LABELS = {
    milspec: "Mil-Spec",
    restricted: "Restricted",
    classified: "Classified",
    covert: "Covert",
    contraband: "Contraband",
    knives: "Knife",
    hyper: "Ultra"
};

function renderCaseContents(caseType = getSelectedCase()) {
    if (!caseContentsList || !caseContentsTitle || !caseContentsSummary) return;
    const odds = getCaseOdds(caseType);
    caseContentsTitle.textContent = `${caseType.name} contents`;
    caseContentsSummary.textContent = `Case price $${getCasePrice(caseType).toLocaleString()} · 70% minimum direct-sale value on drops · each item shares its rarity tier odds equally.`;
    caseContentsList.innerHTML = "";
    Object.entries(odds).forEach(([rarity, chance]) => {
        if (!(chance > 0)) return;
        const pool = ITEM_POOLS[rarity] || [];
        if (!pool.length) return;
        const group = document.createElement("section");
        group.className = `case-content-tier rarity-${rarity}`;
        const heading = document.createElement("header");
        heading.className = "case-content-tier-heading";
        const tierName = document.createElement("strong");
        tierName.textContent = CASE_RARITY_LABELS[rarity] || rarity;
        const tierChance = document.createElement("span");
        tierChance.textContent = `${(chance * 100).toFixed(2)}% rarity chance`;
        heading.append(tierName, tierChance);
        const items = document.createElement("div");
        items.className = "case-content-items";
        pool.forEach(drop => {
            const card = document.createElement("article");
            card.className = "case-content-item";
            const art = document.createElement("div");
            art.className = "case-content-art";
            const previewItem = { ...drop, rarity };
            setWeaponArt(art, previewItem);
            const name = document.createElement("strong");
            name.textContent = drop.name;
            const perItemChance = document.createElement("span");
            perItemChance.textContent = `${(chance * 100 / pool.length).toFixed(3)}% each`;
            const sellValue = document.createElement("b");
            sellValue.textContent = `Sell $${getCaseDropValue(drop, caseType).toLocaleString()}`;
            card.append(art, name, perItemChance, sellValue);
            items.appendChild(card);
        });
        group.append(heading, items);
        caseContentsList.appendChild(group);
    });
}

if (caseContentsBtn) caseContentsBtn.addEventListener("click", () => {
    renderCaseContents();
    caseContentsModal?.classList.remove("hidden");
});
if (closeCaseContentsBtn) closeCaseContentsBtn.addEventListener("click", () => caseContentsModal?.classList.add("hidden"));
if (caseContentsModal) caseContentsModal.addEventListener("click", event => {
    if (event.target === caseContentsModal) caseContentsModal.classList.add("hidden");
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && caseContentsModal && !caseContentsModal.classList.contains("hidden")) caseContentsModal.classList.add("hidden");
});

const WEAPON_ART_COLORS = {
    milspec: "#5da9ff",
    restricted: "#ae7bf4",
    classified: "#f15baf",
    covert: "#ff6067",
    contraband: "#ffb251",
    knives: "#51d4dc",
    hyper: "#ff4ac7"
};

const WEAPON_PROFILES = {
    ak47: { kind: "rifle", art: `<path class="weapon-shadow" d="M16 65h45l30 9 22-20h117l21 9h94v16h-89l-20 13H113L94 82H61L45 75H16Z"/><path class="weapon-skin" d="M106 59h116l18 8h84v8h-84l-19 10h-99l-17-12H96Z"/><path class="weapon-metal" d="M148 88h35l-3 33q-1 13-14 10l-16-8-4-27ZM126 53h72l-5-9h37l8 11h-20v7h-91Z"/><path class="weapon-detail" d="M112 64h53m-47 7h62m50 1h32m-170-1-12 13m-13-14v6m8-4v8m120 9 27-2m-47 3 6 22"/>` },
    m4a4: { kind: "rifle", art: `<path class="weapon-shadow" d="M20 67h53V56h34l8 11h123l21 8h84v15h-85l-24 13h-45l-12 30h-28l5-33h-41L93 83H73v-7H20Z"/><path class="weapon-skin" d="M109 61h120l19 9h77v7h-80l-22 11h-93l-15-13H97Z"/><path class="weapon-metal" d="M164 96h29l-8 35h-26ZM122 56h64v-9h34v12h-84Zm82 1h26v6h-26Z"/><path class="weapon-detail" d="M111 65h62m12 6h36m25 1h34m-143 7h36m-105-4h22m37 19-2 20m64-20-4 19"/>` },
    m4a1s: { kind: "rifle", art: `<path class="weapon-shadow" d="M19 68h55V57h31l9 10h111l20 8h44l8-6h47v13h-50l-8 5h-40l-23 13h-44l-11 30h-28l5-33h-41L94 83H73v-7H19Z"/><path class="weapon-skin" d="M106 61h121l18 9h42v7h-41l-22 11h-96l-17-13H96Z"/><path class="weapon-metal" d="M165 96h29l-9 35h-26ZM123 57h64v-9h33v12h-84Z"/><path class="weapon-detail" d="M111 65h54m47 6h27m-126 8h44m-100-5h20m94-17h22m50 1h35"/>` },
    awp: { kind: "sniper", art: `<path class="weapon-shadow" d="M15 69h66l22-12h132l20 9h92v13h-91l-23 13H119l-18 23H76l8-24H61L45 83H15Z"/><path class="weapon-skin" d="M99 62h133l17 8h86v7h-84l-22 11h-109l-17-12H91Z"/><path class="weapon-metal" d="M148 60h43V49h49v8h-16v7h-76ZM134 91h28l-13 24h-24ZM185 91h15l4 16h-13Z"/><path class="weapon-detail" d="M105 66h57m-48 7h67m62 0h30m-158 6h35m-89-4h20m80-23h19m9 0h28"/>` },
    glock: { kind: "pistol", art: `<path class="weapon-shadow" d="M38 54h191l19 13h68v18h-80l-17 43h-33l8-43H91L75 78H38Z"/><path class="weapon-skin" d="M50 59h173l16 12h63v9h-76l-18 8H91L74 74H50Z"/><path class="weapon-metal" d="M186 89h31l-14 36h-27ZM65 80h15l13 11h94v5H91l-18-12h-8Z"/><path class="weapon-detail" d="M65 65h112m-91 9h125m-140-5v6m9-6v6m9-6v6m50 22h28"/>` },
    deagle: { kind: "pistol", art: `<path class="weapon-shadow" d="M34 49h207l23 17h64v19h-86l-20 43h-36l8-43H91L74 76H34Z"/><path class="weapon-skin" d="M47 55h191l18 14h60v10h-78l-20 9H91L74 74H47Z"/><path class="weapon-metal" d="M180 91h34l-15 37h-30ZM85 56h50v6h-50Zm-13 25h23l12 9h40v5h-49Z"/><path class="weapon-detail" d="M62 61h126m-109 9h128m-143-5v6m11-6v6m72 22h34"/>` },
    p90: { kind: "smg", art: `<path class="weapon-shadow" d="M29 75h42V61h34l7-12h95l18 15h104v17h-64l-17 11H118l-16 23H77l8-25H66L50 87H29Z"/><path class="weapon-skin" d="M99 55h102l17 13h98v9h-90l-20 11h-84l-12-13H91Z"/><path class="weapon-metal" d="M147 89h34l-5 35h-27ZM124 47h77v7h-77ZM94 61h19v14H94Z"/><path class="weapon-detail" d="M103 60h54m-49 7h65m48 5h29m-88 7h40m-89-4h17m-21 17 17 7"/>` },
    mac10: { kind: "smg", art: `<path class="weapon-shadow" d="M33 67h49l13-12h112l18 11h96v17h-89l-19 12h-45l-5 29h-26l3-31h-39L91 83H33Z"/><path class="weapon-skin" d="M94 61h110l17 10h98v8h-89l-20 12h-44l-13-12H94Z"/><path class="weapon-metal" d="M157 91h28l-7 34h-27ZM144 49h28v15h-28ZM180 54h32v8h-32Z"/><path class="weapon-detail" d="M101 65h44m51 10h31m-128 1h37m-74-5v7m10-7v7m10-7v7m80-26v8"/>` },
    mp9: { kind: "smg", art: `<path class="weapon-shadow" d="M31 68h43l22-14h115l18 12h91v16h-81l-20 12h-43l-6 31h-26l4-33h-37L94 82H31Z"/><path class="weapon-skin" d="M92 60h116l17 10h92v8h-82l-20 12h-43l-12-12H92Z"/><path class="weapon-metal" d="M157 91h30l-8 34h-27ZM119 54h51v-9h27v12h-61Z"/><path class="weapon-detail" d="M102 64h61m53 8h31m-132 3h38m-103-5v7m10-7v7m10-7v7m91 17-3 22"/>` },
    famas: { kind: "rifle", art: `<path class="weapon-shadow" d="M18 68h61l22-13h113l17 10h91v15h-87l-20 14h-46l-10 34h-29l6-35h-39L95 82H69v-7H18Z"/><path class="weapon-skin" d="M99 61h119l16 8h84v7h-83l-19 12h-91l-14-13H94Z"/><path class="weapon-metal" d="M158 93h30l-9 35h-27ZM111 55h56v-8h26v12h-70Z"/><path class="weapon-detail" d="M105 65h48m-39 7h72m32 1h30m-137 7h28m-102-5h22m83-22v8"/>` },
    karambit: { kind: "knife", art: `<path class="weapon-shadow" d="M34 101 70 79q24-17 48-22l135-31 55 2-34 22-143 34q-20 6-39 25l-24 19-23-8Z"/><path class="weapon-skin" d="M94 70q16-7 31-10l127-29 39 1-29 17-132 30q-21 5-36 17l-13-9Z"/><path class="weapon-metal" d="M34 101 74 77l20 19-26 29-23-8Z"/><path class="weapon-detail" d="m106 72 140-32m-184 64 22 8m-15-17 20 13m-4-18 16 14"/>` },
    butterfly: { kind: "knife", art: `<path class="weapon-shadow" d="M39 87 75 58l126 12 95-26 31 5-28 24-93 20-130-9-22 23-22-13Z"/><path class="weapon-skin" d="m94 66 105 9 93-24 22 2-21 16-91 21-108-10Z"/><path class="weapon-metal" d="m39 87 40-32 22 17-25 20-18 15-22-13Zm158-9 23 3-13 22-19-10Z"/><path class="weapon-detail" d="m106 68 86 8m25-4 67-18M48 88l20 14m-9-24 21 15m122-1 16 8"/>` },
    energy: { kind: "energy", art: `<path class="weapon-shadow" d="M23 75h50l28-19h49l16-13 29 13 58 5 20-13 61 11-23 18-49 3-27 18h-59l-15 34h-29l6-36-48 1-18-12H23Z"/><path class="weapon-skin" d="m103 62 48-1 17-13 28 14 57 5 18-11 48 9-16 11-44 3-24 14h-57l-12-12-61 1Z"/><path class="weapon-metal" d="M158 95h31l-10 36h-26ZM116 57h31v-9h24l-4 13h-51Z"/><path class="weapon-detail" d="m111 67 43-1m27 3 45 5m31 1 27-3m-93 16 30 11m-100-27 17 12"/>` }
};

const WEAPON_IMAGE_BASE = "assets/weapons/";
const WEAPON_IMAGE_FILES = {
    "cz75-auto": "CZ75-Auto.png", "desert-eagle": "Desert_Eagle.png", "dual-berettas": "Dual_Berettas.png",
    "five-seven": "Five-SeveN.png", "glock-18": "Glock-18.png", glock: "Glock-18.png", p2000: "P2000.png",
    p250: "P250.png", "r8-revolver": "R8_Revolver.png", "tec-9": "Tec-9.png", "usp-s": "USP-S.png",
    ak47: "AK-47.png", aug: "AUG.png", awp: "AWP.png", famas: "FAMAS.png", g3sg1: "G3SG1.png",
    "galil-ar": "Galil_AR.png", m4a1s: "M4A1-S.png", m4a4: "M4A4.png", "scar-20": "SCAR-20.png",
    "sg-553": "SG_553.png", "ssg-08": "SSG_08.png", "mac-10": "MAC-10.png", mac10: "MAC-10.png",
    "mp5-sd": "MP5-SD.png", mp7: "MP7.png", mp9: "MP9.png", "pp-bizon": "PP-Bizon.png",
    p90: "P90.png", "ump-45": "UMP-45.png", "mag-7": "MAG-7.png", nova: "Nova.png",
    "sawed-off": "Sawed-Off.png", xm1014: "XM1014.png", m249: "M249.png", negev: "Negev.png",
    bayonet: "Bayonet.png", "bowie-knife": "Bowie_Knife.png", "butterfly-knife": "Butterfly_Knife.png",
    butterfly: "Butterfly_Knife.png", "classic-knife": "Classic_Knife.png", "falchion-knife": "Falchion_Knife.png",
    "flip-knife": "Flip_Knife.png", "gut-knife": "Gut_Knife.png", "huntsman-knife": "Huntsman_Knife.png",
    karambit: "Karambit.png", "kukri-knife": "Kukri_Knife.png", "m9-bayonet": "M9_Bayonet.png",
    "navaja-knife": "Navaja_Knife.png", "nomad-knife": "Nomad_Knife.png", "paracord-knife": "Paracord_Knife.png",
    "shadow-daggers": "Shadow_Daggers.png", "skeleton-knife": "Skeleton_Knife.png", "stiletto-knife": "Stiletto_Knife.png",
    "survival-knife": "Survival_Knife.png", "talon-knife": "Talon_Knife.png", "ursus-knife": "Ursus_Knife.png",
    "zeus-x27": "Zeus_x27.png", energy: "Zeus_x27.png", knife: "Karambit.png"
};
const WEAPON_SHAPE_FOR_MODEL = {
    "cz75-auto": "deagle", "desert-eagle": "deagle", "dual-berettas": "glock", "five-seven": "glock", "glock-18": "glock",
    p2000: "glock", p250: "glock", "r8-revolver": "deagle", "tec-9": "glock", "usp-s": "glock",
    aug: "m4a4", g3sg1: "awp", "galil-ar": "ak47", "scar-20": "awp", "sg-553": "ak47", "ssg-08": "awp",
    "mac-10": "mac10", "mp5-sd": "mp9", mp7: "mp9", "pp-bizon": "p90", "ump-45": "mac10",
    "mag-7": "mp9", nova: "awp", "sawed-off": "deagle", xm1014: "awp", m249: "ak47", negev: "ak47",
    bayonet: "karambit", "bowie-knife": "karambit", "butterfly-knife": "butterfly", "classic-knife": "karambit",
    "falchion-knife": "karambit", "flip-knife": "karambit", "gut-knife": "karambit", "huntsman-knife": "karambit",
    "kukri-knife": "karambit", "m9-bayonet": "karambit", "navaja-knife": "karambit", "nomad-knife": "karambit",
    "paracord-knife": "karambit", "shadow-daggers": "butterfly", "skeleton-knife": "karambit", "stiletto-knife": "karambit",
    "survival-knife": "karambit", "talon-knife": "karambit", "ursus-knife": "karambit", "zeus-x27": "energy"
};

function getWeaponCode(item = {}) {
    const requested = String(item.weapon || "").toLowerCase();
    if (WEAPON_IMAGE_FILES[requested]) return requested;
    const label = String(item.name || "").toLowerCase();
    if (label.includes("red ak")) return "ak47";
    if (label.includes("red m4") || label.includes("purple rifle") || label.includes("pink rifle")) return "m4a4";
    if (label.includes("blue smg") || label.includes("purple smg") || label.includes("bubble")) return "mp9";
    if (label.includes("blue pistol")) return "glock-18";
    if (label.includes("knife") || label.includes("sword")) return label.includes("butterfly") ? "butterfly-knife" : "karambit";
    if (label.includes("awp") || label.includes("sniper") || label.includes("dragon")) return "awp";
    if (label.includes("ak-47")) return "ak47";
    if (label.includes("m4a1-s")) return "m4a1s";
    if (label.includes("m4a4") || label.includes("m4")) return "m4a4";
    if (label.includes("desert eagle") || label.includes("deagle")) return "desert-eagle";
    if (label.includes("glock") || label.includes("pistol")) return "glock-18";
    if (label.includes("p90")) return "p90";
    if (label.includes("mac-10")) return "mac-10";
    if (label.includes("famas")) return "famas";
    if (label.includes("smg")) return "mp9";
    if (label.includes("laser") || label.includes("ray") || label.includes("oss")) return "zeus-x27";
    const match = WEAPON_CATALOG.find(weapon => label.startsWith(weapon.name.split("|")[0].trim().toLowerCase()));
    return match?.weapon || "m4a4";
}

function getWeaponProfile(item = {}) {
    const model = getWeaponCode(item);
    const shapeCode = WEAPON_SHAPE_FOR_MODEL[model] || model;
    const shape = WEAPON_PROFILES[shapeCode] || WEAPON_PROFILES.m4a4;
    return { model, kind: shape.kind, art: shape.art };
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char]));
}

function renderWeaponArtFallback(item = {}) {
    const label = String(item.name || "").toLowerCase();
    const profile = getWeaponProfile(item);
    let color = WEAPON_ART_COLORS[item.rarity] || WEAPON_ART_COLORS.milspec;
    let finish = "";
    let finishMark = `<path class="weapon-finish" d="m112 63 15 0-16 23h-14Zm32 0h8l-16 23h-8Zm25 0h7l-16 23h-7Z"/>`;
    if (label.includes("fade")) { color = "#e39b55"; finish = "#dc577b"; finishMark = `<path class="weapon-finish" d="m105 63 18 0-15 22H92Zm26 0 18 0-15 22h-18Zm27 0 18 0-15 22h-18Zm27 0 18 0-15 22h-18Z"/>`; }
    else if (label.includes("doppler")) { color = "#9468d9"; finish = "#67c8ef"; finishMark = `<path class="weapon-finish-line" d="M98 76q22-24 42-1t42-1 42 1m-122 8q20-15 39 0t40 0"/>`; }
    else if (label.includes("printstream")) { color = "#d8e4e9"; finish = "#67cde1"; finishMark = `<path class="weapon-finish-line" d="M102 68h90m-79 7h105m-82 7h56"/>`; }
    else if (label.includes("redline") || label.includes("howl")) { color = label.includes("howl") ? "#cf494f" : "#39434c"; finish = "#f05b59"; finishMark = `<path class="weapon-finish-line" d="m105 82 19-16 18 12 20-17 17 14 20-14"/>`; }
    else if (label.includes("asiimov") || label.includes("decimator")) { color = "#e77b42"; finish = "#e6e3dc"; finishMark = `<path class="weapon-finish" d="m100 62 27 0-17 23H91Zm43 0h18l-16 23h-18Zm37 0h19l-15 23h-19Z"/>`; }
    else if (label.includes("dragon")) { color = "#7d9e62"; finish = "#d94f46"; finishMark = `<path class="weapon-finish-line" d="m99 79 13-12 10 5 10-13 9 9 13-6 9 12 13-5 9 11"/>`; }
    const sheen = finish ? `<path class="weapon-finish-glow" d="M105 60h70v3h-70Zm80 0h23v3h-23Z"/>` : "";
    return `<svg class="weapon-svg weapon-${profile.kind} model-${profile.model}" viewBox="0 0 360 145" role="img" aria-label="${escapeHtml(item.name || profile.model)} illustration" style="--weapon-accent:${color};--weapon-finish:${finish || color}" xmlns="http://www.w3.org/2000/svg"><ellipse class="weapon-ground" cx="174" cy="133" rx="130" ry="7"/>${profile.art}${finishMark}${sheen}</svg>`;
}

function renderWeaponArt(item = {}) {
    const code = getWeaponCode(item);
    const file = WEAPON_IMAGE_FILES[code] || WEAPON_IMAGE_FILES.m4a4;
    const profile = getWeaponProfile(item);
    const alt = escapeHtml(`${item.name || profile.model} weapon image`);
    return `<span class="weapon-image-wrap"><img class="weapon-svg weapon-image weapon-${profile.kind} model-${profile.model}" src="${WEAPON_IMAGE_BASE}${file}" alt="${alt}" loading="lazy"></span>`;
}

function bindWeaponArtFallback(container, item) {
    const image = container?.querySelector(".weapon-image");
    if (!image) return;
    image.addEventListener("error", () => {
        const wrapper = image.closest(".weapon-image-wrap");
        if (wrapper) wrapper.outerHTML = renderWeaponArtFallback(item);
    }, { once: true });
}

function setWeaponArt(container, item) {
    if (!container) return;
    container.innerHTML = renderWeaponArt(item);
    bindWeaponArtFallback(container, item);
}

function updateLoadoutDisplay() {
    const featured = document.getElementById("featureWeaponArt");
    const label = document.getElementById("heroLoadoutName");
    const user = STATE.currentUser;
    if (!user || !featured) return;
    const equipped = user.inventory.find(item => item.id === user.equippedSkinId);
    const defaultSkin = { name: "M4A1-S | Printstream", rarity: "covert", weapon: "m4a1s" };
    setWeaponArt(featured, equipped || defaultSkin);
    if (label) label.textContent = equipped ? `LOADOUT · ${equipped.name}` : "FEATURED SKIN · EQUIP ONE FROM INVENTORY";
}

// ------------------------------------------------------------
// CASE ROLL (NO ANIMATION YET — JUST LOGIC)
// ------------------------------------------------------------
function rollCaseOnce(render = true, addToInventory = true, caseType = getSelectedCase()) {
    const poolName = chooseCaseRarity(caseType);
    const pool = ITEM_POOLS[poolName];
    const chosen = pool[Math.floor(Math.random() * pool.length)];

    const item = {
        id: "item_" + Math.random().toString(36).slice(2),
        name: chosen.name,
        weapon: chosen.weapon,
        rarity: poolName,
        float: (Math.random()).toFixed(4),
        value: getCaseDropValue(chosen, caseType),
        type: poolName,
        caseId: caseType.id,
        picture: ""
    };

    if (addToInventory) {
        STATE.currentUser.inventory.push(item);
        if (render) renderInventory();
    }

    return item;
}

// ------------------------------------------------------------
// INVENTORY RENDERER (BASE VERSION)
// ------------------------------------------------------------
function renderInventory() {
    if (!inventoryGrid || !STATE.currentUser) return;

    const inv = STATE.currentUser.inventory || [];
    const searchTerm = (inventorySearch?.value || "").trim().toLowerCase();
    inventorySortMode = inventorySort?.value || inventorySortMode;
    const rarityOrder = { hyper: -1, contraband: 0, knives: 1, covert: 2, classified: 3, restricted: 4, milspec: 5 };
    let entries = inv.map((item, index) => ({ item, index }));
    if (searchTerm) {
        entries = entries.filter(({ item }) => `${item.name || ""} ${item.rarity || ""}`.toLowerCase().includes(searchTerm));
    }
    entries.sort((a, b) => {
        if (inventorySortMode === "value-desc") return Number(b.item.value || 0) - Number(a.item.value || 0);
        if (inventorySortMode === "value-asc") return Number(a.item.value || 0) - Number(b.item.value || 0);
        if (inventorySortMode === "name") return String(a.item.name || "").localeCompare(String(b.item.name || ""));
        if (inventorySortMode === "rarity") return (rarityOrder[a.item.rarity] ?? 99) - (rarityOrder[b.item.rarity] ?? 99);
        return b.index - a.index;
    });
    inventoryGrid.innerHTML = "";
    const liveIds = new Set(inv.map(item => item.id));
    selectedInventoryItemIds = new Set([...selectedInventoryItemIds].filter(id => liveIds.has(id)));

    if (entries.length === 0) {
        const div = document.createElement("div");
        div.className = "inventory-empty";
        div.innerHTML = inv.length === 0
            ? `<span class="empty-glyph">◈</span><strong>Your collection starts here</strong><span>Open a case to find your first skin.</span>`
            : `<span class="empty-glyph">⌕</span><strong>No skins found</strong><span>Try a different name or finish.</span>`;
        inventoryGrid.appendChild(div);
        updateInventoryBulkControls([]);
        updateCollectionSummary();
        updateLoadoutDisplay();
        return;
    }

    entries.forEach(({ item }, idx) => {
        const div = document.createElement("div");
        div.className = "inventory-item rarity-" + (item.rarity || "milspec");
        div.dataset.itemId = item.id;
        div.tabIndex = 0;
        div.setAttribute("role", "button");
        div.setAttribute("aria-label", `Inspect ${item.name || "skin"}`);
        if (item.id === STATE.currentUser.equippedSkinId) div.classList.add("is-equipped");
        if (selectedInventoryItemIds.has(item.id)) div.classList.add("is-selected");
        const selectLabel = document.createElement("label");
        selectLabel.className = "inventory-select-item";
        selectLabel.title = "Select skin";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = selectedInventoryItemIds.has(item.id);
        checkbox.setAttribute("aria-label", `Select ${item.name || "skin"}`);
        checkbox.addEventListener("click", event => event.stopPropagation());
        checkbox.addEventListener("change", () => {
            if (checkbox.checked) selectedInventoryItemIds.add(item.id);
            else selectedInventoryItemIds.delete(item.id);
            div.classList.toggle("is-selected", checkbox.checked);
            updateInventoryBulkControls(entries.map(entry => entry.item));
        });
        selectLabel.appendChild(checkbox);
        const art = document.createElement("div");
        art.className = "weapon-art-frame";
        setWeaponArt(art, item);
        const info = document.createElement("div");
        info.className = "inventory-info";
        const rarity = document.createElement("span");
        rarity.className = "inventory-rarity";
        rarity.textContent = (item.rarity || "milspec").replace(/-/g, " ").toUpperCase();
        const name = document.createElement("strong");
        name.className = "inventory-name";
        name.textContent = item.name || "Unknown skin";
        const foot = document.createElement("div");
        foot.className = "inventory-foot";
        const float = document.createElement("span");
        float.textContent = `FLOAT ${Number(item.float || 0).toFixed(4)} · ${getWearLabel(item.float)}`;
        const value = document.createElement("strong");
        value.textContent = `$${Number(item.value || 0).toLocaleString()}`;
        foot.append(float, value);
        const index = document.createElement("span");
        index.className = "inventory-index";
        index.textContent = `#${String(idx + 1).padStart(2, "0")}`;
        const sell = document.createElement("button");
        sell.type = "button";
        sell.className = "inventory-sell";
        sell.setAttribute("aria-label", `Sell ${item.name || "skin"} for $${Number(item.value || 0).toLocaleString()}`);
        sell.textContent = `Sell for $${Number(item.value || 0).toLocaleString()}`;
        let confirmingSale = false;
        sell.addEventListener("click", () => {
            if (!confirmingSale) {
                confirmingSale = true;
                sell.classList.add("is-confirming");
                sell.textContent = `Confirm sale · +$${Number(item.value || 0).toLocaleString()}`;
                sell.title = "Click again within 4 seconds to confirm";
                setTimeout(() => {
                    if (!sell.isConnected || !confirmingSale) return;
                    confirmingSale = false;
                    sell.classList.remove("is-confirming");
                    sell.textContent = `Sell for $${Number(item.value || 0).toLocaleString()}`;
                }, 4000);
                return;
            }
            sellInventoryItem(item);
        });
        const inspect = document.createElement("button");
        inspect.type = "button";
        inspect.className = "inventory-inspect";
        inspect.textContent = "Inspect";
        inspect.addEventListener("click", event => {
            event.stopPropagation();
            openSkinInspection(item);
        });
        const actions = document.createElement("div");
        actions.className = "inventory-actions";
        actions.append(inspect, sell);
        info.append(rarity, name, foot);
        div.append(selectLabel, art, info, index, actions);
        div.addEventListener("click", event => {
            if (event.target.closest("button, input, label")) return;
            openSkinInspection(item);
        });
        div.addEventListener("keydown", event => {
            if ((event.key === "Enter" || event.key === " ") && event.target === div) {
                event.preventDefault();
                openSkinInspection(item);
            }
        });
        inventoryGrid.appendChild(div);
    });
    updateInventoryBulkControls(entries.map(entry => entry.item));
    updateCollectionSummary();
    updateLoadoutDisplay();
}

function updateInventoryBulkControls(visibleItems = []) {
    const user = STATE.currentUser;
    const selected = (user?.inventory || []).filter(item => selectedInventoryItemIds.has(item.id));
    const total = selected.reduce((sum, item) => sum + Math.max(0, Math.floor(Number(item.value) || 0)), 0);
    if (selectedInventoryCount) selectedInventoryCount.textContent = `${selected.length} selected`;
    if (sellSelectedBtn) {
        sellSelectedBtn.disabled = selected.length === 0;
        sellSelectedBtn.textContent = confirmingBulkSale
            ? `Confirm sale · +$${total.toLocaleString()}`
            : `Sell selected · $${total.toLocaleString()}`;
        sellSelectedBtn.classList.toggle("is-confirming", confirmingBulkSale);
    }
    if (selectVisibleInventory) {
        const visibleIds = visibleItems.map(item => item.id);
        const selectedVisible = visibleIds.filter(id => selectedInventoryItemIds.has(id)).length;
        selectVisibleInventory.checked = visibleIds.length > 0 && selectedVisible === visibleIds.length;
        selectVisibleInventory.indeterminate = selectedVisible > 0 && selectedVisible < visibleIds.length;
        selectVisibleInventory.disabled = visibleIds.length === 0;
    }
}

function getWearLabel(floatValue) {
    const float = Math.max(0, Math.min(1, Number(floatValue) || 0));
    if (float < 0.07) return "Factory New";
    if (float < 0.15) return "Minimal Wear";
    if (float < 0.38) return "Field-Tested";
    if (float < 0.45) return "Well-Worn";
    return "Battle-Scarred";
}

function openSkinInspection(item) {
    if (!item || !skinInspectModal) return;
    inspectingItem = item;
    skinInspectModal.style.setProperty("--rarity", WEAPON_ART_COLORS[item.rarity] || WEAPON_ART_COLORS.milspec);
    setWeaponArt(skinInspectArt, item);
    if (skinInspectName) skinInspectName.textContent = item.name || "Unknown skin";
    if (skinInspectRarity) {
        skinInspectRarity.textContent = (item.rarity || "milspec").replace(/-/g, " ").toUpperCase();
        skinInspectRarity.className = `skin-inspect-rarity rarity-${item.rarity || "milspec"}`;
    }
    if (skinInspectFloat) skinInspectFloat.textContent = Number(item.float || 0).toFixed(4);
    if (skinInspectWear) skinInspectWear.textContent = getWearLabel(item.float);
    if (skinInspectValue) skinInspectValue.textContent = `$${Number(item.value || 0).toLocaleString()}`;
    const source = CASE_TYPES.find(caseType => caseType.id === item.caseId);
    if (skinInspectCase) skinInspectCase.textContent = source?.name || "Workshop item";
    if (equipSkinBtn) {
        equipSkinBtn.textContent = STATE.currentUser?.equippedSkinId === item.id ? "Equipped ✓" : "Equip on Overview";
        equipSkinBtn.disabled = STATE.currentUser?.equippedSkinId === item.id;
    }
    if (inspectSellBtn) inspectSellBtn.textContent = `Sell for $${Number(item.value || 0).toLocaleString()}`;
    skinInspectModal.classList.remove("hidden");
}

function closeSkinInspection() {
    skinInspectModal?.classList.add("hidden");
    inspectingItem = null;
}

if (selectVisibleInventory) selectVisibleInventory.addEventListener("change", () => {
    const visibleIds = [...(inventoryGrid?.querySelectorAll(".inventory-item") || [])].map(card => card.dataset.itemId);
    visibleIds.forEach(id => {
        if (selectVisibleInventory.checked) selectedInventoryItemIds.add(id);
        else selectedInventoryItemIds.delete(id);
    });
    renderInventory();
});

if (sellSelectedBtn) sellSelectedBtn.addEventListener("click", () => {
    const selected = (STATE.currentUser?.inventory || []).filter(item => selectedInventoryItemIds.has(item.id));
    if (!selected.length) return;
    if (!confirmingBulkSale) {
        confirmingBulkSale = true;
        sellSelectedBtn.textContent = `Confirm sale · +$${selected.reduce((sum, item) => sum + Number(item.value || 0), 0).toLocaleString()}`;
        sellSelectedBtn.classList.add("is-confirming");
        if (bulkSaleTimer) clearTimeout(bulkSaleTimer);
        bulkSaleTimer = setTimeout(() => {
            confirmingBulkSale = false;
            renderInventory();
        }, 4000);
        return;
    }
    const user = STATE.currentUser;
    const selectedIds = new Set(selected.map(item => item.id));
    const total = selected.reduce((sum, item) => sum + Math.max(0, Math.floor(Number(item.value) || 0)), 0);
    user.inventory = user.inventory.filter(item => !selectedIds.has(item.id));
    if (selectedIds.has(user.equippedSkinId)) user.equippedSkinId = null;
    selectedInventoryItemIds.clear();
    confirmingBulkSale = false;
    if (bulkSaleTimer) clearTimeout(bulkSaleTimer);
    updateMoney(total);
    renderInventory();
    saveAllUsers();
    setInventoryNotice(`${selected.length} skins sold for $${total.toLocaleString()}.`);
});

if (equipSkinBtn) equipSkinBtn.addEventListener("click", () => {
    if (!inspectingItem || !STATE.currentUser?.inventory.includes(inspectingItem)) return;
    STATE.currentUser.equippedSkinId = inspectingItem.id;
    updateLoadoutDisplay();
    renderInventory();
    saveAllUsers();
    if (equipSkinBtn) {
        equipSkinBtn.textContent = "Equipped ✓";
        equipSkinBtn.disabled = true;
    }
});

if (inspectSellBtn) inspectSellBtn.addEventListener("click", () => {
    if (!inspectingItem) return;
    const item = inspectingItem;
    closeSkinInspection();
    sellInventoryItem(item);
});
if (closeSkinInspectBtn) closeSkinInspectBtn.addEventListener("click", closeSkinInspection);
if (skinInspectModal) skinInspectModal.addEventListener("click", event => {
    if (event.target === skinInspectModal) closeSkinInspection();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && skinInspectModal && !skinInspectModal.classList.contains("hidden")) closeSkinInspection();
});

function sellInventoryItem(item) {
    const user = STATE.currentUser;
    if (!user) return;
    const inventory = user.inventory || [];
    const index = inventory.indexOf(item);
    if (index < 0) return;
    const value = Math.max(0, Math.floor(Number(item.value) || 0));
    const name = item.name || "Skin";
    inventory.splice(index, 1);
    selectedInventoryItemIds.delete(item.id);
    if (user.equippedSkinId === item.id) user.equippedSkinId = null;
    updateMoney(value);
    renderInventory();
    saveAllUsers();
    setInventoryNotice(`${name} sold for $${value.toLocaleString()}.`);
}

function setInventoryNotice(message) {
    if (!inventoryNotice) return;
    if (inventoryNoticeTimeout) clearTimeout(inventoryNoticeTimeout);
    inventoryNotice.textContent = message;
    inventoryNotice.classList.add("is-visible");
    inventoryNoticeTimeout = setTimeout(() => inventoryNotice.classList.remove("is-visible"), 3600);
}

if (inventorySearch) inventorySearch.addEventListener("input", renderInventory);
if (inventorySort) inventorySort.addEventListener("change", renderInventory);

function updateCollectionSummary() {
    const user = STATE.currentUser;
    if (!user) return;
    const inv = user.inventory || [];
    const total = inv.reduce((sum, item) => sum + Number(item.value || 0), 0);
    const count = document.getElementById("collectionCount");
    const value = document.getElementById("collectionValue");
    const inventoryCount = document.getElementById("inventoryCount");
    const level = document.getElementById("clickerLevel");
    const power = document.getElementById("clickPowerValue");
    if (count) count.textContent = inv.length.toLocaleString();
    if (value) value.textContent = `$${total.toLocaleString()}`;
    if (inventoryCount) inventoryCount.textContent = inv.length.toLocaleString();
    if (level) level.textContent = String(user.level || 1).padStart(2, "0");
    if (power) power.textContent = ((user.upgrades?.clickPower || 1) * getRebirthMultiplier(user)).toLocaleString(undefined, { maximumFractionDigits: 2 });
    if (inventoryCapacity) inventoryCapacity.textContent = getInventoryCapacity(user).toLocaleString();
    renderCollectionSets();
    updateTradeupUI();
}

const RARE_COLLECTIONS = [
    { id: "field-ready", name: "Field Ready", label: "STANDARD ISSUE", reward: 750, weapons: ["glock-18", "usp-s", "ak47", "awp"] },
    { id: "night-ops", name: "Night Operations", label: "TACTICAL SET", reward: 1800, weapons: ["mp5-sd", "mp7", "mp9", "p90", "ump-45", "mac-10"] },
    { id: "knife-vault", name: "Knife Vault", label: "ULTRA RARE", reward: 8000, weapons: ["karambit", "butterfly-knife", "m9-bayonet", "kukri-knife"] }
];

function getCollectionProgress(collection, inventory = STATE.currentUser?.inventory || []) {
    const owned = new Set(inventory.map(item => getWeaponCode(item)));
    const found = collection.weapons.filter(code => owned.has(code));
    return { found, count: found.length, complete: found.length === collection.weapons.length };
}

function renderCollectionSets() {
    const grid = document.getElementById("collectionSetGrid");
    const completionChip = document.getElementById("collectionCompletionChip");
    const overviewCount = document.getElementById("collectionSetCount");
    const user = STATE.currentUser;
    if (!user) return;
    const completeCount = RARE_COLLECTIONS.filter(collection => getCollectionProgress(collection).complete).length;
    if (completionChip) completionChip.textContent = `${completeCount} / ${RARE_COLLECTIONS.length} COMPLETE`;
    if (overviewCount) overviewCount.textContent = `${completeCount}/${RARE_COLLECTIONS.length}`;
    if (!grid) return;

    grid.innerHTML = "";
    RARE_COLLECTIONS.forEach(collection => {
        const progress = getCollectionProgress(collection);
        const claimed = user.claimedCollections.includes(collection.id);
        const card = document.createElement("article");
        card.className = `collection-set-card${progress.complete ? " is-complete" : ""}${claimed ? " is-claimed" : ""}`;
        const head = document.createElement("div");
        head.className = "collection-set-top";
        const titleBlock = document.createElement("div");
        const label = document.createElement("span");
        label.className = "eyebrow";
        label.textContent = collection.label;
        const title = document.createElement("h4");
        title.textContent = collection.name;
        titleBlock.append(label, title);
        const progressBadge = document.createElement("span");
        progressBadge.className = "collection-progress-badge";
        progressBadge.textContent = `${progress.count}/${collection.weapons.length}`;
        head.append(titleBlock, progressBadge);

        const weaponList = document.createElement("div");
        weaponList.className = "collection-weapon-list";
        collection.weapons.forEach(code => {
            const weapon = WEAPON_CATALOG.find(entry => entry.weapon === code);
            const pill = document.createElement("span");
            pill.className = `collection-weapon-pill${progress.found.includes(code) ? " is-owned" : ""}`;
            pill.textContent = weapon?.name.split(" | ")[0] || code;
            weaponList.appendChild(pill);
        });

        const bottom = document.createElement("div");
        bottom.className = "collection-set-bottom";
        const bounty = document.createElement("span");
        bounty.innerHTML = `<small>COLLECTION BOUNTY</small><strong>+$${collection.reward.toLocaleString()}</strong>`;
        const claim = document.createElement("button");
        claim.type = "button";
        claim.className = "collection-claim-btn";
        claim.textContent = claimed ? "Claimed ✓" : "Claim bounty";
        claim.disabled = !progress.complete || claimed;
        claim.addEventListener("click", () => claimCollection(collection.id));
        bottom.append(bounty, claim);

        card.append(head, weaponList, bottom);
        grid.appendChild(card);
    });
}

function claimCollection(collectionId) {
    const user = STATE.currentUser;
    const collection = RARE_COLLECTIONS.find(entry => entry.id === collectionId);
    if (!user || !collection || user.claimedCollections.includes(collectionId) || !getCollectionProgress(collection).complete) return;
    user.claimedCollections.push(collectionId);
    updateMoney(collection.reward);
    renderCollectionSets();
    saveAllUsers();
}

const TRADEUP_RARITIES = ["milspec", "restricted", "classified", "covert", "contraband"];
const TRADEUP_FINISHES = ["Prism Shift", "Neon Circuit", "Violet Current", "Solar Flare", "Carbon Pulse"];
const tradeupSelect = document.getElementById("tradeupSelect");
const tradeupBtn = document.getElementById("tradeupBtn");
const tradeupMessage = document.getElementById("tradeupMessage");

function getTradeupGroups(inventory = STATE.currentUser?.inventory || []) {
    const groups = new Map();
    inventory.forEach(item => {
        const key = `${getWeaponCode(item)}|${item.rarity || "milspec"}`;
        groups.set(key, [...(groups.get(key) || []), item]);
    });
    return [...groups.entries()].filter(([key, items]) => {
        const rarity = key.split("|")[1];
        return items.length >= 3 && (rarity === "knives" || TRADEUP_RARITIES.includes(rarity));
    });
}

function updateTradeupUI() {
    if (!tradeupSelect || !tradeupBtn || !STATE.currentUser) return;
    const current = tradeupSelect.value;
    const groups = getTradeupGroups();
    tradeupSelect.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = groups.length ? "Choose a matching trio" : "Collect 3 matching weapons";
    tradeupSelect.appendChild(placeholder);
    groups.forEach(([key, items]) => {
        const option = document.createElement("option");
        option.value = key;
        option.textContent = `${items[0].name} · ${(items[0].rarity || "milspec").toUpperCase()} · ${items.length} available`;
        tradeupSelect.appendChild(option);
    });
    if (groups.some(([key]) => key === current)) tradeupSelect.value = current;
    const chosen = groups.find(([key]) => key === tradeupSelect.value);
    tradeupBtn.disabled = !chosen;
    if (tradeupMessage && !tradeupMessage.dataset.feedback) {
        tradeupMessage.textContent = groups.length
            ? "A trio is ready. Combining raises its finish tier and resale value."
            : "Three copies of the same weapon and rarity unlock a trade-up.";
    }
}

function performTradeUp() {
    const user = STATE.currentUser;
    const match = getTradeupGroups().find(([key]) => key === tradeupSelect?.value);
    if (!user || !match) return;
    const [key, items] = match;
    const [weaponCode, rarity] = key.split("|");
    const rarityIndex = TRADEUP_RARITIES.indexOf(rarity);
    if (rarity === "hyper" || (rarity !== "knives" && rarityIndex < 0)) return;
    const consumed = items.slice(0, 3);
    const inputValue = consumed.reduce((sum, item) => sum + Math.max(0, Number(item.value) || 0), 0);
    consumed.forEach(item => {
        const index = user.inventory.indexOf(item);
        if (index >= 0) user.inventory.splice(index, 1);
    });
    const catalogEntry = WEAPON_CATALOG.find(item => item.weapon === weaponCode);
    const baseName = String(catalogEntry?.name || consumed[0].name || "Weapon").split(" | ")[0];
    const finish = TRADEUP_FINISHES[Math.floor(Math.random() * TRADEUP_FINISHES.length)];
    const outputRarity = rarity === "knives" ? "knives" : TRADEUP_RARITIES[Math.min(TRADEUP_RARITIES.length - 1, rarityIndex + 1)];
    const outputValue = Math.max(inputValue + 1, Math.ceil(inputValue * 1.35));
    const result = {
        id: "item_" + Math.random().toString(36).slice(2),
        name: `${baseName} | ${finish}`,
        weapon: weaponCode,
        rarity: outputRarity,
        float: (Math.random() * 0.25).toFixed(4),
        value: outputValue,
        type: outputRarity,
        picture: "",
        tradeUp: true
    };
    user.inventory.push(result);
    if (tradeupMessage) {
        tradeupMessage.dataset.feedback = "true";
        tradeupMessage.textContent = `Trade-up complete: ${result.name} · ${rarity.toUpperCase()} → ${outputRarity.toUpperCase()} · resale $${outputValue.toLocaleString()}.`;
        setTimeout(() => { if (tradeupMessage) delete tradeupMessage.dataset.feedback; }, 4200);
    }
    renderInventory();
    setInventoryNotice(`Combined 3 ${baseName} skins into ${result.name}.`);
    saveAllUsers();
}

if (tradeupSelect) tradeupSelect.addEventListener("change", () => {
    if (tradeupMessage) delete tradeupMessage.dataset.feedback;
    updateTradeupUI();
});
if (tradeupBtn) tradeupBtn.addEventListener("click", performTradeUp);

const UPGRADE_CONFIG = {
    clickPower: { max: 100 },
    autoClicker: { max: 100 },
    luckBoost: { max: 20 },
    caseDiscount: { max: 10 },
    xpBoost: { max: 10 },
    inventorySize: { max: 50 },
    rebirthBoost: { max: 20 }
};

function getUpgradeCost(level) {
    return (level + 1) * 100;
}

function getUpgradeBatchCost(level, amount) {
    let total = 0;
    for (let step = 0; step < amount; step++) total += getUpgradeCost(level + step);
    return total;
}

function getUpgradeEffect(key, user, level) {
    const multiplier = getRebirthMultiplier(user);
    if (key === "clickPower") return `+$${((level || 1) * multiplier).toLocaleString(undefined, { maximumFractionDigits: 2 })} per click`;
    if (key === "autoClicker") return `+$${(level * (user.upgrades.clickPower || 1) * multiplier).toLocaleString(undefined, { maximumFractionDigits: 2 })} per second`;
    if (key === "luckBoost") {
        const odds = getCaseOdds();
        const rareChance = ((odds.knives || 0) + (odds.contraband || 0) + (odds.covert || 0)) * 100;
        return `Top rarity odds: ${rareChance.toFixed(2)}%`;
    }
    if (key === "caseDiscount") return `${Math.min(20, level * 2)}% off · $${getCasePrice().toLocaleString()} per case (20% cap)`;
    if (key === "xpBoost") return `+${Math.min(50, level * 5)}% XP per action`;
    if (key === "inventorySize") return `${getInventoryCapacity(user).toLocaleString()} total slots`;
    if (key === "rebirthBoost") return `+${level * 5}% on each rebirth`;
    return "";
}

function updateUpgradeCards() {
    const user = STATE.currentUser;
    if (!user) return;
    document.querySelectorAll(".upgrade-item[data-upg]").forEach(card => {
        const key = card.getAttribute("data-upg");
        const config = UPGRADE_CONFIG[key];
        if (!config) return;
        const level = Math.max(0, Number(user.upgrades?.[key]) || 0);
        const levelText = card.querySelector(".upgrade-level");
        const costText = card.querySelector(".upgrade-cost");
        const effectText = card.querySelector(".upgrade-effect");
        const buyButton = card.querySelector(".upgrade-buy");
        const isMaxed = level >= config.max;
        ensureUpgradeAmountControls(card);
        const requestedAmount = Math.max(1, Number(card.dataset.buyAmount) || 1);
        const amount = isMaxed ? 0 : Math.min(requestedAmount, config.max - level);
        const cost = amount > 0 ? getUpgradeBatchCost(level, amount) : 0;
        const affordable = STATE.flags.godMode || user.money >= cost;
        if (levelText) levelText.textContent = level.toLocaleString();
        if (costText) costText.textContent = isMaxed ? "MAX" : `$${cost.toLocaleString()}`;
        if (effectText) effectText.textContent = getUpgradeEffect(key, user, level);
        card.classList.toggle("is-affordable", !isMaxed && affordable);
        card.classList.toggle("is-unaffordable", !isMaxed && !affordable);
        card.classList.toggle("is-maxed", isMaxed);
        card.querySelectorAll(".upgrade-amount").forEach(option => {
            const active = Number(option.dataset.buyAmount) === requestedAmount;
            option.classList.toggle("is-active", active);
            option.setAttribute("aria-pressed", String(active));
            option.disabled = isMaxed;
        });
        if (buyButton) {
            buyButton.disabled = isMaxed || !affordable;
            buyButton.textContent = isMaxed ? "MAX LEVEL" : `Buy +${amount} · $${cost.toLocaleString()}`;
        }
    });
    if (upgradeNotice) {
        const balance = `$${Number(user.money || 0).toLocaleString()}`;
        upgradeNotice.textContent = `${balance} available · click an active upgrade button to buy it. Earn credits from Overview.`;
    }
}

function ensureUpgradeAmountControls(card) {
    if (card.querySelector(".upgrade-amounts")) return;
    const buyButton = card.querySelector(".upgrade-buy");
    if (!buyButton) return;
    const row = document.createElement("div");
    row.className = "upgrade-buy-row";
    const group = document.createElement("div");
    group.className = "upgrade-amounts";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Choose upgrade quantity");
    [1, 5, 10].forEach(amount => {
        const option = document.createElement("button");
        option.type = "button";
        option.className = `upgrade-amount${amount === 1 ? " is-active" : ""}`;
        option.dataset.buyAmount = String(amount);
        option.setAttribute("aria-pressed", String(amount === 1));
        option.textContent = `+${amount}`;
        option.addEventListener("click", () => {
            card.dataset.buyAmount = String(amount);
            card.querySelectorAll(".upgrade-amount").forEach(choice => choice.setAttribute("aria-pressed", String(choice === option)));
            updateUpgradeCards();
        });
        group.appendChild(option);
    });
    buyButton.parentNode.insertBefore(row, buyButton);
    row.append(group, buyButton);
}

function setUpgradeNotice(message) {
    if (!upgradeNotice) return;
    upgradeNotice.textContent = message;
    upgradeNotice.classList.add("is-highlighted");
    window.clearTimeout(setUpgradeNotice.timeout);
    setUpgradeNotice.timeout = window.setTimeout(() => upgradeNotice.classList.remove("is-highlighted"), 2800);
}
// ============================================================
// PART 3 / 5 — CASE ANIMATION, CASE OPENING, UPGRADES, LEADERBOARD
// ============================================================

// ------------------------------------------------------------
// CASE ROLL ANIMATION
// ------------------------------------------------------------
function animateCaseRoll(finalItem, batchItems = []) {
    if (!rollStrip || !rollViewport) return;

    const targets = batchItems.length > 1 ? batchItems : [finalItem];
    const isBatch = targets.length > 1;
    caseSpinModal?.classList.remove("hidden");
    if (caseSpinTitle) caseSpinTitle.textContent = isBatch ? `${targets.length} cases are spinning` : "Your case is spinning";
    if (caseSpinSubtitle) caseSpinSubtitle.textContent = isBatch
        ? `All ${targets.length} reels are running together. Your drops will appear here when they stop.`
        : "Your drop will appear here when the reel stops.";
    rollStrip.innerHTML = "";
    rollViewport.classList.toggle("is-batch", isBatch);
    rollStrip.classList.toggle("is-batch", isBatch);
    caseRollStrips = [];
    caseRollTargets = [];
    caseRollWinnerCards = [];

    targets.forEach((targetItem, laneIndex) => {
        const lane = isBatch ? document.createElement("div") : null;
        if (lane) {
            lane.className = "roll-lane";
            lane.setAttribute("aria-label", `Case ${laneIndex + 1} of ${targets.length}`);
            rollStrip.appendChild(lane);
        }
        const strip = isBatch ? document.createElement("div") : rollStrip;
        if (isBatch) {
            strip.className = "roll-lane-strip";
            lane.appendChild(strip);
        }
        const items = [];
        // Keep each of the ten parallel lanes light enough to render smoothly.
        const winnerIndex = isBatch ? 22 : 43;
        const cardCount = isBatch ? 30 : 56;
        const animationCase = CASE_TYPES.find(caseType => caseType.id === targetItem.caseId) || getSelectedCase();
        for (let i = 0; i < cardCount; i++) {
            const poolName = chooseCaseRarity(animationCase);
            const pool = ITEM_POOLS[poolName];
            const chosen = pool[Math.floor(Math.random() * pool.length)];
            items.push({ ...chosen, rarity: poolName });
        }
        items[winnerIndex] = { name: targetItem.name, weapon: targetItem.weapon, rarity: targetItem.rarity };
        items.forEach((it, index) => {
            const card = document.createElement("div");
            card.className = `roll-card${isBatch ? " roll-card-compact" : ""} rarity-${it.rarity}`;
            card.innerHTML = `${renderWeaponArt(it)}<span class="roll-name"></span><span class="roll-rarity">${it.rarity.toUpperCase()}</span>`;
            card.querySelector(".roll-name").textContent = it.name;
            bindWeaponArtFallback(card, it);
            strip.appendChild(card);
            if (index === winnerIndex) caseRollWinnerCards.push(card);
        });
        const winnerCard = strip.children[winnerIndex];
        const viewportWidth = isBatch ? lane.clientWidth : rollViewport.clientWidth;
        const targetX = Math.min(0, viewportWidth / 2 - (winnerCard.offsetLeft + winnerCard.offsetWidth / 2));
        strip.style.transition = "none";
        strip.style.transform = "translate3d(0,0,0)";
        strip.setAttribute("aria-busy", "true");
        caseRollStrips.push(strip);
        caseRollTargets.push(targetX);
    });
    caseRollWinnerCard = caseRollWinnerCards[0] || null;
    caseRollTargetX = caseRollTargets[0] || 0;
    void rollStrip.offsetWidth;
    requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!caseRollBusy) return;
        caseRollStrips.forEach(strip => {
            strip.style.transition = `transform ${CASE_ROLL_DURATION_MS}ms cubic-bezier(.12,.76,.08,1)`;
        });
        caseRollStrips.forEach((strip, index) => {
            strip.style.transform = `translate3d(${caseRollTargets[index]}px,0,0)`;
        });
    }));
}

function setCaseMessage(message) {
    if (!caseResult) return;
    caseResult.classList.remove("has-drop");
    caseResult.textContent = message;
    const batchPanel = document.getElementById("caseBatchResults");
    if (batchPanel) {
        batchPanel.hidden = true;
        batchPanel.innerHTML = "";
    }
}

function revealCaseDrop(item, batchCount = 1, batchItems = []) {
    if (!caseResult) return;
    const drops = batchItems.length ? batchItems : [item];
    const isBatch = drops.length > 1;
    caseResult.classList.add("has-drop");
    caseResult.innerHTML = "";
    const dialog = document.createElement("section");
    dialog.className = `case-reveal-dialog${isBatch ? " is-batch-reveal" : ""} rarity-${item.rarity || "milspec"}`;
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-label", "Choose what to do with your case drop");
    const header = document.createElement("div");
    header.className = "case-reveal-heading";
    const headingCopy = document.createElement("div");
    const eyebrow = document.createElement("span");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = isBatch ? `${drops.length} DROPS LEFT TO CHOOSE` : "CASE REVEAL";
    const title = document.createElement("h3");
    title.textContent = isBatch ? "Choose what to do with each drop" : "New skin acquired";
    headingCopy.append(eyebrow, title);
    const closeMark = document.createElement("span");
    closeMark.className = "case-reveal-mark";
    closeMark.textContent = isBatch ? `${drops.length}×` : "A3";
    header.append(headingCopy, closeMark);

    dialog.appendChild(header);
    if (isBatch) {
        const batchNote = document.createElement("div");
        batchNote.className = "case-reveal-batch-note";
        batchNote.textContent = `${drops.length} drops · every result is shown here · total sell value $${drops.reduce((sum, drop) => sum + Math.max(0, Number(drop.value) || 0), 0).toLocaleString()}`;
        dialog.appendChild(batchNote);
        const grid = document.createElement("div");
        grid.className = "batch-item-grid case-reveal-items";
        drops.forEach((drop, index) => {
            const card = document.createElement("article");
            card.className = `batch-item rarity-${drop.rarity || "milspec"}`;
            const art = document.createElement("div");
            art.className = "batch-item-art";
            setWeaponArt(art, drop);
            const name = document.createElement("strong");
            name.textContent = drop.name;
            const rarity = document.createElement("span");
            rarity.textContent = `#${String(index + 1).padStart(2, "0")} · ${(drop.rarity || "milspec").toUpperCase()}`;
            const value = document.createElement("b");
            value.textContent = `$${Number(drop.value || 0).toLocaleString()}`;
            const itemActions = document.createElement("div");
            itemActions.className = "batch-item-actions";
            const keepOne = document.createElement("button");
            keepOne.type = "button";
            keepOne.className = "batch-item-choice is-keep";
            keepOne.textContent = "Keep";
            keepOne.addEventListener("click", () => resolveSingleCaseDrop(drop, true));
            const sellOne = document.createElement("button");
            sellOne.type = "button";
            sellOne.className = "batch-item-choice is-sell";
            sellOne.textContent = "Sell";
            sellOne.title = `Sell for $${Number(drop.value || 0).toLocaleString()}`;
            sellOne.addEventListener("click", () => resolveSingleCaseDrop(drop, false));
            itemActions.append(keepOne, sellOne);
            card.append(art, name, rarity, value, itemActions);
            grid.appendChild(card);
        });
        dialog.appendChild(grid);
    } else {
        const art = document.createElement("div");
        art.className = "reveal-art";
        setWeaponArt(art, item);
        const copy = document.createElement("div");
        copy.className = "reveal-copy";
        const name = document.createElement("strong");
        name.textContent = item.name;
        const rarity = document.createElement("span");
        rarity.className = "reveal-rarity rarity-" + item.rarity;
        rarity.textContent = (item.rarity || "milspec").toUpperCase();
        const value = document.createElement("b");
        value.textContent = `$${Number(item.value || 0).toLocaleString()}`;
        copy.append(name, rarity, value);
        const featured = document.createElement("div");
        featured.className = "case-reveal-featured";
        featured.append(art, copy);
        dialog.appendChild(featured);
    }
    dialog.appendChild(createCaseChoiceActions(drops));
    caseResult.appendChild(dialog);

    const batchPanel = document.getElementById("caseBatchResults");
    if (batchPanel) {
        batchPanel.hidden = true;
        batchPanel.innerHTML = "";
    }
    updateCaseChoiceControls();
}

function createCaseChoiceActions(items) {
    const actions = document.createElement("div");
    actions.className = "case-choice-actions";
    const status = document.createElement("span");
    status.className = "case-choice-status";
    status.textContent = items.length > 1 ? "Keep the full batch or sell it all." : "Your drop is yours to keep or sell.";
    status.setAttribute("aria-live", "polite");
    const buttons = document.createElement("div");
    buttons.className = "case-choice-buttons";
    const total = items.reduce((sum, drop) => sum + Math.max(0, Number(drop.value) || 0), 0);
    const keep = document.createElement("button");
    keep.type = "button";
    keep.className = "btn secondary case-keep-btn";
    keep.textContent = items.length > 1 ? `Keep all ${items.length}` : "Keep in inventory";
    keep.addEventListener("click", () => resolveCaseDrops(true, status));
    const sell = document.createElement("button");
    sell.type = "button";
    sell.className = "btn primary case-sell-btn";
    sell.textContent = `Sell for $${total.toLocaleString()}`;
    sell.addEventListener("click", () => resolveCaseDrops(false, status));
    buttons.append(keep, sell);
    actions.append(status, buttons);
    return actions;
}

function resolveCaseDrops(keep, status) {
    const user = STATE.currentUser;
    const drops = user?.pendingCaseDrops || [];
    if (!user || !drops.length) return;
    if (keep && !canAddInventoryItems(drops.length, user)) {
        if (status) status.textContent = `Inventory is full. Sell the drop${drops.length > 1 ? "s" : ""} or free ${drops.length} slot${drops.length > 1 ? "s" : ""} first.`;
        return;
    }

    if (keep) {
        user.inventory.push(...drops);
        if (status) status.textContent = `${drops.length === 1 ? drops[0].name + " kept" : `${drops.length} drops kept`} in your inventory.`;
    } else {
        const total = drops.reduce((sum, drop) => sum + Math.max(0, Number(drop.value) || 0), 0);
        user.pendingCaseDrops = [];
        updateMoney(total);
        if (status) status.textContent = `${drops.length === 1 ? drops[0].name + " sold" : `${drops.length} drops sold`} for $${total.toLocaleString()}.`;
    }
    if (keep) user.pendingCaseDrops = [];
    const message = status?.textContent || "Drop decision saved.";
    saveAllUsers();
    renderInventory();
    caseResult?.classList.remove("has-drop");
    if (caseResult) caseResult.textContent = message;
    updateCaseChoiceControls();
}

function resolveSingleCaseDrop(item, keep) {
    const user = STATE.currentUser;
    const drops = user?.pendingCaseDrops || [];
    const index = drops.findIndex(drop => drop.id === item.id);
    if (!user || index < 0) return;
    if (keep && !canAddInventoryItems(1, user)) {
        const status = caseResult?.querySelector(".case-choice-status");
        if (status) status.textContent = "Inventory full. Sell an item before keeping this drop.";
        return;
    }
    const [resolved] = drops.splice(index, 1);
    if (keep) user.inventory.push(resolved);
    else updateMoney(Math.max(0, Math.floor(Number(resolved.value) || 0)));
    saveAllUsers();
    renderInventory();
    if (drops.length) {
        revealCaseDrop(drops[0], drops.length, drops);
        return;
    }
    const resultText = keep ? `${resolved.name} kept in your inventory.` : `${resolved.name} sold for $${Number(resolved.value || 0).toLocaleString()}.`;
    caseResult?.classList.remove("has-drop");
    if (caseResult) caseResult.textContent = resultText;
    updateCaseChoiceControls();
}

function updateCaseChoiceControls() {
    const pending = STATE.currentUser?.pendingCaseDrops || [];
    const locked = caseRollBusy || pending.length > 0;
    if (openCaseBtn) {
        openCaseBtn.disabled = locked;
        openCaseBtn.classList.toggle("is-opening", caseRollBusy);
    }
    if (open10CasesBtn) open10CasesBtn.disabled = locked;
    caseSelectGrid?.querySelectorAll(".case-select-card").forEach(button => { button.disabled = locked; });
}

function setCaseRollBusy(busy) {
    caseRollBusy = busy;
    document.querySelector(".case-open-layout")?.classList.toggle("is-opening", busy);
    if (skipRollBtn) {
        skipRollBtn.hidden = !busy;
        skipRollBtn.disabled = !busy;
    }
    if (rollStrip) rollStrip.setAttribute("aria-busy", String(busy));
    caseRollStrips.forEach(strip => strip.setAttribute("aria-busy", String(busy)));
    if (openCaseBtn) {
        openCaseBtn.disabled = busy || (STATE.currentUser?.pendingCaseDrops || []).length > 0;
        openCaseBtn.classList.toggle("is-opening", busy);
    }
    if (open10CasesBtn) open10CasesBtn.disabled = busy || (STATE.currentUser?.pendingCaseDrops || []).length > 0;
    caseSelectGrid?.querySelectorAll(".case-select-card").forEach(button => { button.disabled = busy || (STATE.currentUser?.pendingCaseDrops || []).length > 0; });
}

function finishCaseRoll(item, batchCount = 1, batchItems = []) {
    const batchPanel = document.getElementById("caseBatchResults");
    if (batchPanel) {
        batchPanel.hidden = true;
        batchPanel.innerHTML = "";
    }
    setCaseRollBusy(true);
    setCaseMessage("Your drop is rolling…");
    if (caseRollTimer) clearTimeout(caseRollTimer);
    pendingCaseRollFinish = () => {
        if (!caseRollBusy) return;
        if (caseRollTimer) clearTimeout(caseRollTimer);
        caseRollTimer = null;
        pendingCaseRollFinish = null;
        caseRollStrips.forEach((strip, index) => {
            strip.style.transition = "none";
            strip.style.transform = `translate3d(${caseRollTargets[index] || 0}px,0,0)`;
        });
        caseRollWinnerCards.forEach(card => card.classList.add("is-winner"));
        caseSpinModal?.classList.add("hidden");
        revealCaseDrop(item, batchCount, batchItems);
        setCaseRollBusy(false);
    };
    caseRollTimer = setTimeout(pendingCaseRollFinish, CASE_ROLL_DURATION_MS + 260);
}

if (skipRollBtn) skipRollBtn.addEventListener("click", () => pendingCaseRollFinish?.());

// ------------------------------------------------------------
// CASE OPEN BUTTON
// ------------------------------------------------------------
if (openCaseBtn) {
    openCaseBtn.addEventListener("click", () => {
        if (!STATE.currentUser || caseRollBusy || STATE.currentUser.pendingCaseDrops.length) return;

        const activeCase = getSelectedCase();
        const price = getCasePrice(activeCase);
        if (STATE.currentUser.money < price && !STATE.flags.godMode) {
            setCaseMessage("You need more credits to open this case.");
            return;
        }

        if (!STATE.flags.godMode) updateMoney(-price);

        const item = rollCaseOnce(false, false, activeCase);
        STATE.currentUser.pendingCaseDrops = [item];
        animateCaseRoll(item);

        finishCaseRoll(item);
        updateCases(1);
    });
}

// ------------------------------------------------------------
// OPEN 10 CASES
// ------------------------------------------------------------
if (open10CasesBtn) {
    open10CasesBtn.addEventListener("click", () => {
        if (!STATE.currentUser || caseRollBusy || STATE.currentUser.pendingCaseDrops.length) return;

        const activeCase = getSelectedCase();
        const price = getCasePrice(activeCase) * 10;
        if (STATE.currentUser.money < price && !STATE.flags.godMode) {
            setCaseMessage("You need more credits to open ten cases.");
            return;
        }

        if (!STATE.flags.godMode) updateMoney(-price);

        let lastItem = null;
        const openedItems = [];
        for (let i = 0; i < 10; i++) {
            lastItem = rollCaseOnce(false, false, activeCase);
            openedItems.push(lastItem);
        }

        STATE.currentUser.pendingCaseDrops = openedItems;
        animateCaseRoll(lastItem, openedItems);
        finishCaseRoll(lastItem, 10, openedItems);
        updateCases(10);
    });
}

// ------------------------------------------------------------
// UPGRADES SYSTEM
// ------------------------------------------------------------
const upgradeEls = document.querySelectorAll(".upgrade-buy");

upgradeEls.forEach(button => {
    button.addEventListener("click", () => {
        if (!STATE.currentUser) return;

        const key = button.closest(".upgrade-item")?.getAttribute("data-upg");
        if (!key) return;

        const user = STATE.currentUser;
        const config = UPGRADE_CONFIG[key];
        const level = Number(user.upgrades[key]) || 0;
        if (!config || level >= config.max) return;
        const requestedAmount = Math.max(1, Number(button.closest(".upgrade-item")?.dataset.buyAmount) || 1);
        const amount = Math.min(requestedAmount, config.max - level);
        const cost = getUpgradeBatchCost(level, amount);

        if (user.money < cost && !STATE.flags.godMode) {
            setUpgradeNotice(`You need $${(cost - user.money).toLocaleString()} more credits for ${amount} upgrade levels.`);
            return;
        }

        if (!STATE.flags.godMode) user.money -= cost;

        user.upgrades[key] = level + amount;
        updateMoney(0);
        updateClickerDisplay();
        if (key === "caseDiscount") updateCasePriceUI();
        if (key === "luckBoost") updateCaseOddsUI();

        logDebug(`Upgrade bought: ${key} +${amount} -> ${user.upgrades[key]}`);
        saveAllUsers();
    });
});

// ------------------------------------------------------------
// LEADERBOARD SYSTEM
// ------------------------------------------------------------
function renderLeaderboard() {
    if (!leaderboardTable) return;

    const users = Object.values(STATE.users || {});
    users.sort((a, b) => b.money - a.money);

    leaderboardTable.innerHTML = `
        <tr>
            <th>User</th>
            <th>Money</th>
            <th>Level</th>
        </tr>
    `;

    users.slice(0, 20).forEach(u => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${u.username}</td>
            <td>$${u.money.toLocaleString()}</td>
            <td>${u.level}</td>
        `;
        leaderboardTable.appendChild(tr);
    });
}
// ============================================================
// PART 4 / 5 — SETTINGS, THEMES, OWNER PANEL, POWERS, SPAWN, TROLL
// ============================================================

// ------------------------------------------------------------
// SETTINGS / THEMES
// ------------------------------------------------------------
function applyTheme(themeKey) {
    const body = document.body;
    body.classList.remove(
        "theme-darkmatter",
        "theme-electric",
        "theme-fire",
        "theme-hyper",
        "theme-neo",
        "theme-light"
    );
    body.classList.add("theme-" + themeKey);
}

function loadUserSettings() {
    if (!STATE.currentUser) return;
    const s = STATE.currentUser.settings || {};

    const theme = s.theme || "darkmatter";
    applyTheme(theme);
    if (themeSelect) themeSelect.value = theme;

    if (sfxToggle) sfxToggle.checked = s.sfx !== false;
    if (streamerModeToggle) streamerModeToggle.checked = !!s.streamerMode;
}

if (themeSelect) {
    themeSelect.addEventListener("change", () => {
        if (!STATE.currentUser) return;
        const val = themeSelect.value;
        STATE.currentUser.settings.theme = val;
        applyTheme(val);
        saveAllUsers();
    });
}

if (sfxToggle) {
    sfxToggle.addEventListener("change", () => {
        if (!STATE.currentUser) return;
        STATE.currentUser.settings.sfx = sfxToggle.checked;
        saveAllUsers();
    });
}

if (streamerModeToggle) {
    streamerModeToggle.addEventListener("change", () => {
        if (!STATE.currentUser) return;
        STATE.currentUser.settings.streamerMode = streamerModeToggle.checked;
        saveAllUsers();
    });
}

// ------------------------------------------------------------
// OWNER PANEL — LOGIN + ACCESS
// ------------------------------------------------------------
const OWNER_USERS = ["owner", "admin", "logan"];
const OWNER_PASSWORD = "Doomsday";

function isOwnerUser(user) {
    if (!user) return false;
    return OWNER_USERS.includes(String(user.username || "").toLowerCase());
}

function isOwnerSession() {
    return STATE.ownerAuthenticated === true && isOwnerUser(STATE.currentUser);
}

if (openOwnerPanelBtn) {
    openOwnerPanelBtn.addEventListener("click", () => {
        if (!STATE.currentUser) return;
        STATE.ownerAuthenticated = false;
        ownerPanelModal?.classList.add("hidden");
        ownerLoginModal?.classList.remove("hidden");
        if (ownerLoginError) ownerLoginError.style.display = "none";
        if (ownerUserInput) ownerUserInput.value = STATE.currentUser.username;
        if (ownerPassInput) ownerPassInput.value = "";
        ownerPassInput?.focus();
    });
}

if (ownerLoginCancelBtn) {
    ownerLoginCancelBtn.addEventListener("click", () => {
        ownerLoginModal?.classList.add("hidden");
        if (ownerPassInput) ownerPassInput.value = "";
    });
}

if (ownerLoginBtn) {
    ownerLoginBtn.addEventListener("click", () => {
        const u = ownerUserInput.value.trim();
        const p = ownerPassInput.value;

        if (!u || !p) {
            ownerLoginError.textContent = "Enter credentials.";
            ownerLoginError.style.display = "block";
            return;
        }

        if (!isOwnerUser(STATE.currentUser) || u.toLowerCase() !== String(STATE.currentUser?.username || "").toLowerCase() || p !== OWNER_PASSWORD) {
            if (ownerLoginError) {
                ownerLoginError.textContent = "Owner access denied. Check the signed-in username and password.";
                ownerLoginError.style.display = "block";
            }
            return;
        }

        STATE.ownerAuthenticated = true;
        if (ownerLoginError) ownerLoginError.style.display = "none";
        ownerLoginModal?.classList.add("hidden");
        ownerPanelModal?.classList.remove("hidden");
        if (ownerPassInput) ownerPassInput.value = "";
        logDebug("Owner logged in: " + u);
    });
}

if (ownerPassInput) ownerPassInput.addEventListener("keydown", event => {
    if (event.key === "Enter") ownerLoginBtn?.click();
});

if (ownerPanelCloseBtn) {
    ownerPanelCloseBtn.addEventListener("click", () => {
        ownerPanelModal?.classList.add("hidden");
        STATE.ownerAuthenticated = false;
        STATE.flags.godMode = false;
        STATE.flags.luckMode = false;
        updateCaseOddsUI();
        updateUpgradeCards();
        bjSyncControls();
    });
}

if (ownerPanelModal) ownerPanelModal.addEventListener("click", event => {
    if (isOwnerSession() || event.target.closest("#ownerPanelCloseBtn")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    ownerPanelModal.classList.add("hidden");
    ownerLoginModal?.classList.remove("hidden");
    if (ownerUserInput && STATE.currentUser) ownerUserInput.value = STATE.currentUser.username;
    ownerPassInput?.focus();
}, true);

// ------------------------------------------------------------
// OWNER PANEL — TABS
// ------------------------------------------------------------
ownerTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-owner-tab");

        ownerTabs.forEach(t => t.classList.remove("active"));
        ownerTabContents.forEach(c => c.classList.remove("active"));

        tab.classList.add("active");
        document.getElementById(target).classList.add("active");
    });
});

// ------------------------------------------------------------
// OWNER POWERS
// ------------------------------------------------------------
if (opInfiniteMoneyBtn) {
    opInfiniteMoneyBtn.addEventListener("click", () => {
        if (!STATE.currentUser) return;
        STATE.currentUser.money = 999999999;
        updateMoney(0);
        logDebug("Owner: Infinite money.");
    });
}

if (opInfiniteXpBtn) {
    opInfiniteXpBtn.addEventListener("click", () => {
        if (!STATE.currentUser) return;
        updateXP(999999);
        logDebug("Owner: Infinite XP.");
    });
}

if (opMaxLevelBtn) {
    opMaxLevelBtn.addEventListener("click", () => {
        if (!STATE.currentUser) return;
        STATE.currentUser.level = 100;
        STATE.currentUser.xp = 0;
        STATE.currentUser.xpToNext = 100000;
        updateXP(0);
        logDebug("Owner: Max level.");
    });
}

if (opGodModeBtn) {
    opGodModeBtn.addEventListener("click", () => {
        STATE.flags.godMode = !STATE.flags.godMode;
        updateUpgradeCards();
        bjSyncControls();
        logDebug("God mode: " + STATE.flags.godMode);
    });
}

if (opLuckModeBtn) {
    opLuckModeBtn.addEventListener("click", () => {
        STATE.flags.luckMode = !STATE.flags.luckMode;
        updateCaseOddsUI();
        logDebug("Luck mode: " + STATE.flags.luckMode);
    });
}

// ------------------------------------------------------------
// OWNER SPAWN
// ------------------------------------------------------------
function spawnFromPool(poolName) {
    if (!STATE.currentUser) return;
    if (!canAddInventoryItems(1)) {
        setInventoryNotice("Your inventory is full. Sell a skin or buy more storage slots first.");
        return;
    }

    const pool = ITEM_POOLS[poolName];
    if (!pool || pool.length === 0) return;

    const chosen = pool[Math.floor(Math.random() * pool.length)];

    const item = {
        id: "item_" + Math.random().toString(36).slice(2),
        name: chosen.name,
        weapon: chosen.weapon,
        rarity: poolName,
        float: (Math.random()).toFixed(4),
        value: chosen.base,
        type: poolName
    };

    STATE.currentUser.inventory.push(item);
    renderInventory();
    saveAllUsers();

    logDebug("Spawned item: " + item.name);
}

if (spawnItemBtn) spawnItemBtn.addEventListener("click", () => spawnFromPool("milspec"));
if (spawnHyperBtn) spawnHyperBtn.addEventListener("click", () => spawnFromPool("hyper"));
if (spawnContrabandBtn) spawnContrabandBtn.addEventListener("click", () => spawnFromPool("contraband"));
if (spawnKnifeBtn) spawnKnifeBtn.addEventListener("click", () => spawnFromPool("knives"));

if (invDuplicateBtn) {
    invDuplicateBtn.addEventListener("click", () => {
        if (!STATE.currentUser) return;

        const idx = parseInt(invItemIdInput.value, 10);
        const inv = STATE.currentUser.inventory;

        if (isNaN(idx) || idx < 0 || idx >= inv.length) return;
        if (!canAddInventoryItems(1)) {
            setInventoryNotice("Inventory full. Sell a skin before duplicating one.");
            return;
        }

        const copy = { ...inv[idx], id: "item_" + Math.random().toString(36).slice(2) };
        inv.push(copy);

        renderInventory();
        saveAllUsers();

        logDebug("Duplicated item index: " + idx);
    });
}

if (invDeleteBtn) {
    invDeleteBtn.addEventListener("click", () => {
        if (!STATE.currentUser) return;

        const idx = parseInt(invItemIdInput.value, 10);
        const inv = STATE.currentUser.inventory;

        if (isNaN(idx) || idx < 0 || idx >= inv.length) return;

        inv.splice(idx, 1);

        renderInventory();
        saveAllUsers();

        logDebug("Deleted item index: " + idx);
    });
}

// ------------------------------------------------------------
// OWNER TROLL EFFECTS
// ------------------------------------------------------------
if (trollFakePullBtn) {
    trollFakePullBtn.addEventListener("click", () => {
        setCaseMessage("JACKPOT! (fake)");
        logDebug("Troll: Fake hyper pull.");
    });
}

if (trollFakeBalanceBtn) {
    trollFakeBalanceBtn.addEventListener("click", () => {
        moneyDisplay.textContent = "$999,999,999 (fake)";
        logDebug("Troll: Fake balance.");
    });
}

if (trollGhostInventoryBtn) {
    trollGhostInventoryBtn.addEventListener("click", () => {
        document.body.classList.add("ghost-inventory");
        setTimeout(() => document.body.classList.remove("ghost-inventory"), 5000);
        logDebug("Troll: Ghost inventory.");
    });
}

if (trollScreenShakeBtn) {
    trollScreenShakeBtn.addEventListener("click", () => {
        document.body.classList.add("screen-shake");
        setTimeout(() => document.body.classList.remove("screen-shake"), 600);
        logDebug("Troll: Screen shake.");
    });
}

if (trollFlashbangBtn) {
    trollFlashbangBtn.addEventListener("click", () => {
        const fb = document.createElement("div");
        fb.className = "flashbang";
        document.body.appendChild(fb);
        setTimeout(() => fb.remove(), 800);
        logDebug("Troll: Flashbang.");
    });
}

if (trollInvertControlsBtn) {
    trollInvertControlsBtn.addEventListener("click", () => {
        document.body.classList.add("inverted");
        setTimeout(() => document.body.classList.remove("inverted"), 3000);
        logDebug("Troll: Invert controls.");
    });
}

if (trollFakeBanBtn) {
    trollFakeBanBtn.addEventListener("click", () => {
        const div = document.createElement("div");
        div.className = "fake-ban-popup";
        div.textContent = "You have been permanently banned. (fake)";
        document.body.appendChild(div);
        setTimeout(() => div.remove(), 4000);
        logDebug("Troll: Fake ban.");
    });
}
// ============================================================
// PART 5 / 5 — MYSTERY BOX, BLACKJACK, FINAL OPTIMIZATIONS
// ============================================================

// ------------------------------------------------------------
// MYSTERY BOX SYSTEM
// ------------------------------------------------------------
const MYSTERY_COOLDOWN_MS = 1000 * 60 * 60 * 24; // 24 hours

function getMysteryRemaining(user) {
    if (!user.lastMysteryAt) return 0;
    const diff = Date.now() - user.lastMysteryAt;
    return Math.max(0, MYSTERY_COOLDOWN_MS - diff);
}

function formatMs(ms) {
    const s = Math.floor(ms / 1000);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;

    if (h > 0) return `${h}h ${m}m`;
    if (m > 0) return `${m}m ${sec}s`;
    return `${sec}s`;
}

function rollMysteryReward() {
    const r = Math.random();

    // 40% money
    if (r < 0.4) {
        const amount = 500 + Math.floor(Math.random() * 2500);
        STATE.currentUser.money += amount;
        updateMoney(0);
        return `You found $${amount.toLocaleString()}!`;
    }

    // 30% XP
    if (r < 0.7) {
        const xp = 100 + Math.floor(Math.random() * 400);
        updateXP(xp);
        return `You gained ${xp} XP!`;
    }

    // 20% free case
    if (r < 0.9) {
        STATE.currentUser.cases += 1;
        updateCases(0);
        return `You received 1 free case!`;
    }

    // 10% Hyper jackpot
    const pool = ITEM_POOLS.hyper || [];
    if (pool.length === 0) {
        const fallback = 10000;
        STATE.currentUser.money += fallback;
        updateMoney(0);
        return `Jackpot fallback: $${fallback.toLocaleString()}!`;
    }

    const chosen = pool[Math.floor(Math.random() * pool.length)];
    if (!canAddInventoryItems(1)) {
        const fallback = chosen.base * 2;
        STATE.currentUser.money += fallback;
        updateMoney(0);
        return `Inventory full — jackpot converted to $${fallback.toLocaleString()}.`;
    }
    const item = {
        id: "item_" + Math.random().toString(36).slice(2),
        name: chosen.name,
        weapon: chosen.weapon,
        rarity: "hyper",
        float: (Math.random()).toFixed(4),
        value: chosen.base * 2,
        type: "hyper"
    };

    STATE.currentUser.inventory.push(item);
    renderInventory();

    return `JACKPOT! You got a HYPER: ${item.name}`;
}

if (openMysteryBtn) {
    openMysteryBtn.addEventListener("click", () => {
        if (!STATE.currentUser) {
            mysteryResult.textContent = "Login first.";
            return;
        }

        const remaining = getMysteryRemaining(STATE.currentUser);
        if (remaining > 0 && !STATE.flags.godMode) {
            mysteryResult.textContent = `Mystery Box on cooldown: ${formatMs(remaining)} remaining.`;
            return;
        }

        const msg = rollMysteryReward();
        STATE.currentUser.lastMysteryAt = Date.now();
        saveAllUsers();

        mysteryResult.textContent = msg;
        logDebug("Mystery box opened: " + msg);
    });
}

// ------------------------------------------------------------
// BLACKJACK SYSTEM
// ------------------------------------------------------------
function bjCreateDeck() {
    const ranks = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
    const suits = ["♠","♥","♦","♣"];
    const deck = [];

    for (const r of ranks) {
        for (const s of suits) {
            deck.push({ r, s });
        }
    }

    // Shuffle
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    return deck;
}

function bjValue(hand) {
    let total = 0;
    let aces = 0;

    for (const card of hand) {
        if (card.r === "A") {
            total += 11;
            aces++;
        } else if (["J","Q","K"].includes(card.r)) {
            total += 10;
        } else {
            total += parseInt(card.r, 10);
        }
    }

    while (total > 21 && aces > 0) {
        total -= 10;
        aces--;
    }

    return total;
}

function bjCardElement(card, faceDown = false) {
    const div = document.createElement("div");
    div.className = "bj-card";
    if (faceDown) {
        div.classList.add("is-hidden");
        const mark = document.createElement("span");
        mark.className = "bj-back-mark";
        mark.textContent = "A3";
        div.appendChild(mark);
        return div;
    }

    if (card.s === "♥" || card.s === "♦") div.classList.add("is-red");
    const top = document.createElement("span");
    top.className = "bj-card-corner";
    const topRank = document.createElement("b");
    topRank.textContent = card.r;
    const topSuit = document.createElement("i");
    topSuit.textContent = card.s;
    top.append(topRank, topSuit);

    const pip = document.createElement("span");
    pip.className = "bj-card-pip";
    pip.textContent = card.s;

    const bottom = document.createElement("span");
    bottom.className = "bj-card-corner bottom";
    const bottomRank = document.createElement("b");
    bottomRank.textContent = card.r;
    const bottomSuit = document.createElement("i");
    bottomSuit.textContent = card.s;
    bottom.append(bottomRank, bottomSuit);
    div.append(top, pip, bottom);
    return div;
}

function bjSetWager(value, custom = true) {
    const parsed = Number(value);
    const amount = Number.isFinite(parsed) && parsed > 0 ? Math.min(999999999, Math.floor(parsed)) : 0;
    STATE.blackjack.bet = amount;
    if (bjCustomBetInput) bjCustomBetInput.value = amount ? String(amount) : "";
    if (bjBetSelect) bjBetSelect.value = custom ? "custom" : String(amount);
    bjSyncControls();
}

function bjSyncControls() {
    const active = !!STATE.blackjack.active;
    const hasUser = !!STATE.currentUser;
    const wager = Math.max(0, Math.floor(Number(STATE.blackjack.bet) || 0));
    if (bjDealBtn) {
        bjDealBtn.disabled = active || !hasUser || wager < 1 || (!STATE.flags.godMode && STATE.currentUser.money < wager);
        bjDealBtn.textContent = active ? "Hand in play" : wager ? `Deal $${wager.toLocaleString()}` : "Enter wager";
    }
    if (bjHitBtn) bjHitBtn.disabled = !active;
    if (bjStandBtn) bjStandBtn.disabled = !active;
    if (bjBetSelect) bjBetSelect.disabled = active;
    if (bjCustomBetInput) bjCustomBetInput.disabled = active;
    if (bjBetHint) {
        if (!hasUser) bjBetHint.textContent = "Sign in to play.";
        else if (wager < 1) bjBetHint.textContent = "Enter a whole credit amount.";
        else if (!STATE.flags.godMode && STATE.currentUser.money < wager) bjBetHint.textContent = `You need $${(wager - STATE.currentUser.money).toLocaleString()} more.`;
        else bjBetHint.textContent = `Wager: $${wager.toLocaleString()} · available: $${Number(STATE.currentUser.money || 0).toLocaleString()}`;
    }
}

function bjRender() {
    if (!bjPlayerEl || !bjDealerEl) return;
    bjPlayerEl.innerHTML = "";
    bjDealerEl.innerHTML = "";

    STATE.blackjack.player.forEach(card => bjPlayerEl.appendChild(bjCardElement(card)));
    STATE.blackjack.dealer.forEach((card, index) => {
        const hideHoleCard = STATE.blackjack.active && index === 1;
        bjDealerEl.appendChild(bjCardElement(card, hideHoleCard));
    });

    if (bjPlayerScore) bjPlayerScore.textContent = STATE.blackjack.player.length ? bjValue(STATE.blackjack.player) : "—";
    if (bjDealerScore) {
        const dealer = STATE.blackjack.dealer;
        if (!dealer.length) bjDealerScore.textContent = "—";
        else if (STATE.blackjack.active) bjDealerScore.textContent = dealer[0].r === "A" ? "A" : bjValue([dealer[0]]);
        else bjDealerScore.textContent = bjValue(dealer);
    }
    bjSyncControls();
}

function bjStart() {
    if (!STATE.currentUser || STATE.blackjack.active) return;
    const wager = Math.min(999999999, Math.floor(Number(STATE.blackjack.bet) || 0));
    if (wager < 1) {
        bjResult.textContent = "Enter a wager of at least $1.";
        bjSyncControls();
        return;
    }
    STATE.blackjack.bet = wager;
    if (STATE.currentUser.money < wager && !STATE.flags.godMode) {
        bjResult.textContent = "You need more credits for that wager.";
        bjSyncControls();
        return;
    }

    if (!STATE.flags.godMode) {
        STATE.currentUser.money -= wager;
        updateMoney(0);
    }

    STATE.blackjack.deck = bjCreateDeck();
    STATE.blackjack.player = [STATE.blackjack.deck.pop(), STATE.blackjack.deck.pop()];
    STATE.blackjack.dealer = [STATE.blackjack.deck.pop(), STATE.blackjack.deck.pop()];
    STATE.blackjack.active = true;
    bjResult.textContent = "Your move. Hit or stand.";
    bjRender();

    const playerTotal = bjValue(STATE.blackjack.player);
    const dealerTotal = bjValue(STATE.blackjack.dealer);
    if (playerTotal === 21 || dealerTotal === 21) {
        if (playerTotal === 21 && dealerTotal === 21) bjEnd("Both have blackjack. Push.", 1);
        else if (playerTotal === 21) bjEnd("Blackjack! Natural 21.", 2.5);
        else bjEnd("Dealer has blackjack.", 0);
    }
}

function bjEnd(message, payoutMultiplier = 0) {
    STATE.blackjack.active = false;
    if (payoutMultiplier !== 0 && STATE.currentUser) {
        const payout = Math.floor(STATE.blackjack.bet * payoutMultiplier);
        STATE.currentUser.money += payout;
        updateMoney(0);
        if (payout > 0) updateXP(50);
        message += ` · Payout $${payout.toLocaleString()}`;
    }
    bjResult.textContent = message;
    bjRender();
    saveAllUsers();
}

if (bjBetSelect) {
    bjBetSelect.addEventListener("change", () => {
        if (bjBetSelect.value === "custom") {
            bjSetWager(bjCustomBetInput?.value, true);
            bjCustomBetInput?.focus();
        } else {
            bjSetWager(bjBetSelect.value, false);
        }
    });
}
if (bjCustomBetInput) bjCustomBetInput.addEventListener("input", () => bjSetWager(bjCustomBetInput.value, true));
if (bjDealBtn) bjDealBtn.addEventListener("click", bjStart);
if (bjHitBtn) {
    bjHitBtn.addEventListener("click", () => {
        if (!STATE.blackjack.active) return;
        STATE.blackjack.player.push(STATE.blackjack.deck.pop());
        bjRender();
        if (bjValue(STATE.blackjack.player) > 21) bjEnd("You busted. Dealer wins.", 0);
    });
}
if (bjStandBtn) {
    bjStandBtn.addEventListener("click", () => {
        if (!STATE.blackjack.active) return;
        while (bjValue(STATE.blackjack.dealer) < 17) STATE.blackjack.dealer.push(STATE.blackjack.deck.pop());
        const player = bjValue(STATE.blackjack.player);
        const dealer = bjValue(STATE.blackjack.dealer);
        if (dealer > 21) bjEnd("Dealer busts. You win.", 2);
        else if (player > dealer) bjEnd("You win.", 2);
        else if (player < dealer) bjEnd("Dealer wins.", 0);
        else bjEnd("Push. Your wager is returned.", 1);
    });
}

// ------------------------------------------------------------
// FINAL READY LOG
// ------------------------------------------------------------
logDebug("A3‑ULTRA FULL MERGE COMPLETE — All systems online.");
