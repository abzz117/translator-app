const translateBtn = document.getElementById("translateBtn")
const swapBtn = document.getElementById("swapBtn")
const copyBtn = document.getElementById("copyBtn")
const speakBtn = document.getElementById("speakBtn")

translateBtn.addEventListener("click", translateText)

async function translateText(){

const text = document.getElementById("inputText").value
const source = document.getElementById("sourceLang").value
const target = document.getElementById("targetLang").value

if(text === "") return

const url = `https://api.mymemory.translated.net/get?q=${text}&langpair=${source}|${target}`

const response = await fetch(url)
const data = await response.json()

document.getElementById("outputText").value =
data.responseData.translatedText

}

swapBtn.addEventListener("click", () => {

const source = document.getElementById("sourceLang")
const target = document.getElementById("targetLang")

let temp = source.value
source.value = target.value
target.value = temp

})

copyBtn.addEventListener("click", () => {

const output = document.getElementById("outputText")

navigator.clipboard.writeText(output.value)

alert("Copied!")

})

speakBtn.addEventListener("click", () => {

const text = document.getElementById("outputText").value

const speech = new SpeechSynthesisUtterance(text)

speech.lang = document.getElementById("targetLang").value

speechSynthesis.speak(speech)

})