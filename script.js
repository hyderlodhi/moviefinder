var searchInput = document.getElementById('searchInput');
var searchButton = document.getElementById('search');
var foundBox = document.getElementById('moviesFound');
var movieContainer = document.getElementById('movie-container')

var movieList = [
    {
        title: "Spider-Man: No Way Home",
        disc: "Peter Parker faces the ultimate challenge as his secret identity is exposed to the world. Struggling with the pressures of fame, responsibility, and personal relationships, he seeks the help of Doctor Strange to reverse the revelation. However, meddling with the fabric of reality causes multiple villains from other dimensions to enter his world, forcing Spider-Man to confront foes he never imagined. Alongside his friends and allies, Peter must navigate moral dilemmas, personal sacrifice, and heart-pounding battles to restore balance and protect those he loves.",
        type: "Sci-Fi",
        ratings: 7.1,
        Director: "Sam Raimi",
        length: "127 Minutes",
        released: "Jun 30, 2004",
        poster: "https://m.media-amazon.com/images/I/710FiJX7EJL._AC_SL1200_.jpg"
    },
    {
        title: "Inception",
        disc: "Dom Cobb is a skilled thief who steals secrets by infiltrating the subconscious minds of his targets. Tasked with the seemingly impossible mission of planting an idea into a target's mind—a process known as inception—he assembles a team of specialists. As they navigate through layers of dream worlds, reality begins to blur, forcing Cobb to confront his own traumatic past and guilt over personal loss. The film explores themes of memory, reality, and the power of the human mind, combining breathtaking visuals with mind-bending action sequences.",
        type: "Sci-Fi",
        ratings: 8.8,
        Director: "Christopher Nolan",
        length: "148 Minutes",
        released: "Jul 16, 2010",
        poster: "https://image.tmdb.org/t/p/original/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg"
    },
    {
        title: "The Dark Knight",
        disc: "In Gotham City, Batman faces his greatest challenge yet when the psychopathic criminal mastermind known as the Joker emerges. As chaos spreads throughout the city, Batman must push himself beyond his limits to protect the people he cares about. Alongside allies like Commissioner Gordon and Harvey Dent, he struggles with moral dilemmas about justice, vengeance, and the thin line between heroism and vigilantism. The Joker's unpredictable tactics create an intense psychological battlefield, culminating in choices that will forever change Gotham and those who live within it.",
        type: "Action",
        ratings: 9.0,
        Director: "Christopher Nolan",
        length: "152 Minutes",
        released: "Jul 18, 2008",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgMtkGBfHb06Qfe-eI5WYVbzMZ18yHhdowsA&s"
    },
    {
        title: "Interstellar",
        disc: "As Earth faces environmental collapse, a team of astronauts is sent through a mysterious wormhole near Saturn in search of a new habitable planet for humanity. Cooper, a former pilot, joins the mission leaving his family behind, particularly his daughter Murph. They confront time dilation, unknown planets, and complex cosmic phenomena while grappling with questions about love, sacrifice, and the survival of the human race. The film combines emotional storytelling with stunning scientific concepts, exploring humanity’s place in the universe.",
        type: "Sci-Fi",
        ratings: 8.6,
        Director: "Christopher Nolan",
        length: "169 Minutes",
        released: "Nov 7, 2014",
        poster: "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_UF894,1000_QL80_.jpg"
    },
    {
        title: "Avengers: Endgame",
        disc: "Following the devastating events of Infinity War, the surviving Avengers are left in a world shattered by Thanos’ actions. Grappling with grief, guilt, and loss, they formulate a daring plan to travel through time to collect the Infinity Stones and reverse the damage. The film follows multiple storylines of heroism, redemption, and sacrifice, culminating in epic battles that test the limits of their abilities and relationships. Themes of teamwork, perseverance, and hope drive the narrative, making it an unforgettable chapter in the Marvel Cinematic Universe.",
        type: "Action",
        ratings: 8.4,
        Director: "Anthony & Joe Russo",
        length: "181 Minutes",
        released: "Apr 26, 2019",
        poster: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg"
    },
    {
        title: "Joker",
        disc: "Arthur Fleck, a struggling comedian and social outcast in Gotham City, is pushed to the edge by society's neglect and cruelty. As he descends into madness, he transforms into the infamous Joker, embracing chaos and rebellion against a world that rejected him. The film delves into mental illness, social inequality, and the fragility of human morality, portraying Arthur's transformation with haunting intensity. It explores the fine line between victimhood and villainy, leaving audiences questioning the nature of justice and societal responsibility.",
        type: "Thriller",
        ratings: 8.4,
        Director: "Todd Phillips",
        length: "122 Minutes",
        released: "Oct 4, 2019",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP7TzsGto_FJI2I9IibPV1GWd--ki-_NAAYQ&s"
    },
    {
        title: "The Matrix",
        disc: "Neo, a computer hacker, discovers that the reality he lives in is a simulation controlled by intelligent machines. Guided by Morpheus and Trinity, he learns about the human resistance and his role as 'The One.' As he trains and battles agents within the Matrix, Neo confronts profound questions about identity, free will, and reality itself. The film blends groundbreaking visual effects with philosophical themes, exploring the intersection of technology, consciousness, and the struggle for human freedom.",
        type: "Sci-Fi",
        ratings: 8.7,
        Director: "Lana & Lilly Wachowski",
        length: "136 Minutes",
        released: "Mar 31, 1999",
        poster: "https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg"
    },
    {
        title: "Titanic",
        disc: "On the ill-fated RMS Titanic, Jack and Rose come from different social backgrounds but fall deeply in love aboard the ship's maiden voyage. Their romance blossoms amid class tension and societal expectations, only to be tragically tested by the ship’s collision with an iceberg. The film explores themes of love, sacrifice, and human endurance, capturing the grandeur and peril of the Titanic disaster with emotional storytelling and visually stunning sequences.",
        type: "Romance",
        ratings: 7.9,
        Director: "James Cameron",
        length: "195 Minutes",
        released: "Dec 19, 1997",
        poster: "https://m.media-amazon.com/images/I/71rNJQ2g-EL._AC_SY679_.jpg"
    },
    {
        title: "John Wick",
        disc: "John Wick, a retired hitman mourning the loss of his beloved wife, is pulled back into the criminal underworld when gangsters steal his car and kill his dog. Seeking vengeance, he unleashes a relentless wave of action, facing assassins and criminal syndicates. The film explores themes of loyalty, honor, and retribution, with expertly choreographed fight sequences, high-octane action, and a stylish noir aesthetic that redefined modern action cinema.",
        type: "Action",
        ratings: 7.4,
        Director: "Chad Stahelski",
        length: "101 Minutes",
        released: "Oct 24, 2014",
        poster: "https://m.media-amazon.com/images/M/MV5BMjE2NDkxNTY2M15BMl5BanBnXkFtZTgwMDc2NzE0MTI@._V1_.jpg"
    },
    {
        title: "Doctor Strange",
        disc: "After a tragic car accident ruins his career as a surgeon, Stephen Strange discovers the hidden world of magic and alternate dimensions. Trained under the Ancient One, he learns to manipulate time and reality, mastering mystical arts to defend the Earth from dark forces. The film combines mind-bending visuals, intricate magic sequences, and a compelling hero’s journey, exploring themes of destiny, responsibility, and the power of knowledge.",
        type: "Fantasy",
        ratings: 7.5,
        Director: "Scott Derrickson",
        length: "115 Minutes",
        released: "Nov 4, 2016",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQqpo3-tsYsQlMkFrO0NYTENUxdfO-v77Odg&s"
    },
    {
        title: "Guardians of the Galaxy",
        disc: "A group of intergalactic criminals must work together to stop a fanatical warrior from taking control of the universe. Star-Lord, Gamora, Drax, Rocket, and Groot must learn to trust each other despite their differences, forming unlikely bonds while facing epic battles across space. The film blends humor, action, and heart, exploring themes of friendship, redemption, and heroism on a cosmic scale.",
        type: "Action/Sci-Fi",
        ratings: 8.0,
        Director: "James Gunn",
        length: "121 Minutes",
        released: "Aug 1, 2014",
        poster: "https://m.media-amazon.com/images/M/MV5BNWE5MGI3MDctMmU5Ni00YzI2LWEzMTQtZGIyZDA5MzQzNDBhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        title: "Black Panther",
        disc: "T'Challa returns home to Wakanda to take his place as king after his father's death. However, a powerful enemy emerges, threatening to destroy his nation and the world. With advanced technology, a rich culture, and the guidance of his allies, T'Challa must embrace his role as a leader and superhero. The film explores themes of identity, responsibility, and legacy, while delivering stunning visuals and epic action sequences.",
        type: "Action/Sci-Fi",
        ratings: 7.3,
        Director: "Ryan Coogler",
        length: "134 Minutes",
        released: "Feb 16, 2018",
        poster: "https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_.jpg"
    },
    {
        title: "The Lion King",
        disc: "Simba, a young lion prince, must embrace his destiny as the rightful king of the Pride Lands after the tragic death of his father. Guided by friends Timon and Pumbaa and the wise Rafiki, Simba confronts his past and overcomes fear and doubt. The film explores themes of responsibility, courage, and the circle of life, combining stunning animation, memorable music, and timeless storytelling.",
        type: "Animation/Adventure",
        ratings: 8.5,
        Director: "Roger Allers & Rob Minkoff",
        length: "88 Minutes",
        released: "Jun 24, 1994",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvPFAWwbpOqazasJ28SqDWXTEqk3fWtXD_yg&s"
    },
    {
        title: "Avatar",
        disc: "On the lush alien world of Pandora, paraplegic Marine Jake Sully replaces his deceased twin brother and joins the Avatar Program. As he immerses himself in the culture of the Na'vi, he is torn between following orders from the humans exploiting Pandora and protecting the indigenous population. The film explores themes of colonialism, environmentalism, and empathy, with groundbreaking visual effects and epic storytelling.",
        type: "Sci-Fi/Adventure",
        ratings: 7.8,
        Director: "James Cameron",
        length: "162 Minutes",
        released: "Dec 18, 2009",
        poster: "https://m.media-amazon.com/images/I/41kTVLeW1CL._AC_.jpg"
    },
    {
        title: "Frozen II",
        disc: "Queen Elsa, Princess Anna, Kristoff, and Olaf embark on a journey beyond Arendelle to discover the origin of Elsa’s magical powers. Facing mystical forests, elemental spirits, and ancient secrets, they uncover truths about their past and the future of their kingdom. The film emphasizes courage, self-discovery, and the bond between sisters, with spectacular animation and memorable music.",
        type: "Animation/Fantasy",
        ratings: 7.1,
        Director: "Chris Buck & Jennifer Lee",
        length: "103 Minutes",
        released: "Nov 22, 2019",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1i3UK2I7Pcicg_q2Gsg8fs6fj91h28t-7Jg&s"
    },
    {
        title: "Star Wars: The Force Awakens",
        disc: "Thirty years after the defeat of the Galactic Empire, a new threat arises in the form of the First Order. Rey, a scavenger from Jakku, discovers her own connection to the Force while teaming up with Finn, Poe, and Han Solo to find Luke Skywalker and restore hope to the galaxy. The film continues the saga with familiar faces and introduces new heroes and villains, exploring themes of legacy, hope, and self-discovery.",
        type: "Sci-Fi/Adventure",
        ratings: 7.8,
        Director: "J.J. Abrams",
        length: "138 Minutes",
        released: "Dec 18, 2015",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAjiBfGQYTY2cSs9Zvts4P9fOz_NBoWyi3vQ&s"
    },
    {
        title: "Wonder Woman",
        disc: "Diana, princess of the Amazons, leaves her island home to stop World War I after meeting American pilot Steve Trevor. She discovers her true powers, the importance of compassion, and her destiny as a hero. The film explores themes of bravery, self-discovery, and fighting for justice, blending action, mythology, and inspiring storytelling.",
        type: "Action/Fantasy",
        ratings: 7.4,
        Director: "Patty Jenkins",
        length: "141 Minutes",
        released: "Jun 2, 2017",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtiLEiSTDrvQ2r8XMjhp2n-Tvus2vpKWjLmA&s"
    },
    {
        title: "The Avengers",
        disc: "Earth faces an unprecedented threat from the alien warlord Loki, who seeks to conquer the planet with an army from another dimension. Nick Fury assembles a team of extraordinary individuals—the Avengers—to protect the world. The film follows the heroes’ interactions, conflicts, and teamwork as they learn to fight together. It explores themes of unity, responsibility, and sacrifice, offering action-packed sequences and iconic moments.",
        type: "Action/Sci-Fi",
        ratings: 8.0,
        Director: "Joss Whedon",
        length: "143 Minutes",
        released: "May 4, 2012",
        poster: "https://cdn.marvel.com/content/2x/avengersendgame_lob_crd_05_0.jpg"
    },
    {
        title: "Harry Potter and the Sorcerer's Stone",
        disc: "Young Harry Potter discovers on his eleventh birthday that he is a wizard and has been accepted into Hogwarts School of Witchcraft and Wizardry. Guided by mentors and friends, he begins his magical education while uncovering the truth about his past and the dark wizard who killed his parents. The film introduces a world of magic, friendship, courage, and adventure, setting the stage for Harry’s epic journey.",
        type: "Fantasy/Adventure",
        ratings: 7.6,
        Director: "Chris Columbus",
        length: "152 Minutes",
        released: "Nov 16, 2001",
        poster: "https://m.media-amazon.com/images/I/81YOuOGFCJL._AC_SY679_.jpg"
    },
    {
        title: "Pirates of the Caribbean: The Curse of the Black Pearl",
        disc: "Captain Jack Sparrow, a cunning pirate, teams up with blacksmith Will Turner to rescue Elizabeth Swann from cursed pirates who cannot die and are doomed to live as undead. The film combines adventure, humor, and supernatural elements, exploring themes of loyalty, greed, and freedom on the high seas. Jack’s charisma and wit drive the story as the heroes navigate treacherous waters and supernatural threats.",
        type: "Action/Adventure",
        ratings: 8.0,
        Director: "Gore Verbinski",
        length: "143 Minutes",
        released: "Jul 9, 2003",
        poster: "https://images.moviesanywhere.com/a43ec37d873aec77ab3b01c2da5224ee/d13512d9-ebeb-45a5-a4b7-25c3857b1af3.jpg"
    }
];

