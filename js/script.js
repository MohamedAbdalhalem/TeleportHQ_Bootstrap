const submitButton = document.querySelector("#submit_button")
const submitSection = document.querySelector("#submit_section")

submitButton.addEventListener('click', () => {
    submitSection.classList.replace('d-none','d-flex')
})
submitSection.addEventListener('click', () => {
    submitSection.classList.replace('d-flex','d-none')
})
document.querySelector("#submit_section > div").addEventListener('click', (e) => {
    e.stopPropagation()
})