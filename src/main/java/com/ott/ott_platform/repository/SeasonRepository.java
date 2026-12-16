
package com.ott.ott_platform.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ott.ott_platform.entity.Season;

@Repository
public interface SeasonRepository extends JpaRepository<Season, Long> {

    List<Season> findByMovie_IdOrderBySeasonNumberAsc(Long movieId);

}
