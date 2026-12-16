
$(document).ready(function () {

    var hero = $(".hero");
    var movieGrid = $("#movieGrid");
    var detailContainer = $("#detailContainer");

    // ==========================================
    // COMMON FUNCTIONS
    // ==========================================

    function escapeHtml(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Convert YouTube URLs into embed URLs
    function convertToEmbedUrl(rawUrl) {

        if (!rawUrl || !rawUrl.trim()) {
            return null;
        }

        var url = rawUrl.trim();

        try {
            var parsedUrl = new URL(url);

            var videoId = null;

            if (parsedUrl.hostname.includes("youtu.be")) {

                videoId = parsedUrl.pathname.substring(1).split("/")[0];

            } else if (
                parsedUrl.hostname.includes("youtube.com") ||
                parsedUrl.hostname.includes("youtube-nocookie.com")
            ) {

                if (parsedUrl.pathname === "/watch") {
                    videoId = parsedUrl.searchParams.get("v");
                } else {
                    var parts = parsedUrl.pathname.split("/");
                    videoId = parts[parts.length - 1];
                }
            }

            if (videoId) {

                if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
                    return null;
                }

                return "https://www.youtube-nocookie.com/embed/"
                    + videoId + "?autoplay=1&rel=0&modestbranding=1";
            }

        } catch (error) {
            console.error("Invalid video URL:", error);
        }

        // Already embedded URL or other supported video URL
        if (
            url.startsWith("https://") &&
            !url.includes("youtube.com/watch")
        ) {
            return url;
        }

        return null;
    }


    // ==========================================
    // 1. INDEX PAGE LOGIC
    // ==========================================

    if (movieGrid.length > 0) {

        var originalHero = hero.html();

        hero.html(
            '<div style="opacity:0.4;background:#333;height:200px;border-radius:8px;"></div>'
        );

        movieGrid.html(`
            <div class="skeleton"></div>
            <div class="skeleton"></div>
            <div class="skeleton"></div>
            <div class="skeleton"></div>
        `);

        $.ajax({

            url: "/api/all",
            type: "GET",
            dataType: "json",

            success: function (movies) {

                hero.html(originalHero);

                var cardsList = movies.map(function (movie) {

                    var cleanPosterUrl = movie.posterUrl
                        ? movie.posterUrl.replace(/^(\.\.\/)+/, '/')
                        : '';

                    var movieSlug = movie.slug;

                    return `
                        <a href="/watch/${encodeURIComponent(movieSlug)}"
                           style="text-decoration:none;color:inherit;">

                            <div class="card">

                                <div class="poster"
                                     style="background-image:url('${cleanPosterUrl}');
                                     background-size:cover;
                                     background-position:center;">

                                    <b style="text-transform:uppercase;">
                                        ${escapeHtml(movie.title)}
                                    </b>

                                </div>

                                <h3>${escapeHtml(movie.title)}</h3>

                                <p>
                                    ${escapeHtml(movie.releaseYear || '')}
                                    • ${escapeHtml(movie.category || '')}
                                </p>

                            </div>

                        </a>
                    `;

                }).join('');

                movieGrid.html(cardsList);

            },

            error: function (error) {

                console.error("Error fetching movies:", error);

                movieGrid.html(
                    '<p style="color:#ff4d4d;">Failed to load movies from API.</p>'
                );

            }

        });

    }


    // ==========================================
    // 2. MOVIE / SERIES DETAILS PAGE
    // ==========================================

    if (detailContainer.length > 0) {

        var pathParts = window.location.pathname.split("/");
        var movieSlug = pathParts[pathParts.length - 1];

        if (movieSlug) {

            $.ajax({

                url: "/api/movies/slug/" + encodeURIComponent(movieSlug),
                type: "GET",
                dataType: "json",

                success: function (movie) {

                    var cleanPosterUrl = movie.posterUrl
                        ? movie.posterUrl.replace(/^(\.\.\/)+/, '/')
                        : '';

                    var isSeries = movie.type &&
                        movie.type.toUpperCase() === "SERIES";


                    // ==========================================
                    // TRAILER URL
                    // ==========================================

                    var trailerEmbedUrl = convertToEmbedUrl(movie.trailerUrl);


                    // ==========================================
                    // DETAILS HTML
                    // ==========================================

                    var detailHtml = `

                        <div class="detail-poster"
                             style="background-image:url('${cleanPosterUrl}');
                             background-size:cover;
                             background-position:center;
                             height:400px;
                             width:300px;
                             border-radius:8px;">
                        </div>

                        <div>

                            <p class="sub">STREAMVERSE ORIGINAL</p>

                            <h2>${escapeHtml(movie.title)}</h2>

                            <span class="badge">
                                ${escapeHtml(movie.releaseYear || '')}
                            </span>

                            <span class="badge">
                                ${escapeHtml(movie.category || '')}
                            </span>

                            <span class="badge">
                                ${escapeHtml(isSeries ? "WEB SERIES" : (movie.duration || ''))}
                            </span>

                            <p class="desc">
                                ${escapeHtml(movie.description || 'No description available.')}
                            </p>

                            <div class="info">

                                <b>Director</b>
                                <span>${escapeHtml(movie.director || 'N/A')}</span>

                                <b>Cast</b>
                                <span>${escapeHtml(movie.cast || 'N/A')}</span>

                                <b>Language</b>
                                <span>${escapeHtml(movie.language || 'N/A')}</span>

                            </div>

                            <br>

                            <button id="watchTrailerBtn"
                                    class="trailer-btn btn"
                                    type="button"
                                    style="cursor:pointer;border:none;">

                                <i class="fas fa-play"></i>
                                Watch Trailer

                            </button>

                            ${
                                isSeries
                                ? ''
                                : `
                                    <button id="playBtn"
                                            class="btn"
                                            style="cursor:pointer;border:none;">

                                        ▶ Play Movie

                                    </button>
                                `
                            }

                            <button id="addToWishlistBtn"
                                    type="button"
                                    style="cursor:pointer;border:none;"
                                    class="btn">

                                <i class="fa-regular fa-heart"></i>

                                <i class="fa-solid fa-heart" style="display:none;"></i>

                                Add to Wishlist

                            </button>

                            <div id="wishlistMessage"></div>

                        </div>

                    `;

                    detailContainer.html(detailHtml);

                    detailContainer.attr("data-movie-id", movie.id);


                    // ==========================================
                    // 3. WATCH TRAILER
                    // ==========================================

                    $("#watchTrailerBtn").on("click", function () {

                        if (!trailerEmbedUrl) {

                            alert("Trailer available nahi hai.");
                            return;

                        }

                        $("#trailerIframe").attr(
                            "src",
                            trailerEmbedUrl + "&rel=0"
                        );

                        $("#trailerModal").addClass("open");

                    });


                    // ==========================================
                    // 4. CLOSE TRAILER
                    // ==========================================

                    function closeTrailer() {

                        $("#trailerModal").removeClass("open");

                        $("#trailerIframe").attr("src", "");

                    }

                    $("#closeTrailer").on("click", function () {
                        closeTrailer();
                    });

                    $("#trailerModal").on("click", function (e) {

                        if (e.target === this) {
                            closeTrailer();
                        }

                    });

                    $(document).off("keydown.trailer");

                    $(document).on("keydown.trailer", function (e) {

                        if (e.key === "Escape") {
                            closeTrailer();
                        }

                    });


                    // ==========================================
                    // 5. WISHLIST STATUS
                    // ==========================================

                    $.ajax({

                        url: "/api/wishlist/status/" + movie.id,
                        type: "GET",

                        success: function (response) {

                            if (response.inWishlist === true) {

                                $("#addToWishlistBtn .fa-regular").hide();

                                $("#addToWishlistBtn .fa-solid").show();

                            } else {

                                $("#addToWishlistBtn .fa-solid").hide();

                                $("#addToWishlistBtn .fa-regular").show();

                            }

                        },

                        error: function (xhr) {

                            console.error(
                                "Wishlist status check failed:",
                                xhr.status,
                                xhr.responseText
                            );

                        }

                    });


                    // ==========================================
                    // 6. ADD / REMOVE WISHLIST
                    // ==========================================

                    $("#addToWishlistBtn").on("click", function (e) {

                        e.preventDefault();

                        var isAdded = $("#addToWishlistBtn .fa-solid").is(":visible");

                        $.ajax({

                            url: isAdded
                                ? "/api/wishlist/remove/" + movie.id
                                : "/api/wishlist/add/" + movie.id,

                            type: isAdded ? "DELETE" : "POST",

                            success: function (response) {

                                if (isAdded) {

                                    $("#addToWishlistBtn .fa-solid").hide();

                                    $("#addToWishlistBtn .fa-regular").show();

                                    

                                } else {

                                    $("#addToWishlistBtn .fa-regular").hide();

                                    $("#addToWishlistBtn .fa-solid").show();

                                   
                                }

                            },

                            error: function (xhr) {

                                if (xhr.status === 401) {

                                    window.location.href = "/html/login.html";

                                } else {

                                    $("#wishlistMessage").text("Wishlist update failed");

                                    console.error(xhr.responseText);

                                }

                            }

                        });

                    });


                    // ==========================================
                    // 7. MOVIE PLAYBACK
                    // ==========================================

                    if (!isSeries) {

                        $("#playBtn").on("click", function (e) {

                            e.preventDefault();

                            var rawUrl = movie.videoUrl || movie.video_url;

                            var videoLink = convertToEmbedUrl(rawUrl);

                            if (videoLink) {

                                $("#nowPlayingTitle").text(movie.title);

                                $("#videoIframe").attr("src", videoLink);

                                $("#videoPlayerSection").slideDown();

                                $("html, body").animate({

                                    scrollTop: $("#videoPlayerSection").offset().top - 20

                                }, 500);

                            } else {

                                alert("Video URL available nahi hai.");

                            }

                        });

                    }


                    // ==========================================
                    // 8. SERIES - LOAD SEASONS
                    // ==========================================

                    if (isSeries) {

                        $("#seriesSection").show();

                        $("#episodeList").html(
                            '<p style="color:#aaa;">Loading seasons...</p>'
                        );

                        $.ajax({

                            url: "/api/seasons/movie/" + movie.id,
                            type: "GET",
                            dataType: "json",

                            success: function (seasons) {

                                var seasonSelect = $("#seasonSelect");

                                seasonSelect.empty();

                                if (!seasons || seasons.length === 0) {

                                    $("#episodeList").html(
                                        '<p style="color:#aaa;">No seasons available.</p>'
                                    );

                                    return;

                                }

                                seasons.forEach(function (season) {

                                    var seasonTitle = season.title ||
                                        "Season " + season.seasonNumber;

                                    seasonSelect.append(`
                                        <option value="${season.id}">
                                            ${escapeHtml(seasonTitle)}
                                        </option>
                                    `);

                                });

                                // Automatically load first season
                                loadEpisodes(seasons[0].id);

                            },

                            error: function (xhr) {

                                console.error(
                                    "Season loading failed:",
                                    xhr.responseText
                                );

                                $("#episodeList").html(
                                    '<p style="color:#ff4d4d;">Failed to load seasons.</p>'
                                );

                            }

                        });


                        // ==========================================
                        // 9. SEASON CHANGE
                        // ==========================================

                        $("#seasonSelect").on("change", function () {

                            var seasonId = $(this).val();

                            if (seasonId) {

                                loadEpisodes(seasonId);

                            }

                        });


                    }


                    // ==========================================
                    // 10. LOAD EPISODES
                    // ==========================================

                    function loadEpisodes(seasonId) {

                        $("#episodeList").html(
                            '<p style="color:#aaa;">Loading episodes...</p>'
                        );

                        $.ajax({

                            url: "/api/episodes/season/" + seasonId,
                            type: "GET",
                            dataType: "json",

                            success: function (episodes) {

                                var episodeHtml = "";

                                if (!episodes || episodes.length === 0) {

                                    $("#episodeList").html(
                                        '<p style="color:#aaa;">No episodes available in this season.</p>'
                                    );

                                    return;

                                }

                                episodes.forEach(function (episode) {

                                    var thumbnail = episode.thumbnail ||
                                        movie.posterUrl ||
                                        "/images/default-poster.png";
										
										

										// Close Episode Modal

										function closeEpisodeModal() {

										    $("#episodeModal").removeClass("open");

										    $("#episodeIframe").attr("src", "");

										}

										$("#closeEpisode").on("click", function () {
										    closeEpisodeModal();
										});

										$("#episodeModal").on("click", function (e) {

										    if (e.target === this) {
										        closeEpisodeModal();
										    }

										});

										$(document).off("keydown.episode");

										$(document).on("keydown.episode", function (e) {

										    if (e.key === "Escape") {
										        closeEpisodeModal();
										    }

										});
										

                                    episodeHtml += `

                                        <div class="episode-card"
                                             data-episode-id="${episode.id}"
                                             style="display:flex;
                                             align-items:center;
                                             gap:20px;
                                             padding:15px;
                                             margin-bottom:15px;
                                             background:#202020;
                                             border-radius:8px;
                                             cursor:pointer;">

                                            <div style="position:relative;
                                                min-width:150px;
                                                width:150px;
                                                height:90px;
                                                background-image:url('${escapeHtml(thumbnail)}');
                                                background-size:cover;
                                                background-position:center;
                                                border-radius:6px;">

                                                <i class="fas fa-play-circle"
                                                   style="position:absolute;
                                                   top:50%;
                                                   left:50%;
                                                   transform:translate(-50%,-50%);
                                                   color:white;
                                                   font-size:30px;">
                                                </i>

                                            </div>

                                            <div style="flex:1;">

                                                <h3 style="color:white;margin-bottom:8px;">

                                                    Episode ${episode.episodeNumber}:
                                                    ${escapeHtml(episode.title)}

                                                </h3>

                                                <p style="color:#aaa;font-size:14px;">

                                                    ${escapeHtml(episode.duration || '')}

                                                </p>

                                                <p style="color:#bbb;font-size:13px;">

                                                    ${escapeHtml(episode.description || '')}

                                                </p>

                                            </div>

                                        </div>

                                    `;

                                });

                                $("#episodeList").html(episodeHtml);


                                // ==========================================
                                // 11. EPISODE CLICK - PLAY VIDEO
                                // ==========================================


								$(".episode-card").on("click", function () {

								    var episodeId = $(this).data("episode-id");

								    var selectedEpisode = episodes.find(function (ep) {
								        return ep.id == episodeId;
								    });

								    if (!selectedEpisode) {
								        return;
								    }

								    var videoLink = convertToEmbedUrl(selectedEpisode.videoUrl);

								    if (!videoLink) {
								        alert("Episode video available nahi hai.");
								        return;
								    }

								    $("#episodeIframe").attr("src", videoLink);

								    $("#episodeModal").addClass("open");

								});

                            },

                            error: function (xhr) {

                                console.error(
                                    "Episode loading failed:",
                                    xhr.responseText
                                );

                                $("#episodeList").html(
                                    '<p style="color:#ff4d4d;">Failed to load episodes.</p>'
                                );

                            }

                        });

                    }

                },

                error: function (error) {

                    console.error("Error fetching movie details:", error);

                    detailContainer.html(
                        '<p style="color:#ff4d4d;">Movie details failed to load.</p>'
                    );

                }

            });

        } else {

            detailContainer.html(
                '<p style="color:#ff4d4d;">Invalid movie URL.</p>'
            );

        }

    }

});

