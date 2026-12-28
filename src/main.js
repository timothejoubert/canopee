import './css/style.css'

// Call bar on small screens: hidden while the hero or the contact section already shows the number
const callBar = document.querySelector('.call-bar')

if (callBar) {
    const visible = new Set()
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) visible.add(target)
            else visible.delete(target)
        })
        callBar.hidden = visible.size > 0
    })
    document.querySelectorAll('.hero, .contact').forEach((section) => observer.observe(section))
}
