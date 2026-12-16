
package com.ott.ott_platform.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ott.ott_platform.entity.Episode;

@Repository
public interface EpisodeRepository extends JpaRepository<Episode, Long> {

    List<Episode> findBySeason_IdOrderByEpisodeNumberAsc(Long seasonId);

}
