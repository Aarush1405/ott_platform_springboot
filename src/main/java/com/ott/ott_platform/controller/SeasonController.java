
package com.ott.ott_platform.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ott.ott_platform.entity.Season;
import com.ott.ott_platform.repository.SeasonRepository;

@RestController
@RequestMapping("/api/seasons")
@CrossOrigin
public class SeasonController {

    @Autowired
    private SeasonRepository seasonRepository;

    // Get all seasons of a series
    @GetMapping("/movie/{movieId}")
    public List<Season> getSeasonsByMovie(@PathVariable Long movieId) {

        return seasonRepository
                .findByMovie_IdOrderBySeasonNumberAsc(movieId);
    }

}
