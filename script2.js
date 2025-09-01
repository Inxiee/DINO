// 1.Dinosaur Data (You can expand this significantly! )
const dinosaurs = [

        {
        id: 'trex',
        name: 'Tyrannosaurus Rex',
        period: 'Late Cretaceous',
        diet: 'Carnivore',
        size: '12m long, 6m tall',
        description: 'One of the largest known land predators, famous for its powerful bite and small arms. Its name means "tyrant lizard king".',
        image:'https://i.namu.wiki/i/-cNOZfWyzqoXZdYAMeg7VOkLP4CcJY42Tp5iRGOMGv_3bRzNYOkKpehunglw0rBODODAcp4MUs75njcG4PnkxA.webp'
        
    },
    {
        id: 'giganotosaurus',
        name: 'Giganotosaurus carolinii',
        period: 'Late Cretaceous',
        diet: 'Carnivore',
        size: '12m long, 6m tall',
        description: 'One of the largest known land predators, famous for its powerful bite and small arms. Its name means "tyrant lizard king".',
        image:'https://static.wikia.nocookie.net/jurassicpark/images/1/1c/Giganotasaurus_Jurassic_World_Dominion.png/revision/latest?cb=20220615052318'
        
    },
    
    {
        id: 'spinosaurus',
        name: 'Spinosaurus aegyptiacus',
        period: 'Late Cretaceous',
        diet: 'Carnivore',
        size: '12m long, 6m tall',
        description: 'One of the largest known land predators, famous for its powerful bite and small arms. Its name means "tyrant lizard king".',
        image:'https://static.wikia.nocookie.net/jurassicpark/images/1/1d/Spinosaurus_Rebirth_Render.webp/revision/latest?cb=20250602211356'
        
    },
    {
        id: 'irritator',
        name: 'Irritator',
        period: 'Late Cretaceous',
        diet: 'Carnivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/jurassicpark/images/4/41/Irritator_primal_ops.png/revision/latest?cb=20250818060428'
    },
    {
        id: 'baryonyx',
        name: 'Baryonyx walkeri',
        period: 'Late Cretaceous',
        diet: 'Carnivore',
        size: '12m long, 6m tall',
        description: 'One of the largest known land predators, famous for its powerful bite and small arms. Its name means "tyrant lizard king".',
        image:'https://static.wikia.nocookie.net/jurassicpark/images/3/32/Dfn8zd6-2e399158-0bcf-4e17-ad06-caa3d2fd4c45.png/revision/latest/thumbnail/width/360/height/360?cb=20230308011636&path-prefix=es'
        
    },
    {
        id: 'velociraptor',
        name: 'Velociraptor',
        period: 'Late Cretaceous',
        diet: 'Carnivore',
        size: '2m long, 0.5m tall',
        description: 'A small, fast, feathered predator known for its large sickle-shaped claw on each hindfoot. Much smaller than often depicted in movies.',
        image: 'https://static.wikia.nocookie.net/dinosaur-protection-group/images/b/b8/Velociraptor-info-graphic.png/revision/latest?cb=20200426213850'
    },
    {
        id: 'deinonychus',
        name: 'Deinonychus antirrhopus',
        period: 'Late Cretaceous',
        diet: 'Carnivore',
        size: '12m long, 6m tall',
        description: 'One of the largest known land predators, famous for its powerful bite and small arms. Its name means "tyrant lizard king".',
        image:'https://www.dododex.com/media/creature/deinonychus.png'
        
    },
    {
        id: 'microraptor zhaoianus',
        name: 'Microraptor Zhaoianus',
        period: 'Late Cretaceous',
        diet: 'Carnivore',
        size: '2m long, 0.5m tall',
        description: 'A small, fast, feathered predator known for its large sickle-shaped claw on each hindfoot. Much smaller than often depicted in movies.',
        image: 'https://static.wikia.nocookie.net/dinodan/images/8/8d/1616538580412.png/revision/latest?cb=20210324015316'
    },
    {
        id: 'triceratops',
        name: 'Triceratops',
        period: 'Late Cretaceous',
        diet: 'Herbivore',
        size: '9m long, 3m tall',
        description: 'A large, horned dinosaur with a distinctive neck frill. It was a common herbivore of the Late Cretaceous period.',
        image: 'https://static.wikia.nocookie.net/jurassicpark/images/5/52/Jurassic_world_fallen_kingdom_triceratops_by_sonichedgehog2-dc9dwcu.png/revision/latest?cb=20180427200649'
    
    },
    {
        id: 'parasaurolophus',
        name: 'Parasaurolophus',
        period: 'Late Cretaceous',
        diet: 'Herbivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://static.wikia.nocookie.net/jurassicpark/images/d/d1/JWD_Parasaurolophus.png/revision/latest?cb=20220618082154'
    },
    {
        id: 'corythosaurus',
        name: 'Corythosaurus',
        period: 'Late Cretaceous',
        diet: 'Herbivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://cdn.paleo.gg/games/jwe/images/dino/corythosaurus.png'
    },
    {
        id: 'hadrosaurus foulkii',
        name: 'Hadrosaurus Foulkii',
        period: 'Late Cretaceous',
        diet: 'Herbivore',
        size: '9m long, 3m tall',
        description: 'A large, horned dinosaur with a distinctive neck frill. It was a common herbivore of the Late Cretaceous period.',
        image: 'https://static.wikia.nocookie.net/dino/images/b/b1/Hadrosaurus_Profile.gif/revision/latest?cb=20161126232433'
    
    },
    {
        id: 'pachycephalosaurus ',
        name: 'Pachycephalosaurus ',
        period: 'Late Cretaceous',
        diet: 'Herbivore',
        size: '9m long, 3m tall',
        description: 'A large, horned dinosaur with a distinctive neck frill. It was a common herbivore of the Late Cretaceous period.',
        image: 'https://static.wikia.nocookie.net/jurassic_park_institute/images/f/f0/Pachycephalosaurus_database_image_from_Evolution_2.webp/revision/latest?cb=20241015212659'
    },
    {
        id: 'iguanodontia',
        name: 'Iguanodontia',
        period: 'Late Cretaceous',
        diet: 'Herbivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://static.wikia.nocookie.net/jurassic_park_institute/images/b/b8/Iguanodon2022_database_image_from_Evolution_2.webp/revision/latest?cb=20250220223137'
    },
    {
        id: 'ankylosaurus',
        name: 'Ankylosaurus',
        period: 'Late Cretaceous',
        diet: 'Herbivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://static.wikia.nocookie.net/jurassicpark/images/4/47/RebirthAnkylosaurus.png/revision/latest?cb=20250411015057'
    },
    {
        id: 'gallimimus bullatus',
        name: 'Gallimimus Bullatus',
        period: 'Late Cretaceous',
        diet: 'Omnivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://static.wikia.nocookie.net/dino/images/8/87/Gallimimus-detail-header.png/revision/latest?cb=20150728014032'
    },
    {
        id: 'oviraptor',
        name: 'Oviraptor',
        period: 'Late Cretaceous',
        diet: 'Omnivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://static.wikia.nocookie.net/dino/images/5/56/9540143_orig.png/revision/latest?cb=20150912162803'
    },
    {
        id: 'struthiomimus altus',
        name: 'struthiomimus altus',
        period: 'Late Cretaceous',
        diet: 'Omnivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://static.wikia.nocookie.net/jurassicworld-evolution/images/0/05/Struthiomimus_JWE2_Profile.png/revision/latest?cb=20220613214903'
    },
    {
        id: 'allosaurus',
        name: 'Allosaurus',
        period: 'Late Jurassic',
        diet: 'Carnivore',
        size: '8.5m long, 3m tall',
        description: 'A large, carnivorous theropod dinosaur, the top predator in North America during the Late Jurassic period.',
        image: 'https://static.wikia.nocookie.net/jurassicpark/images/b/bb/AlloRenderDominion.png/revision/latest?cb=20240817200513'
    },
    {
        id: 'ceratosaurus',
        name: 'Ceratosaurus',
        period: 'Late Jurassic',
        diet: 'Carnivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://jurassicdna.com/wp-content/uploads/2022/08/ceratosaur-2-1.png'
    },
    {
        id: 'cryolophosaurus',
        name: 'Cryolophosaurus',
        period: 'Late Jurassic',
        diet: 'Carnivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://png.pngtree.com/png-vector/20231127/ourmid/pngtree-cryolophosaurus-dinosaur-walking---3d-render-cryolophosaurus-png-image_10732568.png'
    },
    {
        id: 'megalosaurus',
        name: 'Megalosaurus',
        period: 'Late Jurassic',
        diet: 'Carnivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/jurassicworld-evolution/images/a/ac/Megalosaurus_JWE2_Profile.png/revision/latest?cb=20220606201311'
    },
    {
        id: 'torvosaurus',
        name: 'Torvosaurus',
        period: 'Late Jurassic',
        diet: 'Carnivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/dinosaurs/images/f/f3/Torvosaurus34343.png/revision/latest?cb=20221113000103'
    },
{
        id: 'dubreuillosaurus',
        name: 'Dubreuillosaurus',
        period: 'Late Jurassic',
        diet: 'Carniivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/3/31/Dubreuillosaurus_NT_Flipped.png'
    },
    {
        id: 'theropods',
        name: 'Theropods',
        period: 'Late Jurassic',
        diet: 'Carniivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://www.dinosaurcoast.org.au/wp-content/uploads/2023/10/Theropod-1B.png'
    },
    {
        id: 'mamenchisaurus',
        name: 'Mamenchiosaurus',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/jurassicworld-evolution/images/f/f1/Mamenchisaurus_JWE2_Profile.png/revision/latest?cb=20220606201049'
    }, 
    {
        id: 'brachiosaurus',
        name: 'Brachiosaurus',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/jurassicpark/images/5/51/Jurassic_world_brachiosaurus_updated_by_sonichedgehog2-dc55jvt.png/revision/latest?cb=20180427201052'
    },
    {
        id: 'diplodocus',
        name: 'Diplodocus',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/jurassicworld-evolution/images/b/b9/Diplodocus_JWE2_Profile.png/revision/latest?cb=20220603225354'
    },
    {
        id: 'apatosaurus',
        name: 'Apatosaurus',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/jurassicpark/images/4/48/Jurassic_world_fallen_kingdom_apatosaurus_by_sonichedgehog2-dc9e4bt.png/revision/latest?cb=20180427200403'
    },
    {
        id: 'brachytrachelopan',
        name: 'Brachytrachelopan',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/dino/images/8/88/4108293_orig.png/revision/latest?cb=20150912000658'
    },
    {
        id: 'stegosaurus',
        name: 'Stegosaurus',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '9m long, 4m tall',
        description: 'Known for the bony plates along its back and its spiked tail (thagomizer). It had a very small brain for its body size.',
        image:'https://static.wikia.nocookie.net/jurassicworld-evolution/images/1/1b/Stegosaurus_JWE2_Profile.png/revision/latest?cb=20220613214856'
    },
    {
        id: 'kentrosaurus',
        name: 'Kentrosaurus',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '9m long, 4m tall',
        description: 'Known for the bony plates along its back and its spiked tail (thagomizer). It had a very small brain for its body size.',
        image:'https://static.wikia.nocookie.net/jurassicpark/images/2/2c/Kentrosaurus_render.png/revision/latest/scale-to-width-down/1200?cb=20240531111723'
    },
    {
        id: 'pteranodon',
        name: 'Pteranodon',
        period: 'Late Cretaceous',
        diet: 'Piscivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://static.wikia.nocookie.net/jurassicpark/images/8/8d/2001_Pteranodon.png/revision/latest/scale-to-width/360?cb=20250427122953'
    },
     {
        id: 'dilophosaurus',
        name: 'Dilophosaurus',
        period: 'Late Cretaceous',
        diet: 'Piscivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://static.wikia.nocookie.net/jurassicpark/images/e/ef/Dilophosaurus_Render.png/revision/latest/scale-to-width/360?cb=20240818222202'
    },
     {
        id: 'coelophysis',
        name: 'Coelophysis',
        period: 'Late Cretaceous',
        diet: 'Piscivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://static.wikia.nocookie.net/jurassicworld-evolution/images/4/42/Coelophysis_JWE2_Profile.png/revision/latest?cb=20220602225325'
    },
 
 
     {
        id: 'styracosaurus',
        name: 'Styracosaurus',
        period: 'Late Cretaceous',
        diet: 'Piscivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://static.wikia.nocookie.net/jurassicworld-evolution/images/9/96/Styracosaurus_JWE2_Profile.png/revision/latest?cb=20220613222419'
    },
     
     {
        id: 'rhamphorhynchus ',
        name: 'Rhamphorhynchus',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/dino/images/a/a1/5925555_orig.png/revision/latest?cb=20150913191915'
    },
    {
        id: 'dimorphodon ',
        name: 'Dimorphodon',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/jurassicpark/images/1/17/Dimorphodonjw.png/revision/latest?cb=20150227001600'
    },
    {
        id: 'archaeopteryx  ',
        name: 'Archaeopteryx',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://ark.wiki.gg/images/thumb/Archaeopteryx_PaintRegion2_ASA.png/300px-Archaeopteryx_PaintRegion2_ASA.png?342807'
    },
    {
        id: 'metriorhynchus',
        name: 'Metriorhychus',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/jurassicpark/images/9/93/Metriorhynchus-render-10.png/revision/latest?cb=20250802154218'
    },{
        id: 'liopleurodon',
        name: 'Liopleurdon',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/vsbattles/images/a/af/Liopleurodon_RL.png/revision/latest?cb=20231223054828'
    },{
        id: 'dakosaurus ',
        name: 'Dakosaurs',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://cdn.sanity.io/images/r19ry25y/production/68b5f896f3849b20de7a0d5c5708449a35382ee3-1152x1152.png?w=1152&h=1152&dl=accurate-image-of-Dakosaurus-dinosaur&or=0&q=77&fit=crop&auto=format'
    },
     {
        id: 'kronosaurus',
        name: 'Kronosaurus',
        period: 'Late Cretaceous',
        diet: 'Piscivores',
        size: 'Wingsspan 23 feet,Height 6 feet,body length 25-33 feet',
        description: 'Pteranodon is characterized by its distinctive cranial crest, which projected from the back of its head. The size and shape of the crest varied between species and genders, with males typically having larger crests than females.They had long, toothless beaks adapted for catching fish. Despite their size, they had hollow bones.',
        image:'https://static.wikia.nocookie.net/jurassicworld-evolution/images/4/46/Kronosaurus_JWE2_Profile.png/revision/latest?cb=20230813014533'
    }
    // Add more dinosaurs here! Find images from Wikipedia Commons or similar open-source sites.
];
// 2. Get DOM Elements
const dinosaurListDiv = document.getElementById('dinosaurList');
const searchInput = document.getElementById('searchInput');
const noResultsDiv = document.getElementById('noResults');

