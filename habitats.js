const habitats = [
    {
        name: "Mangrove Forests",
        description: "Mangrove forests are coastal ecosystems with salt-tolerant trees. They provide shelter and breeding areas for many marine animals and help protect coastlines.",
        animals: "Fishing Cat, Smooth-coated Otter Mudskipper, Fiddler Crab"
    },
    {
        name: "Sandy Beaches",
        description: "Sandy beaches are important coastal environments. Some sea turtles visit these beaches to lay their eggs, making them important nesting grounds.",
        animals: "Green Sea Turtle, Olive Ridley Turtle, Fiddler Crab"
    },
    {
        name: "Coastal Waters",
        description: "The coastal waters around Karachi support a variety of marine life. These waters provide food and living spaces for many animals.",
        animals: "Dolphins, Porpoises, Sea Turtles"
    }
];

const tabs = document.getElementById("habitat-tabs");
const panel = document.getElementById("habitat-panel");

function showHabitat(index)
{
    const habitat = habitats[index];

    panel.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = habitat.name;
    panel.appendChild(heading);

    const description = document.createElement("p");
    description.textContent = habitat.description;
    panel.appendChild(description);

    const animals = document.createElement("p");
    animals.textContent = "Animals: " + habitat.animals;
    panel.appendChild(animals);
}

habitats.forEach(function(habitat,index)
{
    const button = document.createElement("button");
    button.textContent = habitat.name;
    button.classList.add("chip");

    button.addEventListener("click",function()
    {
        document.querySelectorAll("#habitat-tabs button").forEach(function(tab)
        {
            tab.classList.remove("on");
        });

        button.classList.add("on");
        showHabitat(index);
    });

    tabs.appendChild(button);
});

showHabitat(0);
tabs.querySelector("button").classList.add("on");
