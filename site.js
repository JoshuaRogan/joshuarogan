const menu = document.querySelector(".menu")
const nav = document.querySelector("#nav")
const compact = window.matchMedia("(max-width: 760px)")

function showMenu(open) {
  menu.hidden = !compact.matches
  nav.hidden = compact.matches && !open
  menu.setAttribute("aria-expanded", String(compact.matches && open))
}

showMenu(false)
compact.addEventListener("change", () => showMenu(false))
menu.addEventListener("click", () => {
  showMenu(nav.hidden)
  if (!nav.hidden) nav.querySelector("a").focus({ preventScroll: true })
})
nav.addEventListener("click", event => {
  if (event.target.closest("a")) showMenu(false)
})
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && compact.matches && !nav.hidden) {
    showMenu(false)
    menu.focus()
  }
})
for (const type of ["pointerdown", "focusin"]) {
  document.addEventListener(type, event => {
    if (compact.matches && !nav.hidden && !event.target.closest(".masthead")) showMenu(false)
  })
}

// Each example is a small illustration of the selected workflow.
const examples = [...document.querySelectorAll(".examples figure")]
const cases = [...document.querySelectorAll(".case-list details")]
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
cases.forEach((entry, index) => {
  entry.addEventListener("toggle", () => {
    if (!entry.open) return
    const figure = examples[index]
    examples.forEach(example => { example.hidden = example !== figure })
    if (!reduceMotion.matches) {
      figure.animate([{opacity: .3, transform: "translateY(5px)"}, {opacity: 1, transform: "none"}], {duration: 300, easing: "ease-out"})
    }
  })
})

document.getElementById("year").textContent = new Date().getFullYear()

const photos = [
  ["bay-bridge", "The illuminated Bay Bridge from the waterfront", "San Francisco’s Bay Bridge, from my time in the city where I worked at Fandom."],
  ["cathedral", "Sunlight between red rock formations", "Cathedral Trail in Sedona, Arizona."],
  ["bryce", "The Milky Way above a row of trees", "The Milky Way over Bryce Canyon, Utah."],
  ["pittsburgh", "The Pittsburgh skyline and river at night", "The Pittsburgh waterfront at night. I studied computer science at Pitt."],
  ["doubleday", "Doubleday Field entrance against a blue sky", "The gates of Doubleday Field in Cooperstown, New York. I took this photo in July 2026."],
  ["sedona", "The Milky Way over the valley lights", "Stars above the lights of Sedona, Arizona."]
]
const gallery = document.querySelector(".gallery")
const galleryTrigger = document.querySelector(".photos-open")
let currentPhoto = 0
function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length
  const [file, alt, caption] = photos[currentPhoto]
  const image = gallery.querySelector("img")
  image.src = "assets/" + file + ".webp"
  image.alt = alt
  gallery.querySelector("figcaption").textContent = caption
  gallery.querySelector(".gallery-nav span").textContent = (currentPhoto + 1) + " / " + photos.length
}
if (gallery.showModal) {
  galleryTrigger.hidden = false
  galleryTrigger.addEventListener("click", () => {
    showPhoto(0)
    gallery.showModal()
  })
  gallery.querySelector(".close").addEventListener("click", () => gallery.close())
  gallery.querySelector(".gallery-nav button:first-child").addEventListener("click", () => showPhoto(currentPhoto - 1))
  gallery.querySelector(".gallery-nav button:last-child").addEventListener("click", () => showPhoto(currentPhoto + 1))
  gallery.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1)
    if (event.key === "ArrowRight") showPhoto(currentPhoto + 1)
  })
  gallery.addEventListener("click", event => {
    if (event.target !== gallery) return
    const { left, top, right, bottom } = gallery.getBoundingClientRect()
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) gallery.close()
  })
}

const copy = document.querySelector(".copy")
const statusText = document.querySelector(".status")
if (navigator.clipboard?.writeText) {
  copy.hidden = false
  let clearStatus
  copy.addEventListener("click", async () => {
    const icon = copy.querySelector("use")
    try {
      await navigator.clipboard.writeText(document.querySelector(".email a").textContent.trim())
      statusText.textContent = "Email copied"
      icon.setAttribute("href", "#check")
    } catch {
      statusText.textContent = "Select the email address to copy it."
    }
    clearTimeout(clearStatus)
    clearStatus = setTimeout(() => {
      icon.setAttribute("href", "#copy")
      statusText.textContent = ""
    }, 3000)
  })
}
