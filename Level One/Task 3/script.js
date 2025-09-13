let count = 0
let stepSize = 1
const savedValues = JSON.parse(localStorage.getItem("counterSavedValues")) || []

// DOM elements
const countDisplay = document.getElementById("count-display")
const incrementBtn = document.getElementById("increment-btn")
const decrementBtn = document.getElementById("decrement-btn")
const resetBtn = document.getElementById("reset-btn")
const saveBtn = document.getElementById("save-btn")
const stepInput = document.getElementById("step-input")
const savedValuesSection = document.getElementById("saved-values")
const savedList = document.getElementById("saved-list")
const clearSavedBtn = document.getElementById("clear-saved-btn")

function updateDisplay() {
  countDisplay.textContent = count.toString()
  countDisplay.style.transform = "scale(1.1)"
  setTimeout(() => {
    countDisplay.style.transform = "scale(1)"
  }, 150)

  // Save current count to localStorage
  localStorage.setItem("counterValue", count.toString())
}

function handleIncrement() {
  count += stepSize
  updateDisplay()
}

function handleDecrement() {
  if (count >= stepSize) {
    count -= stepSize
    updateDisplay()
  }
}

function handleReset() {
  count = 0
  updateDisplay()
}

function handleSave() {
  if (!savedValues.includes(count)) {
    savedValues.push(count)
    savedValues.sort((a, b) => a - b)
    localStorage.setItem("counterSavedValues", JSON.stringify(savedValues))
    renderSavedValues()
  }
}

function handleStepChange() {
  stepSize = Number.parseInt(stepInput.value) || 1
  if (stepSize < 1) stepSize = 1
  if (stepSize > 100) stepSize = 100
  stepInput.value = stepSize
}

function renderSavedValues() {
  savedList.innerHTML = ""
  if (savedValues.length === 0) {
    savedValuesSection.classList.add("hidden")
    return
  }

  savedValuesSection.classList.remove("hidden")
  savedValues.forEach((value) => {
    const item = document.createElement("span")
    item.className = "saved-item"
    item.textContent = value
    item.addEventListener("click", () => {
      count = value
      updateDisplay()
    })
    savedList.appendChild(item)
  })
}

function handleKeyPress(event) {
  switch (event.key.toLowerCase()) {
    case "arrowup":
      event.preventDefault()
      handleIncrement()
      break
    case "arrowdown":
      event.preventDefault()
      handleDecrement()
      break
    case "r":
      if (!event.target.matches("input")) {
        handleReset()
      }
      break
    case "s":
      if (!event.target.matches("input")) {
        event.preventDefault()
        handleSave()
      }
      break
  }
}

function handleClearSaved() {
  savedValues.length = 0
  localStorage.removeItem("counterSavedValues")
  renderSavedValues()
}

// Attach event listeners
incrementBtn.addEventListener("click", handleIncrement)
decrementBtn.addEventListener("click", handleDecrement)
resetBtn.addEventListener("click", handleReset)
saveBtn.addEventListener("click", handleSave)
stepInput.addEventListener("change", handleStepChange)
stepInput.addEventListener("input", handleStepChange)
clearSavedBtn.addEventListener("click", handleClearSaved)
document.addEventListener("keydown", handleKeyPress)

function initialize() {
  const savedCount = localStorage.getItem("counterValue")
  if (savedCount) {
    count = Number.parseInt(savedCount) || 0
  }
  updateDisplay()
  renderSavedValues()
}

initialize()
