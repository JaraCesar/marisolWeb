const slides = [
    {
        src: "imagenes/Rosa Difuso _0001_stitch.jpg",
        alt: "Obra abstracta Rosa Difuso",
        title: "Rosa Difuso"
    },
    {
        src: "imagenes/Rosa Difuso _0001_stitch_real_rotated.jpg",
        alt: "Obra abstracta Rosa Difuso, versión original",
        title: "Rosa Difuso (versión original)",
        objectFit: "contain"
    },
    {
        src: "imagenes/Pintura_NO9_0001_stitch.jpg",
        alt: "Pintura número 9 de Marisol Retano Zazueta",
        title: "Pintura No. 9"
    },
    {
        src: "imagenes/Pintura_NO8_0001_stitch.jpg",
        alt: "Pintura número 8 de Marisol Retano Zazueta",
        title: "Pintura No. 8"
    },
    {
        src: "imagenes/Pintura_NO7_0001_stitch.jpg",
        alt: "Pintura número 7 de Marisol Retano Zazueta",
        title: "Pintura No. 7"
    },
    {
        src: "imagenes/Pintura_NO6_0001_stitch.jpg",
        alt: "Pintura número 6 de Marisol Retano Zazueta",
        title: "Pintura No. 6"
    },
    {
        src: "imagenes/Pintura_NO11_0001_stitch.jpg",
        alt: "Pintura número 11 de Marisol Retano Zazueta",
        title: "Pintura No. 11"
    },
    {
        src: "imagenes/Pintura_NO10_0001_stitch.jpg",
        alt: "Pintura número 10 de Marisol Retano Zazueta",
        title: "Pintura No. 10"
    }
];

const currentImage = document.querySelector(".mi-cuadro");
const previousButton = document.querySelector("[data-gallery-previous]");
const nextButton = document.querySelector("[data-gallery-next]");
const zoomButton = document.querySelector("[data-gallery-zoom]");
const artworkDialog = document.querySelector(".artwork-dialog");
const dialogImage = document.querySelector("[data-gallery-dialog-image]");
const dialogTitle = document.querySelector("[data-gallery-dialog-title]");
const dialogResolution = document.querySelector("[data-gallery-resolution]");
const closeDialogButton = document.querySelector("[data-gallery-close]");

if (
    !currentImage ||
    !previousButton ||
    !nextButton ||
    !zoomButton ||
    !artworkDialog ||
    !dialogImage ||
    !dialogTitle ||
    !dialogResolution ||
    !closeDialogButton
) {
    throw new Error("No se encontraron los elementos necesarios para la galería y su ficha técnica.");
}

let currentIndex = 0;

function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    currentImage.src = slides[currentIndex].src;
    currentImage.alt = slides[currentIndex].alt;
    currentImage.style.objectFit = slides[currentIndex].objectFit || "cover";
}

function updateDialogResolution() {
    if (!dialogImage.naturalWidth) {
        dialogResolution.textContent = dialogImage.complete
            ? "No se pudo cargar la imagen."
            : "Cargando…";
        return;
    }

    dialogResolution.textContent = `${dialogImage.naturalWidth} × ${dialogImage.naturalHeight} px`;
}

function openArtworkDialog() {
    const slide = slides[currentIndex];
    dialogImage.src = slide.src;
    dialogImage.alt = slide.alt;
    dialogTitle.textContent = slide.title;
    dialogResolution.textContent = "Cargando…";

    if (dialogImage.complete) {
        updateDialogResolution();
    }

    artworkDialog.showModal();
}

previousButton.addEventListener("click", () => showSlide(currentIndex - 1));
nextButton.addEventListener("click", () => showSlide(currentIndex + 1));
zoomButton.addEventListener("click", openArtworkDialog);
closeDialogButton.addEventListener("click", () => artworkDialog.close());
artworkDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        event.preventDefault();
        artworkDialog.close();
    }
});
artworkDialog.addEventListener("click", (event) => {
    if (event.target === artworkDialog) {
        artworkDialog.close();
    }
});
dialogImage.addEventListener("load", updateDialogResolution);
dialogImage.addEventListener("error", updateDialogResolution);
