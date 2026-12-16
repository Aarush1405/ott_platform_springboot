
package com.ott.ott_platform.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ott.ott_platform.entity.Wishlist;

@Repository
public interface WishlistRepository
        extends JpaRepository<Wishlist, Long> {

    List<Wishlist> findByUser_Id(Long userId);

    Optional<Wishlist> findByUser_IdAndMovie_Id(
            Long userId, Long movieId);

    boolean existsByUser_IdAndMovie_Id(
            Long userId, Long movieId);

    void deleteByUser_IdAndMovie_Id(
            Long userId, Long movieId);
}