// ==========================================
// 12. HEADER LOAD + LOGIN / PROFILE / LOGOUT
// ==========================================


$(document).ready(function () {

    // HEADER LOAD
    $("#header").load("/html/header.html", function (response, status, xhr) {

        if (status === "error") {
            console.error("Header loading failed:", xhr.status);
            return;
        }

        // CHECK SESSION AFTER HEADER LOAD
        $.ajax({
            url: "/api/auth/me",
            type: "GET",
            dataType: "json",

            success: function (user) {

                if (user.loggedIn) {

                    $("#loginBtn").hide();

                    $("#profileName")
                        .text(user.name)
                        .attr("href", "/profile")
                        .show();

                    $("#logoutBtn").show();

                    console.log("Session Active:", user.name);

                } else {

                    showLoggedOut();

                }
            },

            error: function () {
                showLoggedOut();
            }
        });

    });


    // LOGGED OUT UI
    function showLoggedOut() {

        $("#loginBtn").show();
        $("#profileName").hide();
        $("#logoutBtn").hide();

    }


    // LOGOUT
    $(document).on("click", "#logoutBtn", function (e) {

        e.preventDefault();

        $.ajax({
            url: "/api/auth/logout",
            type: "POST",

            success: function () {

                window.location.href = "/index";

            },

            error: function (xhr) {

                console.error("Logout failed:", xhr.responseText);

            }
        });

    });

});


// ==========================================
// 13. MOVIES / SERIES FILTER
// ==========================================

$(document).ready(function () {

    var currentPath = window.location.pathname;

    if (currentPath === "/movies.html" || currentPath === "/series.html") {

        $.ajax({
            url: "/api/movies",
            type: "GET",
            dataType: "json",

            success: function (movies) {

                var filteredData = movies.filter(function (item) {

                    if (currentPath === "/movies.html") {
                        return item.type &&
                            item.type.toUpperCase() === "MOVIE";
                    }

                    if (currentPath === "/series.html") {
                        return item.type &&
                            item.type.toUpperCase() === "SERIES";
                    }

                    return false;
                });

                console.log("Filtered Movies/Series:", filteredData);
            },

            error: function (xhr) {
                console.error("Movies/Series loading failed:", xhr.responseText);
            }
        });

    }

});


// ==========================================
// 14. FOOTER LOAD
// ==========================================

$(document).ready(function () {

    $("#footer").load("/html/footer.html", function (response, status, xhr) {

        if (status === "error") {
            console.error("Footer loading failed:", xhr.status);
        }

    });

});





