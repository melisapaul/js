const users=[
   {
    name: "amisha rathore",
    pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488dc002.jpg",
    bio: "silent chaos in a loud world 🌌 | not for everyone",
  },
  {
    name: "kiara mehta",
    pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
    bio: "main character energy 🎬 | coffee > everything ☕",
  },
  {
    name: "isha oberoi",
    pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
    bio: "walking through dreams in doc martens ☁️🌙 | late night thinker",
  },
  {
    name: "Ojin Oklawa",
    pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "too glam to give a damn ✨ | free soul",
  }
]
function showUsers(arr) {
  const container = document.getElementById("cards-container");
  container.innerHTML = ""; // Clear old cards

  arr.forEach(function(user) {
    // Outer card
    const card = document.createElement("div");
    card.classList.add("card");

    // Profile image
    const img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("pic");

    // Blurred layer
    const blurredLayer = document.createElement("div");
    blurredLayer.classList.add("blurred-layer");

    // Content div (name + bio)
    const content = document.createElement("div");
    content.classList.add("content");

    const name = document.createElement("h3");
    name.innerText = user.name;

    const bio = document.createElement("p");
    bio.innerText = user.bio;

    // Append name + bio into content
    content.appendChild(name);
    content.appendChild(bio);

    // Append elements into card
    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    // Add card to container
    container.appendChild(card);
  });
}

// Call it
showUsers(users);
let inp = document.querySelector(".search");
inp.addEventListener("input", function() {
  let newUsers = users.filter((user) => {
    return user.name.toLowerCase().startsWith(inp.value.toLowerCase());
  });
  showUsers(newUsers);
});


