// Movie Night Planner - local movie database and all page interactions.

// The database contains 105 movies.
const movies = [
  // Action
  { title: "Mad Max: Fury Road", year: 2015, genre: "Action", description: "A survivor joins a rebel warrior in a high-speed escape across a ruined wasteland." },
  { title: "The Dark Knight", year: 2008, genre: "Action", rating: 9.1, description: "Batman faces a criminal mastermind who pushes Gotham toward chaos." },
  { title: "The Batman", year: 2022, genre: "Action", description: "A young Batman follows a trail of clues through Gotham's corrupt underworld." },
  { title: "Batman Begins", year: 2005, genre: "Action", description: "Bruce Wayne becomes Batman and confronts a threat to his home city." },
  { title: "John Wick", year: 2014, genre: "Action", description: "A retired assassin returns to the criminal world after a personal loss." },
  { title: "Die Hard", year: 1988, genre: "Action", description: "A lone police officer battles terrorists inside a Los Angeles skyscraper." },
  { title: "Gladiator", year: 2000, genre: "Action", rating: 8.5, description: "A betrayed Roman general seeks justice in the arena." },
  { title: "Mission: Impossible - Fallout", year: 2018, genre: "Action", description: "An IMF agent races to stop a catastrophic attack after a mission fails." },
  { title: "Top Gun: Maverick", year: 2022, genre: "Action", description: "A veteran pilot trains a new group of elite aviators for a dangerous assignment." },
  { title: "The Bourne Identity", year: 2002, genre: "Action", description: "An amnesiac discovers he has extraordinary skills and a mysterious past." },
  { title: "Casino Royale", year: 2006, genre: "Action", description: "A newly appointed secret agent confronts a powerful financier in a high-stakes game." },
  { title: "Black Panther", year: 2018, genre: "Action", description: "A new king protects his advanced nation from a challenger with a dangerous plan." },
  { title: "Edge of Tomorrow", year: 2014, genre: "Action", description: "A soldier relives the same battle while fighting an alien invasion." },

  // Adventure
  { title: "The Lord of the Rings: The Fellowship of the Ring", year: 2001, genre: "Adventure", rating: 8.9, description: "A young hobbit begins a dangerous quest to destroy a powerful ring." },
  { title: "Indiana Jones and the Raiders of the Lost Ark", year: 1981, genre: "Adventure", description: "An archaeologist races against enemies to locate a legendary artifact." },
  { title: "Jurassic Park", year: 1993, genre: "Adventure", description: "Visitors discover that a remote park's dinosaurs are far from safe." },
  { title: "The Princess Bride", year: 1987, genre: "Adventure", description: "A hero journeys through danger to rescue the woman he loves." },
  { title: "Pirates of the Caribbean: The Curse of the Black Pearl", year: 2003, genre: "Adventure", description: "A blacksmith and a pirate join forces to rescue a kidnapped governor's daughter." },
  { title: "Jumanji", year: 1995, genre: "Adventure", description: "A mysterious board game brings jungle dangers into the real world." },
  { title: "The Mummy", year: 1999, genre: "Adventure", description: "Explorers accidentally awaken an ancient curse in an Egyptian city." },
  { title: "National Treasure", year: 2004, genre: "Adventure", description: "A historian follows clues hidden in American landmarks to find treasure." },
  { title: "The Jungle Book", year: 2016, genre: "Adventure", description: "A young boy raised by wolves sets out to discover where he belongs." },
  { title: "Cast Away", year: 2000, genre: "Adventure", description: "A stranded traveler must survive alone on a deserted island." },
  { title: "The Revenant", year: 2015, genre: "Adventure", description: "A wounded frontier explorer survives harsh wilderness to seek justice." },
  { title: "Around the World in 80 Days", year: 1956, genre: "Adventure", description: "An eccentric traveler attempts a daring global journey." },
  { title: "King Kong", year: 2005, genre: "Adventure", description: "A film crew encounters a giant ape on a remote island." },

  // Comedy
  { title: "Groundhog Day", year: 1993, genre: "Comedy", description: "A cynical weatherman repeatedly lives the same day until he changes." },
  { title: "The Grand Budapest Hotel", year: 2014, genre: "Comedy", description: "A devoted concierge and his young friend become involved in a wild mystery." },
  { title: "Crazy Rich Asians", year: 2018, genre: "Comedy", description: "A woman discovers her boyfriend's family is one of the wealthiest in Singapore." },
  { title: "Knives Out", year: 2019, genre: "Comedy", description: "A detective investigates the strange death of a wealthy novelist." },
  { title: "Ferris Bueller's Day Off", year: 1986, genre: "Comedy", description: "A clever teen skips school for one unforgettable adventure in Chicago." },
  { title: "School of Rock", year: 2003, genre: "Comedy", description: "A failed musician poses as a teacher and inspires his students through rock music." },
  { title: "The Hangover", year: 2009, genre: "Comedy", description: "Friends retrace a chaotic night in Las Vegas before a wedding." },
  { title: "Mean Girls", year: 2004, genre: "Comedy", description: "A new student navigates the complicated social world of high school." },
  { title: "Night at the Museum", year: 2006, genre: "Comedy", description: "Museum exhibits spring to life when a new guard begins his shift." },
  { title: "Paddington 2", year: 2017, genre: "Comedy", description: "A polite bear investigates a theft while trying to buy a special gift." },
  { title: "The Intern", year: 2015, genre: "Comedy", description: "A retired executive becomes a valuable intern at a growing startup." },
  { title: "Clueless", year: 1995, genre: "Comedy", description: "A fashionable high school student attempts to organize everyone else's life." },
  { title: "Superbad", year: 2007, genre: "Comedy", description: "Two high school friends navigate an outrageous night before graduation." },

  // Sci-Fi
  { title: "Interstellar", year: 2014, genre: "Sci-Fi", rating: 8.7, description: "A team of explorers travels through a wormhole in space..." },
  { title: "Blade Runner 2049", year: 2017, genre: "Sci-Fi", description: "A young officer uncovers a secret that could reshape society." },
  { title: "The Matrix", year: 1999, genre: "Sci-Fi", rating: 8.7, description: "A hacker learns that reality is a simulation controlled by machines." },
  { title: "Arrival", year: 2016, genre: "Sci-Fi", description: "A linguist tries to communicate with visitors from another world." },
  { title: "Dune", year: 2021, genre: "Sci-Fi", rating: 8.0, description: "A young heir travels to a dangerous desert planet with immense resources." },
  { title: "Ex Machina", year: 2014, genre: "Sci-Fi", description: "A programmer evaluates a highly advanced artificial intelligence." },
  { title: "Star Wars: A New Hope", year: 1977, genre: "Sci-Fi", description: "A farm boy joins a rebellion against a powerful galactic empire." },
  { title: "Back to the Future", year: 1985, genre: "Sci-Fi", description: "A teen travels to the past in a time machine built from a sports car." },
  { title: "E.T. the Extra-Terrestrial", year: 1982, genre: "Sci-Fi", description: "A lonely child helps a friendly alien find a way home." },
  { title: "Inception", year: 2010, genre: "Sci-Fi", rating: 8.8, description: "A skilled thief enters dreams to plant an idea in a target's mind." },
  { title: "District 9", year: 2009, genre: "Sci-Fi", description: "An official encounters an alien community living in poor conditions." },
  { title: "Alien", year: 1979, genre: "Sci-Fi", description: "A spaceship crew faces a deadly organism after answering a distress signal." },
  { title: "Ready Player One", year: 2018, genre: "Sci-Fi", description: "Players compete in a virtual world for an immense fortune and control." },

  // Drama
  { title: "The Shawshank Redemption", year: 1994, genre: "Drama", rating: 9.3, description: "Two prisoners build a lasting friendship while holding onto hope." },
  { title: "Forrest Gump", year: 1994, genre: "Drama", rating: 8.8, description: "A kind-hearted man experiences decades of major American history." },
  { title: "The Pursuit of Happyness", year: 2006, genre: "Drama", description: "A struggling father works to create a better life for his son." },
  { title: "Good Will Hunting", year: 1997, genre: "Drama", description: "A gifted young janitor confronts his past with help from a therapist." },
  { title: "A Beautiful Mind", year: 2001, genre: "Drama", description: "A brilliant mathematician struggles with illness while changing his field." },
  { title: "Hidden Figures", year: 2016, genre: "Drama", description: "Three Black mathematicians help NASA achieve a historic space mission." },
  { title: "The Green Mile", year: 1999, genre: "Drama", description: "A prison guard encounters a death-row inmate with an unusual gift." },
  { title: "The Social Network", year: 2010, genre: "Drama", description: "A young programmer creates a social platform and faces major conflict." },
  { title: "Whiplash", year: 2014, genre: "Drama", rating: 8.5, description: "An ambitious drummer pushes himself under an intense instructor." },
  { title: "Moonlight", year: 2016, genre: "Drama", description: "A young man grows up while searching for identity and belonging." },
  { title: "Little Women", year: 2019, genre: "Drama", description: "Four sisters grow up, pursue dreams, and support one another." },
  { title: "The King's Speech", year: 2010, genre: "Drama", description: "A hesitant king works with a speech therapist before leading his country." },
  { title: "The Blind Side", year: 2009, genre: "Drama", description: "A caring family helps a talented student pursue his potential." },
  { title: "Oppenheimer", year: 2023, genre: "Drama", rating: 8.2, description: "A physicist leads the team that develops the first atomic bomb." },

  // Thriller
  { title: "Se7en", year: 1995, genre: "Thriller", rating: 8.6, description: "Two detectives hunt a killer who uses the seven deadly sins as clues." },
  { title: "Gone Girl", year: 2014, genre: "Thriller", description: "A man's life unravels when his wife disappears under suspicious circumstances." },
  { title: "Prisoners", year: 2013, genre: "Thriller", description: "A father takes desperate action when his daughter disappears." },
  { title: "The Silence of the Lambs", year: 1991, genre: "Thriller", rating: 8.6, description: "An FBI trainee seeks help from a brilliant imprisoned killer." },
  { title: "Shutter Island", year: 2010, genre: "Thriller", description: "A marshal investigates a disappearance at a remote psychiatric hospital." },
  { title: "Zodiac", year: 2007, genre: "Thriller", description: "A cartoonist becomes obsessed with identifying a notorious serial killer." },
  { title: "The Prestige", year: 2006, genre: "Thriller", description: "Two rival magicians compete through increasingly dangerous illusions." },
  { title: "No Country for Old Men", year: 2007, genre: "Thriller", description: "A hunter's discovery sets off a violent pursuit across the desert." },
  { title: "Mystic River", year: 2003, genre: "Thriller", description: "Childhood friends reunite amid a murder investigation in their neighborhood." },
  { title: "The Girl with the Dragon Tattoo", year: 2011, genre: "Thriller", description: "A journalist and a hacker investigate a decades-old disappearance." },
  { title: "Nightcrawler", year: 2014, genre: "Thriller", description: "A desperate man enters the dangerous world of crime journalism." },
  { title: "Collateral", year: 2004, genre: "Thriller", description: "A taxi driver becomes an unwilling passenger on a killer's night of work." },
  { title: "Enemy", year: 2013, genre: "Thriller", description: "A professor discovers a man who is his exact double." },

  // Horror
  { title: "The Exorcist", year: 1973, genre: "Horror", description: "A mother seeks help when her daughter displays terrifying behavior." },
  { title: "Get Out", year: 2017, genre: "Horror", description: "A young man uncovers disturbing secrets during a visit to his girlfriend's family." },
  { title: "A Quiet Place", year: 2018, genre: "Horror", description: "A family survives in silence while hiding from creatures with sensitive hearing." },
  { title: "The Shining", year: 1980, genre: "Horror", description: "A caretaker and his family face a sinister presence in a secluded hotel." },
  { title: "Hereditary", year: 2018, genre: "Horror", description: "A grieving family discovers frightening secrets about their ancestry." },
  { title: "The Conjuring", year: 2013, genre: "Horror", description: "Investigators help a family threatened by a supernatural presence." },
  { title: "It", year: 2017, genre: "Horror", description: "Young friends confront a terrifying entity that preys on their fears." },
  { title: "Halloween", year: 1978, genre: "Horror", description: "A masked killer returns to his hometown on Halloween night." },
  { title: "The Babadook", year: 2014, genre: "Horror", description: "A mother and son confront a sinister storybook creature." },
  { title: "Scream", year: 1996, genre: "Horror", description: "Teenagers become targets of a killer inspired by horror movies." },
  { title: "The Invisible Man", year: 2020, genre: "Horror", description: "A woman believes her abusive partner has found a way to haunt her." },
  { title: "Midsommar", year: 2019, genre: "Horror", description: "A grieving woman joins friends at a disturbing Swedish festival." },
  { title: "Paranormal Activity", year: 2007, genre: "Horror", description: "A couple records unexplained events inside their home." },

  // Animation
  { title: "Spider-Man: Into the Spider-Verse", year: 2018, genre: "Animation", description: "A teen Spider-Man joins heroes from alternate dimensions." },
  { title: "Toy Story", year: 1995, genre: "Animation", description: "A cowboy toy struggles with the arrival of a new favorite." },
  { title: "Finding Nemo", year: 2003, genre: "Animation", description: "A cautious clownfish crosses the ocean to find his lost son." },
  { title: "The Lion King", year: 1994, genre: "Animation", description: "A young lion prince must reclaim his place as king." },
  { title: "Spirited Away", year: 2001, genre: "Animation", rating: 8.6, description: "A girl enters a magical world and searches for a way to save her parents." },
  { title: "Wall-E", year: 2008, genre: "Animation", description: "A lonely robot discovers love while cleaning an abandoned Earth." },
  { title: "Up", year: 2009, genre: "Animation", description: "An elderly widower and a young scout travel by floating house." },
  { title: "Frozen", year: 2013, genre: "Animation", description: "Two sisters face a magical winter that threatens their kingdom." },
  { title: "The Incredibles", year: 2004, genre: "Animation", description: "A family of superheroes returns to action against a dangerous villain." },
  { title: "Kubo and the Two Strings", year: 2016, genre: "Animation", description: "A young storyteller begins a magical quest to uncover his family's past." },
  { title: "Coraline", year: 2009, genre: "Animation", description: "A curious girl discovers a hidden world that is not what it seems." },
  { title: "Big Hero 6", year: 2014, genre: "Animation", description: "A young inventor and a gentle robot form a team of heroes." },
  { title: "The Iron Giant", year: 1999, genre: "Animation", description: "A boy befriends a giant robot during the Cold War." }
];

