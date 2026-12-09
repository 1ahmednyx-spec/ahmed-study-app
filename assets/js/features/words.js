/* English vocabulary list and spaced-repetition flashcards */
(function () {
  const $ = selector => document.querySelector(selector);

  function init({ state, save, uid, escapeHtml, getAI, getErrorMessage, showAlert }) {
    let current = null;
    let revealed = false;
    const form = $('#wForm');
    const submitButton = form.querySelector('[type="submit"]');
    let status = $('#wTranslateStatus');
    if (!status) {
      status = document.createElement('p');
      status.id = 'wTranslateStatus';
      status.className = 'hint';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      submitButton.insertAdjacentElement('afterend', status);
    }

    function setBusy(busy, message = '') {
      submitButton.disabled = busy;
      submitButton.textContent = busy ? 'جاري الترجمة…' : 'أضف الكلمة';
      status.textContent = message;
    }

    function cleanTranslation(value) {
      return String(value || '')
        .trim()
        .replace(/^["'`]+|["'`]+$/g, '')
        .replace(/^(الترجمة|المعنى|translation)\s*[:：-]\s*/i, '')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function render() {
      $('#wList').innerHTML = state.words.length
        ? state.words.map(word => `<div class="item"><div class="m"><div class="n" dir="ltr" style="text-align:right">${escapeHtml(word.e)}</div><div class="d">${escapeHtml(word.a)}</div></div><button class="x" data-wdel="${word.id}" aria-label="احذف">×</button></div>`).join('')
        : '<div class="empty">ضيف كلمات جديدة من فوق</div>';
      nextCard();
    }

    function nextCard() {
      revealed = false;
      $('#rev').hidden = true;
      if (!state.words.length) {
        current = null;
        $('#card').innerHTML = '<span class="hint">ضيف كلمة عشان تبدأ المراجعة</span>';
        return;
      }
      const lowestBox = Math.min(...state.words.map(word => word.box || 0));
      const pool = state.words.filter(word => (word.box || 0) === lowestBox && word !== current);
      const candidates = pool.length ? pool : state.words;
      current = candidates[Math.floor(Math.random() * candidates.length)];
      $('#card').innerHTML = `<div class="w">${escapeHtml(current.e)}</div><div class="hint">اضغط لإظهار المعنى</div>`;
    }

    function reveal() {
      if (!current || revealed) return;
      revealed = true;
      $('#card').innerHTML = `<div class="w">${escapeHtml(current.e)}</div><div class="a">${escapeHtml(current.a)}</div>`;
      $('#rev').hidden = false;
    }

    function addWord(english, arabic) {
      const normalized = english.toLocaleLowerCase();
      if (state.words.some(word => word.e.toLocaleLowerCase() === normalized)) {
        showAlert('الكلمة دي موجودة بالفعل في قاموسك.');
        return false;
      }
      state.words.push({ id: uid(), e: english, a: arabic, box: 0 });
      save();
      render();
      return true;
    }

    $('#card').onclick = reveal;
    $('#card').onkeydown = event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        reveal();
      }
    };
    $('#know').onclick = () => {
      if (current) {
        current.box = (current.box || 0) + 1;
        save();
        nextCard();
      }
    };
    $('#again').onclick = () => {
      if (current) {
        current.box = 0;
        save();
        nextCard();
      }
    };

    form.onsubmit = async event => {
      event.preventDefault();
      if (submitButton.disabled) return;

      const english = $('#wE').value.trim();
      let arabic = $('#wA').value.trim();
      if (!english) {
        $('#wE').focus();
        return;
      }

      if (state.words.some(word => word.e.toLocaleLowerCase() === english.toLocaleLowerCase())) {
        showAlert('الكلمة دي موجودة بالفعل في قاموسك.');
        return;
      }

      if (!arabic) {
        const ai = getAI();
        if (typeof ai !== 'function') {
          showAlert('الترجمة التلقائية غير متاحة حاليًا. اكتب المعنى يدويًا أو حاول لاحقًا.');
          return;
        }

        setBusy(true, 'بنترجم الكلمة للغة العربية…');
        try {
          const result = await ai(
            'أنت قاموس إنجليزي-عربي. ترجم الكلمة أو التعبير التالي إلى العربية المصرية الفصحى المبسطة حسب المعنى الأشهر. إذا كانت للكلمة معانٍ متعددة، اختر المعنى الأكثر شيوعًا. أعد الترجمة العربية فقط دون شرح أو علامات اقتباس: ' + english
          );
          arabic = cleanTranslation(result && result.text);
          if (!arabic) throw { code: 'empty_response' };
        } catch (error) {
          setBusy(false, '');
          showAlert(getErrorMessage(error && error.code) || 'تعذرت ترجمة الكلمة الآن. حاول مرة أخرى.');
          return;
        }
      }

      if (addWord(english, arabic)) {
        form.reset();
        setBusy(false, 'اتضافت الكلمة ومعناها إلى قاموسك.');
        $('#wE').focus();
      } else {
        setBusy(false, '');
      }
    };

    document.addEventListener('click', event => {
      const target = event.target instanceof Element ? event.target.closest('[data-wdel], [data-addw]') : null;
      if (!target) return;
      if (target.dataset.wdel) {
        const id = target.dataset.wdel;
        state.words = state.words.filter(word => word.id !== id);
        save();
        render();
      }
      if (target.dataset.addw) {
        const [english, ...meaningParts] = target.dataset.addw.split('=');
        const arabic = meaningParts.join('=').trim();
        if (english && arabic) {
          addWord(english.trim(), arabic);
          showAlert('اتضافت للكلمات: ' + english.trim());
        }
      }
    });

    return { render };
  }

  window.StudyWords = { init };
})();
