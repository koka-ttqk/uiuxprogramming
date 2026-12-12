const serviceName = "WordMate";

/* ========================================
   문의하기 모달
======================================== */

const contactDialog = document.querySelector("#contact-dialog");
const contactOpen = document.querySelector("#contact-open");
const contactClose = document.querySelector("#contact-close");
const contactCancel = document.querySelector("#contact-cancel");

const subscribeForm = document.querySelector("#subscribe-form");
const emailInput = document.querySelector("#email");
const contactMessage = document.querySelector("#contact-message");
const subscribeButton = document.querySelector("#subscribeButton");
const subscribeMessage = document.querySelector("#subscribeMessage");

/* 문의하기 모달 열기 */
contactOpen.addEventListener("click", function () {
    contactDialog.showModal();
    emailInput.focus();
});

/* 문의하기 모달 닫기 */
function closeContactDialog() {
    contactDialog.close();
}

contactClose.addEventListener("click", closeContactDialog);
contactCancel.addEventListener("click", closeContactDialog);

/* 모달 닫힌 후 초점 복구 */
contactDialog.addEventListener("close", function () {
    contactOpen.focus({ preventScroll: true });
});

/* 문의 내용 입력 시 오류 및 완료 상태 초기화 */
subscribeForm.addEventListener("input", function () {
    contactMessage.setCustomValidity("");

    subscribeMessage.textContent = "";
    subscribeMessage.classList.remove("is-success");

    subscribeButton.disabled = false;
    subscribeButton.textContent = "문의하기";
});

/* 문의하기 입력값 확인 */
subscribeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const message = contactMessage.value.trim();

    if (!email) {
        emailInput.focus();
        return;
    }

    if (!message) {
        contactMessage.setCustomValidity(
            "문의 내용을 입력해 주세요."
        );
        contactMessage.reportValidity();
        return;
    }

    // 시연용 문의 입력 완료 안내
    subscribeMessage.textContent =
        "문의 내용 입력이 완료되었습니다.";

    subscribeMessage.classList.add("is-success");

    subscribeButton.textContent = "입력 완료";
    subscribeButton.disabled = true;

    // 입력 내용 초기화
    subscribeForm.reset();
});

const themeButton = document.querySelector("#themeButton");

function handleThemeClick() {
    const isDark = document.body.classList.toggle("dark");

    themeButton.textContent = isDark ? "라이트 모드" : "다크 모드";

    themeButton.setAttribute("aria-pressed", String(isDark));
}

themeButton.addEventListener("click", handleThemeClick);


/* 모바일 햄버거 메뉴 */
const menuButton = document.querySelector("#menuButton");
const headerNav = document.querySelector("#header-nav");

/* 공통 메뉴 상태 변경 */
function setMenuOpen(isOpen) {
    headerNav.classList.toggle("is-open", isOpen);

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");

    const menuIcon = menuButton.querySelector(".menu-icon");
    const menuText = menuButton.querySelector(".menu-text");
    menuText.textContent = isOpen ? "닫기" : "메뉴";
    menuIcon.textContent = isOpen ? "✕" : "☰";
}

/* 메뉴 열기 및 닫기 */
function handleMenuClick() {
    const isOpen = headerNav.classList.contains("is-open");
    setMenuOpen(!isOpen);
}

menuButton.addEventListener("click", handleMenuClick);

/* Esc 키로 메뉴 닫기 및 초점 복귀 */
document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !headerNav.classList.contains("is-open")) return;
    if (document.querySelector("dialog[open]")) return;

    event.preventDefault();
    setMenuOpen(false);
    menuButton.focus();
});

/* 메뉴 선택 후 자동 닫기 */
const headerLinks = document.querySelectorAll(".header-nav a");


/* WordMate 로고 클릭 시 페이지 최상단으로 이동 */
const headerLogo = document.querySelector(".header-logo a");

headerLogo.addEventListener("click", function (event) {
    event.preventDefault();

    // 주소를 메인 화면으로 변경
    history.pushState(null, "", "#home");

    // 모바일 메뉴 닫기
    setMenuOpen(false);

    // 페이지 최상단으로 이동
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // 키보드 초점은 WordMate 로고에 유지
    headerLogo.focus({ preventScroll: true });

    // 현재 메뉴 강조 갱신
    updateActiveMenu();
});

/* 현재 위치 메뉴 표시 */
/* 스크롤 위치에 따라 현재 메뉴 표시 */
function updateActiveMenu() {
    const header = document.querySelector(".site-header");
    const position = header.getBoundingClientRect().bottom + 80;

    let currentId = "";

    /* 메뉴에 연결된 영역만 확인 */
    headerLinks.forEach(function (link) {
        const targetId = link.getAttribute("href");
        const section = document.querySelector(targetId);

        if (!section || section.hidden) return;

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= position) {
            currentId = section.id;
        }
    });

    /* 페이지 맨 아래에서는 마지막 메뉴 강조 */
    const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

    if (isAtBottom) {
        currentId = "faq";
    }

    /* 현재 메뉴 강조 및 접근성 속성 적용 */
    headerLinks.forEach(function (link) {
        const isCurrent =
            link.getAttribute("href") === "#" + currentId;

        link.classList.toggle("is-active", isCurrent);

        if (isCurrent) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

/* 스크롤할 때 현재 메뉴 갱신 */
let scrollScheduled = false;

window.addEventListener("scroll", function () {
    if (scrollScheduled) return;

    scrollScheduled = true;

    requestAnimationFrame(function () {
        updateActiveMenu();
        scrollScheduled = false;
    });
});

/* 페이지 최초 접속 및 새로고침 */
window.addEventListener("load", function () {
    updateActiveMenu();

    /* 복구 모달이 열려 있으면 기존 초점 이동 생략 */
    if (document.querySelector("dialog[open]")) return;

    const navigation = performance.getEntriesByType("navigation")[0];

    // 새로고침한 경우에만 실행
    if (!navigation || navigation.type !== "reload") return;

    requestAnimationFrame(function () {
        updateActiveMenu();

        // 현재 강조된 메뉴 찾기
        const activeMenu = document.querySelector(
            ".header-nav a.is-active"
        );

        if (!activeMenu) return;

        // 메뉴와 연결된 실제 화면 영역 찾기
        const targetId = activeMenu.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (!targetSection) return;

        // 현재 영역 안에서 Tab으로 이동할 수 있는 첫 번째 요소 찾기
        const focusableElement = targetSection.querySelector(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        // 버튼이나 입력창이 없으면 해당 영역의 제목을 선택
        const focusTarget = focusableElement || targetSection.querySelector(
            'h2[tabindex="-1"]'
        );

        // 선택한 요소로 초점 이동
        if (focusTarget) {
            focusTarget.focus({ preventScroll: true });
        }
    });
});

/* 메뉴 이동 및 뒤로 가기 */
window.addEventListener("hashchange", function () {
    requestAnimationFrame(updateActiveMenu);
});

window.addEventListener("popstate", function () {
    requestAnimationFrame(updateActiveMenu);
});

/* 초기 메뉴 상태 표시 */
updateActiveMenu();

/* 메뉴 선택 후 모바일 메뉴 닫기 */
headerLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        setMenuOpen(false);
    });
});

/* PC 화면으로 변경하면 메뉴 상태 초기화 */
window.addEventListener("resize", function () {
    if (window.innerWidth > 1200) {
        setMenuOpen(false);
    }
});

/* 재사용 가능한 탭 컴포넌트 */
function initTabs(tabList) {
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    const panels = tabs.map(function (tab) {
        return document.getElementById(tab.getAttribute("aria-controls"));
    });

    if (tabs.length === 0 || panels.some(function (panel) { return !panel; })) return;

    /* 선택한 탭과 연결된 패널의 상태 변경 */
    function activateTab(selectedTab) {
        tabs.forEach(function (tab, index) {
            const isActive = tab === selectedTab;

            tab.classList.toggle("is-active", isActive);
            tab.setAttribute("aria-selected", String(isActive));
            panels[index].classList.toggle("is-active", isActive);
            panels[index].hidden = !isActive;
        });
    }

    /* 키보드로 탭 선택 */
    function handleTabKeydown(event) {
        const currentIndex = tabs.indexOf(event.currentTarget);
        let nextIndex = currentIndex;

        if (event.key === "ArrowRight") {
            nextIndex = (currentIndex + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = tabs.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        activateTab(tabs[nextIndex]);
        tabs[nextIndex].focus();
    }

    /* 탭 이벤트 연결 */
    tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            activateTab(tab);
        });
        tab.addEventListener("keydown", handleTabKeydown);
    });
}

/* 각 탭 그룹에 공통 기능 적용 */
document.querySelectorAll('[role="tablist"]').forEach(initTabs);

/* 영어 단어 학습 설정 */
const learningFlow = document.querySelector("#learning-flow");
const learningForm = document.querySelector("#learning-form");
const flowSteps = learningFlow.querySelectorAll(".step");
const progressItems = learningFlow.querySelectorAll(".progress__item");