// Create a safe IMDb search URL for each title.
function imdbUrl(title) {
  return `https://www.imdb.com/find/?q=${encodeURIComponent(title)}&s=tt`;
}

// Shared navigation and theme behavior used on every page.
function initializeSharedFeatures() {
  const savedTheme = localStorage.getItem("movieNightTheme");
  if (savedTheme === "light") $("body").addClass("light-mode");
  updateThemeButton();

  $(".theme-toggle").on("click", function () {
    $("body").toggleClass("light-mode");
    localStorage.setItem("movieNightTheme", $("body").hasClass("light-mode") ? "light" : "dark");
    updateThemeButton();
  });

  $(".menu-toggle").on("click", function () {
    const open = $(".nav-links").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", open).text(open ? "×" : "☰");
  });

  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
    $(".menu-toggle").attr("aria-expanded", "false").text("☰");
  });
}

function updateThemeButton() {
  const isLight = $("body").hasClass("light-mode");
  $(".theme-toggle").text(isLight ? "☀" : "☾").attr("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
}

// Select a random movie for the homepage feature without changing the database.
function initializeFeaturedMovie() {
  const $featured = $("#featured-title");
  if (!$featured.length) return;

  const featuredMovie = movies[Math.floor(Math.random() * movies.length)];
  $featured.html(`${featuredMovie.title} <span>(${featuredMovie.year})</span>`);
  $("#featured-description").text(`"${featuredMovie.description}"`);
  $("#featured-link").attr("href", imdbUrl(featuredMovie.title));

  const topMovies = movies
    .filter(movie => typeof movie.rating === "number")
    .sort((a, b) => b.rating - a.rating || a.title.localeCompare(b.title))
    .slice(0, 10);

  $("#top-ten-list").html(topMovies.map((movie, index) => `
    <li>
      <span class="rank-number">${index + 1}</span>
      <div><a href="${imdbUrl(movie.title)}" target="_blank" rel="noopener noreferrer">${movie.title}</a><small>${movie.year} • ${movie.genre}</small></div>
      <strong class="rank-rating">★ ${movie.rating.toFixed(1)}</strong>
    </li>
  `).join(""));
}

// Build movie cards and animate the dynamic results.
function initializeExplorer() {
  const $results = $("#movie-results");
  if (!$results.length) return;

  const $search = $("#movie-search");
  const $filter = $("#genre-filter");
  const params = new URLSearchParams(window.location.search);
  const requestedGenre = params.get("genre");
  if (requestedGenre && $filter.find(`option[value="${requestedGenre}"]`).length) {
    $filter.val(requestedGenre);
  }

  function renderMovies(highlightTitle = null) {
    const query = $search.val().trim().toLowerCase();
    const genre = $filter.val();
    const filtered = movies.filter(movie =>
      (genre === "All" || movie.genre === genre) &&
      movie.title.toLowerCase().includes(query)
    );

    const html = filtered.map(movie => `
      <article class="movie-card" data-title="${movie.title}">
        <div class="movie-card-top"><span class="movie-genre">${movie.genre}</span><span class="movie-year">${movie.year}</span></div>
        <h2 class="movie-title"><a href="${imdbUrl(movie.title)}" target="_blank" rel="noopener noreferrer">${movie.title}</a></h2>
        <p class="movie-description">${movie.description}</p>
        <div class="movie-card-footer">
          <button class="more-info" type="button" aria-expanded="false">More Info +</button>
          <a class="imdb-link" href="${imdbUrl(movie.title)}" target="_blank" rel="noopener noreferrer">View on IMDb ↗</a>
        </div>
        <p class="movie-extra">Released in ${movie.year} • Genre: ${movie.genre}. Use the IMDb link for cast, ratings, trailers, and availability.</p>
      </article>
    `).join("");

    $results.stop(true, true).fadeOut(120, function () {
      $results.html(html).fadeIn(180);
      $("#no-results").toggle(filtered.length === 0);
      $("#result-count").text(`Showing ${filtered.length} of ${movies.length} movies`);
      bindMovieExpansion();
      if (highlightTitle) highlightMovie(highlightTitle);
    });
  }

  function highlightMovie(title) {
    const $card = $results.find(`.movie-card[data-title="${title}"]`);
    if (!$card.length) return;

    $card.addClass("random-highlight").attr("aria-label", `${title} was randomly selected`);
    $card[0].scrollIntoView({ behavior: "smooth", block: "center" });
    $card.stop(true, true).animate({ opacity: 0.45 }, 180).animate({ opacity: 1 }, 180).animate({ opacity: 0.45 }, 180).animate({ opacity: 1 }, 180);
  }

  function bindMovieExpansion() {
    $(".more-info").off("click").on("click", function () {
      const $button = $(this);
      const $extra = $button.closest(".movie-card").find(".movie-extra");
      const expanded = $button.attr("aria-expanded") === "true";
      $extra.slideToggle(220);
      $button.attr("aria-expanded", !expanded).text(expanded ? "More Info +" : "Less Info −");
    });
  }

  $search.on("input", renderMovies);
  $filter.on("change", renderMovies);
  $("#clear-filter").on("click", function () {
    $search.val("");
    $filter.val("All");
    renderMovies();
    $search.trigger("focus");
  });

  $("#random-movie").on("click", function () {
    const selectedMovie = movies[Math.floor(Math.random() * movies.length)];
    $search.val("");
    $filter.val("All");
    $("#random-status").text(`Your pick: ${selectedMovie.title} (${selectedMovie.year})`);
    renderMovies(selectedMovie.title);
  });

  renderMovies();
}

// FAQ accordion uses jQuery slideToggle as requested.
function initializeFaq() {
  $(".faq-question").on("click", function () {
    const $button = $(this);
    const $answer = $button.next(".faq-answer");
    $answer.slideToggle(240);
    $button.toggleClass("open");
  });
}

// Five-question personality quiz with a score-based result.
function initializeQuiz() {
  const $form = $("#genre-quiz");
  if (!$form.length) return;

  const descriptions = {
    Action: "You are bold, energetic, and ready for a challenge. Action movies offer the fast-paced excitement that matches your spirit.",
    Comedy: "You bring optimism and humor wherever you go. Comedy is your perfect genre for laughter, lighthearted fun, and memorable characters.",
    "Sci-Fi": "You are imaginative and curious about what comes next. Sci-Fi stories will take you to future worlds filled with big ideas.",
    Drama: "You are thoughtful, empathetic, and drawn to meaningful stories. Drama offers powerful characters and emotional depth.",
    Horror: "You enjoy mystery, suspense, and stepping outside your comfort zone. Horror movies deliver the thrilling unknown you seek.",
    Adventure: "You are curious, brave, and always ready to explore. Adventure films will take you on an unforgettable journey."
  };
  let currentQuestion = 1;
  const totalQuestions = 5;

  function showQuestion(number) {
    $(".quiz-question").removeClass("active").hide();
    $(`.quiz-question[data-question="${number}"]`).addClass("active").fadeIn(180);
    $("#progress-label").text(`Question ${number} of ${totalQuestions}`);
    $("#progress-bar").css("width", `${number * 20}%`);
    $("#quiz-prev").prop("disabled", number === 1);
    $("#quiz-next").toggle(number < totalQuestions);
    $("#quiz-submit").toggle(number === totalQuestions);
  }

  $("#quiz-next").on("click", function () {
    const $question = $(`.quiz-question[data-question="${currentQuestion}"]`);
    if (!$question.find("input:checked").length) {
      $question.find("label").first().css("border-color", "#e50914");
      setTimeout(() => $question.find("label").first().css("border-color", ""), 650);
      return;
    }
    currentQuestion += 1;
    showQuestion(currentQuestion);
  });

  $("#quiz-prev").on("click", function () {
    if (currentQuestion > 1) {
      currentQuestion -= 1;
      showQuestion(currentQuestion);
    }
  });

  $form.on("submit", function (event) {
    event.preventDefault();
    const scores = {};
    $form.find("input:checked").each(function () {
      const genre = $(this).val();
      scores[genre] = (scores[genre] || 0) + 1;
    });
    const result = Object.keys(scores).reduce((winner, genre) =>
      scores[genre] > (scores[winner] || 0) ? genre : winner
    );

    $("#result-title").text(result);
    $("#result-description").text(descriptions[result]);
    $("#result-link").attr("href", `movies.html?genre=${encodeURIComponent(result)}`);
    $form.fadeOut(220, function () {
      $("#quiz-result").fadeIn(280);
    });
  });

  $("#quiz-restart").on("click", function () {
    $form.trigger("reset");
    currentQuestion = 1;
    $("#quiz-result").fadeOut(180, function () {
      $form.fadeIn(220);
      showQuestion(1);
    });
  });

  showQuestion(1);
}

$(function () {
  initializeSharedFeatures();
  initializeFeaturedMovie();
  initializeFaq();
  initializeExplorer();
  initializeQuiz();
});
