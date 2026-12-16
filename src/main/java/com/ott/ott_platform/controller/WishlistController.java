
package com.ott.ott_platform.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.ott.ott_platform.entity.Wishlist;
import com.ott.ott_platform.services.WishlistService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    // Get user's wishlist
    @GetMapping
    public ResponseEntity<?> getWishlist(HttpSession session) {

        Long userId = (Long) session.getAttribute("userId");

        if (userId == null) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "Please login first"));
        }


        List<Wishlist> wishlist = wishlistService.getWishlist(userId);

        List<Map<String, Object>> result = wishlist.stream()
            .map(item -> {
                Map<String, Object> movie = new HashMap<>();

                movie.put("id", item.getMovie().getId());
                movie.put("title", item.getMovie().getTitle());
                movie.put("slug", item.getMovie().getSlug());
                movie.put("posterUrl", item.getMovie().getPosterUrl());
                movie.put("releaseYear", item.getMovie().getReleaseYear());
                movie.put("category", item.getMovie().getCategory());

                return movie;
            })
            .toList();

        return ResponseEntity.ok(result);
    }
 // Check whether movie exists in wishlist
    @GetMapping("/status/{movieId}")
    public ResponseEntity<?> checkWishlistStatus(
            @PathVariable Long movieId,
            HttpSession session) {

        Long userId = (Long) session.getAttribute("userId");

        if (userId == null) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "Please login first"));
        }

        boolean inWishlist =
                wishlistService.isInWishlist(userId, movieId);

        return ResponseEntity.ok(
                Map.of("inWishlist", inWishlist)
        );
    }

    // Add movie to wishlist
    @PostMapping("/add/{movieId}")
    public ResponseEntity<?> addToWishlist(
            @PathVariable Long movieId,
            HttpSession session) {

        Long userId = (Long) session.getAttribute("userId");

        if (userId == null) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "Please login first"));
        }

        String message = wishlistService.addToWishlist(userId, movieId);

        return ResponseEntity.ok(Map.of("message", message));
    }

    // Remove movie from wishlist
    @DeleteMapping("/remove/{movieId}")
    public ResponseEntity<?> removeFromWishlist(
            @PathVariable Long movieId,
            HttpSession session) {

        Long userId = (Long) session.getAttribute("userId");

        if (userId == null) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "Please login first"));
        }

        String message = wishlistService.removeFromWishlist(userId, movieId);

        return ResponseEntity.ok(Map.of("message", message));
    }
    
}
