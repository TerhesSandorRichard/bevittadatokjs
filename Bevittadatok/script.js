function kitolt() {
    let nev=document.getElementById('nev').value
    let telepul=document.getElementById('telepul').value
    let iranyito=document.getElementById('iranyito').value
    let kozterulet=document.getElementById('kozterulet').value
    let hazszam=document.getElementById('hazszam').value

    var x = document.getElementById("content");

    if (x.style.display === "none") {
        x.style.display="block";
    } else {
        x.style.display="none"
    }

    document.getElementById("content").innerText =(`
    ${nev}
    ${telepul}
    ${iranyito}
    ${kozterulet}
    ${hazszam}`)
}