const titleInput = document.querySelector("#learning-title-input");
const titleCount = document.querySelector("#title-count");
const titleError = document.querySelector("#title-error");
const countInput = document.querySelector("#word-count");
const countError = document.querySelector("#count-error");
const countNext = document.querySelector("#count-next");

const levelRange = document.querySelector("#level-range");
const levelValue = document.querySelector("#level-value");
const exampleOption = document.querySelector("#example-option");
const exampleOptions = document.querySelector("#example-options");
const optionPrev = document.querySelector("#option-prev");
const optionNext = document.querySelector("#option-next");

const summaryPrev = document.querySelector("#summary-prev");
const finishButton = document.querySelector("#finish-button");
const restartButton = document.querySelector("#restart-button");

const summaryTitle = document.querySelector("#summary-title");
const summaryCount = document.querySelector("#summary-count");
const summaryLevel = document.querySelector("#summary-level");
const summaryExample = document.querySelector("#summary-example");
const submitStatus = document.querySelector("#submit-status");

const savedSettingsList = document.querySelector("#saved-settings-list");
const settingsEmptyMessage = document.querySelector("#settings-empty-message");

/* 학습 설정 필터 */
const settingsFilterGroup = document.querySelector("#my-learning-settings .filter-group");
const settingsResultCount = document.querySelector("#settings-result-count");

let selectedLevel = "전체";

const levelValues = ["초급", "중급", "고급"];
const storageKey = "wordmate-learning-settings";

/* 작성 상태 임시 저장 */
const draftKey = "wordmate-learning-draft-v1";
const draftStatus = document.querySelector("#draft-status");

/* 작성 상태 복구 모달 */
const draftDialog = document.querySelector("#draft-dialog");
const draftContinue = document.querySelector("#draft-continue");
const draftNew = document.querySelector("#draft-new");

let currentStep = 0;

const draftToast = document.querySelector("#draft-toast");
let draftToastTimer;

const formData = {
    title: "",
    count: "",
    level: "중급",
    example: false,
    exampleType: "together"
};

let savedSettings = [];
let isSubmitting = false;

/* 작성 중인 학습 설정 값 가져오기 */
function getDraftValues() {
    const selectedExample = document.querySelector(
        'input[name="example-type"]:checked'
    );

    return {
        title: titleInput.value,
        count: countInput.value,
        level: levelValues[Number(levelRange.value)],
        example: exampleOption.checked,
        exampleType: selectedExample.value,
        step: currentStep
    };
}

/* 작성 중인 내용이 있는지 확인 */
function hasDraftInput(draft) {
    return Boolean(
        draft.title ||
        draft.count ||
        draft.level !== "중급" ||
        draft.example ||
        draft.exampleType !== "together"
    );
}

/* 작성 중인 학습 설정 임시 저장 */
function saveDraft(showToast = false) {
    const draft = getDraftValues();

    if (!hasDraftInput(draft)) {
        clearDraft();
        return;
    }

    try {
        sessionStorage.setItem(draftKey, JSON.stringify(draft));
    } catch (error) {
        console.error("임시 저장 오류:", error);

        draftStatus.textContent =
            "작성 내용을 임시 저장하지 못했어요. 새로고침하면 작성 내용이 사라질 수 있어요.";

        return;
    }

    if (draftStatus.textContent.startsWith(
    "작성 내용을 임시 저장하지 못했어요."
    )) {
        draftStatus.textContent = "";
    }

    if (showToast === true) {
        showDraftToast("✓ 작성 내용을 임시 저장했어요.");
    }
}

/* 임시 저장 토스트 표시 */
function showDraftToast(message) {
    clearTimeout(draftToastTimer);

    draftToast.textContent = message;
    draftToast.classList.add("is-visible");

    draftToastTimer = setTimeout(function () {
        draftToast.classList.remove("is-visible");
        draftToast.textContent = "";
    }, 2000);
}

/* 임시 저장 내용 삭제 */
function clearDraft() {
    try {
        sessionStorage.removeItem(draftKey);
    } catch (error) {
        console.error("임시 저장 내용 삭제 오류:", error);
        return false;
    }

    draftStatus.textContent = "";
    return true;
}

/* 작성 중이던 학습 설정 복구 */
function restoreDraft() {
    let draft;

    try {
        const savedDraft = sessionStorage.getItem(draftKey);

        if (!savedDraft) return false;

        draft = JSON.parse(savedDraft);

        if (!draft || ![0, 1, 2].includes(draft.step)) {
            clearDraft();
            return false;
        }

    } catch (error) {
        console.error("임시 저장 내용 복구 오류:", error);
        return false;
    }

    /* 학습 정보 복구 */
    titleInput.value = draft.title ?? "";
    countInput.value = draft.count ?? "";

    /* 글자 수 표시 복구 */
    titleCount.textContent =
        titleInput.value.length + " / 30자";

    /* 난이도 복구 */
    const levelIndex = levelValues.indexOf(draft.level);

    levelRange.value = levelIndex >= 0 ? levelIndex : 1;
    levelValue.value = levelValues[Number(levelRange.value)];

    /* 예문 학습 여부 복구 */
    exampleOption.checked = draft.example === true;

    exampleOptions.hidden = !exampleOption.checked;
    exampleOptions.disabled = !exampleOption.checked;

    exampleOption.setAttribute(
        "aria-expanded",
        String(exampleOption.checked)
    );

    /* 예문 학습 방식 복구 */
    document.querySelectorAll(
        'input[name="example-type"]'
    ).forEach(function (radio) {
        radio.checked = radio.value === (
            draft.exampleType === "together" || !exampleOption.checked
                ? "together"
                : draft.exampleType
        );
    });

    /* 입력값 유효성 검사 및 진행 단계 복구 */
    let restoredStep = draft.step;

    const titleValid = titleInput.value !== ""
        ? validateTitle()
        : false;

    const countValid = countInput.value !== ""
        ? validateCount()
        : false;

    if (restoredStep > 0 && (!titleValid || !countValid)) {
        restoredStep = 0;
    }

    /* 내용 확인 화면 복구 */
    if (restoredStep === 2) {
        updateSummary();
    }

    /* 작성 중이던 단계 표시 */
    showStep(restoredStep);

    /* 복구 모달 표시 */
    openModal(draftDialog);
    draftContinue.focus();

    return true;
}

/* 재사용 가능한 필터 컴포넌트 */
function initFilters(filterGroup, onChange) {
    const buttons = Array.from(filterGroup.querySelectorAll(".filter-button"));

    function selectFilter(selectedButton) {
        buttons.forEach(function (button) {
            const isSelected = button === selectedButton;
            button.classList.toggle("is-active", isSelected);
            button.setAttribute("aria-pressed", String(isSelected));
        });

        onChange(selectedButton.dataset.value);
    }

    buttons.forEach(function (button, index) {
        button.addEventListener("click", function () {
            selectFilter(button);
        });

        button.addEventListener("keydown", function (event) {
            let nextIndex;

            if (event.key === "ArrowRight") {
                nextIndex = (index + 1) % buttons.length;
            } else if (event.key === "ArrowLeft") {
                nextIndex = (index - 1 + buttons.length) % buttons.length;
            } else {
                return;
            }

            event.preventDefault();
            buttons[nextIndex].focus();
            selectFilter(buttons[nextIndex]);
        });
    });

    return function (value) {
        const button = buttons.find(function (item) {
            return item.dataset.value === value;
        });
        if (button) selectFilter(button);
    };
}

/* 학습 설정 필터 적용 */
const setSettingsFilter = initFilters(settingsFilterGroup, function (value) {
    selectedLevel = value;
    renderSavedSettings();
});

/* 학습 설정 버튼 방향키 이동 */
function handleStepButtonArrowKeys(event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
        return;
    }

    const buttonGroup = event.currentTarget;
    const buttons = Array.from(buttonGroup.querySelectorAll("button"));

    const currentIndex = buttons.indexOf(document.activeElement);

    if (currentIndex === -1) return;

    event.preventDefault();

    let nextIndex;

    if (event.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % buttons.length;
    } else {
        nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    }

    buttons[nextIndex].focus();
}

/* 학습 설정 버튼에 방향키 이벤트 연결 */
const stepButtonGroups = learningFlow.querySelectorAll(
    ".step-actions, .complete-actions"
);

stepButtonGroups.forEach(function (group) {
    group.addEventListener("keydown", handleStepButtonArrowKeys);
});

/* 단계 표시 */
function showStep(index, moveFocus = false) {
    currentStep = index;

    flowSteps.forEach(function (step, i) {
        step.hidden = i !== index;
    });

    progressItems.forEach(function (item, i) {
        item.classList.toggle("is-active", i === index && i < 3);
    });

    if (moveFocus) {
        if (index === 0) {
            titleInput.focus();
        } else if (index === 1) {
            levelRange.focus();
        } else if (index === 2) {
            summaryPrev.focus();
        } else if (index === 3) {
            restartButton.focus();
        }
    }
}

