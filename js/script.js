// Accordion
function myAccFunc() {
  var x = document.getElementById('demoAcc')
  if (x.className.indexOf('ucse-show') == -1) {
    x.className += ' ucse-show'
  } else {
    x.className = x.className.replace(' ucse-show', '')
  }
}

// Click on the "Jeans" link on page load to open the accordion for demo purposes
document.getElementById('myBtn').click()

// Open and close sidebar
function ucse_open() {
  document.getElementById('mySidebar').style.display = 'block'
  document.getElementById('myOverlay').style.display = 'block'
}

function ucse_close() {
  document.getElementById('mySidebar').style.display = 'none'
  document.getElementById('myOverlay').style.display = 'none'
}
