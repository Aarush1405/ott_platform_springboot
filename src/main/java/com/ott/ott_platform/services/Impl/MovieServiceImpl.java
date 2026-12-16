
package com.ott.ott_platform.services.Impl;

import com.ott.ott_platform.entity.Movie;
import com.ott.ott_platform.repository.MovieRepository;
import com.ott.ott_platform.services.MovieService;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MovieServiceImpl implements MovieService {

    private final MovieRepository movieRepository;

    public MovieServiceImpl(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }

    @Override
    public List<Movie> getAllContent() {
        return movieRepository.findAll();
    }

    @Override
    public List<Movie> getMovies() {
        return movieRepository.findByTypeIgnoreCase("Movies");
    }

    @Override
    public List<Movie> getSeries(String category) {

        if (category == null || category.equalsIgnoreCase("all")) {
            return movieRepository.findByTypeIgnoreCase("Series");
        }

        return movieRepository.findByTypeIgnoreCaseAndCategoryIgnoreCase(
                "Series", category);
    }

    @Override
    public Optional<Movie> getMovieById(Long id) {
        return movieRepository.findById(id);
    }

    @Override
    public Optional<Movie> getMovieBySlug(String slug) {
        return movieRepository.findBySlug(slug);
    }
}