/* Enter 키로 학습 설정 단계 이동 */
learningForm.addEventListener("keydown", function (event) {
    if (event.key !== "Enter") return;

    // 한글 입력 중 Enter 키는 처리하지 않음
    if (event.isComposing) return;

    // 버튼에 초점이 있으면 해당 버튼의 기능을 실행
    if (event.target.closest("button")) return;

    // STEP 1의 입력창에서만 Enter로 다음 단계 이동
    const step1 = flowSteps[0];

    if (!step1.hidden && step1.contains(event.target)) {
        event.preventDefault();
        countNext.click();
    }
});


/* 입력 상태 표시 */
function showFieldError(input, errorElement, message, isValid = false) {
    errorElement.textContent = message;

    input.classList.toggle("has-error", message !== "" && !isValid);
    input.classList.toggle("is-valid", isValid);

    errorElement.classList.toggle("is-valid", isValid);

    input.setAttribute("aria-invalid", String(message !== "" && !isValid));
}

/* 학습 설정 이름 검증 */
function validateTitle() {
    const value = titleInput.value.trim();

    if (value.length < 2 || value.length > 30) {
        showFieldError(
            titleInput,
            titleError,
            "학습 설정 이름을 2~30자로 입력해 주세요."
        );
        return false;
    }

    showFieldError(
        titleInput,
        titleError,
        "학습 설정 이름이 올바르게 입력되었습니다.",
        true
    );

    formData.title = value;
    return true;
}

/* 단어 개수 검증 */
function validateCount() {
    const value = countInput.value.trim();
    const count = Number(value);

    if (
        value === "" ||
        !Number.isInteger(count) ||
        count < 1 ||
        count > 20
    ) {
        showFieldError(
            countInput,
            countError,
            "단어 개수는 1~20 사이의 정수로 입력해 주세요."
        );
        return false;
    }

    showFieldError(
        countInput,
        countError,
        "학습할 단어 개수가 올바르게 입력되었습니다.",
        true
    );

    formData.count = count;
    return true;
}

/* 실시간 입력 확인 */
titleInput.addEventListener("input", function () {
    titleCount.textContent = titleInput.value.length + " / 30자";
    validateTitle();
});

countInput.addEventListener("input", function () {
    validateCount();
});

/* 1단계 → 2단계 */
countNext.addEventListener("click", function () {
    const titleValid = validateTitle();
    const countValid = validateCount();

    if (!titleValid || !countValid) {
        if (!titleValid) {
            titleInput.focus();
        } else {
            countInput.focus();
        }
        return;
    }

    showStep(1, true);
    saveDraft(true);
});

/* 난이도 변경 */
levelRange.addEventListener("input", function () {
    levelValue.value = levelValues[Number(levelRange.value)];
});

/* 예문 학습 조건부 입력 */
exampleOption.addEventListener("change", function () {
    const checked = exampleOption.checked;

    exampleOptions.hidden = !checked;
    exampleOptions.disabled = !checked;
    exampleOption.setAttribute("aria-expanded", String(checked));

    if (!checked) {
        document.querySelector(
            'input[name="example-type"][value="together"]'
        ).checked = true;
    }
});

/* Enter 키로 예문 학습 체크박스 선택 */
exampleOption.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        exampleOption.click();
    }
});

/* 2단계 이동 */
optionPrev.addEventListener("click", function () {
    showStep(0, true);
    saveDraft();
});

/* 학습 설정 내용 확인 */
function updateSummary() {
    formData.level = levelValues[Number(levelRange.value)];
    formData.example = exampleOption.checked;

    const selectedExample = document.querySelector(
        'input[name="example-type"]:checked'
    );

    formData.exampleType = selectedExample.value;

    summaryTitle.textContent = formData.title;
    summaryCount.textContent = formData.count + "개";
    summaryLevel.textContent = formData.level;

    summaryExample.textContent = formData.example
        ? (formData.exampleType === "together"
            ? "뜻과 예문 함께 보기"
            : "뜻 확인 후 예문 보기")
        : "미포함";
}

/* 2단계 → 3단계 */
optionNext.addEventListener("click", function () {
    updateSummary();
    showStep(2, true);
    saveDraft(true);
});

/* 3단계 → 2단계 */
summaryPrev.addEventListener("click", function () {
    showStep(1, true);
    saveDraft();
});

/* 입력값 및 선택값 변경 시 임시 저장 */
learningForm.addEventListener("input", function () {
    saveDraft();
});

learningForm.addEventListener("change", function () {
    saveDraft();
});

/* 저장한 학습 설정 불러오기 */
function loadSavedSettings() {
    try {
        const data = JSON.parse(localStorage.getItem(storageKey) || "[]");
        savedSettings = Array.isArray(data) ? data : [];
    } catch (error) {
        savedSettings = [];
    }

    renderSavedSettings();
}

/* 학습 설정 카드 하나 생성 */
function createSavedSettingCard(setting) {
    const card = document.createElement("article");
    card.className = "saved-setting-card";

    const title = document.createElement("h3");
    title.textContent = setting.title;

    const description = document.createElement("p");
    description.textContent =
        setting.level + " · " + setting.count +
        "개 · 예문 학습 " +
        (setting.example ? "포함" : "미포함");

    const actions = document.createElement("div");
    actions.className = "saved-setting-actions";

    const startButton = document.createElement("button");
    startButton.type = "button";
    startButton.textContent = "이 설정으로 학습하기";
    startButton.dataset.action = "start";
    startButton.dataset.id = setting.id;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "삭제";
    deleteButton.className = "delete-setting button-muted";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = setting.id;

    actions.append(startButton, deleteButton);
    card.append(title, description, actions);
    return card;
}

/* 저장한 학습 설정 카드 표시 */
function renderSavedSettings() {
    savedSettingsList.replaceChildren();

    /* 선택한 난이도에 맞는 설정만 가져오기 */
    const filteredSettings = savedSettings.filter(function (setting) {
        return selectedLevel === "전체" || setting.level === selectedLevel;
    });

    /* 현재 표시되는 결과 개수 */
    settingsResultCount.textContent =
        "현재 " + filteredSettings.length +
        "개의 학습 설정이 표시되고 있습니다.";

    /* 전체 목록이 없는 경우와 필터 결과가 없는 경우 구분 */
    if (savedSettings.length === 0) {
        settingsEmptyMessage.textContent =
            "아직 저장된 학습 설정이 없습니다. 새로운 학습 설정을 만들어 보세요.";
    } else if (filteredSettings.length === 0) {
        settingsEmptyMessage.textContent =
            selectedLevel + " 난이도로 저장된 학습 설정이 없습니다. 다른 난이도를 선택해 보세요.";
    }

    settingsEmptyMessage.hidden = filteredSettings.length > 0;

    filteredSettings.forEach(function (setting) {
        savedSettingsList.appendChild(createSavedSettingCard(setting));
    });
}

/* 학습 설정 카드 버튼 이벤트 위임 */
savedSettingsList.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");
    if (!button || !savedSettingsList.contains(button)) return;

    const setting = savedSettings.find(function (item) {
        return String(item.id) === button.dataset.id;
    });
    if (!setting) return;

    if (button.dataset.action === "start") {
        formData.title = setting.title;
        formData.count = setting.count;
        formData.level = setting.level;
        formData.example = setting.example;
        formData.exampleType = setting.exampleType;

        isStudyConfigured = true;
        startStudy();
    } else if (button.dataset.action === "delete") {
        const deleteButtons = Array.from(
            savedSettingsList.querySelectorAll('button[data-action="delete"]')
        );
        const index = deleteButtons.indexOf(button);
        const updated = savedSettings.filter(function (item) {
            return item.id !== setting.id;
        });

        try {
            localStorage.setItem(storageKey, JSON.stringify(updated));
        } catch (error) {
            alert("설정을 삭제하지 못했습니다.");
            return;
        }

        savedSettings = updated;
        renderSavedSettings();

        /* 삭제 후 다음 카드, 이전 카드 또는 선택된 필터로 초점 이동 */
        const remainingButtons = savedSettingsList.querySelectorAll(
            'button[data-action="delete"]'
        );
        const nextButton = remainingButtons[index] || remainingButtons[index - 1];
        const activeFilter = settingsFilterGroup.querySelector('[aria-pressed="true"]');

        if (nextButton) {
            nextButton.focus();
        } else if (activeFilter) {
            activeFilter.focus();
        }
    }
});


