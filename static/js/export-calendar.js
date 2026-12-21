// Shared helper for the Export Calendar action. Used by /calendar.
// POSTs the supplied {selections, hideScores, titleFormat?} payload to /export and shows a
// modal with the returned subscription URL. The user copies via the Copy
// button (no auto-copy on open).
//
// Public API: window.exportCalendarPayload(payload, button)
//   payload — object with shape { selections: {...}, hideScores: boolean,
//             titleFormat?: 'teams-first' | 'teams-only' }
//             matching the format /api/calendar and /api/fixtures already use.
//   button  — the trigger element. Used with window.setButtonLoading so the
//             button shows a spinner while the request is in flight.
//
// Failure modes (each surfaces a toast and returns without throwing):
//   * Non-2xx response: shows the server's error message when present.
//   * Network error: shows the JS error message.
//   * Clipboard rejected on user click: status line tells the user to copy
//     manually with the keyboard shortcut.
(function init() {
	if (typeof window.exportCalendarPayload === 'function') return;

	function showLinkModal(url) {
		const dialog = document.createElement('dialog');
		dialog.className = 'modal';
		dialog.setAttribute('aria-labelledby', 'calendar-url-title');
		dialog.setAttribute('aria-describedby', 'calendar-url-desc');
		dialog.innerHTML = `
			<div class="modal-box">
				<h2 class="hud-display text-lg mb-2" id="calendar-url-title">Calendar Link Created</h2>
				<p class="text-sm text-base-content/80 mb-4" id="calendar-url-desc">Add this URL to your calendar app (Google Calendar → "From URL", Apple Calendar → "New Calendar Subscription", etc.) — it stays in sync as new matches are scheduled.</p>
				<label class="hud-label block mb-1" for="calendar-url-input">Feed URL</label>
				<div class="hud-input-wrap">
					<input type="text" readonly class="hud-input hud-url-input" id="calendar-url-input">
				</div>
				<p class="text-xs mt-2 h-4" id="calendar-url-status" aria-live="polite"></p>
				<div class="flex justify-end gap-2 mt-4">
					<form method="dialog" style="display: contents">
						<button type="submit" class="btn">Done</button>
					</form>
					<button type="button" class="btn btn-primary" id="calendar-url-copy">Copy</button>
				</div>
			</div>
			<form method="dialog" class="modal-backdrop">
				<button type="submit" tabindex="-1" aria-hidden="true">close</button>
			</form>
		`;
		const input = dialog.querySelector('#calendar-url-input');
		const copyBtn = dialog.querySelector('#calendar-url-copy');
		const status = dialog.querySelector('#calendar-url-status');

		input.value = url;
		input.addEventListener('focus', () => input.select());
		input.addEventListener('click', () => input.select());

		function setStatus(text, kind) {
			status.textContent = text;
			status.className = 'text-xs mt-2 h-4 ' + (kind === 'error' ? 'hud-text-error' : 'hud-text-ok');
		}

		copyBtn.addEventListener('click', async () => {
			try {
				await navigator.clipboard.writeText(url);
				setStatus('Link copied to clipboard.', 'success');
				copyBtn.classList.add('hud-copy-success');
			} catch {
				copyBtn.classList.remove('hud-copy-success');
				input.focus();
				input.select();
				setStatus('Press ⌘C / Ctrl+C to copy.', 'error');
			}
		});

		dialog.addEventListener('close', () => dialog.remove());
		document.body.appendChild(dialog);
		dialog.showModal();
		// Land on the action the dialog exists for; Enter copies the link.
		// Deferred: DaisyUI's .modal is still visibility:hidden for a frame
		// after opening, and a hidden button can't take focus.
		setTimeout(() => copyBtn.focus(), 50);
	}

	async function exportCalendarPayload(payload, button) {
		if (!payload || typeof payload !== 'object') {
			window.showToast?.('No selections to export.', 'warning');
			return;
		}

		if (button) window.setButtonLoading?.(button, true);

		try {
			const response = await fetch('/export', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
			});

			if (!response.ok) {
				let message = 'Unknown error';
				try {
					const errorData = await response.json();
					if (errorData && errorData.error) message = errorData.error;
				} catch {}
				window.showToast?.('Failed to export calendar: ' + message, 'error');
				return;
			}

			const data = await response.json();
			showLinkModal(data.url);
		} catch (err) {
			window.showToast?.('Error exporting calendar: ' + err.message, 'error');
		} finally {
			if (button) window.setButtonLoading?.(button, false);
		}
	}

	window.exportCalendarPayload = exportCalendarPayload;
})();
