
package com.ott.ott_platform.services;

import com.ott.ott_platform.entity.Movie;
import java.util.List;
import java.util.Optional;

public interface MovieService {

    List<Movie> getAllContent();

    List<Movie> getMovies();

    List<Movie> getSeries(String category);

    Optional<Movie> getMovieById(Long id);

    Optional<Movie> getMovieBySlug(String slug);
}