/* 폼 제출 및 저장 */
learningForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (isSubmitting) return;

    // STEP 3이 아니면 저장하지 않음
    if (flowSteps[2].hidden) return;

    const titleValid = validateTitle();
    const countValid = validateCount();

    if (!titleValid || !countValid) {
        showStep(0);

        if (!titleValid) {
            titleInput.focus();
        } else {
            countInput.focus();
        }

        return;
    }

    isSubmitting = true;
    finishButton.disabled = true;
    finishButton.textContent = "저장 중...";
    submitStatus.textContent = "학습 설정을 저장하고 있습니다...";

    const newSetting = {
        id: Date.now().toString(),
        title: formData.title,
        count: formData.count,
        level: formData.level,
        example: formData.example,
        exampleType: formData.exampleType
    };

    setTimeout(function () {
        try {
            const updated = [...savedSettings, newSetting];

            localStorage.setItem(storageKey, JSON.stringify(updated));

            /* 최종 저장 성공 후 임시 저장 내용 삭제 */
            clearDraft();

            savedSettings = updated;
            isStudyConfigured = true;

            /* 학습 설정 저장 후 난이도 필터를 전체로 변경 */
            setSettingsFilter("전체");

            showStep(3, true);
            
            studyReadyMessage.textContent =
                formData.level + " 난이도의 영어 단어 " +
                formData.count + "개를 학습할 수 있습니다.";

            studyReadyButton.textContent = "오늘의 단어 학습 시작하기";
            submitStatus.textContent = "";

        } catch (error) {
            submitStatus.textContent =
                "저장에 실패했습니다. 브라우저 저장 공간을 확인한 후 다시 시도해 주세요.";

        } finally {
            isSubmitting = false;
            finishButton.disabled = false;
            finishButton.textContent = "학습 설정 저장하기";
        }
    }, 600);
});

/* 학습 설정 초기화 */
function resetLearningForm() {
    learningForm.reset();

    formData.title = "";
    formData.count = "";
    formData.level = "중급";
    formData.example = false;
    formData.exampleType = "together";

    titleCount.textContent = "0 / 30자";

    showFieldError(titleInput, titleError, "");
    showFieldError(countInput, countError, "");

    levelValue.value = "중급";

    exampleOptions.hidden = true;
    exampleOptions.disabled = true;

    exampleOption.setAttribute("aria-expanded", "false");

    submitStatus.textContent = "";

    showStep(0);
    titleInput.focus();
}

/* 새로운 학습 설정 만들기 */
restartButton.addEventListener("click", function () {
    if (!clearDraft()) {
        showDraftToast("임시 저장 내용을 삭제하지 못했어요.");
        return;
    }

    resetLearningForm();
});

/* 복구된 학습 설정 이어서 작성하기 */
function continueDraft() {
    closeModal(draftDialog);

    learningFlow.scrollIntoView({
        block: "start"
    });

    showStep(currentStep, true);
}

/* 이어서 작성하기 버튼 */
draftContinue.addEventListener("click", function () {
    continueDraft();
});

/* 새로 작성하기 버튼 */
draftNew.addEventListener("click", function () {
    if (!clearDraft()) {
        showDraftToast("임시 저장 내용을 삭제하지 못했어요.");
        return;
    }

    closeModal(draftDialog);
    resetLearningForm();
});

/* ESC 키로 모달 닫기 */
draftDialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    continueDraft();
});

/* 페이지를 열면 저장된 설정 표시 */
loadSavedSettings();

const wordLearning = document.querySelector("#word-learning");
const studyComplete = document.querySelector("#study-complete");

const studyWord = document.querySelector("#study-word");
const studyMeaning = document.querySelector("#study-meaning");
const studyExample = document.querySelector("#study-example");
const studyTranslation = document.querySelector("#study-translation");

const showMeaning = document.querySelector("#show-meaning");
const showExample = document.querySelector("#show-example");
const exampleArea = document.querySelector("#study-example-area");
const exampleContent = document.querySelector("#study-example-content");

const studyPrev = document.querySelector("#study-prev");
const studyNext = document.querySelector("#study-next");

const studyProgressText = document.querySelector("#study-progress-text");
const studyProgressBar = document.querySelector("#study-progress-bar");
const studySettings = document.querySelector("#study-settings");

/* 학습 완료 결과 */
const studyResultTitle = document.querySelector("#study-result-title");
const studyScoreValue = document.querySelector("#study-score-value");
const studyResultProgress = document.querySelector("#study-result-progress");

const studyTotalCount = document.querySelector("#study-total-count");
const studyConfirmedCount = document.querySelector("#study-confirmed-count");
const studyUnconfirmedCount = document.querySelector("#study-unconfirmed-count");

const studyReviewMessage = document.querySelector("#study-review-message");
const studyUnconfirmedList = document.querySelector("#study-unconfirmed-list");

/* 공통 모달 열기 및 닫기 */
function openModal(dialog) {
    if (!dialog.open) {
        dialog.showModal();
    }
}

function closeModal(dialog) {
    if (dialog.open) {
        dialog.close();
    }
}

const studySettingsDialog = document.querySelector("#study-settings-dialog");

const studyReady = document.querySelector("#study-ready");
const studyReadyMessage = document.querySelector("#study-ready-message");
const studyReadyButton = document.querySelector("#study-ready-button");
const studyContent = document.querySelector("#study-content");

let isStudyConfigured = false;

let selectedWords = [];
let currentWordIndex = 0;
let revealedWords = [];
let revealedExamples = [];

/* 현재 진행 중인 학습 설정 */
let activeStudySettings = null;

/* 복구할 학습 진행 상황 */
let pendingStudyDraft = null;

/* 학습 진행 상황 임시 저장 */
const studyDraftKey = "wordmate-study-draft-v1";
const studyDraftStatus = document.querySelector("#study-draft-status");

/* 학습 진행 상황 복구 모달 */
const studyRestoreDialog = document.querySelector("#study-restore-dialog");
const studyRestoreContinue = document.querySelector("#study-restore-continue");
const studyRestoreNew = document.querySelector("#study-restore-new");

/* 학습 진행 상황 임시 저장 */
function saveStudyDraft(completed = false) {
    if (!activeStudySettings || selectedWords.length === 0) {
        return;
    }

    const draft = {
        settings: { ...activeStudySettings },
        words: selectedWords,
        currentIndex: currentWordIndex,
        revealedWords: revealedWords,
        revealedExamples: revealedExamples,
        completed: completed
    };

    try {
        sessionStorage.setItem(
            studyDraftKey,
            JSON.stringify(draft)
        );

        studyDraftStatus.textContent = "";

    } catch (error) {
        console.error("학습 진행 상황 저장 오류:", error);

        studyDraftStatus.textContent =
            "학습 진행 상황을 임시 저장하지 못했어요. 새로고침하면 학습 내용이 사라질 수 있어요.";
    }
}

/* 학습 진행 상황 임시 저장 내용 삭제 */
function clearStudyDraft() {
    try {
        sessionStorage.removeItem(studyDraftKey);

        studyDraftStatus.textContent = "";

        return true;

    } catch (error) {
        console.error("학습 진행 상황 삭제 오류:", error);

        studyDraftStatus.textContent =
            "이전 학습 기록을 삭제하지 못했어요.";

        return false;
    }
}

/* 임시 저장된 학습 진행 상황 불러오기 */
function loadStudyDraft() {
    try {
        const savedDraft = sessionStorage.getItem(studyDraftKey);

        if (!savedDraft) {
            return null;
        }

        const draft = JSON.parse(savedDraft);

        /* 저장된 데이터 유효성 확인 */
        if (
            !draft ||
            !draft.settings ||
            !["초급", "중급", "고급"].includes(draft.settings.level) ||
            !Array.isArray(draft.words) ||
            draft.words.length === 0 ||
            !Number.isInteger(draft.currentIndex) ||
            draft.currentIndex < 0 ||
            draft.currentIndex >= draft.words.length ||
            !Array.isArray(draft.revealedWords) ||
            !Array.isArray(draft.revealedExamples) ||
            draft.revealedWords.length !== draft.words.length ||
            draft.revealedExamples.length !== draft.words.length
        ) {
            clearStudyDraft();
            return null;
        }

        return draft;

    } catch (error) {
        console.error("학습 진행 상황 불러오기 오류:", error);

        clearStudyDraft();

        return null;
    }
}

/* 학습 완료 결과 복구 */
function restoreStudyResult(draft) {
    /* 학습 조건 복구 */
    activeStudySettings = { ...draft.settings };

    /* 학습 결과 데이터 복구 */
    selectedWords = [...draft.words];
    currentWordIndex = draft.currentIndex;
    revealedWords = [...draft.revealedWords];
    revealedExamples = [...draft.revealedExamples];

    isStudyConfigured = true;

    /* 학습 완료 화면 표시 */
    studyReady.hidden = true;
    studyContent.hidden = true;
    studyComplete.hidden = false;

    /* 학습 결과 표시 */
    renderStudyResult();
}

/* 학습 진행 상황 및 완료 결과 복구 */
function restoreStudyDraft() {
    const draft = loadStudyDraft();

    if (!draft) {
        return false;
    }

    /* 학습을 완료한 경우 결과 화면 복구 */
    if (draft.completed === true) {
        restoreStudyResult(draft);
        return true;
    }

    pendingStudyDraft = draft;

    const confirmedCount = draft.revealedWords.filter(
        function (revealed) {
            return revealed === true;
        }
    ).length;

    document.querySelector("#restore-study-name").textContent =
        draft.settings.title;

    document.querySelector("#restore-study-level").textContent =
        draft.settings.level;

    document.querySelector("#restore-study-progress").textContent =
        `${draft.currentIndex + 1} / ${draft.words.length}`;

    document.querySelector("#restore-study-count").textContent =
        `${confirmedCount}개 / ${draft.words.length}개`;

    openModal(studyRestoreDialog);

    return true;
}

