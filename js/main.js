const about = document.querySelector('#about')
const skills = document.querySelector('#skills')
const socials = document.querySelector('#socials')
const contact = document.querySelector('#contact')
const aboutContent = document.querySelector('#about-content')
const skillsContent = document.querySelector('#skills-content')
const socialsContent = document.querySelector('#socials-content')
const contactContent = document.querySelector('#contact-content')

about.addEventListener('click', () => {
  const aboutBox = new WinBox({
    title: 'about_me.txt',
    background: "#d4be98",
    // modal: true,
    width: '700px',
    height: '400px',
    top: 50,
    right: 50,
    bottom: 50,
    left: 50,
    mount: aboutContent,
    onfocus: function () {
      this.setBackground('#252423')
    },
    onblur: function () {
      this.setBackground('#777')
    },
  })
})


skills.addEventListener('click', () => {
  const skillsBox = new WinBox({
    title: 'skills.txt',
    width: '600px',
    height: '400px',
    top: 150,
    right: 50,
    bottom: 50,
    left: 250,
    mount: skillsContent,
    onfocus: function () {
      this.setBackground('#252423')
    },
    onblur: function () {
      this.setBackground('#777')
    },
  })
})

socials.addEventListener('click', () => {
  const socialsBox = new WinBox({
    title: 'socials.txt',
    width: '600px',
    height: '400px',
    top: 150,
    right: 50,
    bottom: 50,
    left: 250,
    mount: socialsContent,
    onfocus: function () {

      this.setBackground('#252423')
    },
    onblur: function () {
      this.setBackground('#777')
    },
  })
})

contact.addEventListener('click', () => {
  const contactBox = new WinBox({
    title: 'contact.txt',
    width: '500px',
    height: '400px',
    top: 150,
    right: 50,
    bottom: 50,
    left: 250,
    mount: contactContent,
    onfocus: function () {
      this.setBackground('#252423')
    },
    onblur: function () {
      this.setBackground('#777')
    },
  })
})
