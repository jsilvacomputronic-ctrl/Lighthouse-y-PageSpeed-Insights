function show(event,id){

document
.querySelectorAll('.section')
.forEach(sec=>sec.classList.remove('active'));

document
.querySelectorAll('nav button')
.forEach(btn=>btn.classList.remove('active'));

document
.getElementById(id)
.classList.add('active');

event.currentTarget
.classList.add('active');

}