/* 이전 학습 이어서 진행하기 */
function continueStudyDraft() {
    if (!pendingStudyDraft) {
        return;
    }

    const draft = pendingStudyDraft;

    /* 학습 조건 복구 */
    activeStudySettings = { ...draft.settings };

    /* 학습 진행 상황 복구 */
    selectedWords = [...draft.words];

    currentWordIndex = draft.currentIndex;

    revealedWords = [...draft.revealedWords];

    revealedExamples = [...draft.revealedExamples];

    isStudyConfigured = true;

    /* 학습 화면 표시 */
    studyReady.hidden = true;
    studyComplete.hidden = true;
    studyContent.hidden = false;

    studySettings.textContent =
        `${activeStudySettings.level} · ${selectedWords.length}개 · 예문 학습 ${
            activeStudySettings.example ? "포함" : "미포함"
        }`;

    pendingStudyDraft = null;

    closeModal(studyRestoreDialog);

    /* 복구된 단어 화면 표시 */
    renderWord();

    wordLearning.scrollIntoView({
        block: "start"
    });

    /* 학습 화면으로 초점 이동 */
    studyWord.setAttribute("tabindex", "-1");

    studyWord.focus({
        preventScroll: true
    });
}

/* 이어서 학습하기 버튼 */
studyRestoreContinue.addEventListener("click", function () {
    continueStudyDraft();
});

/* 새로운 학습 시작하기 */
studyRestoreNew.addEventListener("click", function () {
    if (!clearStudyDraft()) {
        alert("이전 학습 기록을 삭제하지 못했어요. 다시 시도해 주세요.");
        return;
    }

    pendingStudyDraft = null;
    activeStudySettings = null;

    selectedWords = [];
    currentWordIndex = 0;
    revealedWords = [];
    revealedExamples = [];

    isStudyConfigured = false;

    studyReady.hidden = false;
    studyContent.hidden = true;
    studyComplete.hidden = true;

    closeModal(studyRestoreDialog);

    learningFlow.scrollIntoView({
        block: "start"
    });

    showStep(currentStep, true);
});

/* ESC 키로 학습 복구 모달 닫기 */
studyRestoreDialog.addEventListener("cancel", function (event) {
    event.preventDefault();

    continueStudyDraft();
});

studyReadyButton.addEventListener("click", function () {
    if (!isStudyConfigured) {
        learningFlow.scrollIntoView({ behavior: "smooth" });
        showStep(0);
        titleInput.focus();
    } else {
        startStudy();
    }
});

// 난이도에 맞는 단어를 무작위로 선택
function selectRandomWords() {
    const levelKeys = {
        "초급": "beginner",
        "중급": "intermediate",
        "고급": "advanced"
    };

    const level = levelKeys[activeStudySettings.level];
    const words = [...wordData[level]];

    for (let i = words.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [words[i], words[j]] = [words[j], words[i]];
    }

    return words.slice(0, activeStudySettings.count);
}

// 학습 화면 표시
function renderWord() {
    const currentWord = selectedWords[currentWordIndex];

    studyWord.textContent = currentWord.word;
    studyMeaning.textContent = currentWord.meaning;
    studyExample.textContent = currentWord.example;
    studyTranslation.textContent = currentWord.translation;

    const revealed = revealedWords[currentWordIndex];
    const exampleRevealed = revealedExamples[currentWordIndex];

    studyMeaning.hidden = !revealed;
    showMeaning.hidden = revealed;

    exampleArea.hidden =
        !activeStudySettings.example || !revealed;

    const showTogether =
        activeStudySettings.exampleType === "together";

    exampleContent.hidden =
        !activeStudySettings.example ||
        !revealed ||
        (!showTogether && !exampleRevealed);

    showExample.hidden =
        !activeStudySettings.example ||
        !revealed ||
        showTogether ||
        exampleRevealed;

    studyProgressText.textContent =
        `${currentWordIndex + 1} / ${selectedWords.length}`;

    studyProgressBar.max = selectedWords.length;
    studyProgressBar.value = currentWordIndex + 1;

    studyPrev.disabled = currentWordIndex === 0;

    studyNext.textContent =
        currentWordIndex === selectedWords.length - 1
            ? "학습 완료하기"
            : "다음 단어";

    /* 현재 학습 진행 상황 임시 저장 */
    saveStudyDraft();
}

// 학습 시작
function startStudy(
    useNewWords = true,
    settings = formData
) {
    /* 현재 학습 조건 별도 관리 */
    activeStudySettings = { ...settings };

    if (useNewWords) {
        selectedWords = selectRandomWords();
    }

    currentWordIndex = 0;

    revealedWords =
        Array(selectedWords.length).fill(false);

    revealedExamples =
        Array(selectedWords.length).fill(false);

    studyComplete.hidden = true;

    studyReady.hidden = true;
    studyContent.hidden = false;

    studySettings.textContent =
        `${activeStudySettings.level} · ${selectedWords.length}개 · 예문 학습 ${
            activeStudySettings.example ? "포함" : "미포함"
        }`;

    renderWord();

    wordLearning.scrollIntoView({ behavior: "smooth" });
}

// 뜻 확인
showMeaning.addEventListener("click", () => {
    revealedWords[currentWordIndex] = true;
    renderWord();
});

// 예문 확인
showExample.addEventListener("click", () => {
    revealedExamples[currentWordIndex] = true;

    renderWord();
});

// 이전 단어
studyPrev.addEventListener("click", () => {
    if (currentWordIndex > 0) {
        currentWordIndex--;
        renderWord();
    }
});

// 다음 단어
studyNext.addEventListener("click", () => {
    if (currentWordIndex < selectedWords.length - 1) {
        currentWordIndex++;
        renderWord();
    } else {
        checkUnfinishedWords();
    }
});

// 설정 완료 후 학습 시작
document.querySelector("#begin-study").addEventListener("click", () => {
    startStudy();
});

// 같은 단어 다시 학습
document.querySelector("#study-repeat").addEventListener("click", () => {
    startStudy(false, activeStudySettings);
});

// 새로운 단어 학습
document.querySelector("#study-new").addEventListener("click", () => {
    startStudy(true, activeStudySettings);
});

// 학습 설정 초기화 화면으로 이동
function returnToSettings() {
    if (!clearStudyDraft()) {
        alert("이전 학습 기록을 삭제하지 못했어요. 다시 시도해 주세요.");
        return;
    }

    activeStudySettings = null;

    isStudyConfigured = false;

    studyContent.hidden = true;
    studyReady.hidden = false;
    studyComplete.hidden = true;

    studyReadyMessage.textContent =
        "학습을 시작하려면 먼저 학습 조건을 설정해 주세요.";

    studyReadyButton.textContent = "학습 설정하기";

    restartButton.click();

    learningFlow.scrollIntoView({ behavior: "smooth" });
}

document.querySelector("#study-reset").addEventListener("click", returnToSettings);

document.querySelector("#study-settings-button").addEventListener("click", () => {
    document.querySelector("#study-settings-summary").innerHTML =
        `<strong>단어</strong> ${activeStudySettings.count}개 /
         <strong>난이도</strong> ${activeStudySettings.level} /
         <strong>예문 학습</strong> ${
            activeStudySettings.example
                ? (activeStudySettings.exampleType === "together"
                    ? "뜻과 예문 함께 보기"
                    : "뜻 확인 후 예문 보기")
                : "미포함"
        }`;

    openModal(studySettingsDialog);
});

// 설정 변경 취소: 기존 학습 유지
document.querySelector("#study-settings-cancel").addEventListener("click", () => {
    closeModal(studySettingsDialog);
});

// 설정 변경: 기존 학습 종료 후 재설정
document.querySelector("#study-settings-change").addEventListener("click", () => {
    closeModal(studySettingsDialog);
    returnToSettings();
    titleInput.focus();
});

const unfinishedDialog = document.querySelector("#unfinished-dialog");
const unfinishedMessage = document.querySelector("#unfinished-message");

const reviewUnfinished = document.querySelector("#review-unfinished");
const finishAnyway = document.querySelector("#finish-anyway");

