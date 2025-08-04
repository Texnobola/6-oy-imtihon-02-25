const chooseF = document.getElementById("choose");
const circles = document.querySelectorAll(".circle");

function choosing() {
    const tanla = chooseF.value;
    let rangclassliaziz = '';

    if (tanla === 'rang1') {
        rangclassliaziz = 'redcircle';
    } else if (tanla === 'rang2') {
        rangclassliaziz = 'yellowcircle';
    } else if (tanla === 'rang3') {
        rangclassliaziz = 'greencircle';
    }

    circles.forEach(circle => {
        circle.classList.remove('redcircle', 'yellowcircle', 'greencircle');
        if (rangclassliaziz) {
            circle.classList.add(rangclassliaziz);
        }
    });
}

chooseF.addEventListener('change', choosing);