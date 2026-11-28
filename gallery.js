const gallery = document.getElementById("gallery");
const tools = document.getElementById("gallery-tools");

const search = document.createElement("input");
search.type = "text";
search.placeholder = "Search for an animal...";
tools.appendChild(search);

const cards = document.querySelectorAll(".card");

const categories = ["All","Reptiles","Marine mammals","Birds","Mammals","Fish","Crustaceans"];

let selectedCategory = "All";

const idMap = {
    "green-turtle": "green-sea-turtle",
    "olive-ridley": "olive-ridley-turtle",
    "dolphin": "humpback-dolphin",
    "porpoise": "finless-porpoise",
    "flamingo": "greater-flamingo",
    "otter": "smooth-coated-otter",
    "fishing-cat": "fishing-cat",
    "mudskipper": "mudskipper",
    "crab": "fiddler-crab"
};

function filterCards()
{
    const value = search.value.toLowerCase();

    cards.forEach(function(card)
    {
        const animalName = card.querySelector("h3").textContent.toLowerCase();
        const matchesSearch = animalName.includes(value);
        const matchesCategory = selectedCategory === "All" || card.dataset.category === selectedCategory;

        if(matchesSearch && matchesCategory)
        {
            card.style.display = "block";
        }
        else
        {
            card.style.display = "none";
        }
    });
}

search.addEventListener("input",filterCards);

categories.forEach(function(category)
{
    const button = document.createElement("button");
    button.textContent = category;
    button.classList.add("chip");
    button.type = "button";

    if(category === "All")
    {
        button.classList.add("on");
    }

    tools.appendChild(button);

    button.addEventListener("click",function()
    {
        selectedCategory = category;

        tools.querySelectorAll(".chip").forEach(function(chip)
        {
            chip.classList.remove("on");
        });

        button.classList.add("on");

        filterCards();
    });
});

const modal = document.createElement("div");
modal.classList.add("modal");
modal.style.display = "none";

const modalBox = document.createElement("div");
modalBox.classList.add("modal-box");

const closeButton = document.createElement("button");
closeButton.textContent = "close";
closeButton.classList.add("close");
closeButton.type = "button";

const modalContent = document.createElement("div");

let currentAudio = null;

function stopAnimalSound()
{
    if(currentAudio)
    {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
}

modalBox.appendChild(closeButton);
modalBox.appendChild(modalContent);
modal.appendChild(modalBox);
document.body.appendChild(modal);

function showAnimal(id)
{
    const animal = SPECIES_DATA.find(function(species)
    {
        return species.id === id;
    });

    if(!animal)
    {
        return;
    }

    stopAnimalSound();
    modalContent.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = animal.name;
    modalContent.appendChild(heading);

    const image = document.createElement("img");
    image.src = animal.image;
    image.alt = animal.alt;
    image.style.maxWidth = "100%";
    modalContent.appendChild(image);

    const details = [
        ["Scientific Name",animal.scientificName],
        ["Category",animal.category],
        ["Conservation Status",animal.status],
        ["Habitat",animal.habitat],
        ["Diet",animal.diet],
        ["Location",animal.spotLocation],
        ["Description",animal.description]
    ];

    details.forEach(function(detail)
    {
        const paragraph = document.createElement("p");
        paragraph.textContent = detail[0] + ": " + detail[1];
        modalContent.appendChild(paragraph);
    });

    const factsHeading = document.createElement("h3");
    factsHeading.textContent = "Fun Facts";
    modalContent.appendChild(factsHeading);

    const factsList = document.createElement("ul");

    animal.funFacts.forEach(function(fact)
    {
        const item = document.createElement("li");
        item.textContent = fact;
        factsList.appendChild(item);
    });

    modalContent.appendChild(factsList);

    const soundHeading = document.createElement("h3");
    soundHeading.textContent = "🔊 Animal Sound";
    modalContent.appendChild(soundHeading);

    const audioButton = document.createElement("button");
    audioButton.type = "button";

    if(animal.audio)
    {
        audioButton.textContent = "▶ Play Sound";

        const audio = new Audio(animal.audio);
        audio.preload = "auto";
        currentAudio = audio;

        audio.addEventListener("error", function()
        {
            audioButton.textContent = "Unable to Play Sound";
            audioButton.disabled = true;
        });

        audioButton.addEventListener("click",function()
        {
            if(audio.paused)
            {
                const playPromise = audio.play();

                if(playPromise !== undefined)
                {
                    playPromise.then(function()
                    {
                        audioButton.textContent = "⏸ Pause Sound";
                    }).catch(function()
                    {
                        audioButton.textContent = "Unable to Play Sound";
                    });
                }
            }
            else
            {
                audio.pause();
                audioButton.textContent = "▶ Play Sound";
            }
        });

        audio.addEventListener("ended",function()
        {
            audioButton.textContent = "▶ Play Sound";
        });
    }
    else
    {
        audioButton.textContent = "🔇 No Sound Available";
        audioButton.disabled = true;
    }

    modalContent.appendChild(audioButton);

    modal.style.display = "flex";
}

cards.forEach(function(card)
{
    card.addEventListener("click",function()
    {
        const cardId = card.dataset.id;
        const animalId = idMap[cardId] || cardId;

        showAnimal(animalId);
    });
});

closeButton.addEventListener("click",function()
{
    stopAnimalSound();
    modal.style.display = "none";
});

modal.addEventListener("click",function(event)
{
    if(event.target === modal)
    {
        stopAnimalSound();
        modal.style.display = "none";
    }
});
window.addEventListener("keydown",function(event)
{
    if(event.key === "Escape" || event.key === "Esc")
    {
        event.preventDefault();
        stopAnimalSound();
        modal.style.display = "none";
    }
},true);