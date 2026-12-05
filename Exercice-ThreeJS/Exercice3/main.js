import * as THREE from 'three';


const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );

const geometry = new THREE.SphereGeometry( 1, 32, 32 );
const loader = new THREE.TextureLoader();
const texture = loader.load('./R.jfif');
const material = new THREE.MeshBasicMaterial( { map: texture } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );



camera.position.z = 2;

function animate( time ) { 

  

  renderer.render( scene, camera );

}



function latLonToXYZ(latitude, longitude, radius = 1) {

    
    const lat = THREE.MathUtils.degToRad(latitude);
    const lon = THREE.MathUtils.degToRad(longitude);

   
    const x = radius * Math.cos(lat) * Math.sin(lon);
    const y = radius * Math.sin(lat);
    const z = radius * Math.cos(lat) * Math.cos(lon);

    return new THREE.Vector3(x, y, z);
}



const positionNice = latLonToXYZ(43.7102, 7.2620);

console.log("Position de Nice sur la Terre :", positionNice);
console.log("X :", positionNice.x);
console.log("Y :", positionNice.y);
console.log("Z :", positionNice.z);





const markerGeometry = new THREE.SphereGeometry(0.025, 16, 16);

const markerMaterial = new THREE.MeshBasicMaterial({
    color: 0xff0000
});

const marker = new THREE.Mesh(
    markerGeometry,
    markerMaterial
);

scene.add(marker);


function getMyPosition() {

    if ("geolocation" in navigator) {

        navigator.geolocation.getCurrentPosition(

            (position) => {

                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                console.log("Ma latitude :", latitude);
                console.log("Ma longitude :", longitude);

               
                const coordinates = latLonToXYZ(
                    latitude,
                    longitude,
                    1.02
                );

                
                marker.position.copy(coordinates);

                console.log("Marqueur positionné :", coordinates);

            },

            (error) => {
                console.error("Erreur de géolocalisation :", error.message);
            }

        );

    } else {
        console.error("La géolocalisation n'est pas supportée.");
    }
}


getMyPosition();







async function getCountries() {
    const countries = [
        { cca2: "FR", name: { common: "France" } },
        { cca2: "CM", name: { common: "Cameroun" } },
        { cca2: "US", name: { common: "États-Unis" } },
        { cca2: "CA", name: { common: "Canada" } },
        { cca2: "BR", name: { common: "Brésil" } },
        { cca2: "DE", name: { common: "Allemagne" } },
        { cca2: "ES", name: { common: "Espagne" } },
        { cca2: "IT", name: { common: "Italie" } },
        { cca2: "JP", name: { common: "Japon" } },
        { cca2: "MA", name: { common: "Maroc" } },
        { cca2: "CN", name: { common: "Chine" } },
        { cca2: "GB", name: { common: "Royaume-Uni" } },
        { cca2: "SN", name: { common: "Sénégal" } },
        { cca2: "CI", name: { common: "Côte d'Ivoire" } }
    ];

    console.log("Nombre de pays affichés :", countries.length);

    countries.forEach((country, index) => {

        const code = country.cca2;

        const angle = (index / countries.length) * Math.PI * 2;
        const rayon = 1.35;

        const position = new THREE.Vector3(
            rayon * Math.cos(angle),
            rayon * Math.sin(angle),
            0.2
        );

        const image = new Image();
        image.crossOrigin = "anonymous";

        image.src = `https://flagcdn.com/w160/${code.toLowerCase()}.png`;

        image.onload = () => {

            const texture = new THREE.Texture(image);
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.needsUpdate = true;

            const material = new THREE.SpriteMaterial({
                map: texture,
                transparent: true,
                depthTest: false
            });

            const flag = new THREE.Sprite(material);

            flag.position.copy(position);
            flag.scale.set(0.16, 0.10, 1);
            flag.renderOrder = 10;

            scene.add(flag);

            console.log("Drapeau affiché :", country.name.common);
        };

        image.onerror = () => {
            console.error("Impossible de charger le drapeau :", country.name.common);
        };
    });
}

getCountries();

               
        console.error("Erreur API :", error);
    }
}

getCountries();
