
$(document).ready(function () {

    const apiUrl = "/api/movies";

    const categoryButtons = $("#categoryButtons");
    const categorySections = $("#categorySections");

    let allMovies = [];
    let selectedCategory = "all";

    // Load movies from database API
    $.ajax({
        url: apiUrl,
        method: "GET",

        success: function (response) {

            // API may return an array or a paginated response
            allMovies = Array.isArray(response)
                ? response
                : (response.content || response.movies || []);

            $("#loadingMessage").hide();

            if (allMovies.length === 0) {
                $("#errorMessage")
                    .text("No movies found in the database.")
                    .show();
                return;
            }

            createCategoryButtons();
            showMovies();
        },

        error: function (xhr) {
            $("#loadingMessage").hide();

            $("#errorMessage")
                .text("Movies load nahi hui. API URL aur backend check karo.")
                .show();

            console.error("Movie API error:", xhr.status, xhr.responseText);
        }
    });

    // Get category name from the database object
    function getCategory(movie) {

        let category = movie.category;

        if (category && typeof category === "object") {
            category = category.name || category.categoryName;
        }

        if (Array.isArray(category)) {
            return category.map(function (item) {
                return typeof item === "object"
                    ? item.name || item.categoryName
                    : item;
            }).filter(Boolean);
        }

        return category
            ? [String(category).trim()]
            : ["Other"];
    }

    // Collect all unique categories dynamically
    function getAllCategories() {

        const categories = new Set();

        allMovies.forEach(function (movie) {
            getCategory(movie).forEach(function (category) {
                if (category) {
                    categories.add(category);
                }
            });
        });

        return [...categories].sort();
    }

    // Create filter buttons from database categories
    function createCategoryButtons() {

        categoryButtons.empty();

        addCategoryButton("All Movies", "all");

        getAllCategories().forEach(function (category) {
            addCategoryButton(category, category);
        });
    }

    function addCategoryButton(label, category) {

        const button = $("<button>")
            .addClass("category-btn")
            .text(label)
            .attr("data-category", category);

        if (category === selectedCategory) {
            button.addClass("active");
        }

        categoryButtons.append(button);
    }

    // Category button click
    categoryButtons.on("click", ".category-btn", function () {

        selectedCategory = $(this).attr("data-category");

        categoryButtons.find(".category-btn")
            .removeClass("active");

        $(this).addClass("active");

        showMovies();
    });

    // Render category sections
    function showMovies() {

        categorySections.empty();

        if (selectedCategory !== "all") {
            const movies = allMovies.filter(function (movie) {
                return getCategory(movie).some(function (category) {
                    return category.toLowerCase() ===
                        selectedCategory.toLowerCase();
                });
            });

            createMovieSection(selectedCategory, movies);
            return;
        }

        getAllCategories().forEach(function (category) {

            const movies = allMovies.filter(function (movie) {
                return getCategory(movie).some(function (item) {
                    return item.toLowerCase() === category.toLowerCase();
                });
            });

            createMovieSection(category, movies);
        });
    }

    // Create one horizontal row per category
    function createMovieSection(category, movies) {

        const section = $("<section>").addClass("movie-section");

        $("<h2>").text(category).appendTo(section);

        const row = $("<div>").addClass("movie-row");

        if (movies.length === 0) {
            $("<p>")
                .addClass("movie-empty")
                .text("No movies in this category.")
                .appendTo(row);
        } else {
            movies.forEach(function (movie) {
                row.append(createMovieCard(movie));
            });
        }

        section.append(row);
        categorySections.append(section);
    }

    // Create movie poster card
    function createMovieCard(movie) {

        const title = movie.title || movie.name || "Untitled";
        const poster = movie.posterUrl || movie.poster ||
            movie.posterURL || movie.imageUrl || "";

        const card = $("<article>").addClass("movie-card");

        const image = $("<img>")
            .addClass("movie-poster")
            .attr("alt", title)
            .attr("loading", "lazy");

        if (poster) {
            image.attr("src", poster);
        } else {
            image.attr(
                "src",
                "https://placehold.co/300x450/19191f/ffffff?text=No+Poster"
            );
        }

        image.on("error", function () {
            $(this).attr(
                "src",
                "https://placehold.co/300x450/19191f/ffffff?text=No+Poster"
            );
        });

        $("<h3>")
            .addClass("movie-title")
            .text(title)
            .appendTo(card);

        $("<p>")
            .addClass("movie-category")
            .text(getCategory(movie).join(", "))
            .appendTo(card);

        card.prepend(image);

        // Connect this to your existing movie-details route.
        card.on("click", function () {
            openMovieDetails(movie);
        });

        return card;
    }

    function openMovieDetails(movie) {

        // Change this URL if your existing details route is different.
        if (movie.slug) {
            window.location.href =
                "/watch/" + encodeURIComponent(movie.slug);
        } else {
            console.warn(
                "Movie details route needs the movie's slug or ID.",
                movie
            );
        }
    }

});


