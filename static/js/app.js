// Shared site bootstrap. Loaded on every page (defer).

function applyLabelCheckedState(checkbox) {
	const label = checkbox.closest('label');
	if (!label) return;
	label.classList.toggle('label-checked', checkbox.checked);
}

// Convert any `.match-time[data-utc-time]` nodes inside `root` from server-side
// UTC to the viewer's local timezone. Both /fixtures and /calendar emit the same
// markup; this lives here so they share the formatting and can re-run after
// each innerHTML swap.
window.convertMatchTimesIn = function convertMatchTimesIn(root) {
	const scope = root || document;
	const dateOpts = { month: 'short', day: '2-digit', year: 'numeric' };
	const timeOpts = { hour: '2-digit', minute: '2-digit', hour12: false };
	scope.querySelectorAll('.match-time[data-utc-time]').forEach((el) => {
		if (el.dataset.localized === '1') return;
		const utc = el.getAttribute('data-utc-time');
		const date = new Date(utc);
		if (!utc || isNaN(date.getTime())) return;
		const dateSpan = el.querySelector('.match-date');
		const hourSpan = el.querySelector('.match-hour');
		if (dateSpan) dateSpan.textContent = date.toLocaleDateString(undefined, dateOpts);
		if (hourSpan) hourSpan.textContent = date.toLocaleTimeString(undefined, timeOpts);
		el.dataset.localized = '1';
	});
};

// Show/hide a small spinner inside a button while an async action is pending.
// DaisyUI v5 expects a `.loading` span inside the button rather than a class
// on the button itself.
window.setButtonLoading = function setButtonLoading(btn, isLoading) {
	if (!btn) return;
	if (isLoading) {
		if (!btn.dataset.originalContent) {
			btn.dataset.originalContent = btn.innerHTML;
		}
		btn.disabled = true;
		btn.innerHTML = '<span class="loading loading-spinner loading-sm"></span>';
	} else {
		if (btn.dataset.originalContent) {
			btn.innerHTML = btn.dataset.originalContent;
			delete btn.dataset.originalContent;
		}
		btn.disabled = false;
	}
};

function bindCheckboxLabels(root) {
	root.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
		applyLabelCheckedState(cb);
		cb.addEventListener('change', () => applyLabelCheckedState(cb));
	});
}

// Delegated handler for inline match expansion. The trigger is the row's
// chevron <button data-match-toggle>; CSS stretches it over the whole row, so
// a click anywhere on the row lands on it, and Enter/Space come free with the
// native button. Delegation lets it work on server-rendered fixtures, calendar
// day-modal content, and any future swap target.
function toggleMatchDetail(trigger) {
	const wrapper = trigger.closest('.hud-match-wrapper');
	if (!wrapper) return;
	const detail = wrapper.querySelector('.hud-match-detail');
	if (!detail) return;
	const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
	trigger.setAttribute('aria-expanded', String(!isExpanded));
	detail.hidden = isExpanded;
}
document.addEventListener('click', (e) => {
	let trigger = e.target.closest('[data-match-toggle]');
	// Truncated names with a hover title sit above the stretched button so the
	// tooltip still shows; a click on one still toggles its row.
	if (!trigger && !e.target.closest('a, button')) {
		trigger = e.target.closest('.hud-match')?.querySelector('[data-match-toggle]');
	}
	if (!trigger) return;
	toggleMatchDetail(trigger);
});

// While a dialog-style overlay (Tune drawer, day modal) is open, everything
// outside it is made inert so Tab can't wander behind it and screen readers
// stay inside. The overlays live inside <main>, so this walks up from the
// overlay and inerts the siblings at each level rather than <main> itself.
window.setOverlayInert = function setOverlayInert(overlay, on) {
	if (!overlay) return;
	for (let node = overlay; node && node !== document.body; node = node.parentElement) {
		const parent = node.parentElement;
		if (!parent) break;
		for (const sib of parent.children) {
			if (sib === node || sib.tagName === 'SCRIPT' || sib.tagName === 'TEMPLATE') continue;
			// Leave the overlay's own backdrop interactive so a click still closes it.
			if (sib.classList.contains('hud-drawer-backdrop')) continue;
			if (on) {
				if (!sib.inert) {
					sib.inert = true;
					sib.dataset.overlayInert = '1';
				}
			} else if (sib.dataset.overlayInert === '1') {
				sib.inert = false;
				delete sib.dataset.overlayInert;
			}
		}
	}
};

// Keep keyboard focus clear of the fixed navbar and sticky control bar
// (WCAG 2.4.11). html's scroll-padding-top reserves their height, fed live
// from the bar because its phone rows wrap. Browsers only scroll on focus
// when the target is outside the viewport, so a control sitting just under
// the bars needs a nudge; scrollIntoView honours the scroll padding.
function keepFocusClearOfStickyBars() {
	const root = document.documentElement;
	const bar = document.querySelector('.hud-control-bar');
	if (bar && typeof ResizeObserver !== 'undefined') {
		new ResizeObserver(() => {
			root.style.setProperty('--hud-bar-h', `${bar.offsetHeight}px`);
		}).observe(bar);
	}
	document.addEventListener('focusin', (e) => {
		const el = e.target;
		if (!(el instanceof Element) || !el.matches(':focus-visible')) return;
		if (el.closest('.navbar, .hud-control-bar, .hud-drawer, .hud-cal-modal, dialog')) return;
		const clear = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
		if (el.getBoundingClientRect().top < clear) el.scrollIntoView({ block: 'nearest' });
	});
}

document.addEventListener('DOMContentLoaded', () => {
	bindCheckboxLabels(document);
	keepFocusClearOfStickyBars();
});
