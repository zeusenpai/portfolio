document.addEventListener("DOMContentLoaded", () => {
const about = document.querySelector('#about')
const skills = document.querySelector('#skills')
const experience = document.querySelector('#experience')
const volunteering = document.querySelector('#volunteering')
const projects = document.querySelector('#projects')
const contact = document.querySelector('#contact')
const aboutContent = document.querySelector('#about-content')
const skillsContent = document.querySelector('#skills-content')
const experienceContent = document.querySelector('#experience-content')
const volunteeringContent = document.querySelector('#volunteering-content')
const projectsContent = document.querySelector('#projects-content')
const contactContent = document.querySelector('#contact-content')
const profileImage = document.getElementById("profileImage");
const terminalSection = document.getElementById("terminalDiv")
const bioParagraph = document.getElementById("bioParagraph");


const isMobile = window.innerWidth <= 768;

if (isMobile) {
  about.addEventListener("click", () => window.location.href = "about_me_mobile.html");
  skills.addEventListener("click", () => window.location.href = "skills.html");
  experience.addEventListener("click", () => window.location.href = "experience.html");
  volunteering.addEventListener("click", () => window.location.href = "volunteering.html");
  projects.addEventListener("click", () => window.location.href = "projects.html");
  contact.addEventListener("click", () => window.location.href = "contact.html");
}

else {
  
about.addEventListener('click', () => {
  const aboutBox = new WinBox({
    title: 'about_me.sh',
    background: "#d4be98",
    // modal: true,
    width: '1020px',
    height: '650px',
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
  
/*
about.addEventListener('click', () => {
  const aboutBox = new WinBox({
    title: 'about_me.html',
    width: '950px',
    height: '650px',
    top: 50,
    right: 50,
    bottom: 50,
    left: 50,
    url: "/about_me.html",
    onfocus: function () {
      this.setBackground('#252423')
    },
    onblur: function () {
      this.setBackground('#777')
    },
  })
})
*/
experience.addEventListener('click', () => {
  const experienceBox = new WinBox({
    title: 'experience.txt',
    width: '600px',
    height: '400px',
    top: 150,
    right: 50,
    bottom: 50,
    left: 250,
    mount: experienceContent,
    onfocus: function () {
      this.setBackground('#252423')
    },
    onblur: function () {
      this.setBackground('#777')
    },
  })
})

volunteering.addEventListener('click', () => {
  const volunteeringBox = new WinBox({
    title: 'volunteering.txt',
    width: '600px',
    height: '400px',
    top: 150,
    right: 50,
    bottom: 50,
    left: 250,
    mount: volunteeringContent,
    onfocus: function () {
      this.setBackground('#252423')
    },
    onblur: function () {
      this.setBackground('#777')
    },
  })
})

projects.addEventListener('click', () => {
  const projectsBox = new WinBox({
    title: 'projects.txt',
    width: '600px',
    height: '400px',
    top: 150,
    right: 50,
    bottom: 50,
    left: 250,
    mount: projectsContent,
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
    height: '520px',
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
}

});