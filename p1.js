 const steps = document.querySelectorAll('.step');
  const progressText = document.getElementById('progressText');
  let currentStep = 0;

  const formData = JSON.parse(localStorage.getItem('jobFormData')) || {};

  // Restore saved data
  for (let key in formData) {
    const el = document.getElementById(key);
    if (el) el.value = formData[key];
  }

  // Focus & Blur events
  document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', e => e.target.style.borderColor = '#4CAF50');
    input.addEventListener('blur', e => {
      e.target.style.borderColor = '#ddd';
      validateField(e.target.id);
    });
    input.addEventListener('input', saveData);
  });
  document.getElementById('position').addEventListener('change', saveData);

  // File change preview
  document.getElementById('resume').addEventListener('change', e => {
    const file = e.target.files[0];
    if (file) {
      document.getElementById('filePreview').textContent = `Selected: ${file.name}`;
      saveData();
    }
  });

  // Navigation
  document.getElementById('next1').onclick = () => {
    if (validateStep1()) showStep(1);
  };
  document.getElementById('back1').onclick = () => showStep(0);
  document.getElementById('next2').onclick = () => {
    if (validateStep2()) showStep(2);
  };
  document.getElementById('back2').onclick = () => showStep(1);

  // Submit
  document.getElementById('jobForm').addEventListener('submit', e => {
    e.preventDefault();
    if (validateStep3()) {
      alert("✅ Application submitted successfully!");
      localStorage.removeItem('jobFormData');
      e.target.reset();
      showStep(0);
    }
  });

  function showStep(index) {
    steps[currentStep].classList.remove('active');
    steps[index].classList.add('active');
    currentStep = index;
    progressText.textContent = `Step ${index + 1} of 3`;
  }

  // Validation Functions
  function validateStep1() {
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    let valid = true;

    document.getElementById('emailError').textContent = "";
    document.getElementById('phoneError').textContent = "";

    if (!email.includes('@')) {
      document.getElementById('emailError').textContent = "Invalid email format.";
      valid = false;
    }
    if (phone.length !== 10 || isNaN(phone)) {
      document.getElementById('phoneError').textContent = "Phone must be 10 digits.";
      valid = false;
    }
    return valid;
  }

  function validateStep2() {
    const file = document.getElementById('resume').files[0];
    const error = document.getElementById('resumeError');
    error.textContent = "";
    if (!file) {
      error.textContent = "Please upload your resume.";
      return false;
    }
    if (!file.name.endsWith('.pdf')) {
      error.textContent = "Resume must be a PDF file.";
      return false;
    }
    return true;
  }

  function validateStep3() {
    const agreement = document.getElementById('agreement');
    const error = document.getElementById('checkError');
    error.textContent = "";
    if (!agreement.checked) {
      error.textContent = "You must agree to the terms.";
      return false;
    }
    return true;
  }

  function validateField(id) {
    if (id === 'email') validateStep1();
    if (id === 'phone') validateStep1();
    if (id === 'resume') validateStep2();
  }

  // Save data to localStorage
  function saveData() {
    formData.name = document.getElementById('name').value;
    formData.email = document.getElementById('email').value;
    formData.phone = document.getElementById('phone').value;
    formData.position = document.getElementById('position').value;
    formData.salary = document.getElementById('salary').value;
    localStorage.setItem('jobFormData', JSON.stringify(formData));
  }