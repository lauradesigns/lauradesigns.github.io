
// CERTIFICATE IMAGES

const certificates = [
    "../Certificates Images/Cert 1.png",
    "../Certificates Images/Cert 2.png",
    "../Certificates Images/Cert 3.png",
    "../Certificates Images/Cert 4.png",
     "../Certificates Images/Cert 5.png",
    "../Certificates Images/Cert 6.png",
    "../Certificates Images/Cert 7.png",
    "../Certificates Images/Cert 8.png"
];


// SELECT HTML ELEMENTS

const certificate = document.getElementById("certificate");
const nextButton = document.getElementById("nextCertificate");
const prevButton = document.getElementById("prevCertificate");


// CURRENT CERTIFICATE

let currentCertificate = 0;


// DISPLAY CERTIFICATE

function showCertificate() {

    certificate.src = certificates[currentCertificate];

    certificate.alt = "Certificate " + (currentCertificate + 1);

}


// NEXT BUTTON

nextButton.addEventListener("click", function() {

    currentCertificate++;

    if (currentCertificate >= certificates.length) {
        currentCertificate = 0;
    }

    showCertificate();

});


// PREVIOUS BUTTON

prevButton.addEventListener("click", function() {

    currentCertificate--;

    if (currentCertificate < 0) {
        currentCertificate = certificates.length - 1;
    }

    showCertificate();

});
