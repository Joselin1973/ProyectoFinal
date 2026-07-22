const frutas = [
    { español: 'Manzana', ingles: 'Apple', imagen: 'IMG/frutas/manzana.jpg' },
    { español: 'Naranja', ingles: 'Orange', imagen: 'IMG/frutas/naranja.jpg' },
    { español: 'Plátano', ingles: 'Banana', imagen: 'IMG/frutas/platano.jpg' },
    { español: 'Fresa', ingles: 'Strawberry', imagen: 'IMG/frutas/fresa.jpg' },
    { español: 'Uva', ingles: 'Grape', imagen: 'IMG/frutas/uva.jpg' },
    { español: 'Sandía', ingles: 'Watermelon', imagen: 'IMG/frutas/sandia.jpg' },
    { español: 'Melón', ingles: 'Melon', imagen: 'IMG/frutas/melon.jpg' },
    { español: 'Piña', ingles: 'Pineapple', imagen: 'IMG/frutas/pina.jpg' },
    { español: 'Mango', ingles: 'Mango', imagen: 'IMG/frutas/mango.jpg' },
    { español: 'Cereza', ingles: 'Cherry', imagen: 'IMG/frutas/cereza.jpg' },
    { español: 'Limón', ingles: 'Lemon', imagen: 'IMG/frutas/limon.jpg' },
    { español: 'Lima', ingles: 'Lime', imagen: 'IMG/frutas/lima.jpg' },
    { español: 'Durazno', ingles: 'Peach', imagen: 'IMG/frutas/durazno.jpg' },
    { español: 'Pera', ingles: 'Pear', imagen: 'IMG/frutas/pera.jpg' },
    { español: 'Kiwi', ingles: 'Kiwi', imagen: 'IMG/frutas/kiwi.jpg' },
    { español: 'Arándano', ingles: 'Blueberry', imagen: 'IMG/frutas/arandano.jpg' },
    { español: 'Frambuesa', ingles: 'Raspberry', imagen: 'IMG/frutas/frambuesa.jpg' },
    { español: 'Papaya', ingles: 'Papaya', imagen: 'IMG/frutas/papaya.jpg' },
    { español: 'Coco', ingles: 'Coconut', imagen: 'IMG/frutas/coco.jpg' },
    { español: 'Granada', ingles: 'Pomegranate', imagen: 'IMG/frutas/granada.jpg' }
];

function mostrarFruta() {
    const indice = document.getElementById('frutas').value;
    const resultado = document.getElementById('resultado');
    const imagen = document.getElementById('imagen-fruta');
    const nombreEspanol = document.getElementById('nombre-espanol');
    const nombreIngles = document.getElementById('nombre-ingles');

    if (indice === '') {
        resultado.style.display = 'none';
        return;
    }

    const fruta = frutas[indice];
    imagen.src = fruta.imagen;
    imagen.alt = fruta.español;
    nombreEspanol.textContent = fruta.español;
    nombreIngles.textContent = fruta.ingles;
    resultado.style.display = 'block';
}
