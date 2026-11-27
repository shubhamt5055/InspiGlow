(function () {
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var NAME_ALLOWED_RE = /^[A-Za-z\u00C0-\u024F\u0900-\u097F\s.'-]{2,80}$/;
  var HAS_TWO_LETTERS_RE = /[A-Za-z\u00C0-\u024F\u0900-\u097F].*[A-Za-z\u00C0-\u024F\u0900-\u097F]/;
  var ALLOWED_EXT_RE = /\.(pdf|doc|docx)$/i;
  var MAX_RESUME_BYTES = 10 * 1024 * 1024;
  var MAX_COVER_LETTER = 2000;

  function showNotice(icon, title, text) {
    if (typeof Swal !== 'undefined') {
      return Swal.fire({ icon: icon, title: title, text: text, confirmButtonColor: '#C45D12' });
    }
    alert(title + ': ' + text);
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function getFieldContainer(el) {
    return el.closest('.col-12, .col-md-6, [data-field-group]') || el.parentElement;
  }

  function setFieldError(el, message) {
    if (!el) return;
    var container = getFieldContainer(el);
    if (!container) return;
    var errEl = container.querySelector('.field-error');
    if (!errEl) {
      errEl = document.createElement('div');
      errEl.className = 'field-error mt-1 text-xs font-medium text-red-600';
      errEl.setAttribute('role', 'alert');
      container.appendChild(errEl);
    }
    if (message) {
      el.classList.add('is-invalid');
      el.setAttribute('aria-invalid', 'true');
      errEl.textContent = message;
      errEl.style.display = 'block';
    } else {
      el.classList.remove('is-invalid');
      el.removeAttribute('aria-invalid');
      errEl.textContent = '';
      errEl.style.display = 'none';
    }
  }

  function validateField(form, field) {
    if (!field || field.disabled) return '';
    var name = field.getAttribute('name') || field.id || '';
    var val = field.type === 'file' ? '' : String(field.value || '').trim();

    if (field.id === 'careerJobSelect' || name === 'selected_job') {
      if (!val) return 'Please select a job position or General Application.';
      return '';
    }

    if (name === 'preferred_role') {
      var wrap = form.querySelector('#preferredRoleWrap');
      var needsPreferred = !wrap || !wrap.classList.contains('d-none');
      if (needsPreferred && val.length < 2) {
        return 'Please specify your preferred role or department.';
      }
      if (val.length > 80) return 'Preferred role must be 80 characters or fewer.';
      return '';
    }

    if (name === 'full_name') {
      if (!val) return 'Please enter your full name.';
      if (val.length < 2 || !HAS_TWO_LETTERS_RE.test(val) || !NAME_ALLOWED_RE.test(val)) {
        return 'Enter a valid full name using letters (2-80 characters).';
      }
      return '';
    }

    if (name === 'email') {
      if (!val) return 'Please enter your email address.';
      if (!EMAIL_RE.test(val)) return 'Please enter a valid email address (e.g. name@example.com).';
      return '';
    }

    if (name === 'phone') {
      var digits = val.replace(/\D/g, '');
      if (!digits) return 'Please enter your contact phone number.';
      if (digits.length < 10 || digits.length > 15) {
        return 'Phone number must contain 10 to 15 digits.';
      }
      if (/^(\d)\1+$/.test(digits)) {
        return 'Please enter a valid reachable phone number.';
      }
      return '';
    }

    if (name === 'experience_years' && val.length > 40) {
      return 'Experience must be 40 characters or fewer.';
    }

    if ((name === 'current_salary' || name === 'expected_salary') && val.length > 50) {
      return 'Salary text must be 50 characters or fewer.';
    }

    if (name === 'resume' && field.type === 'file') {
      var file = field.files && field.files[0];
      if (!file || !file.name) return 'Please attach your resume (PDF, DOC, or DOCX).';
      if (!ALLOWED_EXT_RE.test(file.name)) return 'Unsupported file type. Only PDF, DOC, or DOCX allowed.';
      if (file.size <= 0) return 'Selected file appears empty. Please choose another file.';
      if (file.size > MAX_RESUME_BYTES) return 'Resume file size must be 10MB or less.';
      return '';
    }

    if (name === 'cover_letter' && val.length > MAX_COVER_LETTER) {
      return 'Cover letter must be ' + MAX_COVER_LETTER + ' characters or fewer.';
    }

    return '';
  }

  window.initJobApplicationForm = function (opts) {
    var form = document.getElementById(opts.formId);
    if (!form) return null;

    var submitBtn = document.getElementById(opts.submitBtnId);
    var modalEl = opts.modalId ? document.getElementById(opts.modalId) : null;
    var resumeInput = form.querySelector('input[name="resume"]');
    var fileBadge = form.querySelector('[data-file-meta]');
    var coverInput = form.querySelector('textarea[name="cover_letter"]');
    var charCounter = form.querySelector('[data-char-count]');
    var jobSelect = form.querySelector('#careerJobSelect');
    var jobIdInput = form.querySelector('input[name="job_id"]');
    var jobTitleInput = form.querySelector('input[name="job_title"]');
    var preferredWrap = form.querySelector('#preferredRoleWrap');
    var preferredInput = form.querySelector('input[name="preferred_role"]');
    var subtitleEl = opts.subtitleId ? document.getElementById(opts.subtitleId) : null;
    var defaultBtnText = submitBtn ? submitBtn.textContent.trim() : 'Submit Application';

    function updateJobSelection() {
      if (!jobSelect) return;
      var selectedOption = jobSelect.options[jobSelect.selectedIndex];
      var selectedVal = jobSelect.value;
      var jobTitle = selectedOption ? (selectedOption.getAttribute('data-job-title') || selectedOption.textContent.trim()) : '';

      if (jobIdInput) jobIdInput.value = selectedVal === '' ? '0' : selectedVal;
      if (jobTitleInput) jobTitleInput.value = jobTitle || 'General / Spontaneous Application';

      var isGeneral = selectedVal === '0';
      if (preferredWrap) preferredWrap.classList.toggle('d-none', !isGeneral);
      if (preferredInput) {
        preferredInput.required = isGeneral;
        if (!isGeneral) setFieldError(preferredInput, '');
      }
      if (subtitleEl) {
        if (selectedVal === '') {
          subtitleEl.textContent = 'Choose an open role or submit to the Inspiglow Talent Pool';
        } else if (isGeneral) {
          subtitleEl.textContent = 'General / Spontaneous Application • Inspiglow Talent Pool';
        } else {
          subtitleEl.textContent = 'Applying for: ' + jobTitle;
        }
      }
    }

    function updateFileMeta() {
      if (!resumeInput || !fileBadge) return;
      var file = resumeInput.files && resumeInput.files[0];
      if (!file || !file.name) {
        fileBadge.classList.add('d-none');
        fileBadge.textContent = '';
        return;
      }
      var valid = ALLOWED_EXT_RE.test(file.name) && file.size > 0 && file.size <= MAX_RESUME_BYTES;
      fileBadge.classList.remove('d-none');
      fileBadge.textContent = (valid ? 'Attached: ' : 'Selected: ') + file.name + ' (' + formatBytes(file.size) + ')';
    }

    function updateCharCount() {
      if (!coverInput || !charCounter) return;
      charCounter.textContent = coverInput.value.length + ' / ' + MAX_COVER_LETTER;
    }

    function resetAllErrors() {
      form.querySelectorAll('input, textarea, select').forEach(function (el) {
        setFieldError(el, '');
      });
    }

    if (jobSelect) {
      jobSelect.addEventListener('change', function () {
        updateJobSelection();
        setFieldError(jobSelect, validateField(form, jobSelect));
      });
      updateJobSelection();
    }

    if (resumeInput) {
      resumeInput.addEventListener('change', function () {
        updateFileMeta();
        setFieldError(resumeInput, validateField(form, resumeInput));
      });
    }

    if (coverInput) {
      coverInput.addEventListener('input', updateCharCount);
      updateCharCount();
    }

    form.querySelectorAll('input, textarea, select').forEach(function (el) {
      if (el.type === 'hidden' || el.type === 'file') return;
      el.addEventListener('blur', function () {
        if (el.value.trim() !== '' || el.classList.contains('is-invalid')) {
          setFieldError(el, validateField(form, el));
        }
      });
      el.addEventListener('input', function () {
        if (el.classList.contains('is-invalid')) {
          setFieldError(el, validateField(form, el));
        }
      });
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      updateJobSelection();

      var fields = Array.from(form.querySelectorAll('input:not([type="hidden"]), select, textarea'));
      var firstInvalid = null;
      var firstErrorMsg = '';

      fields.forEach(function (el) {
        var msg = validateField(form, el);
        setFieldError(el, msg);
        if (msg && !firstInvalid) {
          firstInvalid = el;
          firstErrorMsg = msg;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        showNotice('warning', 'Check Application Details', firstErrorMsg);
        return;
      }

      var formData = new FormData(form);

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      if (typeof Swal !== 'undefined') {
        Swal.fire({
          title: 'Submitting Your Application...',
          text: 'Please wait while we upload your details and resume',
          allowOutsideClick: false,
          didOpen: function () { Swal.showLoading(); }
        });
      }

      try {
        var res = await fetch('/ajax/submit_application', { method: 'POST', body: formData });
        var response = await res.json();
        if (response && response.status === 'success') {
          showNotice(
            'success',
            'Application Submitted!',
            response.message || 'Your application has been received successfully. Our hiring team will contact you soon.'
          );
          form.reset();
          resetAllErrors();
          updateJobSelection();
          updateFileMeta();
          updateCharCount();
          if (modalEl && window.bootstrap && window.bootstrap.Modal) {
            window.bootstrap.Modal.getOrCreateInstance(modalEl).hide();
          }
        } else {
          showNotice(
            'error',
            'Submission Failed',
            (response && response.message) || 'An error occurred while submitting your application.'
          );
        }
      } catch (err) {
        showNotice('error', 'Submission Error', 'There was a technical issue connecting to the server. Please try again.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = defaultBtnText;
        }
      }
    });

    return {
      selectJob: function (jobId) {
        if (!jobSelect) return;
        var targetVal = jobId !== undefined && jobId !== null ? String(jobId) : '';
        var hasOption = Array.from(jobSelect.options).some(function (o) { return o.value === targetVal; });
        jobSelect.value = hasOption ? targetVal : '0';
        resetAllErrors();
        updateJobSelection();
      }
    };
  };
})();
