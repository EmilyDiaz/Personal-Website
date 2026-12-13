const resetButton = document.getElementById('powerapp-prototype-reset')
const demoFrame = document.getElementById('powerapp-prototype-frame')

if (!(resetButton instanceof HTMLButtonElement) || !(demoFrame instanceof HTMLIFrameElement)) {
  throw new Error('PowerApp prototype reset controls are missing.')
}

resetButton.addEventListener('click', () => {
  demoFrame.src = demoFrame.src
})
