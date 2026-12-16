package com.ott.ott_platform.entity; 

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "movies")
public class Movie {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String category;
    @Column(unique = true)
    private String slug;
    @Column(name = "release_year")
    @JsonProperty("releaseYear")
    private String releaseYear;

    @Column(name = "poster_url")
    @JsonProperty("posterUrl")
    private String posterUrl;

    @Column(length = 2000)
    private String description;

    private String director;
    private String cast;
    private String language;
    private String duration;
    private String type;

    @Column(name = "video_url")
    @JsonProperty("videoUrl") // Direct JSON mapping ensure karega
    private String videoUrl;
    @Column(name = "trailer_url")
    @JsonProperty("trailerUrl")
    private String trailerUrl;
    
    
    public Movie() {
    }

    public Movie(String title, String category, String releaseYear, String posterUrl, String trailerUrl) {
        this.title = title;
        this.category = category;
        this.releaseYear = releaseYear;
        this.posterUrl = posterUrl;
        this.trailerUrl = trailerUrl;
    }

    // --- Getters and Setters ---
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getReleaseYear() {
        return releaseYear;
    }

    public void setReleaseYear(String releaseYear) {
        this.releaseYear = releaseYear;
    }

    public String getPosterUrl() {
        return posterUrl;
    }

    public void setPosterUrl(String posterUrl) {
        this.posterUrl = posterUrl;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDirector() {
        return director;
    }

    public void setDirector(String director) {
        this.director = director;
    }

    public String getCast() {
        return cast;
    }

    public void setCast(String cast) {
        this.cast = cast;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public String getType() {
		return type;
	}

	public void setType(String type) {
		this.type = type;
	}

	public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

	public String getTrailerUrl() {
		return trailerUrl;
	}

	public void setTrailerUrl(String trailerUrl) {
		this.trailerUrl = trailerUrl;
	}
   
}