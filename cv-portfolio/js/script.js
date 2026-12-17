const STORAGE_KEY = 'portfolio-theme'

function currentTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', theme === 'light' ? '#f6f7f4' : '#0a0c0f')
  }
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch (e) {}
  updateThemeButtons(theme)
}

function updateThemeButtons(theme) {
  const nextLabel = theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'
  const sun = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path></svg>'
  const moon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'
  const icon = theme === 'dark' ? sun : moon
  document.querySelectorAll('#theme-toggle, #theme-toggle-mobile').forEach(function (button) {
    button.setAttribute('aria-label', nextLabel)
    if (button.id === 'theme-toggle') {
      button.innerHTML = icon
    } else {
      button.textContent = theme === 'dark' ? 'Thème clair' : 'Thème sombre'
    }
  })
}

function toggleTheme() {
  applyTheme(currentTheme() === 'dark' ? 'light' : 'dark')
}

const menuButton = document.getElementById('menu-button')
const mobileMenu = document.getElementById('mobile-menu')

function closeMenu() {
  if (!mobileMenu || !menuButton) return
  mobileMenu.classList.remove('open')
  menuButton.setAttribute('aria-expanded', 'false')
  menuButton.setAttribute('aria-label', 'Ouvrir le menu')
}

function openMenu() {
  if (!mobileMenu || !menuButton) return
  mobileMenu.classList.add('open')
  menuButton.setAttribute('aria-expanded', 'true')
  menuButton.setAttribute('aria-label', 'Fermer le menu')
}

if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', function () {
    if (mobileMenu.classList.contains('open')) {
      closeMenu()
    } else {
      openMenu()
    }
  })
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu)
  })
}

document.querySelectorAll('#theme-toggle, #theme-toggle-mobile').forEach(function (button) {
  button.addEventListener('click', toggleTheme)
})

updateThemeButtons(currentTheme())

const backToTop = document.getElementById('back-to-top')
if (backToTop) {
  window.addEventListener('scroll', function () {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible')
    } else {
      backToTop.classList.remove('visible')
    }
  }, { passive: true })
  backToTop.addEventListener('click', function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    const main = document.getElementById('contenu')
    if (main) main.focus({ preventScroll: true })
  })
}

document.querySelectorAll('.skill-button').forEach(function (button) {
  button.addEventListener('click', function () {
    const item = button.closest('.skill-item')
    const panel = item ? item.querySelector('.skill-panel') : null
    const isOpen = item ? item.classList.contains('open') : false
    document.querySelectorAll('.skill-item').forEach(function (other) {
      other.classList.remove('open')
      const otherPanel = other.querySelector('.skill-panel')
      if (otherPanel) otherPanel.classList.remove('open')
      const otherButton = other.querySelector('.skill-button')
      if (otherButton) otherButton.setAttribute('aria-expanded', 'false')
    })
    if (!isOpen && item && panel) {
      item.classList.add('open')
      panel.classList.add('open')
      button.setAttribute('aria-expanded', 'true')
    }
  })
})

const barObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      const value = entry.target.getAttribute('data-value')
      if (value) entry.target.style.width = value + '%'
      barObserver.unobserve(entry.target)
    }
  })
}, { threshold: 0.2 })

document.querySelectorAll('.language-bar span').forEach(function (bar) {
  barObserver.observe(bar)
})

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const LIMITS = { name: { min: 2, max: 80 }, email: { max: 200 }, message: { min: 10, max: 2000 } }

function validateContact(values) {
  const errors = {}
  const name = (values.name || '').trim()
  const email = (values.email || '').trim()
  const message = (values.message || '').trim()

  if (name.length < LIMITS.name.min) errors.name = 'Indiquez votre nom (2 caractères minimum).'
  else if (name.length > LIMITS.name.max) errors.name = 'Votre nom doit contenir 80 caractères maximum.'

  if (!EMAIL_RE.test(email)) errors.email = 'Entrez une adresse e-mail valide, par exemple nom@exemple.com.'
  else if (email.length > LIMITS.email.max) errors.email = 'Votre adresse e-mail est trop longue.'

  if (message.length < LIMITS.message.min) errors.message = 'Votre message doit contenir au moins 10 caractères.'
  else if (message.length > LIMITS.message.max) errors.message = 'Votre message doit contenir 2000 caractères maximum.'

  return errors
}

function showError(field, message) {
  const input = document.getElementById('contact-' + field)
  const error = document.getElementById('contact-' + field + '-error')
  if (input) input.classList.add('invalid')
  if (error) {
    error.textContent = message
    error.hidden = false
  }
}

function clearError(field) {
  const input = document.getElementById('contact-' + field)
  const error = document.getElementById('contact-' + field + '-error')
  if (input) input.classList.remove('invalid')
  if (error) {
    error.textContent = ''
    error.hidden = true
  }
}

const form = document.getElementById('contact-form')
if (form) {
  const fields = ['name', 'email', 'message']
  const touched = {}

  fields.forEach(function (field) {
    const input = document.getElementById('contact-' + field)
    if (!input) return
    input.addEventListener('blur', function () {
      touched[field] = true
      const values = {
        name: form.elements.name.value,
        email: form.elements.email.value,
        message: form.elements.message.value,
      }
      const errors = validateContact(values)
      if (errors[field]) showError(field, errors[field])
      else clearError(field)
    })
    input.addEventListener('input', function () {
      if (!touched[field]) return
      const values = {
        name: form.elements.name.value,
        email: form.elements.email.value,
        message: form.elements.message.value,
      }
      const errors = validateContact(values)
      if (errors[field]) showError(field, errors[field])
      else clearError(field)
    })
  })

  form.addEventListener('submit', function (event) {
    event.preventDefault()
    fields.forEach(function (field) { touched[field] = true })
    const values = {
      name: form.elements.name.value,
      email: form.elements.email.value,
      message: form.elements.message.value,
    }
    const errors = validateContact(values)
    fields.forEach(function (field) {
      if (errors[field]) showError(field, errors[field])
      else clearError(field)
    })

    const firstInvalid = fields.find(function (field) { return errors[field] })
    if (firstInvalid) {
      const input = document.getElementById('contact-' + firstInvalid)
      if (input) input.focus()
      return
    }

    const success = document.getElementById('form-success')
    const errorBox = document.getElementById('form-error')
    const submitButton = document.getElementById('submit-button')
    if (submitButton) submitButton.disabled = true
    const name = values.name.trim()
    if (success) {
      success.textContent = 'Merci ' + (name || 'pour votre message') + ' ! Votre message a bien été validé.'
      success.hidden = false
    }
    if (errorBox) errorBox.hidden = true
    form.reset()
    fields.forEach(clearError)
    Object.keys(touched).forEach(function (key) { delete touched[key] })
    if (submitButton) submitButton.disabled = false
  })
}

