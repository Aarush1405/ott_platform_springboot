package com.ott.ott_platform.repository;

import com.ott.ott_platform.entity.Movie;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MovieRepository extends JpaRepository<Movie, Long> {
    Optional<Movie> findBySlug(String slug);

    List<Movie> findByTypeIgnoreCase(String type);

    List<Movie> findByTypeIgnoreCaseAndCategoryIgnoreCase(
            String type, String category);
}