const dinosaurModal = document.getElementById('dinosaurModal');
const closeButton = document.querySelector('.close-button');
const modalDinoName = document.getElementById('modalDinoName');
const modalDinoImage = document.getElementById('modalDinoImage');
const modalDinoPeriod = document.getElementById('modalDinoPeriod');
const modalDinoDiet = document.getElementById('modalDinoDiet');
const modalDinoSize = document.getElementById('modalDinoSize');
const modalDinoDescription = document.getElementById('modalDinoDescription');
const pronounceButton = document.getElementById('pronounceButton');

// Web Speech API for Text-to-Speech
const synth = window.speechSynthesis;
let voices = [];

// Function to populate available voices (important because voices load asynchronously)
function populateVoiceList() {
    voices = synth.getVoices().filter(voice => voice.lang.startsWith('en')); // Filter for English voices
}

// Event listener for when voices change (e.g., after the page loads)
if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = populateVoiceList;
}
populateVoiceList(); // Call once immediately in case voices are already loaded


// 3. Function to Display Dinosaurs
function displayDinosaurs(dinoArray) {
    dinosaurListDiv.innerHTML = ''; // Clear existing list
    if (dinoArray.length === 0) {
        noResultsDiv.style.display = 'block';
        return;
    } else {
        noResultsDiv.style.display = 'none';
    }

    dinoArray.forEach(dino => {
        const card = document.createElement('div');
        card.classList.add('dinosaur-card');
        card.setAttribute('data-id', dino.id); // Store ID for easy lookup

        card.innerHTML = `
            <img src="${dino.image}" alt="${dino.name}">
            <h3>${dino.name}</h3>
            <p><strong>Period:</strong> ${dino.period}</p>
            <p><strong>Diet:</strong> ${dino.diet}</p>
        `;

        // Add click event listener to each card
        card.addEventListener('click', () => openDinosaurModal(dino.id));
        dinosaurListDiv.appendChild(card);
    });
}

