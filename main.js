const $contactForm = document.querySelector('#contact_form')

$contactForm.addEventListener('submit', e => {
  e.preventDefault()
    const newData = new FormData($contactForm)
    const newContact = Object.fromEntries(newData.entries())

    if (newContact.lastname == '') {
        alert('Veuillez donner votre nom')
        return
    }
    if (newContact.firstname == '') {
        alert('Veuillez donner votre prénom')
        return
    }
    if (newContact.email == '') {
        alert('Veuillez donner votre email')
        return
    }
    if (newContact.number == '') {
        alert('Veuillez donner un numéro')
        return
    }
    if (newContact.message == '') {
        alert('Veuillez écrire votre message')
        return
    }



})