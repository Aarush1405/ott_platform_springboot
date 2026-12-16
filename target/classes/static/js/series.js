
$(document).ready(function () {

    const apiUrl = "/api/series";

    const categoryButtons = $("#categoryButtons");
    const categorySections = $("#categorySections");

    let allSeries = [];
    let selectedCategory = "all";

    // Load series from database
    $.ajax({
        url: apiUrl,
        method: "GET",

        success: function (response) {

            allSeries = Array.isArray(response)
                ? response
                : (response.content || response.series || []);

            $("#loadingMessage").hide();
            $("#errorMessage").hide();

            if (allSeries.length === 0) {
                $("#errorMessage")
                    .text("No series found in the database.")
                    .show();
                return;
            }

            createCategoryButtons();
            showSeries();
        },

        error: function (xhr) {
            $("#loadingMessage").hide();

            $("#errorMessage")
                .text("Series not load. pls check backend/API")
                .show();

            console.error("Series API error:", xhr.status, xhr.responseText);
        }
    });

    // Get category from database
    function getCategory(series) {

        let category = series.category;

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

    // Get unique categories
    function getAllCategories() {

        const categories = new Set();

        allSeries.forEach(function (series) {
            getCategory(series).forEach(function (category) {
                if (category) {
                    categories.add(category);
                }
            });
        });

        return [...categories].sort();
    }

    // Create category buttons
    function createCategoryButtons() {

        categoryButtons.empty();

        addCategoryButton("All Series", "all");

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

    // Category filter click
    categoryButtons.on("click", ".category-btn", function () {

        selectedCategory = $(this).attr("data-category");

        categoryButtons.find(".category-btn")
            .removeClass("active");

        $(this).addClass("active");

        showSeries();
    });

    // Show series by category
    function showSeries() {

        categorySections.empty();

        const categories = selectedCategory === "all"
            ? getAllCategories()
            : [selectedCategory];

        categories.forEach(function (category) {

            const seriesList = allSeries.filter(function (series) {
                return getCategory(series).some(function (item) {
                    return item.toLowerCase() === category.toLowerCase();
                });
            });

            createSeriesSection(category, seriesList);
        });
    }

    // Create category section
    function createSeriesSection(category, seriesList) {

        const section = $("<section>").addClass("movie-section");

        $("<h2>").text(category).appendTo(section);

        const row = $("<div>").addClass("movie-row");

        if (seriesList.length === 0) {
            $("<p>")
                .addClass("movie-empty")
                .text("No series in this category.")
                .appendTo(row);
        } else {
            seriesList.forEach(function (series) {
                row.append(createSeriesCard(series));
            });
        }

        section.append(row);
        categorySections.append(section);
    }

    // Create series card
    function createSeriesCard(series) {

        const title = series.title || series.name || "Untitled";

        const poster = series.posterUrl || series.poster ||
            series.posterURL || series.imageUrl || "";

        const card = $("<article>").addClass("movie-card");

        const image = $("<img>")
            .addClass("movie-poster")
            .attr("alt", title)
            .attr("loading", "lazy")
            .attr(
                "src",
                poster || "https://placehold.co/300x450/19191f/ffffff?text=No+Poster"
            );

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
            .text(getCategory(series).join(", "))
            .appendTo(card);

        card.prepend(image);

        card.on("click", function () {
            openSeriesDetails(series);
        });

        return card;
    }

    // Open details
    function openSeriesDetails(series) {

        if (series.slug) {
            window.location.href =
                "/watch/" + encodeURIComponent(series.slug);
        } else {
            console.warn("Series slug nahi mila:", series);
        }
    }

});