// 4. Function to Open Dinosaur Modal
function openDinosaurModal(dinoId) {
    const dino = dinosaurs.find(d => d.id === dinoId);
    if (dino) {
        modalDinoName.textContent = dino.name;
        modalDinoImage.src = dino.image;
        modalDinoImage.alt = dino.name;
        modalDinoPeriod.textContent = dino.period;
        modalDinoDiet.textContent = dino.diet;
        modalDinoSize.textContent = dino.size;
        modalDinoDescription.textContent = dino.description;

        // Clear previous event listener to prevent multiple calls
        pronounceButton.onclick = null;
        // Add event listener for pronunciation
        pronounceButton.onclick = () => speakText(dino.name);

        dinosaurModal.style.display = 'flex'; // Use flex to center
    }
}

// 5. Function to Close Modal
function closeDinosaurModal() {
    dinosaurModal.style.display = 'none';
    // Optional: Stop any ongoing speech when closing modal
    if (synth.speaking) {
        synth.cancel();
    }
}

// 6. Search/Filter Functionality


// 7. Text-to-Speech Function
function speakText(text) {
    if (synth.speaking) {
        synth.cancel(); // Stop current speech if any
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Optional: Choose a specific voice
    // You can iterate through 'voices' array to find a specific one
    // For example, to find a Google US English voice:
    const selectedVoice = voices.find(voice => voice.name.includes('Google US English') || voice.name.includes('Microsoft Zira'));
    if (selectedVoice) {
        utterance.voice = selectedVoice;
    } else if (voices.length > 0) {
        utterance.voice = voices[0]; // Fallback to first available voice
    }


    utterance.pitch = 1; // 0 to 2 (default is 1)
    utterance.rate = 1; // 0.1 to 10 (default is 1)
    utterance.volume = 1; // 0 to 1 (default is 1)

    synth.speak(utterance);
}


// Initial display of all dinosaurs when the page loads
displayDinosaurs(dinosaurs);

// Event listeners for modal close
closeButton.addEventListener('click', closeDinosaurModal);
window.addEventListener('click', (event) => {
    if (event.target === dinosaurModal) {
        closeDinosaurModal();
    }
});

// Optional: Add a simple welcome message on page load (with voice)
window.addEventListener('load', () => {
    setTimeout(() => { // Give a slight delay for voices to load
        speakText("Welcome to Jurassic park, your dinosaur encyclopedia!");
    }, 1000);
});