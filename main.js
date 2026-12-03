'use strict';

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isExpanded));
    navigation.classList.toggle('is-open', !isExpanded);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }
  });
}

const form = document.querySelector('#contact-form');
if (form) {
  const status = document.querySelector('#form-status');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.elements.name;
    const email = form.elements.email;
    const message = form.elements.message;

    [name, email, message].forEach((field) => field.removeAttribute('aria-invalid'));
    if (!name.value.trim() || name.value.trim().length < 2) {
      name.setAttribute('aria-invalid', 'true');
      name.focus();
      status.textContent = 'Please enter your name (at least 2 characters).';
      return;
    }
    if (!email.validity.valid || !email.value.trim()) {
      email.setAttribute('aria-invalid', 'true');
      email.focus();
      status.textContent = 'Please enter a valid email address.';
      return;
    }
    if (message.value.trim().length < 10) {
      message.setAttribute('aria-invalid', 'true');
      message.focus();
      status.textContent = 'Please enter a message with at least 10 characters.';
      return;
    }
    status.textContent = 'Your details look valid. This demo does not send messages; connect a form backend to receive submissions.';
    form.reset();
  });
}
