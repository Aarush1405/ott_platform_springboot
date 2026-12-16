$(document).ready(function () {
	//console.log("Wishlist JS started");

	    var myListGrid = $("#myListContainer");

	   // console.log("Grid found:", myListGrid.length);

	   

    //var myListGrid = $("#myListGrid");

    if (myListGrid.length > 0) {

        $.ajax({
            url: "/api/wishlist",
            type: "GET",
            dataType: "json",

            success: function (wishlist) {

				//console.log("Wishlist API response:", wishlist);
                if (wishlist.length === 0) {
                    myListGrid.html("");
					$(".img").show()
                    return;
                }

                var cardsList = wishlist.map(function (item) {

                    var movie = item;

                    var poster = movie.posterUrl
                        ? movie.posterUrl.replace(/^(\.\.\/)+/, '/')
                        : '';

                    return `
                        <a href="/watch/${encodeURIComponent(movie.slug)}"
                           style="text-decoration:none;color:inherit;">

                            <div class="card">
                                <div class="poster"
                                     style="background-image:url('${poster}');
                                     background-size:cover;
                                     background-position:center;">
                                    <b>${movie.title}</b>
                                </div>

                                <h3>${movie.title}</h3>

                                <p>${movie.releaseYear || ''}
                                   • ${movie.category || ''}</p>
                            </div>

                        </a>
                    `;
                }).join("");

                myListGrid.html(cardsList);
            },

            error: function (xhr) {
                if (xhr.status === 401) {
                    myListGrid.html("<p>Please login to view your list.</p>");
                } else {
                    console.error(xhr.responseText);
                    myListGrid.html("<p>Unable to load your list.</p>");
                }
            }
        });
    }
});