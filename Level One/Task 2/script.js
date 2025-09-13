class FormValidator {
  constructor() {
    this.form = document.getElementById("registrationForm")
    this.fields = {
      name: document.getElementById("name"),
      email: document.getElementById("email"),
      password: document.getElementById("password"),
    }
    this.errors = {
      name: document.getElementById("nameError"),
      email: document.getElementById("emailError"),
      password: document.getElementById("passwordError"),
    }
    this.submitBtn = document.getElementById("submitBtn")
    this.modalOverlay = document.getElementById("modalOverlay")
    this.character = document.querySelector(".character")
    this.welcomeText = document.getElementById("welcomeText")
    this.subText = document.getElementById("subText")

    this.init()
  }

  init() {
    Object.keys(this.fields).forEach((fieldName) => {
      const field = this.fields[fieldName]

      field.addEventListener("input", () => this.validateField(fieldName))
      field.addEventListener("blur", () => this.validateField(fieldName))
      field.addEventListener("focus", () => this.handleFieldFocus(fieldName))
    })

    this.fields.password.addEventListener("focus", () => {
      this.character.classList.add("password-focus")
      this.welcomeText.textContent = "Shhh..."
      this.subText.textContent = "I can't see your password!"
    })

    this.fields.password.addEventListener("blur", () => {
      this.character.classList.remove("password-focus")
      this.welcomeText.textContent = "Welcome!"
      this.subText.textContent = "Let's create your account"
    })

    this.fields.password.addEventListener("input", () => this.updatePasswordStrength())

    this.form.addEventListener("submit", (e) => this.handleSubmit(e))

    document.getElementById("modalBtn").addEventListener("click", () => this.closeModal())
  }

  handleFieldFocus(fieldName) {
    this.clearFieldError(fieldName)

    const messages = {
      name: { title: "Hello!", sub: "What should I call you?" },
      email: { title: "Great!", sub: "Your email is safe with us" },
      password: { title: "Shhh...", sub: "I can't see your password!" },
    }

    if (fieldName !== "password") {
      this.welcomeText.textContent = messages[fieldName].title
      this.subText.textContent = messages[fieldName].sub
    }
  }

  validateField(fieldName) {
    const field = this.fields[fieldName]
    const value = field.value.trim()
    let isValid = true
    let errorMessage = ""

    switch (fieldName) {
      case "name":
        if (!value) {
          errorMessage = "Name is required"
          isValid = false
        } else if (value.length < 2) {
          errorMessage = "Name must be at least 2 characters"
          isValid = false
        } else if (!/^[a-zA-Z\s]+$/.test(value)) {
          errorMessage = "Name can only contain letters and spaces"
          isValid = false
        }
        break

      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!value) {
          errorMessage = "Email is required"
          isValid = false
        } else if (!emailRegex.test(value)) {
          errorMessage = "Please enter a valid email address"
          isValid = false
        }
        break

      case "password":
        if (!value) {
          errorMessage = "Password is required"
          isValid = false
        } else if (value.length < 8) {
          errorMessage = "Password must be at least 8 characters"
          isValid = false
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
          errorMessage = "Password must contain uppercase, lowercase, and number"
          isValid = false
        }
        break
    }

    this.updateFieldUI(fieldName, isValid, errorMessage)
    return isValid
  }

  updateFieldUI(fieldName, isValid, errorMessage) {
    const field = this.fields[fieldName]
    const error = this.errors[fieldName]

    field.classList.remove("valid", "invalid")
    if (field.value.trim()) {
      field.classList.add(isValid ? "valid" : "invalid")
    }

    if (!isValid && errorMessage) {
      error.textContent = errorMessage
      error.classList.add("show")
    } else {
      error.classList.remove("show")
    }
  }

  clearFieldError(fieldName) {
    const error = this.errors[fieldName]
    if (!this.fields[fieldName].value.trim()) {
      error.classList.remove("show")
    }
  }

  updatePasswordStrength() {
    const password = this.fields.password.value
    const strengthContainer = document.getElementById("passwordStrength")
    const strengthFill = document.getElementById("strengthFill")
    const strengthText = document.getElementById("strengthText")

    if (!password) {
      strengthContainer.classList.remove("show")
      return
    }

    strengthContainer.classList.add("show")

    let strength = 0
    let strengthLabel = ""
    let strengthColor = ""

    if (password.length >= 8) strength++
    if (/[a-z]/.test(password)) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/\d/.test(password)) strength++
    if (/[^a-zA-Z\d]/.test(password)) strength++

    switch (strength) {
      case 0:
      case 1:
        strengthLabel = "Very Weak"
        strengthColor = "#DC3545"
        break
      case 2:
        strengthLabel = "Weak"
        strengthColor = "#FD7E14"
        break
      case 3:
        strengthLabel = "Fair"
        strengthColor = "#FFC107"
        break
      case 4:
      case 5:
        strengthLabel = "Strong"
        strengthColor = "#8B4513"
        break
    }

    strengthFill.style.width = `${(strength / 5) * 100}%`
    strengthFill.style.backgroundColor = strengthColor
    strengthText.textContent = strengthLabel
    strengthText.style.color = strengthColor
  }

  validateForm() {
    let isFormValid = true

    Object.keys(this.fields).forEach((fieldName) => {
      if (!this.validateField(fieldName)) {
        isFormValid = false
      }
    })

    return isFormValid
  }

  async handleSubmit(e) {
    e.preventDefault()

    if (!this.validateForm()) {
      this.welcomeText.textContent = "Oops!"
      this.subText.textContent = "Please fix the errors above"
      return
    }

    this.submitBtn.disabled = true
    document.getElementById("btnText").style.display = "none"
    document.getElementById("loading").style.display = "block"
    this.welcomeText.textContent = "Almost there!"
    this.subText.textContent = "Creating your account..."

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      this.showModal()
    } catch (error) {
      console.error("Submission error:", error)
      this.welcomeText.textContent = "Oops!"
      this.subText.textContent = "Something went wrong. Please try again."
    } finally {
      this.submitBtn.disabled = false
      document.getElementById("btnText").style.display = "block"
      document.getElementById("loading").style.display = "none"
    }
  }

  showModal() {
    this.modalOverlay.classList.add("show")
    document.body.style.overflow = "hidden"
  }

  closeModal() {
    this.modalOverlay.classList.remove("show")
    document.body.style.overflow = "auto"

    this.form.reset()

    Object.keys(this.fields).forEach((fieldName) => {
      const field = this.fields[fieldName]
      field.classList.remove("valid", "invalid")
      this.errors[fieldName].classList.remove("show")
    })

    document.getElementById("passwordStrength").classList.remove("show")

    this.character.classList.remove("password-focus")
    this.welcomeText.textContent = "Welcome!"
    this.subText.textContent = "Let's create your account"
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new FormValidator()
})