/* 학습 완료 결과 표시 */
function renderStudyResult() {
    const total = selectedWords.length;

    /* 확인한 단어 개수 */
    const confirmedCount = revealedWords.filter(
        revealed => revealed === true
    ).length;

    /* 미확인 단어 목록 */
    const unconfirmedWords = selectedWords.filter(
        (word, index) => !revealedWords[index]
    );

    const unconfirmedCount = unconfirmedWords.length;

    /* 단어 확인율 계산 */
    const score = total > 0
        ? Math.round((confirmedCount / total) * 100)
        : 0;

    /* 학습 완료 메시지 */
    document.querySelector("#study-complete-message").textContent =
        `${total}개의 영어 단어 중 ${confirmedCount}개의 뜻을 확인했어요.`;

    /* 단어 확인율 표시 */
    studyScoreValue.textContent = `${score}%`;
    studyResultProgress.value = score;

    /* 학습 결과 요약 */
    studyTotalCount.textContent = `${total}개`;
    studyConfirmedCount.textContent = `${confirmedCount}개`;
    studyUnconfirmedCount.textContent = `${unconfirmedCount}개`;

    /* 이전 미확인 단어 목록 초기화 */
    studyUnconfirmedList.replaceChildren();

    /* 미확인 단어 표시 */
    if (unconfirmedCount === 0) {
        studyReviewMessage.textContent =
            "모든 단어의 뜻을 확인했어요!";

        studyUnconfirmedList.hidden = true;

    } else {
        studyReviewMessage.textContent =
            "아직 뜻을 확인하지 않은 단어예요.";

        studyUnconfirmedList.hidden = false;

        unconfirmedWords.forEach(word => {
            const item = document.createElement("li");
            item.className = "study-unconfirmed-item";

            const wordName = document.createElement("strong");
            wordName.textContent = word.word;

            item.appendChild(wordName);

            studyUnconfirmedList.appendChild(item);
        });
    }
}

/* 학습 완료 */
function completeStudy() {
    /* 학습 완료 상태 저장 */
    saveStudyDraft(true);

    /* 학습 완료 화면 표시 */
    studyReady.hidden = true;
    studyContent.hidden = true;
    studyComplete.hidden = false;

    /* 학습 결과 계산 및 표시 */
    renderStudyResult();

    /* 학습 완료 화면으로 이동 */
    wordLearning.scrollIntoView({
        behavior: "smooth"
    });

    /* 학습 완료 제목으로 초점 이동 */
    studyResultTitle.focus({
        preventScroll: true
    });
}

function checkUnfinishedWords() {
    const unfinishedCount = revealedWords.filter(
        revealed => !revealed
    ).length;

    if (unfinishedCount > 0) {
        unfinishedMessage.textContent =
            `총 ${selectedWords.length}개 중 ${unfinishedCount}개의 단어를 아직 확인하지 않았습니다.`;

        openModal(unfinishedDialog);
    } else {
        completeStudy();
    }
}

reviewUnfinished.addEventListener("click", () => {
    closeModal(unfinishedDialog);

    const firstUnfinishedIndex = revealedWords.findIndex(
        revealed => !revealed
    );

    if (firstUnfinishedIndex !== -1) {
        currentWordIndex = firstUnfinishedIndex;
        renderWord();
        showMeaning.focus();

        wordLearning.scrollIntoView({ behavior: "smooth" });
    }
});

finishAnyway.addEventListener("click", () => {
    closeModal(unfinishedDialog);
    completeStudy();
    document.querySelector("#study-repeat").focus();
});
/* 재사용 가능한 아코디언 컴포넌트 */
function initAccordion(accordion) {
    const buttons = Array.from(accordion.querySelectorAll(".accordion-trigger"));
    const panels = buttons.map(function (button) {
        return document.getElementById(button.getAttribute("aria-controls"));
    });
    if (panels.some(function (panel) { return !panel || !accordion.contains(panel); })) return;

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const shouldOpen = button.getAttribute("aria-expanded") !== "true";
            buttons.forEach(function (item, index) {
                const isOpen = item === button && shouldOpen;
                item.setAttribute("aria-expanded", String(isOpen));
                panels[index].hidden = !isOpen;
            });
            updateActiveMenu();
        });
    });
}

document.querySelectorAll(".accordion").forEach(initAccordion);

/* 스터디 탐색 데이터 */
const studySamples = [
    { id: 1, title: "퇴근 후 영어 단어 스터디", region: "서울", level: "중급", mode: "오프라인", status: "모집 중", schedule: "매주 화요일 19:30", location: "서울 강남", goal: "매주 단어 50개 학습", intro: "직장인과 함께 단어를 복습하고 예문을 만들어 봅니다." },
    { id: 2, title: "기초 영어 함께 공부하기", region: "경기도", level: "초급", mode: "오프라인", status: "모집 중", schedule: "매주 토요일 10:00", location: "경기도 수원", goal: "기초 단어 30개 학습", intro: "영어 공부를 처음 시작하는 분들을 위한 스터디입니다." },
    { id: 3, title: "영어 어휘 마스터", region: "인천", level: "고급", mode: "오프라인", status: "모집 완료", schedule: "매주 일요일 14:00", location: "인천 부평", goal: "심화 어휘와 예문 학습", intro: "고급 어휘를 활용하여 문장을 작성하고 공유합니다." },
    { id: 4, title: "매일 영어 단어 챌린지", region: "지역 무관", level: "중급", mode: "온라인", status: "모집 중", schedule: "매일 21:00", location: "온라인 화상 모임", goal: "하루 단어 10개 학습", intro: "매일 학습한 단어를 공유하고 서로 복습을 돕습니다." },
    { id: 5, title: "주말 영어 기초반", region: "기타", level: "초급", mode: "오프라인", status: "모집 중", schedule: "매주 토요일 14:00", location: "부산 서면", goal: "생활 영어 어휘 학습", intro: "일상에서 자주 사용하는 영어 표현을 함께 공부합니다." },
    { id: 6, title: "온라인 심화 어휘 스터디", region: "지역 무관", level: "고급", mode: "온라인", status: "모집 완료", schedule: "매주 목요일 20:00", location: "온라인 화상 모임", goal: "심화 단어 40개 학습", intro: "영어 기사에 등장하는 어휘를 정리하고 토론합니다." }
];
const studyFilters = { region: "전체", level: "전체", mode: "전체", status: "전체" };
const studyList = document.querySelector("#study-list");
const studyResultCount = document.querySelector("#study-result-count");
const studyEmpty = document.querySelector("#study-empty");
const studyDetailDialog = document.querySelector("#study-detail-dialog");

/* 데이터 기반 스터디 카드 생성 */
function createStudyCard(study) {
    const card = document.createElement("article");
    card.className = "study-card";
    const title = document.createElement("h3");
    title.textContent = study.title;
    const status = document.createElement("span");
    status.className = "study-status";
    status.dataset.status = study.status;
    status.textContent = study.status;
    const info = document.createElement("p");
    info.textContent = study.region + " · " + study.level + " · " + study.mode;
    const schedule = document.createElement("p");
    schedule.textContent = study.schedule;
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.action = "detail";
    button.dataset.id = study.id;
    button.textContent = "상세 보기";
    button.setAttribute("aria-label", study.title + " 상세 보기");
    card.append(status, title, info, schedule, button);
    return card;
}

/* 모든 필터 조건을 동시에 적용 */
function renderStudies() {
    const filtered = studySamples.filter(function (study) {
        return Object.keys(studyFilters).every(function (key) {
            return studyFilters[key] === "전체" || study[key] === studyFilters[key];
        });
    });
    studyList.replaceChildren();
    filtered.forEach(function (study) {
        studyList.appendChild(createStudyCard(study));
    });
    studyResultCount.textContent = "검색 결과 " + filtered.length + "개";
    studyEmpty.hidden = filtered.length > 0;
    document.querySelectorAll(".study-filter-summary").forEach(function (summary) {
        const value = studyFilters[summary.dataset.summary];
        summary.textContent = value === "전체" ? "" : ": " + value;
        summary.closest(".accordion-trigger").classList.toggle("has-selection", value !== "전체");
    });
    updateActiveMenu();
}

/* 기존 공통 필터 함수 재사용 */
const studyFilterSelectors = [];
let resettingStudyFilters = false;
document.querySelectorAll("#study-search .filter-group").forEach(function (group) {
    const key = group.dataset.filter;
    const select = initFilters(group, function (value) {
        studyFilters[key] = value;
        if (!resettingStudyFilters) renderStudies();
    });
    studyFilterSelectors.push(select);

    /* 필터 선택 완료 후 아코디언 닫기 및 초점 복귀 */
    group.addEventListener("click", function (event) {
        const button = event.target.closest(".filter-button");
        if (!button || !group.contains(button) || button.disabled) return;

        const trigger = group.closest(".accordion-item")
            .querySelector(".accordion-trigger");

        if (trigger.getAttribute("aria-expanded") === "true") {
            trigger.click();
            trigger.focus();
        }
    });
});
document.querySelector("#study-filter-reset").addEventListener("click", function () {
    resettingStudyFilters = true;
    studyFilterSelectors.forEach(function (select) { select("전체"); });
    resettingStudyFilters = false;
    renderStudies();
});

