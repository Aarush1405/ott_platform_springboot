
package com.ott.ott_platform.controller;

import com.ott.ott_platform.entity.Movie;
import com.ott.ott_platform.services.MovieService;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;


import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api")
public class MovieController {


    private final MovieService movieService;

    public MovieController(MovieService movieService) {
        this.movieService = movieService;
    }

    // All content - Home page
    @GetMapping("/all")
    public List<Movie> getAllContent() {
        return movieService.getAllContent();
    }

    // Movies
    @GetMapping("/movies")
    public List<Movie> getAllMovies() {
        return movieService.getMovies();
    }

    // Series with optional category
    @GetMapping("/series")
    public List<Movie> getAllSeries(
            @RequestParam(required = false) String category) {

        return movieService.getSeries(category);
    }


@GetMapping("/movies/slug/{slug}")
public ResponseEntity<?> getMovieBySlug(
        @PathVariable String slug,
        HttpSession session) {

    if (session.getAttribute("userId") == null) {
        return ResponseEntity.status(401).build();
    }

    return movieService.getMovieBySlug(slug)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
}

}
