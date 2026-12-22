// Bootstraps the public /calendar page. Shares filter state with /fixtures
// (same `fixtures-selections-*` and `fixtures-toggled-games` sessionStorage
// keys), and adds month navigation + day-click modal on top.
(function init() {
	const STORAGE_PREFIX = 'fixtures-selections-';
	const TOGGLES_KEY = 'fixtures-toggled-games';
	const HIDE_SCORES_KEY = 'fixtures-hide-scores';
	const TITLE_FORMAT_KEY = 'calendar-title-format';
	const CURRENT_MONTH_KEY = 'calendar-current-month';
	const REFRESH_DEBOUNCE_MS = 300;

	const cardsContainer = document.getElementById('calendar-game-cards');
	const contentEl = document.getElementById('calendar-content');
	const monthLabelEl = document.getElementById('calendar-month-label');
	const monthIsoEl = document.getElementById('calendar-month-iso');
	const prevBtn = document.getElementById('calendar-prev');
	const nextBtn = document.getElementById('calendar-next');
	const todayBtn = document.getElementById('calendar-today');
	const hideScoresEl = document.getElementById('calendar-hide-scores');
	const titleFormatEl = document.getElementById('calendar-title-format');
	const drawer = document.getElementById('calendar-drawer');
	const backdrop = document.getElementById('calendar-backdrop');
	const tuneOpenBtn = document.getElementById('calendar-tune-open');
	const tuneCloseBtn = document.getElementById('calendar-tune-close');
	const dayModal = document.getElementById('calendar-day-modal');
	const dayModalTitle = document.getElementById('calendar-day-modal-title');
	const dayModalBody = document.getElementById('calendar-day-modal-body');
	const dayModalClose = document.getElementById('calendar-day-modal-close');
	if (!cardsContainer || !contentEl || !monthIsoEl) return;
	if (!prevBtn || !nextBtn || !dayModal || !dayModalBody || !dayModalTitle) return;

	if (window.__calendarAbort) window.__calendarAbort.abort();
	const controller = new AbortController();
	window.__calendarAbort = controller;
	const { signal } = controller;

	// gameId -> the promise initGameSelection returned for it.
	const readiness = new Map();
	let lastDayTrigger = null;

	let currentYear = parseInt(monthIsoEl.dataset.year, 10);
	let currentMonth = parseInt(monthIsoEl.dataset.month, 10);
	// current* is the month being asked for; rendered* is the month the grid
	// shows. They only differ until a fetch lands, and a failed fetch rolls
	// current* back so the label can't sit over another month's grid.
	let renderedYear = currentYear;
	let renderedMonth = currentMonth;
	const minYear = parseInt(prevBtn.dataset.minYear, 10);
	const minMonth = parseInt(prevBtn.dataset.minMonth, 10);
	const maxYear = parseInt(nextBtn.dataset.maxYear, 10);
	const maxMonth = parseInt(nextBtn.dataset.maxMonth, 10);

	// Restore last-viewed month if user revisits within the session.
	try {
		const saved = sessionStorage.getItem(CURRENT_MONTH_KEY);
		if (saved) {
			const [y, m] = saved.split('-').map((s) => parseInt(s, 10));
			if (Number.isFinite(y) && Number.isFinite(m)) {
				const clamped = clampMonth(y, m);
				if (clamped.year !== currentYear || clamped.month !== currentMonth) {
					currentYear = clamped.year;
					currentMonth = clamped.month;
				}
			}
		}
	} catch {}

	function clampMonth(y, m) {
		const target = y * 12 + (m - 1);
		const min = minYear * 12 + (minMonth - 1);
		const max = maxYear * 12 + (maxMonth - 1);
		const clamped = Math.max(min, Math.min(max, target));
		return { year: Math.floor(clamped / 12), month: (clamped % 12) + 1 };
	}

	function chipsForGame(gameId) {
		return Array.from(document.querySelectorAll(`.hud-game-chip[data-game-id="${gameId}"]`));
	}
	function allGameIds() {
		const ids = new Set();
		document.querySelectorAll('.hud-game-chip[data-game-id]').forEach((btn) => {
			ids.add(btn.getAttribute('data-game-id'));
		});
		return Array.from(ids);
	}

	function ensureGameSelectionThen(callback) {
		if (typeof initGameSelection === 'function') {
			callback();
			return;
		}
		const script = document.createElement('script');
		script.src = '/static/js/game-selection.js';
		script.onload = callback;
		script.onerror = () => {
			window.showToast?.('Failed to load selection module.', 'error');
		};
		document.head.appendChild(script);
	}

	function loadToggleState() {
		try {
			const raw = sessionStorage.getItem(TOGGLES_KEY);
			if (!raw) return null;
			const parsed = JSON.parse(raw);
			if (parsed && typeof parsed === 'object') return parsed;
		} catch {}
		return null;
	}
	function saveToggleState() {
		const state = {};
		allGameIds().forEach((gameId) => {
			const sample = chipsForGame(gameId)[0];
			state[gameId] = sample ? sample.getAttribute('data-active') === 'true' : true;
		});
		try {
			sessionStorage.setItem(TOGGLES_KEY, JSON.stringify(state));
		} catch {}
	}

	function applyToggleVisibility(gameId, active) {
		const wrap = cardsContainer.querySelector(`[data-calendar-card="${gameId}"]`);
		if (wrap) wrap.classList.toggle('is-off', !active);
		chipsForGame(gameId).forEach((btn) => {
			btn.setAttribute('data-active', String(active));
			btn.setAttribute('aria-pressed', String(active));
		});
		document.querySelectorAll(`input[data-calendar-switch][data-game-id="${gameId}"]`).forEach((sw) => {
			if (sw.checked !== active) sw.checked = active;
		});
		const label = wrap?.querySelector('.hud-fixtures-card-switch-label');
		if (label) label.textContent = active ? 'ON' : 'OFF';
	}

	function ensureGameInit(gameId) {
		if (!readiness.has(gameId)) readiness.set(gameId, initGameSelection(gameId, STORAGE_PREFIX));
		return readiness.get(gameId);
	}

	function setActive(gameId, active) {
		applyToggleVisibility(gameId, active);
		if (active) ensureGameInit(gameId);
		saveToggleState();
		scheduleRefresh();
	}

	const persisted = loadToggleState();
	allGameIds().forEach((gameId) => {
		const active = persisted ? persisted[gameId] !== false : true;
		applyToggleVisibility(gameId, active);
	});

	document.addEventListener(
		'click',
		(e) => {
			const chip = e.target.closest('.hud-game-chip[data-game-id]');
			if (!chip) return;
			const gameId = chip.getAttribute('data-game-id');
			const active = chip.getAttribute('data-active') !== 'true';
			setActive(gameId, active);
		},
		{ signal },
	);
	document.addEventListener(
		'change',
		(e) => {
			const sw = e.target.closest('input[data-calendar-switch][data-game-id]');
			if (!sw) return;
			setActive(sw.getAttribute('data-game-id'), sw.checked);
		},
		{ signal },
	);

	if (hideScoresEl) {
		try {
			const saved = sessionStorage.getItem(HIDE_SCORES_KEY);
			if (saved === '0') hideScoresEl.checked = false;
		} catch {}
		hideScoresEl.addEventListener(
			'change',
			() => {
				try {
					sessionStorage.setItem(HIDE_SCORES_KEY, hideScoresEl.checked ? '1' : '0');
				} catch {}
				scheduleRefresh();
			},
			{ signal },
		);
	}

	// Title format only affects the exported .ics, so no refresh is needed.
	if (titleFormatEl) {
		try {
			const saved = sessionStorage.getItem(TITLE_FORMAT_KEY);
			if (saved && titleFormatEl.querySelector(`option[value="${saved}"]`)) titleFormatEl.value = saved;
		} catch {}
		titleFormatEl.addEventListener(
			'change',
			() => {
				try {
					sessionStorage.setItem(TITLE_FORMAT_KEY, titleFormatEl.value);
				} catch {}
			},
			{ signal },
		);
	}

	let backdropHideTimer = null;
	function openDrawer() {
		if (!drawer) return;
		drawer.setAttribute('aria-hidden', 'false');
		drawer.classList.add('is-open');
		window.setOverlayInert?.(drawer, true);
		if (backdrop) {
			// A close still fading out must not hide the backdrop after this open.
			clearTimeout(backdropHideTimer);
			backdrop.hidden = false;
			requestAnimationFrame(() => backdrop.classList.add('is-open'));
		}
		document.body.classList.add('drawer-open');
		activeGameIds().forEach(ensureGameInit);
		setTimeout(() => tuneCloseBtn?.focus(), 50);
	}
	function closeDrawer() {
		if (!drawer) return;
		drawer.setAttribute('aria-hidden', 'true');
		drawer.classList.remove('is-open');
		window.setOverlayInert?.(drawer, false);
		if (backdrop) {
			backdrop.classList.remove('is-open');
			backdropHideTimer = setTimeout(() => {
				backdrop.hidden = true;
			}, 200);
		}
		document.body.classList.remove('drawer-open');
		tuneOpenBtn?.focus();
	}
	tuneOpenBtn?.addEventListener('click', openDrawer, { signal });
	tuneCloseBtn?.addEventListener('click', closeDrawer, { signal });
	backdrop?.addEventListener('click', closeDrawer, { signal });
	document.addEventListener(
		'keydown',
		(e) => {
			if (e.key === 'Escape') {
				if (!dayModal?.hidden) {
					e.preventDefault();
					closeDayModal();
					return;
				}
				if (drawer?.classList.contains('is-open')) {
					e.preventDefault();
					closeDrawer();
				}
			}
		},
		{ signal },
	);

	function activeGameIds() {
		return allGameIds().filter((gameId) => {
			const sample = chipsForGame(gameId)[0];
			return sample && sample.getAttribute('data-active') === 'true';
		});
	}

	function collectSelections() {
		const selections = {};
		activeGameIds().forEach((gameId) => {
			let leagues = [];
			let teams = [];
			let maxTier = 2;
			try {
				const raw = sessionStorage.getItem(STORAGE_PREFIX + gameId);
				if (raw) {
					const parsed = JSON.parse(raw);
					if (Array.isArray(parsed.leagues)) leagues = parsed.leagues;
					if (Array.isArray(parsed.teams)) teams = parsed.teams;
					if (typeof parsed.maxTier === 'number') maxTier = parsed.maxTier;
				}
			} catch {}
			// Include the game if it contributes any rows: explicit league/team
			// picks, or tier auto-include (maxTier > 0). A game with neither is
			// a no-op for the server query, so skip it to keep the payload tight.
			if (leagues.length > 0 || teams.length > 0 || maxTier > 0) {
				leagues = leagues.slice().sort((a, b) => a - b);
				teams = teams.slice().sort((a, b) => a - b);
				selections[gameId] = { leagues, teams, maxTier };
			}
		});
		return selections;
	}

	function updateNavButtons() {
		const target = currentYear * 12 + (currentMonth - 1);
		const min = minYear * 12 + (minMonth - 1);
		const max = maxYear * 12 + (maxMonth - 1);
		prevBtn.disabled = target <= min;
		nextBtn.disabled = target >= max;
	}

	function setMonthLabel() {
		const date = new Date(currentYear, currentMonth - 1, 1);
		monthLabelEl.textContent = date.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
		monthIsoEl.textContent = `${currentYear}-${String(currentMonth).padStart(2, '0')}`;
		monthIsoEl.dataset.year = String(currentYear);
		monthIsoEl.dataset.month = String(currentMonth);
		try {
			sessionStorage.setItem(CURRENT_MONTH_KEY, `${currentYear}-${currentMonth}`);
		} catch {}
		updateNavButtons();
	}

	function revertMonth() {
		currentYear = renderedYear;
		currentMonth = renderedMonth;
		setMonthLabel();
	}

	let inflight = null;
	async function refresh() {
		const selections = collectSelections();
		if (inflight) inflight.abort();
		if (Object.keys(selections).length === 0) {
			inflight = null;
			contentEl.classList.remove('opacity-60');
			renderedYear = currentYear;
			renderedMonth = currentMonth;
			contentEl.innerHTML = `
				<div class="border border-warning/40 bg-warning/10 px-4 py-3 rounded-sm flex items-center gap-3" role="alert">
					<span class="hud-mono text-sm">Pick at least one game with a league or team to see the calendar.</span>
				</div>`;
			return;
		}
		const reqController = new AbortController();
		inflight = reqController;

		contentEl.classList.add('opacity-60');
		try {
			const response = await fetch('/api/calendar', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					selections,
					year: currentYear,
					month: currentMonth,
					hideScores: !!(hideScoresEl && hideScoresEl.checked),
				}),
				signal: reqController.signal,
			});
			if (!response.ok) {
				window.showToast?.(`Calendar failed (${response.status}).`, 'error');
				revertMonth();
				return;
			}
			const html = await response.text();
			contentEl.innerHTML = html;
			renderedYear = currentYear;
			renderedMonth = currentMonth;
			rebucketCalendar();
		} catch (err) {
			if (err.name !== 'AbortError') {
				window.showToast?.('Network error: ' + err.message, 'error');
				revertMonth();
			}
		} finally {
			// Only the latest request may clear the shared loading state.
			if (inflight === reqController) {
				contentEl.classList.remove('opacity-60');
				inflight = null;
			}
		}
	}

	let refreshTimer = null;
	// Hydration lasts until every active game's selections have settled. Until
	// then seeding is not a change (the server already rendered those defaults),
	// and a real change waits, because the request would miss seeds still arriving.
	let hydrating = true;
	let changedWhileHydrating = false;
	function scheduleRefresh() {
		if (hydrating) {
			changedWhileHydrating = true;
			return;
		}
		clearTimeout(refreshTimer);
		refreshTimer = setTimeout(refresh, REFRESH_DEBOUNCE_MS);
	}

	// Month navigation is explicit, so it runs now even during hydration, and
	// runs again when hydration ends in case seeds were still arriving.
	function refreshNow() {
		if (hydrating) changedWhileHydrating = true;
		clearTimeout(refreshTimer);
		refresh();
	}

	function navigateMonth(delta) {
		const total = currentYear * 12 + (currentMonth - 1) + delta;
		const min = minYear * 12 + (minMonth - 1);
		const max = maxYear * 12 + (maxMonth - 1);
		if (total < min || total > max) return;
		currentYear = Math.floor(total / 12);
		currentMonth = (total % 12) + 1;
		setMonthLabel();
		refreshNow();
	}
	prevBtn.addEventListener('click', () => navigateMonth(-1), { signal });
	nextBtn.addEventListener('click', () => navigateMonth(1), { signal });
	todayBtn?.addEventListener(
		'click',
		() => {
			const now = new Date();
			const clamped = clampMonth(now.getFullYear(), now.getMonth() + 1);
			currentYear = clamped.year;
			currentMonth = clamped.month;
			setMonthLabel();
			refreshNow();
		},
		{ signal },
	);

	const exportBtn = document.getElementById('calendar-export-btn');
	exportBtn?.addEventListener(
		'click',
		async () => {
			// The link hashes the selections, so exporting before tier-1 seeds land
			// would hand out a permanent URL for something the user never saw.
			window.setButtonLoading?.(exportBtn, true);
			const settled = await Promise.all(activeGameIds().map((gameId) => readiness.get(gameId)));
			window.setButtonLoading?.(exportBtn, false);
			if (settled.includes(false)) {
				window.showToast?.('Some leagues failed to load. Reload the page before exporting.', 'error');
				return;
			}
			const selections = collectSelections();
			if (Object.keys(selections).length === 0) {
				window.showToast?.('Pick at least one league or team before exporting.', 'warning');
				return;
			}
			const hideScores = !!(hideScoresEl && hideScoresEl.checked);
			const payload = { selections, hideScores };
			// Omit the default so existing selections keep the same calendar URL.
			if (titleFormatEl && titleFormatEl.value !== 'default') payload.titleFormat = titleFormatEl.value;
			window.exportCalendarPayload?.(payload, exportBtn);
		},
		{ signal },
	);

	// Server buckets matches by UTC date (cells, chips, modal templates), but
	// `data-utc-time` is rendered to the viewer's local timezone client-side.
	// For users in non-UTC zones a match near midnight UTC ends up under the
	// "wrong" cell — the modal title says one day, the rows show another.
	//
	// rebucketCalendar() walks the server-rendered modal templates (which carry
	// every match for the month, not just the 4 visible chips per day) and
	// re-files them into local-date buckets. The same bucket then drives both
	// the day cell's chip list AND the modal contents, so counts, overflow, and
	// the row list all agree with the viewer's clock.
	const wrappersByLocalDate = new Map();

	function formatLocalDate(d) {
		const y = d.getFullYear();
		const m = String(d.getMonth() + 1).padStart(2, '0');
		const day = String(d.getDate()).padStart(2, '0');
		return `${y}-${m}-${day}`;
	}

	// Build a calendar chip element from a HUDMatchRow wrapper. Mirrors the
	// server-side chip markup in calendar-page.templ so initial paint and
	// rebucketed view look identical.
	function chipFromWrapper(wrapper) {
		const inner = wrapper.querySelector('.hud-match');
		const status = inner?.getAttribute('data-status') || 'upcoming';
		const slug = wrapper.getAttribute('data-game-slug') || '';
		const utcEl = wrapper.querySelector('.match-time[data-utc-time]');
		const utc = utcEl?.getAttribute('data-utc-time') || '';
		const teamNames = wrapper.querySelectorAll('.hud-team-name');
		const left = teamNames[0]?.textContent.trim() || 'TBD';
		const right = teamNames[1]?.textContent.trim() || 'TBD';

		const chip = document.createElement('span');
		chip.className = 'hud-cal-chip';
		chip.setAttribute('data-status', status);
		if (slug) chip.setAttribute('data-game-slug', slug);

		const timeWrap = document.createElement('span');
		timeWrap.className = 'hud-cal-chip-time';
		if (utc) {
			const matchTime = document.createElement('span');
			matchTime.className = 'match-time';
			matchTime.setAttribute('data-utc-time', utc);
			const hour = document.createElement('span');
			hour.className = 'match-hour';
			matchTime.appendChild(hour);
			timeWrap.appendChild(matchTime);
		}
		chip.appendChild(timeWrap);

		const text = document.createElement('span');
		text.className = 'hud-cal-chip-text';
		text.textContent = `${left} vs ${right}`;
		chip.appendChild(text);
		return chip;
	}

	function rebucketCalendar() {
		wrappersByLocalDate.clear();

		contentEl.querySelectorAll('template[data-day-modal-content]').forEach((tpl) => {
			Array.from(tpl.content.children).forEach((node) => {
				if (!node.classList || !node.classList.contains('hud-match-wrapper')) return;
				const utcEl = node.querySelector('.match-time[data-utc-time]');
				if (!utcEl) return;
				const d = new Date(utcEl.getAttribute('data-utc-time'));
				if (isNaN(d.getTime())) return;
				const key = formatLocalDate(d);
				let bucket = wrappersByLocalDate.get(key);
				if (!bucket) wrappersByLocalDate.set(key, (bucket = []));
				bucket.push({ time: d.getTime(), node });
			});
		});
		wrappersByLocalDate.forEach((b) => b.sort((a, b) => a.time - b.time));

		// The server picks "today" in UTC, which is the wrong cell for part of
		// every day in most timezones.
		const todayKey = formatLocalDate(new Date());
		contentEl.querySelectorAll('.hud-cal-day[data-date]').forEach((cell) => {
			const dateKey = cell.getAttribute('data-date');
			cell.classList.toggle('hud-cal-day-today', dateKey === todayKey);
			const bucket = wrappersByLocalDate.get(dateKey) || [];
			const chipsEl = cell.querySelector('.hud-cal-daychips');
			if (chipsEl) {
				chipsEl.innerHTML = '';
				bucket.slice(0, 4).forEach(({ node }) => chipsEl.appendChild(chipFromWrapper(node)));
				if (bucket.length > 4) {
					const hidden = bucket.length - 4;
					const more = document.createElement('span');
					more.className = 'hud-cal-chip hud-cal-chip-more';
					// Mirror overflowCount in calendar-page.templ — "+N" for small
					// counts, "5+" past 5; the " more" word hides on phones.
					const count = document.createElement('span');
					count.textContent = hidden > 5 ? '5+' : `+${hidden}`;
					const word = document.createElement('span');
					word.className = 'hud-cal-more-word';
					word.textContent = ' more';
					more.append(count, word);
					chipsEl.appendChild(more);
				}
			}
			cell.dataset.matchCount = String(bucket.length);
			if (bucket.length === 0) {
				cell.disabled = true;
				cell.setAttribute('aria-disabled', 'true');
				cell.classList.add('hud-cal-day-empty');
				cell.removeAttribute('aria-label');
			} else {
				cell.disabled = false;
				cell.removeAttribute('aria-disabled');
				cell.classList.remove('hud-cal-day-empty');
				const niceDate = new Date(`${dateKey}T00:00:00`).toDateString();
				const noun = bucket.length === 1 ? 'match' : 'matches';
				cell.setAttribute('aria-label', `${niceDate}, ${bucket.length} ${noun}`);
			}
		});

		window.convertMatchTimesIn?.(contentEl);
	}

	function openDayModal(dateKey) {
		const bucket = wrappersByLocalDate.get(dateKey) || [];
		dayModalBody.innerHTML = '';
		if (bucket.length > 0) {
			bucket.forEach(({ node }) => dayModalBody.appendChild(node.cloneNode(true)));
		} else {
			// Fallback: server's UTC-bucketed template if local rebucket hasn't run yet.
			const tpl = contentEl.querySelector(`template[data-day-modal-content="${dateKey}"]`);
			if (!tpl) return;
			dayModalBody.appendChild(tpl.content.cloneNode(true));
		}
		const date = new Date(`${dateKey}T00:00:00`);
		dayModalTitle.textContent = date.toLocaleDateString(undefined, {
			weekday: 'long',
			month: 'long',
			day: 'numeric',
			year: 'numeric',
		});
		dayModal.hidden = false;
		window.setOverlayInert?.(dayModal, true);
		document.body.classList.add('drawer-open');
		window.convertMatchTimesIn?.(dayModalBody);
		setTimeout(() => dayModalClose?.focus(), 50);
	}
	function closeDayModal() {
		if (!dayModal) return;
		dayModal.hidden = true;
		window.setOverlayInert?.(dayModal, false);
		dayModalBody.innerHTML = '';
		document.body.classList.remove('drawer-open');
		if (lastDayTrigger && document.body.contains(lastDayTrigger)) {
			lastDayTrigger.focus();
		}
		lastDayTrigger = null;
	}
	dayModalClose?.addEventListener('click', closeDayModal, { signal });
	dayModal?.addEventListener(
		'click',
		(e) => {
			if (e.target === dayModal) closeDayModal();
		},
		{ signal },
	);
	contentEl.addEventListener(
		'click',
		(e) => {
			const cell = e.target.closest('.hud-cal-day[data-date]');
			if (!cell || cell.disabled) return;
			lastDayTrigger = cell;
			openDayModal(cell.getAttribute('data-date'));
		},
		{ signal },
	);

	function hasPriorState() {
		try {
			if (sessionStorage.getItem(TOGGLES_KEY)) return true;
			if (sessionStorage.getItem(HIDE_SCORES_KEY)) return true;
			for (let i = 0; i < sessionStorage.length; i++) {
				const key = sessionStorage.key(i);
				if (key && key.startsWith(STORAGE_PREFIX)) return true;
			}
		} catch {}
		return false;
	}

	setMonthLabel();

	ensureGameSelectionThen(() => {
		// Read before init: seeding writes to sessionStorage.
		const warmVisit = hasPriorState();
		const settled = activeGameIds().map(ensureGameInit);
		document.addEventListener(
			'game-selection-change',
			(e) => {
				if (hydrating && e.detail.seeded) return;
				scheduleRefresh();
			},
			{ signal },
		);

		cardsContainer.addEventListener(
			'input',
			(e) => {
				if (e.target && e.target.matches('input[type="range"], input[type="checkbox"]')) {
					scheduleRefresh();
				}
			},
			{ signal },
		);

		if (document.readyState === 'loading') {
			document.addEventListener('DOMContentLoaded', rebucketCalendar, { once: true, signal });
		} else {
			rebucketCalendar();
		}

		// A cold visit with no changes already shows what the server rendered, so
		// it skips the roundtrip. Anything else has filters to apply, or a saved
		// month (CURRENT_MONTH_KEY) other than the one the server rendered.
		Promise.all(settled).then(() => {
			hydrating = false;
			const otherMonth = currentYear !== renderedYear || currentMonth !== renderedMonth;
			if (warmVisit || changedWhileHydrating || otherMonth) refresh();
		});
	});
})();