/* 이벤트 위임 및 기존 공통 모달 재사용 */
studyList.addEventListener("click", function (event) {
    const button = event.target.closest('button[data-action="detail"]');
    if (!button || !studyList.contains(button)) return;
    const study = studySamples.find(function (item) {
        return String(item.id) === button.dataset.id;
    });
    if (!study) return;
    document.querySelector("#study-detail-title").textContent = study.title;
    const details = document.querySelector("#study-detail-info");
    details.replaceChildren();
    const fields = [["지역", study.region], ["난이도", study.level], ["학습 방식", study.mode], ["모집 상태", study.status], ["일정", study.schedule], ["장소", study.location], ["학습 목표", study.goal], ["소개", study.intro]];
    fields.forEach(function (field) {
        const term = document.createElement("dt");
        const description = document.createElement("dd");
        term.textContent = field[0];
        description.textContent = field[1];
        details.append(term, description);
    });
    openModal(studyDetailDialog);
});
document.querySelector("#study-detail-close").addEventListener("click", function () {
    closeModal(studyDetailDialog);
});
renderStudies();

/* ========================================
   미니 테스트
======================================== */

// 미니 테스트 화면
const miniTestSection = document.querySelector("#mini-test");
const miniTestReady = document.querySelector("#mini-test-ready");
const miniTestContent = document.querySelector("#mini-test-content");
const miniTestComplete = document.querySelector("#mini-test-complete");

// 테스트 설정
const miniTestForm = document.querySelector("#mini-test-form");
const testCountInput = document.querySelector("#test-count");
const testCountError = document.querySelector("#test-count-error");
const testSettings = document.querySelector("#test-settings");
const testReset = document.querySelector("#test-reset");

// 테스트 진행
const testProgressText = document.querySelector("#test-progress-text");
const testProgressBar = document.querySelector("#test-progress-bar");
const testWord = document.querySelector("#test-word");
const testOptions = document.querySelector("#test-options");
const testFeedback = document.querySelector("#test-feedback");
const testCheck = document.querySelector("#test-check");
const testNext = document.querySelector("#test-next");

// 테스트 결과
const testResultTitle = document.querySelector("#test-result-title");
const testScoreValue = document.querySelector("#test-score-value");
const testScoreMessage = document.querySelector("#test-score-message");
const testTotalCount = document.querySelector("#test-total-count");
const testCorrectCount = document.querySelector("#test-correct-count");
const testWrongCount = document.querySelector("#test-wrong-count");
const testReviewMessage = document.querySelector("#test-review-message");
const testWrongList = document.querySelector("#test-wrong-list");

// 테스트 관련 버튼
const testRepeat = document.querySelector("#test-repeat");
const testNew = document.querySelector("#test-new");
const studyTest = document.querySelector("#study-test");

const testLevelRange = document.querySelector("#test-level-range");
const testLevelValue = document.querySelector("#test-level-value");

// 난이도별 단어 데이터 연결
const testLevelKeys = {
    "초급": "beginner",
    "중급": "intermediate",
    "고급": "advanced"
};

// 테스트 상태
let currentTestLevel = "";
let testQuestions = [];
let currentTestIndex = 0;
let selectedTestAnswer = null;
let isTestAnswered = false;
let testAnswers = [];

// 배열을 무작위로 섞기
function shuffleTestItems(items) {
    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// 난이도에 맞는 단어 선택
function selectTestWords(level, count) {
    const words = wordData[testLevelKeys[level]];

    return shuffleTestItems(words).slice(0, count);
}

// 미니 테스트 문제 생성
function createTestQuestions(words, level) {
    const wordPool = wordData[testLevelKeys[level]];

    return shuffleTestItems(words).map(function (item) {

        // 정답을 제외한 중복 없는 단어 뜻
        const wrongMeanings = [...new Set(
            wordPool
                .map(function (word) {
                    return word.meaning;
                })
                .filter(function (meaning) {
                    return meaning !== item.meaning;
                })
        )];

        // 오답 선택지 3개 선택
        const wrongOptions =
            shuffleTestItems(wrongMeanings).slice(0, 3);

        // 정답과 오답의 순서 섞기
        const options = shuffleTestItems([
            item.meaning,
            ...wrongOptions
        ]);

        return {
            word: item.word,
            meaning: item.meaning,
            options: options
        };
    });
}

// 문제 개수 유효성 검사
function validateTestCount() {
    const value = testCountInput.value.trim();
    const count = Number(value);

    let message = "";

    if (value === "") {
        message = "테스트 문제 개수를 입력해 주세요.";
    } else if (!Number.isInteger(count) || count < 1 || count > 20) {
        message = "1~20 사이의 정수를 입력해 주세요.";
    }

    testCountError.textContent = message;

    testCountInput.setAttribute(
        "aria-invalid",
        message ? "true" : "false"
    );

    return message === "";
}

// 문제 개수 입력 시 오류 확인
testCountInput.addEventListener("input", function () {
    validateTestCount();
});

// 미니 테스트 설정 제출
miniTestForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validateTestCount()) {
        testCountInput.focus();
        return;
    }

    const level = levelValues[Number(testLevelRange.value)];

    const count = Number(testCountInput.value);

    const words = selectTestWords(level, count);

    startMiniTest(words, level);
});

// 미니 테스트 시작
function startMiniTest(words, level) {
    currentTestLevel = level;

    testQuestions = createTestQuestions(words, level);

    beginMiniTest();
}

// 테스트 난이도 변경
testLevelRange.addEventListener("input", function () {
    const level = levelValues[Number(testLevelRange.value)];

    testLevelValue.value = level;

    testLevelRange.setAttribute("aria-valuetext", level);
});

// 테스트 진행 상태 초기화
function beginMiniTest() {
    currentTestIndex = 0;
    selectedTestAnswer = null;
    isTestAnswered = false;
    testAnswers = [];

    miniTestReady.hidden = true;
    miniTestContent.hidden = false;
    miniTestComplete.hidden = true;

    testSettings.textContent =
        `${currentTestLevel} · ${testQuestions.length}문제 · 4지선다형`;

    renderTestQuestion();

    miniTestSection.scrollIntoView({
        behavior: "smooth"
    });
}

// 현재 테스트 문제 표시
function renderTestQuestion() {
    const question = testQuestions[currentTestIndex];

    selectedTestAnswer = null;
    isTestAnswered = false;

    // 영어 단어 표시
    testWord.textContent = question.word;

    // 진행 상태 표시
    testProgressText.textContent =
        `${currentTestIndex + 1} / ${testQuestions.length}`;

    testProgressBar.max = testQuestions.length;
    testProgressBar.value = currentTestIndex + 1;

    // 이전 선택지 및 정답 안내 초기화
    testOptions.replaceChildren();

    testFeedback.textContent = "";
    testFeedback.classList.remove(
        "correct",
        "incorrect"
    );

    // 버튼 상태 초기화
    testCheck.hidden = false;
    testCheck.disabled = true;

    testNext.hidden = true;

    testNext.textContent =
        currentTestIndex === testQuestions.length - 1
            ? "테스트 완료하기"
            : "다음 문제";

    // 선택지 생성
    question.options.forEach(function (option, index) {
        const label = document.createElement("label");
        label.className = "test-option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "test-answer";
        input.value = option;
        input.id = `test-option-${index}`;

        const text = document.createElement("span");
        text.textContent = option;

        label.append(input, text);

        testOptions.appendChild(label);

        // 선택지 선택
        input.addEventListener("change", function () {
            selectedTestAnswer = input.value;

            testCheck.disabled = false;
        });
    });

    // 현재 문제로 초점 이동
    testWord.focus({ preventScroll: true });
}

// 정답 확인
testCheck.addEventListener("click", function () {
    if (selectedTestAnswer === null || isTestAnswered) {
        return;
    }

    const question = testQuestions[currentTestIndex];

    const isCorrect =
        selectedTestAnswer === question.meaning;

    isTestAnswered = true;

    // 테스트 응답 기록
    testAnswers.push({
        word: question.word,
        selectedAnswer: selectedTestAnswer,
        correctAnswer: question.meaning,
        isCorrect: isCorrect
    });

    // 정답 및 오답 안내
    if (isCorrect) {
        testFeedback.textContent =
            "정답입니다! 잘했어요.";

        testFeedback.classList.add("correct");
    } else {
        testFeedback.textContent =
            `오답입니다. 정답은 '${question.meaning}'입니다.`;

        testFeedback.classList.add("incorrect");
    }

    // 선택지 상태 변경
    const options = testOptions.querySelectorAll(
        ".test-option"
    );

    options.forEach(function (option) {
        const input = option.querySelector("input");

        input.disabled = true;

        // 실제 정답 표시
        if (input.value === question.meaning) {
            option.classList.add("correct");
        }

        // 사용자가 선택한 오답 표시
        if (
            input.value === selectedTestAnswer &&
            !isCorrect
        ) {
            option.classList.add("incorrect");
        }
    });

    testCheck.hidden = true;
    testNext.hidden = false;

    testNext.focus();
});

// 다음 문제 또는 테스트 완료
testNext.addEventListener("click", function () {
    if (!isTestAnswered) {
        return;
    }

    if (currentTestIndex < testQuestions.length - 1) {
        currentTestIndex++;

        renderTestQuestion();
    } else {
        completeMiniTest();
    }
});

