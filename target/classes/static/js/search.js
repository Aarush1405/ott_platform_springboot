
$(document).ready(function () {

    let allContent = [];

    $.ajax({
        url: "/api/all",
        type: "GET",

        success: function (response) {
            allContent = response;
            $("#message").text("Search movies and series.");
        },

        error: function () {
            $("#message").text("Content load nahi hua.");
        }
    });

    $("#searchInput").on("input", function () {

        let query = $(this).val().trim().toLowerCase();

        $("#searchResults").empty();

        if (query === "") {
            $("#message").text("Search movies and series.");
            return;
        }

        let results = allContent.filter(function (item) {
            return (item.title || "")
                .toLowerCase()
                .includes(query);
        });

        if (results.length === 0) {
            $("#message").text("No results found.");
            return;
        }

        $("#message").text(results.length + " results found.");

        results.forEach(function (item) {

            let card = $("<article>").addClass("movie-card");

            let poster = item.posterUrl || item.poster ||
                "https://placehold.co/300x450?text=No+Poster";

            $("<img>")
                .addClass("movie-poster")
                .attr("src", poster)
                .attr("alt", item.title || "Untitled")
                .appendTo(card);

            $("<h3>")
                .addClass("movie-title")
                .text(item.title || "Untitled")
                .appendTo(card);

            $("<p>")
                .addClass("movie-type")
                .text(item.type || "")
                .appendTo(card);

            card.on("click", function () {
                if (item.slug) {
                    window.location.href =
                        "/watch/" + encodeURIComponent(item.slug);
                }
            });

            $("#searchResults").append(card);
        });
    });

});
