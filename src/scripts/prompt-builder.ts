function renderTemplate(
  el: HTMLElement,
  template: string,
  placeholder: string,
  value: string,
  appendNotes: boolean,
) {
  el.textContent = '';
  if (placeholder && template.includes(placeholder)) {
    const parts = template.split(placeholder);
    parts.forEach((part, idx) => {
      if (part) el.append(document.createTextNode(part));
      if (idx < parts.length - 1) {
        const slot = document.createElement('span');
        slot.className = value ? 'prompt-slot prompt-slot-filled' : 'prompt-slot';
        slot.textContent = value || placeholder;
        el.append(slot);
      }
    });
    return;
  }

  el.append(document.createTextNode(template));
  if (appendNotes && value) {
    const chip = document.createElement('span');
    chip.className = 'prompt-attached-chip';
    chip.textContent = '+ Your pasted notes attached on copy';
    el.append(document.createElement('br'), chip);
  }
}

function autoResize(el: HTMLInputElement | HTMLTextAreaElement) {
  if (!(el instanceof HTMLTextAreaElement)) return;
  el.style.height = 'auto';
  el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
}

function initPromptBuilders() {
  const roots = document.querySelectorAll<HTMLElement>('[data-prompt-builder]');
  for (const root of roots) {
    const input = root.querySelector<HTMLInputElement | HTMLTextAreaElement>('[data-prompt-input]');
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-prompt-card]'));
    if (!input || !cards.length) continue;

    const update = () => {
      autoResize(input);
      const val = input.value.trim();
      for (const card of cards) {
        const template = card.dataset.template ?? '';
        const placeholder = card.dataset.placeholder ?? '';
        const appendNotes = card.dataset.appendNotes === 'true';
        const preview = card.querySelector<HTMLElement>('[data-prompt-preview]');
        const copyBtn = card.querySelector<HTMLButtonElement>('button[data-copy]');

        let finalText = template;
        if (placeholder && val) {
          finalText = template.replaceAll(placeholder, val);
        } else if (appendNotes && val) {
          finalText = `${template}\n\n---\nPasted notes / transcript:\n${val}`;
        }

        if (preview) renderTemplate(preview, template, placeholder, val, appendNotes);
        if (copyBtn) copyBtn.dataset.copy = finalText;
      }
    };

    input.addEventListener('input', update);
    update();
  }
}

initPromptBuilders();
