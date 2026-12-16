
package com.ott.ott_platform.services;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ott.ott_platform.entity.Movie;
import com.ott.ott_platform.entity.Users;
import com.ott.ott_platform.entity.Wishlist;
import com.ott.ott_platform.repository.MovieRepository;
import com.ott.ott_platform.repository.UserRepository;
import com.ott.ott_platform.repository.WishlistRepository;

@Service
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final UserRepository userRepository;
    private final MovieRepository movieRepository;

    public WishlistService(
            WishlistRepository wishlistRepository,
            UserRepository userRepository,
            MovieRepository movieRepository) {

        this.wishlistRepository = wishlistRepository;
        this.userRepository = userRepository;
        this.movieRepository = movieRepository;
    }

    public List<Wishlist> getWishlist(Long userId) {
        return wishlistRepository.findByUser_Id(userId);
    }

    @Transactional
    public String addToWishlist(Long userId, Long movieId) {

        if (wishlistRepository.existsByUser_IdAndMovie_Id(userId, movieId)) {
            return "Movie already exists in wishlist";
        }

        Users user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Movie movie = movieRepository.findById(movieId)
                .orElseThrow(() -> new RuntimeException("Movie not found"));

        Wishlist wishlist = new Wishlist();
        wishlist.setUser(user);
        wishlist.setMovie(movie);

        wishlistRepository.save(wishlist);

        return "Movie added to wishlist successfully";
    }

    @Transactional
    public String removeFromWishlist(Long userId, Long movieId) {

        if (!wishlistRepository.existsByUser_IdAndMovie_Id(userId, movieId)) {
            return "Movie not found in wishlist";
        }

        wishlistRepository.deleteByUser_IdAndMovie_Id(userId, movieId);

        return "Movie removed from wishlist successfully";
    }
    
    public boolean isInWishlist(Long userId, Long movieId) {
        return wishlistRepository
                .existsByUser_IdAndMovie_Id(userId, movieId);
    }
}