// 미니 테스트 완료
function completeMiniTest() {
    const total = testQuestions.length;

    const correctCount = testAnswers.filter(
        function (answer) {
            return answer.isCorrect;
        }
    ).length;

    const wrongAnswers = testAnswers.filter(
        function (answer) {
            return !answer.isCorrect;
        }
    );

    const wrongCount = wrongAnswers.length;

    const score = Math.round(
        (correctCount / total) * 100
    );

    // 테스트 결과 화면 표시
    miniTestReady.hidden = true;
    miniTestContent.hidden = true;
    miniTestComplete.hidden = false;

    // 점수 및 정답률 표시
    testScoreValue.textContent = `${score}점`;

    testScoreMessage.textContent =
        `정답률 ${score}%`;

    testTotalCount.textContent = `${total}개`;
    testCorrectCount.textContent = `${correctCount}개`;
    testWrongCount.textContent = `${wrongCount}개`;

    // 이전 오답 목록 초기화
    testWrongList.replaceChildren();

    // 모든 문제를 맞힌 경우
    if (wrongCount === 0) {
        testReviewMessage.textContent =
            "모든 문제를 맞혔어요!";

        testWrongList.hidden = true;
    } else {
        testReviewMessage.textContent =
            "틀린 단어를 다시 확인해 보세요.";

        testWrongList.hidden = false;

        wrongAnswers.forEach(function (answer) {
            const item = document.createElement("li");
            item.className = "test-wrong-item";

            const word = document.createElement("strong");
            word.textContent = answer.word;

            const selected = document.createElement("p");
            selected.className = "wrong-answer";
            selected.textContent =
                `내가 선택한 답: ${answer.selectedAnswer}`;

            const correct = document.createElement("p");
            correct.className = "correct-answer";
            correct.textContent =
                `정답: ${answer.correctAnswer}`;

            item.append(word, selected, correct);

            testWrongList.appendChild(item);
        });
    }

    miniTestSection.scrollIntoView({
        behavior: "smooth"
    });

    testResultTitle.focus({
        preventScroll: true
    });
}

// 미니 테스트 설정 화면으로 돌아가기
function resetMiniTest() {
    miniTestReady.hidden = false;
    miniTestContent.hidden = true;
    miniTestComplete.hidden = true;

    currentTestLevel = "";
    testQuestions = [];
    currentTestIndex = 0;
    selectedTestAnswer = null;
    isTestAnswered = false;
    testAnswers = [];

    miniTestForm.reset();

    testLevelValue.value = levelValues[Number(testLevelRange.value)];

    testLevelRange.setAttribute(
        "aria-valuetext",
        testLevelValue.value
    );

    testCountError.textContent = "";

    testCountInput.removeAttribute("aria-invalid");

    miniTestSection.scrollIntoView({
        behavior: "smooth"
    });

    testLevelRange.focus({
        preventScroll: true
    });
}

// 동일한 단어로 다시 풀기
testRepeat.addEventListener("click", function () {
    // 문제 및 선택지 순서 다시 섞기
    testQuestions = shuffleTestItems(testQuestions)
        .map(function (question) {
            return {
                ...question,
                options: shuffleTestItems(question.options)
            };
        });

    beginMiniTest();
});

// 새로운 테스트
testNew.addEventListener("click", function () {
    resetMiniTest();
});

// 테스트 진행 중 설정 다시 하기
testReset.addEventListener("click", function () {
    const confirmed = window.confirm(
        "현재 진행 중인 테스트 내용이 초기화됩니다. 설정을 다시 하시겠습니까?"
    );

    if (confirmed) {
        resetMiniTest();
    }
});

// 학습한 단어로 미니 테스트 시작
studyTest.addEventListener("click", function () {
    if (selectedWords.length === 0) {
        return;
    }

    // 진행 중인 테스트가 있는 경우
    if (!miniTestContent.hidden) {
        const confirmed = window.confirm(
            "진행 중인 미니 테스트가 있습니다. 학습한 단어로 새로운 테스트를 시작하시겠습니까?"
        );

        if (!confirmed) {
            return;
        }
    }

    const words = [...selectedWords];

    const level = activeStudySettings.level;

    window.location.hash = "mini-test";

    startMiniTest(words, level);
});

/* ========================================
   페이지 초기 복구
======================================== */

/* 작성 중이던 학습 설정 복구 */
if (!restoreDraft()) {
    showStep(0);
}

/* 학습 설정 복구 모달이 열려 있는 경우 */
if (draftDialog.open) {

    /* 기존 복구 모달이 닫힌 후 학습 복구 */
    draftDialog.addEventListener("close", function () {
        restoreStudyDraft();
    }, { once: true });

} else {

    /* 진행 중이던 영어 단어 학습 복구 */
    restoreStudyDraft();
}

/* ========================================
   메인 슬라이드 배너
======================================== */

function initMainBanner() {
    const banner = document.querySelector("#main-banner");

    if (!banner) return;

    const track = banner.querySelector("#banner-slides");
    const slides = banner.querySelectorAll(".banner-slide");
    const dots = banner.querySelectorAll(".banner-dot");

    const prevButton = banner.querySelector("#banner-prev");
    const nextButton = banner.querySelector("#banner-next");

    const bannerCount = banner.querySelector("#banner-count");
    const bannerStatus = banner.querySelector("#banner-status");

    const slideCount = slides.length;
    const slideInterval = 5000;

    if (!slideCount) return;

    let currentSlide = 0;
    let slideTimer = null;

    let isHovered = false;
    let isFocused = false;

    /* 움직임 최소화 설정 확인 */
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* 배너 화면 전환 */
    function showSlide(index, announce = false) {
        currentSlide = (index + slideCount) % slideCount;

        // 배너를 가로 방향으로 이동
        track.style.transform =
            `translateX(-${currentSlide * 100}%)`;

        // 현재 배너 활성화 및 접근성 처리
        slides.forEach(function (slide, i) {
            const isActive = i === currentSlide;

            slide.classList.toggle("is-active", isActive);
            slide.setAttribute("aria-hidden", String(!isActive));
            slide.inert = !isActive;
        });

        // 현재 배너 위치 표시
        dots.forEach(function (dot, i) {
            const isActive = i === currentSlide;

            dot.classList.toggle("is-active", isActive);

            if (isActive) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });

        // 현재 배너 번호 갱신
        bannerCount.textContent =
            `${currentSlide + 1} / ${slideCount}`;

        // 사용자가 직접 전환한 경우에만 안내
        if (announce) {
            const title = slides[currentSlide]
                .querySelector("h2").textContent.trim();

            bannerStatus.textContent =
                `${currentSlide + 1}번째 배너: ${title}`;
        }
    }

    /* 자동 슬라이드 정지 */
    function stopAutoSlide() {
        clearInterval(slideTimer);
        slideTimer = null;
    }

    /* 자동 슬라이드 시작 */
    function startAutoSlide() {
        stopAutoSlide();

        if (
            reducedMotion.matches ||
            isHovered ||
            isFocused ||
            document.hidden
        ) {
            return;
        }

        slideTimer = setInterval(function () {
            showSlide(currentSlide + 1);
        }, slideInterval);
    }

    /* 이전 배너 버튼 */
    prevButton.addEventListener("click", function () {
        showSlide(currentSlide - 1, true);
        startAutoSlide();
    });

    /* 다음 배너 버튼 */
    nextButton.addEventListener("click", function () {
        showSlide(currentSlide + 1, true);
        startAutoSlide();
    });

    /* 배너 위치 선택 버튼 */
    dots.forEach(function (dot) {
        dot.addEventListener("click", function () {
            const index = Number(dot.dataset.slide);

            showSlide(index, true);
            startAutoSlide();
        });
    });

    /* 마우스를 올리면 자동 전환 일시정지 */
    banner.addEventListener("mouseenter", function () {
        isHovered = true;
        stopAutoSlide();
    });

    /* 마우스가 벗어나면 자동 전환 재개 */
    banner.addEventListener("mouseleave", function () {
        isHovered = false;
        startAutoSlide();
    });

    /* 키보드 초점이 들어오면 자동 전환 일시정지 */
    banner.addEventListener("focusin", function () {
        isFocused = true;
        stopAutoSlide();
    });

    /* 키보드 초점이 벗어나면 자동 전환 재개 */
    banner.addEventListener("focusout", function (event) {
        if (!banner.contains(event.relatedTarget)) {
            isFocused = false;
            startAutoSlide();
        }
    });

    /* 키보드 좌우 방향키로 배너 전환 */
    banner.addEventListener("keydown", function (event) {
        if (!event.target.closest(".banner-controls")) {
            return;
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showSlide(currentSlide - 1, true);
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            showSlide(currentSlide + 1, true);
        }
    });

    /* 다른 브라우저 탭으로 이동하면 일시정지 */
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            stopAutoSlide();
        } else {
            startAutoSlide();
        }
    });

    /* 움직임 최소화 설정 변경 감지 */
    reducedMotion.addEventListener("change", function () {
        startAutoSlide();
    });

    /* 초기 배너 설정 */
    showSlide(0);
    startAutoSlide();
}

/* 메인 슬라이드 배너 초기화 */
initMainBanner();