function RenderMovie(movie) {
    return `
     <div class="movie-card">
            <div class="img-box">
                <img src="${movie.poster}" alt="${movie.title}">
            </div>

            <div class="title">${movie.title}</div>
        </div>
    `;

}

for (var i = 0; i < movieList.length; i++) {
    movieContainer.innerHTML += RenderMovie(movieList[i])
}

searchButton.addEventListener('click', () => {
    var movieName = searchInput.value.trim();
    // console.log(movieName)
    var found = false;
    var index;

    for (var i = 0; i < movieList.length; i++) {
        if (movieName == movieList[i].title) {
            found = true;
            index = i
        }
    }
    if (found == true) {
        foundBox.innerHTML = `<div class="poster">
            <img src="${movieList[index].poster}" alt="" width="350">
        </div>
        <div class="aboutMovie">
            <div class="first">
                <h2>${movieList[index].title}</h2>
                <h2>Hollywood</h2>
            </div>
            <div class="mid">
                <h4>Directed by: ${movieList[index].Director}</h4>
                <div>
                    <p>${movieList[index].disc}</p>
                </div>
                <div class="info">
                    <div>
                        <p><strong>Genre:</strong> ${movieList[index].type}</p>
                        <p><strong>Rating:</strong> ⭐ ${movieList[index].ratings}</p>
                        <p><strong>Director:</strong> ${movieList[index].Director}</p>
                    </div>
                    <div>
                        <p><strong>Length:</strong> ${movieList[index].length}</p>
                        <p><strong>Released:</strong> ${movieList[index].released}</p>
                    </div>
                </div>
            </div>
        </div>`
    }
    else {
        foundBox.innerHTML = ` <div class="no-results">
            No search for "<span id="searchTerm">${movieName}</span>" found
        </div>`
    }
})