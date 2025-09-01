// 1.Dinosaur Data (You can expand this significantly! )
const dinosaurs = [
    {
        id: 'trex',
        name: 'Tyrannosaurus Rex',
        period: 'Late Cretaceous',
        diet: 'Carnivore',
        size: '12m long, 6m tall',
        description: 'One of the largest known land predators, famous for its powerful bite and small arms. Its name means "tyrant lizard king".',
        image: 'https://qph.cf2.quoracdn.net/main-qimg-985575a75c9a8c3322d04a7af6272200-lq'
        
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
        id: 'stegosaurus',
        name: 'Stegosaurus',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '9m long, 4m tall',
        description: 'Known for the bony plates along its back and its spiked tail (thagomizer). It had a very small brain for its body size.',
        image: 'https://media.istockphoto.com/id/155018748/photo/stegosaurus-dinosaur-with-clipping-path.jpg?s=612x612&w=0&k=20&c=OGS-zJefkbPp4Q-0mQLn72rHuYWxtwjH7eY6Senpiyc='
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
        id: 'brachiosaurus',
        name: 'Brachiosaurus',
        period: 'Late Jurassic',
        diet: 'Herbivore',
        size: '26m long, 16m tall',
        description: 'One of the tallest and largest dinosaurs, known for its very long neck and forelimbs that were longer than its hindlimbs.',
        image: 'https://static.wikia.nocookie.net/jurassicpark/images/5/51/Jurassic_world_brachiosaurus_updated_by_sonichedgehog2-dc55jvt.png/revision/latest?cb=20180427201052'
    },
    {
        id: 'allosaurus',
        name: 'Allosaurus',
        period: 'Late Jurassic',
        diet: 'Carnivore',
        size: '8.5m long, 3m tall',
        description: 'A large, carnivorous theropod dinosaur, the top predator in North America during the Late Jurassic period.',
        image: 'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/600cf92c-ca54-4525-af77-d73d33c4bc0f/dfidc1k-d9e62e73-fa97-42ca-b307-4533ce272ac0.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzYwMGNmOTJjLWNhNTQtNDUyNS1hZjc3LWQ3M2QzM2M0YmMwZlwvZGZpZGMxay1kOWU2MmU3My1mYTk3LTQyY2EtYjMwNy00NTMzY2UyNzJhYzAuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.wCQYvaAtlFNyzCCqcQUgbg0EJboPRpxVBFo0parlydw'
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
searchInput.addEventListener('keyup', (event) => {
    const searchTerm = event.target.value.toLowerCase();
    const filteredDinosaurs = dinosaurs.filter(dino =>
        dino.name.toLowerCase().includes(searchTerm) ||
        dino.period.toLowerCase().includes(searchTerm) ||
        dino.diet.toLowerCase().includes(searchTerm) ||
        dino.description.toLowerCase().includes(searchTerm)
    );
    displayDinosaurs(filteredDinosaurs);
});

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
        speakText("Welcome to Jurassic , your dinosaur encyclopedia!");
    }, 1000);
});